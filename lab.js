// ============================================================================
// ~/lab — Interactive ML (Linear Regression / K-Means) + A* / BFS Pathfinding
// ============================================================================

import { createWorkspaceShell } from './shell.js';

let redrawLabs = null;

const shell = createWorkspaceShell({
  nav: {
    pageId: 'lab',
    groupLabel: { pt: 'LAB // EXPERIMENTOS', en: 'LAB // EXPERIMENTS' },
    sections: [
      { id: 'ml-lab', path: 'ml-ols', label: { pt: 'Regressão & K-Means', en: 'OLS & K-Means' } },
      { id: 'astar-lab', path: 'a-star', label: { pt: 'Pathfinding A*', en: 'A* Pathfinding' } }
    ]
  },
  translations: {
    pt: {
      docTitle: 'Lab ML & Algoritmos — Paulo Henrique Rezende | ~/lab',
      labBadge: 'SANDBOX // INTERATIVO',
      labKicker: 'COMPUTAÇÃO APLICADA // VISUAL LAB',
      labLoc: 'Machine Learning & Grafos em Canvas puro',
      labTitlePrefix: 'Lab Visual',
      labSubtitle: 'Experimentos interativos de Aprendizado de Máquina (Regressão Linear & K-Means) e algoritmos de busca em grafos (A* vs BFS) rodando em tempo real no navegador.',
      mlTitle: 'Regressão Linear & K-Means Clustering',
      mlSubtitle: 'Clique no gráfico para adicionar pontos e veja o modelo ajustar a reta (Mínimos Quadrados) ou agrupar clusters (K-Means) em tempo real.',
      mlModeReg: 'Regressão Linear',
      mlRandom: 'Gerar Pontos',
      mlClear: 'Limpar',
      mlPoints: 'Pontos',
      mlClusters: 'Clusters',
      pfTitle: 'Pathfinding em Grade: A* vs BFS',
      pfSubtitle: 'Clique e arraste na grade para desenhar obstáculos, escolha A* ou BFS e acompanhe a exploração do menor caminho entre Início (S) e Destino (G).',
      pfRun: 'Executar →',
      pfMaze: 'Obstáculos',
      pfVisited: 'Nós explorados',
      pfPathLen: 'Menor caminho',
      pfNoPath: 'Sem caminho possível!'
    },
    en: {
      docTitle: 'ML & Algorithm Lab — Paulo Henrique Rezende | ~/lab',
      labBadge: 'SANDBOX // INTERACTIVE',
      labKicker: 'APPLIED COMPUTING // VISUAL LAB',
      labLoc: 'Machine Learning & Graph Search in pure Canvas',
      labTitlePrefix: 'Visual Lab',
      labSubtitle: 'Interactive Machine Learning experiments (Linear Regression & K-Means) and graph search algorithms (A* vs BFS) running live in your browser.',
      mlTitle: 'Linear Regression & K-Means Clustering',
      mlSubtitle: 'Click the plot to add data points and watch Ordinary Least Squares or K-Means fit in real time.',
      mlModeReg: 'Linear Regression',
      mlRandom: 'Generate Points',
      mlClear: 'Clear',
      mlPoints: 'Points',
      mlClusters: 'Clusters',
      pfTitle: 'Grid Pathfinding: A* vs BFS',
      pfSubtitle: 'Click and drag to draw walls, pick A* or BFS, and watch shortest-path exploration from Start (S) to Goal (G).',
      pfRun: 'Run →',
      pfMaze: 'Random Walls',
      pfVisited: 'Nodes visited',
      pfPathLen: 'Shortest path',
      pfNoPath: 'No path found!'
    }
  },
  onLangChange: () => { if (typeof redrawLabs === 'function') redrawLabs(); },
  onThemeChange: () => { if (typeof redrawLabs === 'function') redrawLabs(); }
});

// ============================================================================
// LAB 01: Linear Regression (OLS) & K-Means Clustering
// ============================================================================

function initMlLab() {
  const canvas = document.getElementById('ml-canvas');
  const metricsEl = document.getElementById('ml-metrics');
  const kWrap = document.getElementById('ml-k-wrap');
  const kSel = document.getElementById('ml-k');
  if (!canvas || !metricsEl) return () => {};

  const ctx = canvas.getContext('2d');
  const CLUSTER_COLORS = ['#9ece6a', '#7aa2f7', '#e0af68', '#f7768e', '#bb9af7'];

  let mode = 'regression';
  let points = [];

  function generateSample() {
    points = [];
    if (mode === 'regression') {
      const slope = 0.45 + Math.random() * 0.4;
      const intercept = 0.15 + Math.random() * 0.15;
      for (let i = 0; i < 24; i++) {
        const x = 0.08 + Math.random() * 0.84;
        const noise = (Math.random() - 0.5) * 0.22;
        const y = Math.max(0.06, Math.min(0.94, slope * x + intercept + noise));
        points.push({ x, y });
      }
    } else {
      const k = Number(kSel.value);
      const centers = Array.from({ length: k }, (_, i) => ({
        x: 0.18 + ((i + 0.5) / k) * 0.64,
        y: 0.22 + (i % 2 === 0 ? 0.15 : 0.45) + (Math.random() - 0.5) * 0.12
      }));
      centers.forEach((c) => {
        for (let j = 0; j < 11; j++) {
          const x = Math.max(0.05, Math.min(0.95, c.x + (Math.random() - 0.5) * 0.22));
          const y = Math.max(0.05, Math.min(0.95, c.y + (Math.random() - 0.5) * 0.24));
          points.push({ x, y });
        }
      });
    }
    draw();
  }

  function runKMeans(pts, k) {
    if (pts.length < k) return { centroids: [], assignments: [] };
    // Deterministic spread init
    const centroids = [];
    for (let i = 0; i < k; i++) {
      const p = pts[Math.floor((i * pts.length) / k)];
      centroids.push({ x: p.x, y: p.y });
    }
    let assignments = new Array(pts.length).fill(0);

    for (let iter = 0; iter < 25; iter++) {
      let changed = false;
      for (let i = 0; i < pts.length; i++) {
        let best = 0;
        let bestD = Infinity;
        for (let c = 0; c < k; c++) {
          const d = (pts[i].x - centroids[c].x) ** 2 + (pts[i].y - centroids[c].y) ** 2;
          if (d < bestD) { bestD = d; best = c; }
        }
        if (assignments[i] !== best) { assignments[i] = best; changed = true; }
      }
      if (!changed && iter > 0) break;

      for (let c = 0; c < k; c++) {
        let sx = 0; let sy = 0; let cnt = 0;
        for (let i = 0; i < pts.length; i++) {
          if (assignments[i] === c) { sx += pts[i].x; sy += pts[i].y; cnt++; }
        }
        if (cnt > 0) { centroids[c].x = sx / cnt; centroids[c].y = sy / cnt; }
      }
    }

    let sse = 0;
    for (let i = 0; i < pts.length; i++) {
      const c = centroids[assignments[i]];
      sse += (pts[i].x - c.x) ** 2 + (pts[i].y - c.y) ** 2;
    }
    return { centroids, assignments, sse };
  }

  function draw() {
    const cs = getComputedStyle(document.documentElement);
    const bg = cs.getPropertyValue('--field-bg').trim() || '#0e0e14';
    const grid = cs.getPropertyValue('--border-subtle').trim() || '#292e42';
    const brand = cs.getPropertyValue('--brand').trim() || '#9ece6a';
    const accent = cs.getPropertyValue('--accent-2').trim() || '#7aa2f7';
    const text = cs.getPropertyValue('--text').trim() || '#c0caf5';

    const W = canvas.width;
    const H = canvas.height;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Coordinate grid
    ctx.strokeStyle = grid;
    ctx.lineWidth = 1;
    for (let i = 1; i < 10; i++) {
      ctx.beginPath(); ctx.moveTo((W * i) / 10, 0); ctx.lineTo((W * i) / 10, H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, (H * i) / 10); ctx.lineTo(W, (H * i) / 10); ctx.stroke();
    }

    const toPx = (p) => ({ x: p.x * W, y: (1 - p.y) * H });
    const d = shell.getDict();

    if (mode === 'regression') {
      let r2 = 0;
      let mse = 0;
      let m = 0;
      let b = 0;
      if (points.length >= 2) {
        const n = points.length;
        const meanX = points.reduce((s, p) => s + p.x, 0) / n;
        const meanY = points.reduce((s, p) => s + p.y, 0) / n;
        let num = 0; let den = 0;
        points.forEach((p) => { num += (p.x - meanX) * (p.y - meanY); den += (p.x - meanX) ** 2; });
        m = den > 1e-9 ? num / den : 0;
        b = meanY - m * meanX;

        // Draw residual lines
        ctx.strokeStyle = grid;
        ctx.setLineDash([4, 4]);
        let ssRes = 0; let ssTot = 0;
        points.forEach((p) => {
          const pred = m * p.x + b;
          ssRes += (p.y - pred) ** 2;
          ssTot += (p.y - meanY) ** 2;
          const a = toPx(p);
          const pr = toPx({ x: p.x, y: pred });
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(pr.x, pr.y); ctx.stroke();
        });
        ctx.setLineDash([]);
        mse = ssRes / n;
        r2 = ssTot > 1e-9 ? Math.max(0, 1 - ssRes / ssTot) : 1;

        // Regression line
        const p0 = toPx({ x: 0, y: b });
        const p1 = toPx({ x: 1, y: m + b });
        ctx.strokeStyle = brand;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
      }

      // Points
      points.forEach((p) => {
        const px = toPx(p);
        ctx.fillStyle = accent;
        ctx.fillRect(px.x - 4, px.y - 4, 8, 8);
      });

      metricsEl.innerHTML = `
        <span>${d.mlPoints}: <strong>${points.length}</strong></span>
        <span>Eq: <strong class="accent-text">y = ${m.toFixed(2)}x ${b >= 0 ? '+' : '-'} ${Math.abs(b).toFixed(2)}</strong></span>
        <span>R²: <strong>${r2.toFixed(3)}</strong></span>
        <span>MSE: <strong>${mse.toFixed(4)}</strong></span>
      `;
    } else {
      const k = Number(kSel.value);
      const { centroids, assignments, sse = 0 } = runKMeans(points, k);

      points.forEach((p, idx) => {
        const px = toPx(p);
        const ci = assignments[idx] ?? 0;
        const col = CLUSTER_COLORS[ci % CLUSTER_COLORS.length];
        if (centroids[ci]) {
          const cx = toPx(centroids[ci]);
          ctx.strokeStyle = col;
          ctx.globalAlpha = 0.25;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(px.x, px.y); ctx.lineTo(cx.x, cx.y); ctx.stroke();
          ctx.globalAlpha = 1;
        }
        ctx.fillStyle = col;
        ctx.fillRect(px.x - 4, px.y - 4, 8, 8);
      });

      centroids.forEach((c, idx) => {
        const px = toPx(c);
        const col = CLUSTER_COLORS[idx % CLUSTER_COLORS.length];
        ctx.strokeStyle = text;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(px.x - 8, px.y); ctx.lineTo(px.x + 8, px.y);
        ctx.moveTo(px.x, px.y - 8); ctx.lineTo(px.x, px.y + 8);
        ctx.stroke();
        ctx.strokeStyle = col;
        ctx.strokeRect(px.x - 6, px.y - 6, 12, 12);
      });

      metricsEl.innerHTML = `
        <span>${d.mlPoints}: <strong>${points.length}</strong></span>
        <span>${d.mlClusters}: <strong class="accent-text">K = ${k}</strong></span>
        <span>SSE: <strong>${sse.toFixed(3)}</strong></span>
      `;
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = Math.max(0.02, Math.min(0.98, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0.02, Math.min(0.98, 1 - (e.clientY - rect.top) / rect.height));
    points.push({ x, y });
    shell.sfx.click();
    draw();
  });

  document.querySelectorAll('[data-ml-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.mlMode;
      document.querySelectorAll('[data-ml-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      kWrap.hidden = mode !== 'kmeans';
      shell.sfx.click();
      generateSample();
    });
  });

  kSel?.addEventListener('change', () => draw());
  document.getElementById('ml-random')?.addEventListener('click', () => { shell.sfx.click(); generateSample(); });
  document.getElementById('ml-clear')?.addEventListener('click', () => { points = []; draw(); });

  generateSample();
  return draw;
}

// ============================================================================
// LAB 02: A* & BFS Grid Pathfinding
// ============================================================================

function initPathfinding() {
  const canvas = document.getElementById('pf-canvas');
  const metricsEl = document.getElementById('pf-metrics');
  if (!canvas || !metricsEl) return () => {};

  const ctx = canvas.getContext('2d');
  const COLS = 26;
  const ROWS = 14;
  const CELL = canvas.width / COLS;
  const START = { c: 2, r: 7 };
  const GOAL = { c: 23, r: 7 };

  let algo = 'astar';
  let walls = new Set();
  let visitedOrder = [];
  let path = [];
  let animTimer = null;
  let drawing = false;
  let drawVal = true;

  const key = (c, r) => `${c},${r}`;

  function draw(visitedShown = visitedOrder.length, pathShown = path.length) {
    const cs = getComputedStyle(document.documentElement);
    const bg = cs.getPropertyValue('--field-bg').trim() || '#0e0e14';
    const grid = cs.getPropertyValue('--border-subtle').trim() || '#292e42';
    const wallCol = cs.getPropertyValue('--border-strong').trim() || '#414868';
    const brand = cs.getPropertyValue('--brand').trim() || '#9ece6a';
    const accent = cs.getPropertyValue('--accent-2').trim() || '#7aa2f7';
    const text = cs.getPropertyValue('--text').trim() || '#c0caf5';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Visited cells
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.28;
    for (let i = 0; i < visitedShown; i++) {
      const [c, r] = visitedOrder[i];
      ctx.fillRect(c * CELL + 1, r * CELL + 1, CELL - 2, CELL - 2);
    }
    ctx.globalAlpha = 1;

    // Shortest path
    ctx.fillStyle = brand;
    for (let i = 0; i < pathShown; i++) {
      const [c, r] = path[i];
      ctx.fillRect(c * CELL + 4, r * CELL + 4, CELL - 8, CELL - 8);
    }

    // Walls
    ctx.fillStyle = wallCol;
    walls.forEach((k) => {
      const [c, r] = k.split(',').map(Number);
      ctx.fillRect(c * CELL + 2, r * CELL + 2, CELL - 4, CELL - 4);
    });

    // Grid lines
    ctx.strokeStyle = grid;
    ctx.lineWidth = 1;
    for (let c = 0; c <= COLS; c++) {
      ctx.beginPath(); ctx.moveTo(c * CELL, 0); ctx.lineTo(c * CELL, canvas.height); ctx.stroke();
    }
    for (let r = 0; r <= ROWS; r++) {
      ctx.beginPath(); ctx.moveTo(0, r * CELL); ctx.lineTo(canvas.width, r * CELL); ctx.stroke();
    }

    // Start & Goal markers
    ctx.font = 'bold 14px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = brand;
    ctx.fillRect(START.c * CELL + 2, START.r * CELL + 2, CELL - 4, CELL - 4);
    ctx.fillStyle = '#0c0e10';
    ctx.fillText('S', START.c * CELL + CELL / 2, START.r * CELL + CELL / 2 + 1);

    ctx.fillStyle = '#f7768e';
    ctx.fillRect(GOAL.c * CELL + 2, GOAL.r * CELL + 2, CELL - 4, CELL - 4);
    ctx.fillStyle = '#0c0e10';
    ctx.fillText('G', GOAL.c * CELL + CELL / 2, GOAL.r * CELL + CELL / 2 + 1);
    ctx.fillStyle = text;
  }

  function runSearch() {
    clearInterval(animTimer);
    visitedOrder = [];
    path = [];

    const startK = key(START.c, START.r);
    const goalK = key(GOAL.c, GOAL.r);
    const cameFrom = new Map();
    const gScore = new Map([[startK, 0]]);
    const open = [{ c: START.c, r: START.r, f: 0 }];
    const closed = new Set();

    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    let found = false;

    while (open.length) {
      if (algo === 'astar') open.sort((a, b) => a.f - b.f);
      const cur = open.shift();
      const ck = key(cur.c, cur.r);
      if (closed.has(ck)) continue;
      closed.add(ck);
      visitedOrder.push([cur.c, cur.r]);

      if (ck === goalK) {
        found = true;
        break;
      }

      for (const [dc, dr] of dirs) {
        const nc = cur.c + dc;
        const nr = cur.r + dr;
        if (nc < 0 || nc >= COLS || nr < 0 || nr >= ROWS) continue;
        const nk = key(nc, nr);
        if (walls.has(nk) || closed.has(nk)) continue;
        const tentative = (gScore.get(ck) ?? Infinity) + 1;
        if (tentative < (gScore.get(nk) ?? Infinity)) {
          cameFrom.set(nk, ck);
          gScore.set(nk, tentative);
          const h = algo === 'astar' ? Math.abs(nc - GOAL.c) + Math.abs(nr - GOAL.r) : 0;
          open.push({ c: nc, r: nr, f: tentative + h });
        }
      }
    }

    if (found) {
      let cur = goalK;
      while (cur) {
        path.unshift(cur.split(',').map(Number));
        cur = cameFrom.get(cur);
      }
    }

    const d = shell.getDict();
    let step = 0;
    const total = visitedOrder.length;
    animTimer = setInterval(() => {
      step = Math.min(total, step + Math.max(2, Math.ceil(total / 35)));
      draw(step, step >= total ? path.length : 0);
      if (step >= total) {
        clearInterval(animTimer);
        if (found) shell.sfx.confirm();
        else shell.sfx.error();
      }
    }, 24);

    metricsEl.innerHTML = found
      ? `<span>Algo: <strong class="accent-text">${algo.toUpperCase()}</strong></span><span>${d.pfVisited}: <strong>${visitedOrder.length}</strong></span><span>${d.pfPathLen}: <strong>${path.length - 1}</strong></span>`
      : `<span>Algo: <strong>${algo.toUpperCase()}</strong></span><span style="color:#f7768e"><strong>${d.pfNoPath}</strong></span>`;
  }

  function randomMaze() {
    clearInterval(animTimer);
    walls.clear();
    visitedOrder = [];
    path = [];
    for (let c = 0; c < COLS; c++) {
      for (let r = 0; r < ROWS; r++) {
        if ((c === START.c && r === START.r) || (c === GOAL.c && r === GOAL.r)) continue;
        if (Math.random() < 0.27) walls.add(key(c, r));
      }
    }
    runSearch();
  }

  function cellFromEvent(e) {
    const rect = canvas.getBoundingClientRect();
    const c = Math.floor(((e.clientX - rect.left) / rect.width) * COLS);
    const r = Math.floor(((e.clientY - rect.top) / rect.height) * ROWS);
    if (c < 0 || c >= COLS || r < 0 || r >= ROWS) return null;
    if ((c === START.c && r === START.r) || (c === GOAL.c && r === GOAL.r)) return null;
    return { c, r };
  }

  canvas.addEventListener('pointerdown', (e) => {
    const cell = cellFromEvent(e);
    if (!cell) return;
    drawing = true;
    const k = key(cell.c, cell.r);
    drawVal = !walls.has(k);
    if (drawVal) walls.add(k); else walls.delete(k);
    visitedOrder = []; path = [];
    draw();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    const cell = cellFromEvent(e);
    if (!cell) return;
    const k = key(cell.c, cell.r);
    if (drawVal) walls.add(k); else walls.delete(k);
    draw();
  });
  window.addEventListener('pointerup', () => { drawing = false; });

  document.querySelectorAll('[data-pf-algo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      algo = btn.dataset.pfAlgo;
      document.querySelectorAll('[data-pf-algo]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      runSearch();
    });
  });

  document.getElementById('pf-run')?.addEventListener('click', runSearch);
  document.getElementById('pf-maze')?.addEventListener('click', () => { shell.sfx.click(); randomMaze(); });
  document.getElementById('pf-clear')?.addEventListener('click', () => {
    clearInterval(animTimer);
    walls.clear(); visitedOrder = []; path = [];
    metricsEl.innerHTML = '';
    draw();
  });

  randomMaze();
  return () => draw();
}

const d1 = initMlLab();
const d2 = initPathfinding();
redrawLabs = () => { d1(); d2(); };
