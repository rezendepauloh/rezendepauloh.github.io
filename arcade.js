// ============================================================================
// ~/arcade — Snake 8-bit + Code Typing Test
// ============================================================================

import { createWorkspaceShell } from './shell.js';

let redrawSnakeTheme = null;

const shell = createWorkspaceShell({
  nav: {
    pageId: 'arcade',
    groupLabel: { pt: 'ARCADE // 8-BIT', en: 'ARCADE // 8-BIT' },
    sections: [
      { id: 'snake', path: 'snake', label: { pt: 'Snake 8-bit', en: '8-bit Snake' } },
      { id: 'typing', path: 'typing', label: { pt: 'Code Typing', en: 'Code Typing' } }
    ]
  },
  translations: {
    pt: {
      docTitle: 'Arcade 8-bit — Paulo Henrique Rezende | ~/arcade',
      arcBadge: 'INSERT COIN // PLAY',
      arcKicker: 'EASTER EGG // 8-BIT EDITION',
      arcHintSfx: 'Dica: ative SFX: ON no topo para sons chiptune!',
      arcTitlePrefix: 'Arcade',
      arcSubtitle: 'Uma pausa retrô em Canvas puro e JavaScript vanilla: clássico Snake 8-bit e teste de velocidade de digitação com código real em Python, Rust, C# e Bash.',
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
      typFinished: (wpm, acc) => `✓ Concluído! ${wpm} WPM com ${acc}% de precisão.`
    },
    en: {
      docTitle: '8-bit Arcade — Paulo Henrique Rezende | ~/arcade',
      arcBadge: 'INSERT COIN // PLAY',
      arcKicker: 'EASTER EGG // 8-BIT EDITION',
      arcHintSfx: 'Tip: enable SFX: ON in the top bar for chiptune sounds!',
      arcTitlePrefix: 'Arcade',
      arcSubtitle: 'A retro break built in pure Canvas and vanilla JS: classic 8-bit Snake and a real-code typing speed test in Python, Rust, C#, and Bash.',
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
      typFinished: (wpm, acc) => `✓ Done! ${wpm} WPM with ${acc}% accuracy.`
    }
  },
  onThemeChange: () => {
    if (typeof redrawSnakeTheme === 'function') redrawSnakeTheme();
  }
});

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

  startBtn?.addEventListener('click', togglePlay);
  resetBtn?.addEventListener('click', () => { shell.sfx.click(); reset(); });
  document.querySelectorAll('[data-dir]').forEach((b) => {
    b.addEventListener('click', () => setDirection(b.dataset.dir));
  });

  document.addEventListener('keydown', (e) => {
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

initSnake();
initCodeTyping();
