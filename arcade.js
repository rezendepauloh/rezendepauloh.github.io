// ============================================================================
// ~/arcade — Snake 8-bit + Code Typing Test
// ============================================================================

import { createWorkspaceShell } from './shell.js';

let redrawSnakeTheme = null;
let redrawBreakoutTheme = null;
let activeKeyGame = 'snake';

const shell = createWorkspaceShell({
  nav: {
    pageId: 'arcade',
    groupLabel: { pt: 'ARCADE // 8-BIT', en: 'ARCADE // 8-BIT' },
    sections: [
      { id: 'snake', path: 'snake', label: { pt: 'Snake 8-bit', en: '8-bit Snake' } },
      { id: 'typing', path: 'typing', label: { pt: 'Code Typing', en: 'Code Typing' } },
      { id: 'breakout', path: 'breakout', label: { pt: 'Breakout 8-bit', en: '8-bit Breakout' } },
      { id: 'game2048', path: '2048', label: { pt: '2048 Pixel', en: '2048 Pixel' } },
      { id: 'memory', path: 'memory', label: { pt: 'Memory Match', en: 'Memory Match' } }
    ]
  },
  translations: {
    pt: {
      docTitle: 'Arcade 8-bit — Paulo Henrique Rezende | ~/arcade',
      arcBadge: 'INSERT COIN // PLAY',
      arcKicker: 'EASTER EGG // 8-BIT EDITION',
      arcHintSfx: 'Dica: ative SFX: ON no topo para sons chiptune!',
      arcTitlePrefix: 'Arcade',
      arcSubtitle: 'Uma pausa retrô em Canvas puro e JavaScript vanilla: Snake 8-bit, Code Typing Test, Breakout 8-bit, 2048 Pixel e Memory Match — com recordes locais e favoritos.',
      arcSearchLabel: 'Filtrar jogos',
      arcSearchPlaceholder: 'Buscar jogo (ex.: snake, breakout, 2048, memory)...',
      arcFavsOnly: 'Favoritos',
      arcEmpty: 'Nenhum jogo encontrado com esse filtro.',
      snkTitle: 'Snake 8-bit',
      snkSubtitle: 'Use as setas / WASD no teclado ou o direcional abaixo no celular. A cor acompanha o tema Omarchy ativo.',
      snkScore: 'PONTOS',
      snkBest: 'RECORDE',
      snkStart: 'Iniciar / Pausar',
      snkReset: 'Reiniciar',
      snkTip: 'Teclas: ↑ ↓ ← → ou W A S D · Espaço pausa',
      snkGameOver: 'GAME OVER',
      snkPlaying: 'JOGANDO',
      snkPaused: 'PAUSADO',
      typTitle: 'Code Typing Test (WPM)',
      typSubtitle: 'Meça sua velocidade (WPM) e precisão digitando snippets reais de Python, Rust, C# e Bash.',
      typAcc: 'PRECISÃO',
      typBest: 'MELHOR',
      typNext: 'Novo Snippet',
      typInputLabel: 'Digite o código exibido acima',
      typPlaceholder: 'Comece a digitar o código acima...',
      typFinished: (wpm, acc) => `✓ Concluído! ${wpm} WPM com ${acc}% de precisão.`,
      brkTitle: 'Breakout 8-bit',
      brkSubtitle: 'Quebre todos os blocos neon! Mova a barra com o mouse/toque sobre o tabuleiro ou com as teclas ← → / A D.',
      brkLives: 'VIDAS',
      brkWin: 'VITÓRIA!',
      g2048Title: '2048 Pixel',
      g2048Subtitle: 'Combine blocos iguais até chegar em 2048! Clique no tabuleiro para usar as setas/WASD ou use o direcional ao lado.',
      g2048Tip: 'Clique no grid e use ↑ ↓ ← → ou deslize no celular',
      memTitle: 'Memory Match (Dev Icons)',
      memSubtitle: 'Encontre todos os 8 pares de ícones dev com o menor número de jogadas possível.',
      memMoves: 'JOGADAS',
      memPairs: 'PARES',
      memNew: 'Novo Jogo',
      memWon: (m) => `✓ Todos os 8 pares encontrados em ${m} jogadas!`
    },
    en: {
      docTitle: '8-bit Arcade — Paulo Henrique Rezende | ~/arcade',
      arcBadge: 'INSERT COIN // PLAY',
      arcKicker: 'EASTER EGG // 8-BIT EDITION',
      arcHintSfx: 'Tip: enable SFX: ON in the top bar for chiptune sounds!',
      arcTitlePrefix: 'Arcade',
      arcSubtitle: 'A retro break built in pure Canvas and vanilla JS: 8-bit Snake, Code Typing Test, 8-bit Breakout, 2048 Pixel, and Memory Match — with local high scores & favorites.',
      arcSearchLabel: 'Filter games',
      arcSearchPlaceholder: 'Search game (e.g., snake, breakout, 2048, memory)...',
      arcFavsOnly: 'Favorites',
      arcEmpty: 'No games match that filter.',
      snkTitle: '8-bit Snake',
      snkSubtitle: 'Use Arrow / WASD keys on desktop or the touch D-pad on mobile. Colors adapt live to your Omarchy theme.',
      snkScore: 'SCORE',
      snkBest: 'BEST',
      snkStart: 'Start / Pause',
      snkReset: 'Restart',
      snkTip: 'Keys: ↑ ↓ ← → or W A S D · Space pauses',
      snkGameOver: 'GAME OVER',
      snkPlaying: 'PLAYING',
      snkPaused: 'PAUSED',
      typTitle: 'Code Typing Test (WPM)',
      typSubtitle: 'Measure your typing speed (WPM) and accuracy on real Python, Rust, C#, and Bash snippets.',
      typAcc: 'ACCURACY',
      typBest: 'BEST',
      typNext: 'New Snippet',
      typInputLabel: 'Type the code shown above',
      typPlaceholder: 'Start typing the snippet above...',
      typFinished: (wpm, acc) => `✓ Done! ${wpm} WPM with ${acc}% accuracy.`,
      brkTitle: '8-bit Breakout',
      brkSubtitle: 'Smash all neon bricks! Move the paddle with mouse/touch on the board or ← → / A D keys.',
      brkLives: 'LIVES',
      brkWin: 'YOU WIN!',
      g2048Title: '2048 Pixel',
      g2048Subtitle: 'Merge matching tiles to reach 2048! Click the board to use Arrow/WASD keys or tap the D-pad.',
      g2048Tip: 'Click board & press ↑ ↓ ← → or swipe on mobile',
      memTitle: 'Memory Match (Dev Icons)',
      memSubtitle: 'Find all 8 developer icon pairs in as few moves as possible.',
      memMoves: 'MOVES',
      memPairs: 'PAIRS',
      memNew: 'New Game',
      memWon: (m) => `✓ All 8 pairs matched in ${m} moves!`
    }
  },
  onThemeChange: () => {
    if (typeof redrawSnakeTheme === 'function') redrawSnakeTheme();
    if (typeof redrawBreakoutTheme === 'function') redrawBreakoutTheme();
  }
});

// ============================================================================
// Arcade Search & Favorites (persisted in localStorage)
// ============================================================================

function initArcadeFavorites() {
  const FAV_KEY = 'phr-arcade-favs';
  const searchInput = document.getElementById('arcade-search');
  const favFilterBtn = document.getElementById('arcade-fav-filter');
  const favCountEl = document.getElementById('arcade-fav-count');
  const emptyEl = document.getElementById('arcade-empty');
  const sections = [...document.querySelectorAll('.arcade-game-section')];
  const favBtns = [...document.querySelectorAll('[data-fav-game]')];

  let favs = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
    if (Array.isArray(saved)) favs = new Set(saved);
  } catch (_) {}

  let onlyFavs = false;

  function saveFavs() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify([...favs])); } catch (_) {}
  }

  function applyFilter() {
    const q = (searchInput?.value || '').trim().toLowerCase();
    let visibleCount = 0;

    favBtns.forEach((btn) => {
      const isFav = favs.has(btn.dataset.favGame);
      btn.setAttribute('aria-pressed', String(isFav));
      btn.textContent = isFav ? '★' : '☆';
    });

    if (favCountEl) favCountEl.textContent = String(favs.size);
    if (favFilterBtn) favFilterBtn.setAttribute('aria-pressed', String(onlyFavs));

    sections.forEach((sec) => {
      const id = sec.dataset.gameId;
      const hay = `${sec.textContent} ${sec.dataset.gameTags || ''}`.toLowerCase();
      const show = (!onlyFavs || favs.has(id)) && (!q || hay.includes(q));
      sec.hidden = !show;
      if (show) visibleCount++;
    });

    if (emptyEl) emptyEl.hidden = visibleCount > 0;
  }

  favBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.favGame;
      if (favs.has(id)) favs.delete(id);
      else favs.add(id);
      shell.sfx.click();
      saveFavs();
      applyFilter();
    });
  });

  favFilterBtn?.addEventListener('click', () => {
    onlyFavs = !onlyFavs;
    shell.sfx.click();
    applyFilter();
  });

  searchInput?.addEventListener('input', applyFilter);
  applyFilter();
}

// ============================================================================
// GAME 01: Snake 8-bit
// ============================================================================

function initSnake() {
  const canvas = document.getElementById('snake-canvas');
  const scoreEl = document.getElementById('snk-score');
  const bestEl = document.getElementById('snk-best');
  const statusEl = document.getElementById('snk-status');
  const startBtn = document.getElementById('snk-start');
  const resetBtn = document.getElementById('snk-reset');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const GRID = 20;
  const CELL = canvas.width / GRID;
  const BEST_KEY = 'phr-snake-hi';

  let snake = [];
  let dir = { x: 1, y: 0 };
  let nextDir = { x: 1, y: 0 };
  let food = { x: 14, y: 10 };
  let score = 0;
  let best = Number(localStorage.getItem(BEST_KEY) || 0) || 0;
  let timer = null;
  let state = 'ready'; // ready | playing | paused | over

  bestEl.textContent = String(best);

  function palette() {
    const cs = getComputedStyle(document.documentElement);
    return {
      bg: cs.getPropertyValue('--field-bg').trim() || '#0e0e14',
      grid: cs.getPropertyValue('--border-subtle').trim() || '#292e42',
      brand: cs.getPropertyValue('--brand').trim() || '#9ece6a',
      accent: cs.getPropertyValue('--accent-2').trim() || '#7aa2f7',
      text: cs.getPropertyValue('--text').trim() || '#c0caf5'
    };
  }

  function placeFood() {
    let pt;
    do {
      pt = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) };
    } while (snake.some((s) => s.x === pt.x && s.y === pt.y));
    food = pt;
  }

  function draw() {
    const pal = palette();
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle pixel grid
    ctx.fillStyle = pal.grid;
    for (let x = 0; x < GRID; x++) {
      for (let y = 0; y < GRID; y++) {
        ctx.fillRect(x * CELL + CELL / 2 - 1, y * CELL + CELL / 2 - 1, 2, 2);
      }
    }

    // Food (pixel square with inner highlight)
    ctx.fillStyle = pal.accent;
    ctx.fillRect(food.x * CELL + 3, food.y * CELL + 3, CELL - 6, CELL - 6);
    ctx.fillStyle = pal.text;
    ctx.fillRect(food.x * CELL + 6, food.y * CELL + 6, 4, 4);

    // Snake
    snake.forEach((seg, idx) => {
      ctx.fillStyle = idx === 0 ? pal.brand : pal.brand;
      ctx.globalAlpha = idx === 0 ? 1 : Math.max(0.45, 0.92 - idx * 0.015);
      ctx.fillRect(seg.x * CELL + 2, seg.y * CELL + 2, CELL - 4, CELL - 4);
    });
    ctx.globalAlpha = 1;
  }

  function reset() {
    clearInterval(timer);
    timer = null;
    snake = [{ x: 6, y: 10 }, { x: 5, y: 10 }, { x: 4, y: 10 }];
    dir = { x: 1, y: 0 };
    nextDir = { x: 1, y: 0 };
    score = 0;
    state = 'ready';
    scoreEl.textContent = '0';
    statusEl.textContent = 'READY';
    placeFood();
    draw();
  }

  function scheduleLoop() {
    clearInterval(timer);
    const speed = Math.max(68, 140 - score * 2);
    timer = setInterval(step, speed);
  }

  function step() {
    dir = nextDir;
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

    const hitWall = head.x < 0 || head.x >= GRID || head.y < 0 || head.y >= GRID;
    const hitSelf = snake.some((s) => s.x === head.x && s.y === head.y);
    if (hitWall || hitSelf) {
      clearInterval(timer);
      timer = null;
      state = 'over';
      statusEl.textContent = shell.getDict().snkGameOver;
      shell.sfx.error();
      draw();
      return;
    }

    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
      score++;
      scoreEl.textContent = String(score);
      if (score > best) {
        best = score;
        bestEl.textContent = String(best);
        try { localStorage.setItem(BEST_KEY, String(best)); } catch (_) {}
      }
      shell.sfx.confirm();
      placeFood();
      scheduleLoop();
    } else {
      snake.pop();
    }
    draw();
  }

  function togglePlay() {
    if (state === 'over') reset();
    if (state === 'playing') {
      clearInterval(timer);
      timer = null;
      state = 'paused';
      statusEl.textContent = shell.getDict().snkPaused;
    } else {
      state = 'playing';
      statusEl.textContent = shell.getDict().snkPlaying;
      shell.sfx.click();
      scheduleLoop();
    }
  }

  function setDirection(name) {
    const map = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } };
    const want = map[name];
    if (!want) return;
    if (want.x === -dir.x && want.y === -dir.y) return;
    nextDir = want;
    if (state === 'ready') togglePlay();
  }

  startBtn?.addEventListener('click', () => { activeKeyGame = 'snake'; togglePlay(); });
  resetBtn?.addEventListener('click', () => { activeKeyGame = 'snake'; shell.sfx.click(); reset(); });
  canvas.addEventListener('pointerdown', () => { activeKeyGame = 'snake'; });
  document.querySelectorAll('[data-dir]').forEach((b) => {
    b.addEventListener('click', () => { activeKeyGame = 'snake'; setDirection(b.dataset.dir); });
  });

  document.addEventListener('keydown', (e) => {
    if (activeKeyGame !== 'snake') return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const keyMap = {
      ArrowUp: 'up', w: 'up', W: 'up',
      ArrowDown: 'down', s: 'down', S: 'down',
      ArrowLeft: 'left', a: 'left', A: 'left',
      ArrowRight: 'right', d: 'right', D: 'right'
    };
    if (keyMap[e.key]) {
      e.preventDefault();
      setDirection(keyMap[e.key]);
    } else if (e.key === ' ' && state !== 'ready') {
      e.preventDefault();
      togglePlay();
    }
  });

  redrawSnakeTheme = draw;
  reset();
}

// ============================================================================
// GAME 02: Code Typing Test
// ============================================================================

const SNIPPETS = {
  python: [
    'def normalize_tickets(rows): return [r.strip().lower() for r in rows if r]',
    'import hashlib; digest = hashlib.sha256(b"omarchy-8bit").hexdigest()[:16]',
    'active = {u["name"]: u["role"] for u in users if u.get("enabled", True)}'
  ],
  rust: [
    'fn fib(n: u32) -> u64 { (0..n).fold((0, 1), |(a, b), _| (b, a + b)).0 }',
    'let ips: Vec<&str> = raw.lines().map(str::trim).filter(|s| !s.is_empty()).collect();',
    'match fs::read_to_string("config.toml") { Ok(s) => println!("{s}"), Err(e) => eprintln!("{e}") }'
  ],
  csharp: [
    'var ready = machines.Where(m => m.Online && m.Os == "Win11").OrderBy(m => m.Host).ToList();',
    'public record DeployResult(string Host, bool Ok, TimeSpan Elapsed);',
    'await using var conn = new NpgsqlConnection(connStr); await conn.OpenAsync();'
  ],
  bash: [
    'docker ps --format "table {{.Names}}\\t{{.Status}}" | grep -i healthy',
    'find /var/log -type f -name "*.log" -mtime +7 -print0 | xargs -0 gzip -9',
    'git log --oneline -n 10 --decorate --graph --all'
  ]
};

function initCodeTyping() {
  const langSel = document.getElementById('typ-lang');
  const nextBtn = document.getElementById('typ-next');
  const displayEl = document.getElementById('typ-display');
  const inputEl = document.getElementById('typ-input');
  const wpmEl = document.getElementById('typ-wpm');
  const accEl = document.getElementById('typ-acc');
  const bestEl = document.getElementById('typ-best');
  const statusEl = document.getElementById('typ-status');
  if (!displayEl || !inputEl) return;

  const BEST_KEY = 'phr-typing-hi';
  let bestWpm = Number(localStorage.getItem(BEST_KEY) || 0) || 0;
  bestEl.textContent = `${bestWpm} WPM`;

  let snippet = '';
  let snippetIdx = 0;
  let startedAt = null;
  let done = false;

  function loadSnippet(advance = false) {
    const list = SNIPPETS[langSel.value] || SNIPPETS.python;
    if (advance) snippetIdx = (snippetIdx + 1) % list.length;
    else snippetIdx = 0;
    snippet = list[snippetIdx];
    inputEl.value = '';
    startedAt = null;
    done = false;
    wpmEl.textContent = '0';
    accEl.textContent = '100%';
    statusEl.textContent = '';
    renderChars('');
  }

  function renderChars(typed) {
    let html = '';
    for (let i = 0; i < snippet.length; i++) {
      const ch = snippet[i].replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      if (i < typed.length) {
        const cls = typed[i] === snippet[i] ? 'typ-ok' : 'typ-err';
        html += `<span class="${cls}">${ch}</span>`;
      } else if (i === typed.length) {
        html += `<span class="typ-cur">${ch}</span>`;
      } else {
        html += `<span>${ch}</span>`;
      }
    }
    displayEl.innerHTML = html;
  }

  inputEl.addEventListener('input', () => {
    if (done) return;
    const typed = inputEl.value;
    if (!startedAt && typed.length > 0) startedAt = performance.now();

    let correct = 0;
    for (let i = 0; i < typed.length && i < snippet.length; i++) {
      if (typed[i] === snippet[i]) correct++;
    }
    const acc = typed.length ? Math.round((correct / typed.length) * 100) : 100;
    const mins = startedAt ? Math.max((performance.now() - startedAt) / 60000, 1 / 600) : 1;
    const wpm = startedAt ? Math.round((correct / 5) / mins) : 0;

    wpmEl.textContent = String(wpm);
    accEl.textContent = `${acc}%`;
    renderChars(typed);

    if (typed.length >= snippet.length) {
      done = true;
      if (wpm > bestWpm && acc >= 80) {
        bestWpm = wpm;
        bestEl.textContent = `${bestWpm} WPM`;
        try { localStorage.setItem(BEST_KEY, String(bestWpm)); } catch (_) {}
      }
      shell.sfx.confirm();
      statusEl.textContent = shell.getDict().typFinished(wpm, acc);
    }
  });

  langSel.addEventListener('change', () => loadSnippet(false));
  nextBtn.addEventListener('click', () => { shell.sfx.click(); loadSnippet(true); inputEl.focus(); });
  loadSnippet(false);
}

// ============================================================================
// GAME 03: Breakout 8-bit
// ============================================================================

function initBreakout() {
  const canvas = document.getElementById('breakout-canvas');
  const scoreEl = document.getElementById('brk-score');
  const livesEl = document.getElementById('brk-lives');
  const bestEl = document.getElementById('brk-best');
  const statusEl = document.getElementById('brk-status');
  const startBtn = document.getElementById('brk-start');
  const resetBtn = document.getElementById('brk-reset');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const BEST_KEY = 'phr-breakout-hi';
  let best = Number(localStorage.getItem(BEST_KEY) || 0) || 0;
  bestEl.textContent = String(best);

  const COLS = 9;
  const ROWS = 5;
  const BRICK_PAD = 6;
  const BRICK_W = (W - BRICK_PAD * (COLS + 1)) / COLS;
  const BRICK_H = 18;
  const PADDLE_W = 86;
  const PADDLE_H = 12;

  let bricks = [];
  let paddleX = (W - PADDLE_W) / 2;
  let ball = { x: W / 2, y: H - 44, vx: 3.1, vy: -3.4, r: 6 };
  let score = 0;
  let lives = 3;
  let state = 'ready'; // ready | playing | paused | over | win
  let rafId = null;
  let keys = { left: false, right: false };

  function pal() {
    const cs = getComputedStyle(document.documentElement);
    return {
      bg: cs.getPropertyValue('--field-bg').trim() || '#0e0e14',
      brand: cs.getPropertyValue('--brand').trim() || '#9ece6a',
      accent: cs.getPropertyValue('--accent-2').trim() || '#7aa2f7',
      text: cs.getPropertyValue('--text').trim() || '#c0caf5',
      muted: cs.getPropertyValue('--border-strong').trim() || '#414868'
    };
  }

  function buildBricks() {
    bricks = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        bricks.push({
          x: BRICK_PAD + c * (BRICK_W + BRICK_PAD),
          y: 34 + r * (BRICK_H + BRICK_PAD),
          row: r,
          alive: true
        });
      }
    }
  }

  function resetBall() {
    ball = { x: paddleX + PADDLE_W / 2, y: H - 44, vx: (Math.random() > 0.5 ? 1 : -1) * 3.1, vy: -3.5, r: 6 };
  }

  function draw() {
    const p = pal();
    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, W, H);

    // Bricks
    bricks.forEach((b) => {
      if (!b.alive) return;
      ctx.fillStyle = b.row % 2 === 0 ? p.brand : p.accent;
      ctx.globalAlpha = 1 - b.row * 0.11;
      ctx.fillRect(b.x, b.y, BRICK_W, BRICK_H);
      ctx.globalAlpha = 1;
      ctx.fillStyle = p.text;
      ctx.fillRect(b.x + 2, b.y + 2, BRICK_W - 4, 2);
    });

    // Paddle
    ctx.fillStyle = p.brand;
    ctx.fillRect(paddleX, H - 26, PADDLE_W, PADDLE_H);
    ctx.fillStyle = p.text;
    ctx.fillRect(paddleX + 4, H - 24, PADDLE_W - 8, 3);

    // Ball (pixel square)
    ctx.fillStyle = p.text;
    ctx.fillRect(ball.x - ball.r, ball.y - ball.r, ball.r * 2, ball.r * 2);
  }

  function reset() {
    cancelAnimationFrame(rafId);
    rafId = null;
    score = 0;
    lives = 3;
    state = 'ready';
    paddleX = (W - PADDLE_W) / 2;
    buildBricks();
    resetBall();
    scoreEl.textContent = '0';
    livesEl.textContent = '3';
    statusEl.textContent = 'READY';
    draw();
  }

  function loop() {
    if (state !== 'playing') return;
    rafId = requestAnimationFrame(loop);

    if (keys.left) paddleX = Math.max(4, paddleX - 6.5);
    if (keys.right) paddleX = Math.min(W - PADDLE_W - 4, paddleX + 6.5);

    ball.x += ball.vx;
    ball.y += ball.vy;

    if (ball.x - ball.r < 0) { ball.x = ball.r; ball.vx *= -1; shell.sfx.click(); }
    if (ball.x + ball.r > W) { ball.x = W - ball.r; ball.vx *= -1; shell.sfx.click(); }
    if (ball.y - ball.r < 0) { ball.y = ball.r; ball.vy *= -1; shell.sfx.click(); }

    // Paddle bounce
    if (
      ball.vy > 0 &&
      ball.y + ball.r >= H - 26 &&
      ball.y - ball.r <= H - 14 &&
      ball.x >= paddleX - 4 &&
      ball.x <= paddleX + PADDLE_W + 4
    ) {
      const hit = (ball.x - (paddleX + PADDLE_W / 2)) / (PADDLE_W / 2);
      ball.vx = hit * 4.8;
      ball.vy = -Math.min(5.6, Math.abs(ball.vy) * 1.02 + 0.05);
      ball.y = H - 26 - ball.r;
      shell.sfx.click();
    }

    // Brick collision
    for (const b of bricks) {
      if (!b.alive) continue;
      if (ball.x + ball.r > b.x && ball.x - ball.r < b.x + BRICK_W && ball.y + ball.r > b.y && ball.y - ball.r < b.y + BRICK_H) {
        b.alive = false;
        ball.vy *= -1;
        score += 10;
        scoreEl.textContent = String(score);
        if (score > best) {
          best = score;
          bestEl.textContent = String(best);
          try { localStorage.setItem(BEST_KEY, String(best)); } catch (_) {}
        }
        shell.sfx.confirm();
        break;
      }
    }

    if (bricks.every((b) => !b.alive)) {
      state = 'win';
      statusEl.textContent = shell.getDict().brkWin;
      shell.sfx.confirm();
      draw();
      return;
    }

    if (ball.y > H + 12) {
      lives--;
      livesEl.textContent = String(lives);
      shell.sfx.error();
      if (lives <= 0) {
        state = 'over';
        statusEl.textContent = shell.getDict().snkGameOver;
      } else {
        resetBall();
      }
    }
    draw();
  }

  function togglePlay() {
    activeKeyGame = 'breakout';
    if (state === 'over' || state === 'win') reset();
    if (state === 'playing') {
      state = 'paused';
      cancelAnimationFrame(rafId);
      statusEl.textContent = shell.getDict().snkPaused;
    } else {
      state = 'playing';
      statusEl.textContent = shell.getDict().snkPlaying;
      shell.sfx.click();
      rafId = requestAnimationFrame(loop);
    }
  }

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    paddleX = Math.max(4, Math.min(W - PADDLE_W - 4, x - PADDLE_W / 2));
    if (state === 'ready') { ball.x = paddleX + PADDLE_W / 2; draw(); }
  });
  canvas.addEventListener('pointerdown', () => {
    activeKeyGame = 'breakout';
    if (state === 'ready') togglePlay();
  });

  document.addEventListener('keydown', (e) => {
    if (activeKeyGame !== 'breakout') return;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); keys.left = true; }
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); keys.right = true; }
  });
  document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
  });

  startBtn?.addEventListener('click', togglePlay);
  resetBtn?.addEventListener('click', () => { activeKeyGame = 'breakout'; shell.sfx.click(); reset(); });

  redrawBreakoutTheme = draw;
  reset();
}

// ============================================================================
// GAME 04: 2048 Pixel
// ============================================================================

function init2048() {
  const boardEl = document.getElementById('g2048-board');
  const scoreEl = document.getElementById('g2048-score');
  const bestEl = document.getElementById('g2048-best');
  const statusEl = document.getElementById('g2048-status');
  const resetBtn = document.getElementById('g2048-reset');
  if (!boardEl) return;

  const BEST_KEY = 'phr-2048-hi';
  let best = Number(localStorage.getItem(BEST_KEY) || 0) || 0;
  bestEl.textContent = String(best);

  let grid = [];
  let score = 0;

  function spawn() {
    const empty = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (grid[r][c] === 0) empty.push([r, c]);
      }
    }
    if (!empty.length) return;
    const [r, c] = empty[Math.floor(Math.random() * empty.length)];
    grid[r][c] = Math.random() < 0.9 ? 2 : 4;
  }

  function render() {
    boardEl.innerHTML = grid.flat().map((v) => `<div class="g2048-tile" data-val="${v}">${v || ''}</div>`).join('');
    scoreEl.textContent = String(score);
    if (score > best) {
      best = score;
      bestEl.textContent = String(best);
      try { localStorage.setItem(BEST_KEY, String(best)); } catch (_) {}
    }
  }

  function slideLine(line) {
    const arr = line.filter((v) => v !== 0);
    let gained = 0;
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i] === arr[i + 1]) {
        arr[i] *= 2;
        gained += arr[i];
        arr.splice(i + 1, 1);
      }
    }
    while (arr.length < 4) arr.push(0);
    return { arr, gained };
  }

  function canMove() {
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (grid[r][c] === 0) return true;
        if (c < 3 && grid[r][c] === grid[r][c + 1]) return true;
        if (r < 3 && grid[r][c] === grid[r + 1][c]) return true;
      }
    }
    return false;
  }

  function move(dir) {
    activeKeyGame = 'game2048';
    const prev = JSON.stringify(grid);
    let gainedTotal = 0;

    if (dir === 'left' || dir === 'right') {
      for (let r = 0; r < 4; r++) {
        const line = dir === 'right' ? [...grid[r]].reverse() : [...grid[r]];
        const res = slideLine(line);
        gainedTotal += res.gained;
        grid[r] = dir === 'right' ? res.arr.reverse() : res.arr;
      }
    } else {
      for (let c = 0; c < 4; c++) {
        const col = [grid[0][c], grid[1][c], grid[2][c], grid[3][c]];
        const line = dir === 'down' ? [...col].reverse() : col;
        const res = slideLine(line);
        gainedTotal += res.gained;
        const out = dir === 'down' ? res.arr.reverse() : res.arr;
        for (let r = 0; r < 4; r++) grid[r][c] = out[r];
      }
    }

    if (JSON.stringify(grid) !== prev) {
      score += gainedTotal;
      spawn();
      if (gainedTotal > 0) shell.sfx.confirm();
      else shell.sfx.click();
      if (grid.flat().includes(2048)) statusEl.textContent = '2048!';
      else if (!canMove()) { statusEl.textContent = shell.getDict().snkGameOver; shell.sfx.error(); }
      else statusEl.textContent = shell.getDict().snkPlaying;
      render();
    }
  }

  function reset() {
    grid = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
    score = 0;
    statusEl.textContent = 'READY';
    spawn();
    spawn();
    render();
  }

  boardEl.addEventListener('pointerdown', () => { activeKeyGame = 'game2048'; boardEl.focus(); });
  document.querySelectorAll('[data-2048-dir]').forEach((b) => {
    b.addEventListener('click', () => move(b.dataset['2048Dir']));
  });

  // Touch swipe on board
  let touchStart = null;
  boardEl.addEventListener('pointerdown', (e) => { touchStart = { x: e.clientX, y: e.clientY }; });
  boardEl.addEventListener('pointerup', (e) => {
    if (!touchStart) return;
    const dx = e.clientX - touchStart.x;
    const dy = e.clientY - touchStart.y;
    touchStart = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 'right' : 'left');
    else move(dy > 0 ? 'down' : 'up');
  });

  document.addEventListener('keydown', (e) => {
    if (activeKeyGame !== 'game2048') return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const map = { ArrowUp: 'up', w: 'up', W: 'up', ArrowDown: 'down', s: 'down', S: 'down', ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right' };
    if (map[e.key]) {
      e.preventDefault();
      move(map[e.key]);
    }
  });

  resetBtn?.addEventListener('click', () => { activeKeyGame = 'game2048'; shell.sfx.click(); reset(); });
  reset();
}

// ============================================================================
// GAME 05: Memory Match (Dev Icons)
// ============================================================================

function initMemoryMatch() {
  const boardEl = document.getElementById('mem-board');
  const movesEl = document.getElementById('mem-moves');
  const pairsEl = document.getElementById('mem-pairs');
  const bestEl = document.getElementById('mem-best');
  const statusEl = document.getElementById('mem-status');
  const resetBtn = document.getElementById('mem-reset');
  if (!boardEl) return;

  const BEST_KEY = 'phr-memory-hi';
  const ICONS = ['🐧', '🦀', '🐍', '🐳', '⚡', '🔐', '🎮', '🌐'];
  let best = Number(localStorage.getItem(BEST_KEY) || 0) || 0;
  bestEl.textContent = best ? String(best) : '—';

  let cards = [];
  let flipped = [];
  let lock = false;
  let moves = 0;
  let pairs = 0;

  function reset() {
    const deck = [...ICONS, ...ICONS];
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    cards = deck.map((icon, idx) => ({ idx, icon, open: false, matched: false }));
    flipped = [];
    lock = false;
    moves = 0;
    pairs = 0;
    movesEl.textContent = '0';
    pairsEl.textContent = '0/8';
    statusEl.textContent = '';
    render();
  }

  function render() {
    boardEl.innerHTML = cards.map((c) => `
      <button type="button" class="mem-card ${c.open ? 'is-open' : ''} ${c.matched ? 'is-matched' : ''}" data-mem-idx="${c.idx}" ${c.matched ? 'disabled' : ''}>
        ${c.open || c.matched ? c.icon : '?'}
      </button>
    `).join('');
  }

  boardEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mem-idx]');
    if (!btn || lock) return;
    const card = cards[Number(btn.dataset.memIdx)];
    if (!card || card.open || card.matched) return;

    card.open = true;
    flipped.push(card);
    shell.sfx.click();
    render();

    if (flipped.length === 2) {
      moves++;
      movesEl.textContent = String(moves);
      const [a, b] = flipped;
      if (a.icon === b.icon) {
        a.matched = true;
        b.matched = true;
        flipped = [];
        pairs++;
        pairsEl.textContent = `${pairs}/8`;
        shell.sfx.confirm();
        render();
        if (pairs === ICONS.length) {
          if (!best || moves < best) {
            best = moves;
            bestEl.textContent = String(best);
            try { localStorage.setItem(BEST_KEY, String(best)); } catch (_) {}
          }
          statusEl.textContent = shell.getDict().memWon(moves);
        }
      } else {
        lock = true;
        setTimeout(() => {
          a.open = false;
          b.open = false;
          flipped = [];
          lock = false;
          render();
        }, 620);
      }
    }
  });

  resetBtn?.addEventListener('click', () => { shell.sfx.click(); reset(); });
  reset();
}

initArcadeFavorites();
initSnake();
initCodeTyping();
initBreakout();
init2048();
initMemoryMatch();
