// ============================================================================
// Shared Workspace Shell for Secondary Modules (~/arcade, ~/financas, ~/uses, ~/lab)
// ============================================================================

import { sfx, initSfx, registerPwa } from './sfx.js';
import { renderAdaptiveNav, initSectionScrollspy, renderSiteFooter } from './nav.js';

export const THEMES = {
  'tokyo-night': { name: 'Tokyo Night', scheme: 'dark', metaColor: '#1a1b26' },
  hackerman: { name: 'Hackerman', scheme: 'dark', metaColor: '#0b0c16' },
  catppuccin: { name: 'Catppuccin Mocha', scheme: 'dark', metaColor: '#1e1e2e' },
  everforest: { name: 'Everforest', scheme: 'dark', metaColor: '#2d353b' },
  kanagawa: { name: 'Kanagawa', scheme: 'dark', metaColor: '#1f1f28' },
  'flexoki-light': { name: 'Flexoki Light', scheme: 'light', metaColor: '#fffcf0' }
};

export const BASE_TRANSLATIONS = {
  pt: {
    skipToContent: 'Pular para o conteúdo principal',
    openMenuLabel: 'Abrir menu de navegação',
    closeMenuLabel: 'Fechar menu',
    collapseSidebarLabel: 'Recolher menu lateral',
    expandSidebarLabel: 'Expandir menu lateral',
    navDrawerLabel: 'Menu de navegação',
    mobileNavLabel: 'Navegação mobile',
    sidebarAria: 'Painel lateral e navegação',
    toggleLangAria: 'Alternar idioma para inglês',
    openCmdAria: 'Abrir paleta de comandos (Ctrl+K)',
    closeCmdAria: 'Fechar paleta de comandos',
    selectLangAria: 'Selecionar idioma',
    selectThemeAria: 'Selecionar tema de cores',
    sfxToggleAria: 'Ativar ou desativar sons 8-bit',
    cmdTriggerText: 'Menu rápido...',
    langLabel: 'IDIOMA // LANG',
    themeLabel: 'TEMA // OMARCHY',
    wsGroupLabel: 'MÓDULOS // OMARCHY',
    modHome: 'Portfólio',
    modTools: 'Ferramentas',
    modBlog: 'Blog & Notas',
    modArcade: 'Arcade 8-bit',
    modFinance: 'Finanças',
    modUses: 'Meu Setup',
    modLab: 'Lab ML & Algo',
    backPortfolioFull: '← Voltar ao Portfólio',
    footerCopy: 'Paulo Henrique Gonçalves Rezende · Campo Grande, MS',
    backToTop: '↑ Topo',
    cmdDialogTitle: 'Paleta de comandos',
    cmdPlaceholder: 'Ir para módulo, seção ou trocar tema...',
    cmdHintNav: 'navegar',
    cmdHintRun: 'executar',
    cmdHintClose: 'fechar',
    cmdEmpty: 'Nenhum comando encontrado.',
    cmdGroupNav: 'IR PARA',
    cmdGroupTheme: 'TEMA',
    cmdGroupAction: 'AÇÃO',
    cmdToggleSidebar: 'Alternar menu lateral (Ctrl+B)',
    cmdToggleSfx: 'Alternar sons 8-bit (SFX)',
    toastCopied: 'Copiado para a área de transferência!',
    toastLangSwitched: 'Idioma alterado para Português (BR)',
    toastThemeSwitched: 'Tema aplicado:',
    announceSidebarCollapsed: 'Menu lateral recolhido',
    announceSidebarExpanded: 'Menu lateral expandido'
  },
  en: {
    skipToContent: 'Skip to main content',
    openMenuLabel: 'Open navigation menu',
    closeMenuLabel: 'Close menu',
    collapseSidebarLabel: 'Collapse sidebar',
    expandSidebarLabel: 'Expand sidebar',
    navDrawerLabel: 'Navigation menu',
    mobileNavLabel: 'Mobile navigation',
    sidebarAria: 'Sidebar and navigation',
    toggleLangAria: 'Switch language to Portuguese',
    openCmdAria: 'Open command palette (Ctrl+K)',
    closeCmdAria: 'Close command palette',
    selectLangAria: 'Select language',
    selectThemeAria: 'Select color theme',
    sfxToggleAria: 'Toggle 8-bit sound effects',
    cmdTriggerText: 'Quick menu...',
    langLabel: 'LANGUAGE // LANG',
    themeLabel: 'THEME // OMARCHY',
    wsGroupLabel: 'MODULES // OMARCHY',
    modHome: 'Portfolio',
    modTools: 'Tools',
    modBlog: 'Blog & Notes',
    modArcade: '8-bit Arcade',
    modFinance: 'Finance',
    modUses: 'My Setup',
    modLab: 'ML & Algo Lab',
    backPortfolioFull: '← Back to Portfolio',
    footerCopy: 'Paulo Henrique Gonçalves Rezende · Campo Grande, MS',
    backToTop: '↑ Top',
    cmdDialogTitle: 'Command palette',
    cmdPlaceholder: 'Jump to module, section, or switch theme...',
    cmdHintNav: 'navigate',
    cmdHintRun: 'run',
    cmdHintClose: 'close',
    cmdEmpty: 'No matching commands.',
    cmdGroupNav: 'JUMP TO',
    cmdGroupTheme: 'THEME',
    cmdGroupAction: 'ACTION',
    cmdToggleSidebar: 'Toggle sidebar (Ctrl+B)',
    cmdToggleSfx: 'Toggle 8-bit sounds (SFX)',
    toastCopied: 'Copied to clipboard!',
    toastLangSwitched: 'Language switched to English (US)',
    toastThemeSwitched: 'Theme applied:',
    announceSidebarCollapsed: 'Sidebar collapsed',
    announceSidebarExpanded: 'Sidebar expanded'
  }
};

export function createWorkspaceShell({
  translations = { pt: {}, en: {} },
  nav = null,
  extraCommands = () => [],
  onLangChange = null,
  onThemeChange = null
} = {}) {
  const merged = {
    pt: { ...BASE_TRANSLATIONS.pt, ...(translations.pt || {}) },
    en: { ...BASE_TRANSLATIONS.en, ...(translations.en || {}) }
  };

  let currentLang = document.documentElement.dataset.lang === 'en' ? 'en' : 'pt';
  let currentTheme = document.documentElement.dataset.theme || 'tokyo-night';
  let sidebarCollapsed = document.documentElement.dataset.sidebar === 'collapsed';
  let toastTimer = null;

  const srAnnouncer = document.getElementById('sr-announcer');
  const toastEl = document.getElementById('toast');
  const waybarThemeLabel = document.getElementById('waybar-theme-label');
  const waybarClock = document.getElementById('waybar-clock');
  const desktopSidebar = document.getElementById('desktop-sidebar');
  const sidebarToggleBtn = document.getElementById('sidebar-toggle');

  function announce(msg) {
    if (!srAnnouncer) return;
    srAnnouncer.textContent = '';
    requestAnimationFrame(() => { srAnnouncer.textContent = msg; });
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    announce(msg);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2600);
  }

  function syncSidebarToggleUi() {
    if (sidebarToggleBtn) {
      const dict = merged[currentLang];
      sidebarToggleBtn.setAttribute('aria-expanded', String(!sidebarCollapsed));
      sidebarToggleBtn.setAttribute(
        'aria-label',
        sidebarCollapsed ? dict.expandSidebarLabel : dict.collapseSidebarLabel
      );
    }
    if (desktopSidebar) desktopSidebar.inert = sidebarCollapsed;
  }

  function applySidebarState(collapsed, { persist = true, notify = false } = {}) {
    sidebarCollapsed = Boolean(collapsed);
    if (sidebarCollapsed) document.documentElement.dataset.sidebar = 'collapsed';
    else delete document.documentElement.dataset.sidebar;
    syncSidebarToggleUi();
    if (persist) {
      try { localStorage.setItem('phr-sidebar', sidebarCollapsed ? 'collapsed' : 'expanded'); } catch (_) {}
    }
    if (notify) {
      const d = merged[currentLang];
      announce(sidebarCollapsed ? d.announceSidebarCollapsed : d.announceSidebarExpanded);
    }
  }

  let closeDrawerFn = null;

  function refreshNav() {
    renderSiteFooter({ pageId: nav?.pageId || '', lang: currentLang });
    if (!nav) return;
    renderAdaptiveNav({
      pageId: nav.pageId,
      lang: currentLang,
      groupLabel: nav.groupLabel,
      sections: nav.sections,
      onDrawerLinkClick: () => { if (typeof closeDrawerFn === 'function') closeDrawerFn(); }
    });
  }

  function applyLanguage(lang, { persist = true, notify = false } = {}) {
    if (!merged[lang]) return;
    currentLang = lang;
    const d = merged[lang];
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    document.documentElement.dataset.lang = lang;
    if (d.docTitle) document.title = d.docTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (d[k] !== undefined) el.innerHTML = d[k];
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const k = el.dataset.i18nAriaLabel;
      if (d[k] !== undefined) el.setAttribute('aria-label', d[k]);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.dataset.i18nPlaceholder;
      if (d[k] !== undefined) el.setAttribute('placeholder', d[k]);
    });
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.setLang === lang));
    });
    document.querySelectorAll('.lang-quick-text').forEach((s) => {
      s.textContent = lang === 'pt' ? 'EN' : 'PT';
    });

    syncSidebarToggleUi();
    refreshNav();
    if (typeof onLangChange === 'function') onLangChange(lang, d);

    if (persist) {
      try { localStorage.setItem('phr-lang', lang); } catch (_) {}
    }
    if (notify) showToast(d.toastLangSwitched);
  }

  function applyTheme(themeId, { persist = true, notify = false } = {}) {
    const t = THEMES[themeId];
    if (!t) return;
    currentTheme = themeId;
    document.documentElement.dataset.theme = themeId;

    const schemeMeta = document.querySelector('meta[name="color-scheme"]');
    if (schemeMeta) schemeMeta.content = t.scheme;
    const colorMeta = document.querySelector('meta[name="theme-color"]');
    if (colorMeta) colorMeta.content = t.metaColor;

    document.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.setTheme === themeId));
    });
    if (waybarThemeLabel) waybarThemeLabel.textContent = `THEME: ${themeId.toUpperCase()}`;

    if (persist) {
      try { localStorage.setItem('phr-theme', themeId); } catch (_) {}
    }
    if (typeof onThemeChange === 'function') onThemeChange(themeId);
    if (notify) {
      showToast(`${merged[currentLang].toastThemeSwitched} ${t.name}`);
      sfx.theme();
    }
  }

  // Controls
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.setLang, { notify: true }));
  });
  document.querySelectorAll('.lang-quick-toggle').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(currentLang === 'pt' ? 'en' : 'pt', { notify: true }));
  });
  document.querySelectorAll('[data-set-theme]').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.setTheme, { notify: true }));
  });

  // Sidebar
  if (sidebarToggleBtn && desktopSidebar) {
    applySidebarState(sidebarCollapsed, { persist: false, notify: false });
    sidebarToggleBtn.addEventListener('click', () => {
      applySidebarState(!sidebarCollapsed, { persist: true, notify: true });
    });
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        if (window.matchMedia('(min-width: 960px)').matches) {
          e.preventDefault();
          applySidebarState(!sidebarCollapsed, { persist: true, notify: true });
        }
      }
    });
  }

  // Drawer
  const drawer = document.getElementById('mobile-drawer');
  const openBtn = document.getElementById('drawer-open');
  const closeBtn = document.getElementById('drawer-close');
  if (drawer && openBtn && closeBtn) {
    const scroller = drawer.querySelector('.drawer-scroller');
    const sheet = drawer.querySelector('.drawer-sheet');
    const openDrawer = async () => {
      if (drawer.open) return;
      drawer.showModal();
      if (!CSS.supports('scroll-initial-target', 'nearest')) {
        scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      }
      scroller.scrollTo({ left: 0, behavior: 'auto' });
    };
    const closeDrawer = () => {
      if (!drawer.open) return;
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
    };
    closeDrawerFn = closeDrawer;
    if (!CSS.supports('animation-timeline: scroll()')) {
      scroller.addEventListener('scroll', () => {
        if (sheet.offsetWidth > 0) {
          const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / sheet.offsetWidth));
          drawer.style.setProperty('--drawer-backdrop', ratio.toFixed(3));
        }
      }, { passive: true });
    }
    const threshold = Math.min(0.05, 1 / Math.max(window.innerWidth, 320));
    const obs = new IntersectionObserver((entries) => {
      const entry = entries.at(-1);
      if (!entry) return;
      if (entry.intersectionRatio < threshold) {
        if (drawer.open) drawer.close();
        openBtn.setAttribute('aria-expanded', 'false');
      }
      if (entry.intersectionRatio >= 0.99) openBtn.setAttribute('aria-expanded', 'true');
    }, { root: drawer, threshold: [threshold, 0.99] });
    obs.observe(sheet);
    openBtn.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', closeDrawer);
    drawer.addEventListener('click', (e) => { if (!sheet.contains(e.target)) closeDrawer(); });
    drawer.addEventListener('cancel', (e) => { if (e.cancelable) { e.preventDefault(); closeDrawer(); } });
    drawer.querySelectorAll('.drawer-nav a').forEach((a) => a.addEventListener('click', closeDrawer));
  }

  // Command Palette
  const cmdDialog = document.getElementById('command-palette');
  const cmdInput = document.getElementById('cmd-input');
  const cmdResults = document.getElementById('cmd-results');
  if (cmdDialog && cmdInput && cmdResults) {
    let activeIdx = 0;
    let currentCmds = [];
    const buildCmds = () => {
      const d = merged[currentLang];
      const items = [
        { label: `~/home · ${d.modHome}`, tag: d.cmdGroupNav, keywords: 'home portfolio inicio', run: () => { window.location.href = './index.html'; } },
        { label: `~/tools · ${d.modTools}`, tag: d.cmdGroupNav, keywords: 'tools ferramentas utilitarios', run: () => { window.location.href = './tools.html'; } },
        { label: `~/blog · ${d.modBlog}`, tag: d.cmdGroupNav, keywords: 'blog artigos notas markdown posts', run: () => { window.location.href = './blog.html'; } },
        { label: `~/arcade · ${d.modArcade}`, tag: d.cmdGroupNav, keywords: 'arcade snake typing game jogo', run: () => { window.location.href = './arcade.html'; } },
        { label: `~/financas · ${d.modFinance}`, tag: d.cmdGroupNav, keywords: 'financas finance juros sac price ipca', run: () => { window.location.href = './finance.html'; } },
        { label: `~/uses · ${d.modUses}`, tag: d.cmdGroupNav, keywords: 'uses setup hardware software dotfiles linux', run: () => { window.location.href = './uses.html'; } },
        { label: `~/lab · ${d.modLab}`, tag: d.cmdGroupNav, keywords: 'lab ml kmeans regressao astar pathfinding', run: () => { window.location.href = './lab.html'; } },
        ...extraCommands(d, currentLang),
        { label: currentLang === 'pt' ? 'Switch to English (EN-US)' : 'Mudar para Português (PT-BR)', tag: d.cmdGroupAction, keywords: 'lang idioma english portugues', run: () => applyLanguage(currentLang === 'pt' ? 'en' : 'pt', { notify: true }) },
        { label: d.cmdToggleSidebar, tag: d.cmdGroupAction, keywords: 'sidebar menu lateral', run: () => applySidebarState(!sidebarCollapsed, { persist: true, notify: true }) },
        { label: d.cmdToggleSfx, tag: d.cmdGroupAction, keywords: 'sfx som sound 8bit', run: () => sfx.toggle() }
      ];
      Object.entries(THEMES).forEach(([id, t]) => {
        items.push({ label: t.name, tag: d.cmdGroupTheme, keywords: `theme tema ${id} ${t.name.toLowerCase()}`, run: () => applyTheme(id, { notify: true }) });
      });
      return items;
    };
    const render = (q = '') => {
      const qq = q.trim().toLowerCase();
      const all = buildCmds();
      currentCmds = qq ? all.filter((c) => `${c.label} ${c.tag} ${c.keywords}`.toLowerCase().includes(qq)) : all;
      activeIdx = 0;
      if (!currentCmds.length) {
        cmdResults.innerHTML = `<li class="cmd-empty">${merged[currentLang].cmdEmpty}</li>`;
        return;
      }
      cmdResults.innerHTML = currentCmds.map((c, i) => `
        <li>
          <button type="button" class="cmd-item-btn" data-cmd-idx="${i}" data-active="${i === 0}">
            <span>${c.label}</span><span class="cmd-item-tag">${c.tag}</span>
          </button>
        </li>
      `).join('');
    };
    const run = (i) => {
      const c = currentCmds[i];
      if (!c) return;
      cmdDialog.close();
      c.run();
    };
    const open = () => {
      if (cmdDialog.open) return;
      cmdInput.value = '';
      render('');
      cmdDialog.showModal();
      sfx.open();
      cmdInput.focus();
    };
    document.querySelectorAll('.open-cmd-btn').forEach((b) => b.addEventListener('click', open));
    cmdInput.addEventListener('input', () => render(cmdInput.value));
    cmdResults.addEventListener('click', (e) => {
      const b = e.target.closest('.cmd-item-btn');
      if (b) run(Number(b.dataset.cmdIdx));
    });
    cmdDialog.addEventListener('click', (e) => { if (e.target === cmdDialog) cmdDialog.close(); });
    cmdInput.addEventListener('keydown', (e) => {
      if (!currentCmds.length) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); activeIdx = (activeIdx + 1) % currentCmds.length; }
      else if (e.key === 'ArrowUp') { e.preventDefault(); activeIdx = (activeIdx - 1 + currentCmds.length) % currentCmds.length; }
      else if (e.key === 'Enter') { e.preventDefault(); run(activeIdx); return; }
      else return;
      cmdResults.querySelectorAll('.cmd-item-btn').forEach((b, i) => {
        b.dataset.active = String(i === activeIdx);
        if (i === activeIdx) b.scrollIntoView({ block: 'nearest' });
      });
    });
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmdDialog.open) cmdDialog.close();
        else open();
      }
    });
  }

  // Clock
  if (waybarClock) {
    const tick = () => {
      const n = new Date();
      waybarClock.textContent = `${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}`;
    };
    tick();
    setInterval(tick, 30000);
  }

  // Storage sync across tabs
  window.addEventListener('storage', (e) => {
    if (e.key === 'phr-theme' && e.newValue && THEMES[e.newValue]) applyTheme(e.newValue, { persist: false, notify: false });
    if (e.key === 'phr-lang' && e.newValue && merged[e.newValue]) applyLanguage(e.newValue, { persist: false, notify: false });
    if (e.key === 'phr-sidebar') applySidebarState(e.newValue === 'collapsed', { persist: false, notify: false });
  });

  applyTheme(currentTheme, { persist: false, notify: false });
  applyLanguage(currentLang, { persist: false, notify: false });
  if (nav && Array.isArray(nav.sections) && nav.sections.length) {
    initSectionScrollspy(nav.sections.map((s) => s.id));
  }
  initSfx();
  registerPwa();

  return {
    getLang: () => currentLang,
    getDict: () => merged[currentLang],
    showToast,
    sfx
  };
}
