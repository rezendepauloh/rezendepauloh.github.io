// ============================================================================
// Optional 8-Bit Chiptune SFX Synthesizer (Web Audio API — OFF by default)
// ============================================================================

const SFX_KEY = 'phr-sfx';

let audioCtx = null;
let sfxEnabled = false;

try {
  sfxEnabled = localStorage.getItem(SFX_KEY) === 'on';
} catch (_) {
  sfxEnabled = false;
}

function getCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration = 0.06, type = 'square', gainPeak = 0.045, delay = 0) {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.01);
}

export const sfx = {
  isEnabled() {
    return sfxEnabled;
  },

  setEnabled(next, { persist = true, playPreview = true } = {}) {
    sfxEnabled = Boolean(next);
    if (persist) {
      try {
        localStorage.setItem(SFX_KEY, sfxEnabled ? 'on' : 'off');
      } catch (_) { /* ignore */ }
    }
    syncSfxButtons();
    if (sfxEnabled && playPreview) {
      this.confirm();
    }
  },

  toggle() {
    this.setEnabled(!sfxEnabled, { persist: true, playPreview: true });
    return sfxEnabled;
  },

  click() {
    playTone(520, 0.045, 'square', 0.032);
  },

  confirm() {
    playTone(587.33, 0.055, 'square', 0.036, 0);
    playTone(880, 0.08, 'square', 0.036, 0.055);
  },

  theme() {
    playTone(440, 0.045, 'triangle', 0.05, 0);
    playTone(659.25, 0.065, 'triangle', 0.05, 0.045);
  },

  open() {
    playTone(392, 0.04, 'square', 0.028, 0);
    playTone(523.25, 0.055, 'square', 0.028, 0.04);
  },

  error() {
    playTone(220, 0.09, 'sawtooth', 0.035, 0);
    playTone(175, 0.11, 'sawtooth', 0.035, 0.08);
  }
};

export function syncSfxButtons() {
  document.querySelectorAll('.sfx-toggle-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(sfxEnabled));
    const labelEl = btn.querySelector('.sfx-state-text');
    if (labelEl) {
      labelEl.textContent = sfxEnabled ? 'SFX: ON' : 'SFX: OFF';
    }
  });
}

export function initSfx() {
  syncSfxButtons();
  document.querySelectorAll('.sfx-toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => sfx.toggle());
  });
  window.addEventListener('storage', (event) => {
    if (event.key === SFX_KEY) {
      sfx.setEnabled(event.newValue === 'on', { persist: false, playPreview: false });
    }
  });
}

export function registerPwa() {
  if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
}
