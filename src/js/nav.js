// ============================================================================
// Shared Adaptive Sidebar & Mobile Drawer Navigation Component
// Renders: [Current Page Sections] + [Dashed Divider] + [Other Workspace Modules]
// ============================================================================

export const WORKSPACE_MODULES = [
  {
    id: 'home', href: './index.html', icon: '⌂', path: '~/home',
    label: { pt: 'Portfólio', en: 'Portfolio' },
    sections: [
      { id: 'home', path: '~/home', label: { pt: 'Início', en: 'Home' } },
      { id: 'about', path: '~/sobre', label: { pt: 'Sobre Mim', en: 'About Me' } },
      { id: 'services', path: '~/servicos', label: { pt: 'Serviços', en: 'Services' } },
      { id: 'projects', path: '~/projetos', label: { pt: 'Projetos', en: 'Projects' } },
      { id: 'stack', path: '~/stack', label: { pt: 'Stack Técnica', en: 'Tech Stack' } },
      { id: 'experience', path: '~/carreira', label: { pt: 'Experiência', en: 'Experience' } },
      { id: 'publications', path: '~/papers', label: { pt: 'Publicações', en: 'Publications' } },
      { id: 'contact', path: '~/contato', label: { pt: 'Contato', en: 'Contact' } }
    ]
  },
  {
    id: 'tools', href: './tools.html', icon: '⚙', path: '~/tools',
    label: { pt: 'Ferramentas', en: 'Tools' },
    sections: [
      { id: 'passgen', path: 'passgen', label: { pt: 'Senhas', en: 'Passwords' } },
      { id: 'imgtool', path: 'imgconv', label: { pt: 'Imagens', en: 'Images' } },
      { id: 'cidr', path: 'cidr', label: { pt: 'Sub-redes', en: 'Subnets' } },
      { id: 'devkit', path: 'devkit', label: { pt: 'Dev Kit', en: 'Dev Kit' } },
      { id: 'hashtool', path: 'hash', label: { pt: 'Hash', en: 'Hash' } },
      { id: 'crypto', path: 'crypto', label: { pt: 'Criptografia', en: 'Encrypt' } },
      { id: 'converter', path: 'convert', label: { pt: 'Conversor', en: 'Converter' } },
      { id: 'datetime', path: 'datetime', label: { pt: 'Data & Hora', en: 'Date & Time' } },
      { id: 'color', path: 'color', label: { pt: 'Cores', en: 'Colors' } },
      { id: 'difftool', path: 'diff', label: { pt: 'Diff', en: 'Diff' } },
      { id: 'regextool', path: 'regex', label: { pt: 'Regex', en: 'Regex' } }
    ]
  },
  { id: 'blog', href: './blog.html', icon: '✎', path: '~/blog', label: { pt: 'Blog & Notas', en: 'Blog & Notes' } },
  {
    id: 'arcade', href: './arcade.html', icon: '★', path: '~/arcade',
    label: { pt: 'Arcade 8-bit', en: '8-bit Arcade' },
    sections: [
      { id: 'snake', path: 'snake', label: { pt: 'Snake 8-bit', en: '8-bit Snake' } },
      { id: 'typing', path: 'typing', label: { pt: 'Code Typing', en: 'Code Typing' } },
      { id: 'breakout', path: 'breakout', label: { pt: 'Breakout 8-bit', en: '8-bit Breakout' } },
      { id: 'game2048', path: '2048', label: { pt: '2048 Pixel', en: '2048 Pixel' } },
      { id: 'memory', path: 'memory', label: { pt: 'Memory Match', en: 'Memory Match' } }
    ]
  },
  {
    id: 'finance', href: './finance.html', icon: '$', path: '~/financas',
    label: { pt: 'Finanças', en: 'Finance' },
    sections: [
      { id: 'compound', path: 'juros', label: { pt: 'Juros Compostos', en: 'Compound Interest' } },
      { id: 'amort', path: 'sac-price', label: { pt: 'SAC vs Price', en: 'SAC vs Price' } },
      { id: 'real-return', path: 'fisher', label: { pt: 'Rentab. Real', en: 'Real Return' } },
      { id: 'cdb-lci', path: 'cdb-lci', label: { pt: 'CDB vs LCI/LCA', en: 'CDB vs LCI/LCA' } },
      { id: 'clt', path: 'clt', label: { pt: 'Salário CLT', en: 'CLT Net Salary' } },
      { id: 'fire', path: 'fire', label: { pt: 'Reserva & FIRE', en: 'Emergency & FIRE' } },
      { id: 'markup', path: 'markup', label: { pt: 'Markup & Equil.', en: 'Markup & B/E' } },
      { id: 'rates', path: 'taxas', label: { pt: 'Conversor Taxas', en: 'Rate Converter' } }
    ]
  },
  {
    id: 'uses', href: './uses.html', icon: '>', path: '~/uses',
    label: { pt: 'Meu Setup', en: 'My Setup' },
    sections: [
      { id: 'uses-3d', path: '3d-rig', label: { pt: 'Setup 3D (WebGL2)', en: '3D Setup (WebGL2)' } },
      { id: 'uses-os', path: 'sys_01', label: { pt: 'Hardware & OS', en: 'Hardware & OS' } },
      { id: 'uses-dev', path: 'dev_02', label: { pt: 'Stack & Código', en: 'Code Stack' } },
      { id: 'uses-ops', path: 'ops_03', label: { pt: 'Periféricos & CLI', en: 'Peripherals & CLI' } },
      { id: 'uses-ui', path: 'ui_04', label: { pt: 'Temas & Fontes', en: 'Themes & UI' } }
    ]
  },
  {
    id: 'lab', href: './lab.html', icon: '◈', path: '~/lab',
    label: { pt: 'Lab ML & Algo', en: 'ML & Algo Lab' },
    sections: [
      { id: 'ml-lab', path: 'ml', label: { pt: 'ML Interativo', en: 'Interactive ML' } },
      { id: 'pathfinding', path: 'astar', label: { pt: 'Pathfinding', en: 'Pathfinding' } }
    ]
  }
];

function renderOtherModuleItem(m, isEn, isCurrent = false) {
  const label = isEn ? m.label.en : m.label.pt;
  if (!Array.isArray(m.sections) || !m.sections.length) {
    return `<li><a href="${m.href}" class="nav-link${isCurrent ? ' target-current' : ''}"${isCurrent ? ' aria-current="page"' : ''}><span class="nav-idx">${m.icon}</span><span class="nav-text">${label}</span><span class="nav-path">${m.path}</span></a></li>`;
  }
  const subLinks = m.sections.map((sec, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const secLabel = typeof sec.label === 'string' ? sec.label : (isEn ? sec.label.en : sec.label.pt);
    return `<li><a href="${m.href}#${sec.id}" class="nav-link nav-sublink"><span class="nav-idx">${num}</span><span class="nav-text">${secLabel}</span></a></li>`;
  }).join('');
  return `
    <li class="nav-group-item">
      <details class="nav-group-details">
        <summary class="nav-link nav-group-summary">
          <span class="nav-idx">${m.icon}</span>
          <span class="nav-text">${label}</span>
          <span class="nav-path">${m.path} <span class="nav-chevron" aria-hidden="true">▸</span></span>
        </summary>
        <ul role="list" class="nav-sublist">
          <li><a href="${m.href}" class="nav-link nav-sublink nav-sublink-all"><span class="nav-idx">↗</span><span class="nav-text">${isEn ? `Open ${label}` : `Abrir ${label}`}</span></a></li>
          ${subLinks}
        </ul>
      </details>
    </li>
  `;
}

export function renderAdaptiveNav({
  pageId,
  lang = 'pt',
  groupLabel = { pt: 'ÍNDICE // WORKSPACE', en: 'INDEX // WORKSPACE' },
  sections = null,
  onDrawerLinkClick = null
}) {
  const navs = document.querySelectorAll('.desktop-nav, .drawer-nav');
  if (!navs.length) return;

  const isEn = lang === 'en';
  const headingText = typeof groupLabel === 'string' ? groupLabel : (isEn ? groupLabel.en : groupLabel.pt);

  let itemsHtml = '';

  if (Array.isArray(sections) && sections.length) {
    // 1. Numbered sections of the current page
    itemsHtml += sections.map((sec, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      const text = typeof sec.label === 'string' ? sec.label : (isEn ? sec.label.en : sec.label.pt);
      return `<li><a href="#${sec.id}" class="nav-link"><span class="nav-idx">${num}</span><span class="nav-text">${text}</span><span class="nav-path">${sec.path}</span></a></li>`;
    }).join('');

    // 2. Dashed divider
    itemsHtml += '<li class="nav-divider" role="separator" aria-hidden="true"></li>';

    // 3. All other workspace modules (with expandable submenus!)
    itemsHtml += WORKSPACE_MODULES
      .filter((m) => m.id !== pageId)
      .map((m) => renderOtherModuleItem(m, isEn, false))
      .join('');
  } else {
    // Module-list mode (e.g. ~/blog): current page highlighted + expandable submenus for all others
    itemsHtml = WORKSPACE_MODULES.map((m) => renderOtherModuleItem(m, isEn, m.id === pageId)).join('');
  }

  navs.forEach((nav) => {
    const labelEl = nav.querySelector('.nav-group-label');
    if (labelEl) labelEl.textContent = headingText;
    const ul = nav.querySelector('.nav-list');
    if (ul) ul.innerHTML = itemsHtml;

    if (nav.classList.contains('drawer-nav') && typeof onDrawerLinkClick === 'function') {
      nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', onDrawerLinkClick));
    }
  });
}

export function initSectionScrollspy(sectionIds = [], waybarPrefix = '') {
  if (!sectionIds.length) return;
  const desktopLinks = document.querySelectorAll('.desktop-nav a[href^="#"]');
  const targets = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
  if (!desktopLinks.length || !targets.length) return;

  const waybarCwd = document.getElementById('waybar-cwd');

  const setActive = (id) => {
    desktopLinks.forEach((link) => {
      const active = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('target-current', active);
      link.setAttribute('aria-current', active ? 'true' : 'false');
    });
    if (waybarCwd && waybarPrefix) {
      waybarCwd.textContent = `paulo@rezendepauloh:${waybarPrefix}/${id}`;
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
  );

  targets.forEach((el) => observer.observe(el));
  setActive(targets[0].id);
}

// ============================================================================
// Shared Site Footer Component (Single Source of Truth across all 7 pages)
// ============================================================================

const BRAZIL_FLAG_SVG = `<svg class="flag-br" viewBox="0 0 21 15" width="18" height="13" role="img" aria-label="Brasil"><rect width="21" height="15" fill="#009c3b"/><polygon points="10.5,1.8 19.2,7.5 10.5,13.2 1.8,7.5" fill="#ffdf00"/><circle cx="10.5" cy="7.5" r="3.4" fill="#002776"/><path d="M7.3,6.7 Q10.5,5.6 13.7,8.1" fill="none" stroke="#ffffff" stroke-width="0.7"/></svg>`;

export function renderSiteFooter({ pageId = '', lang = 'pt' } = {}) {
  const footers = document.querySelectorAll('footer.site-footer');
  if (!footers.length) return;
  const isEn = lang === 'en';
  const isHome = pageId === 'home';
  const actionHref = isHome ? '#hero' : './index.html';
  const actionText = isHome
    ? (isEn ? '↑ Top' : '↑ Topo')
    : (isEn ? '← Back to Portfolio' : '← Voltar ao Portfólio');

  const html = `
    <div class="footer-inner">
      <p class="footer-copy">
        <span class="mono-muted">&gt;_</span>
        <span>Paulo Henrique Gonçalves Rezende · Campo Grande, MS</span>
        ${BRAZIL_FLAG_SVG}
      </p>
      <div class="footer-meta">
        <a href="${actionHref}" class="back-top-link">${actionText}</a>
      </div>
    </div>
  `;

  footers.forEach((footer) => {
    footer.innerHTML = html;
  });
}

// ============================================================================
// Shared Ctrl+K Command Palette Builder (All Modules + All Submenus!)
// ============================================================================

export function buildWorkspacePaletteCommands({
  pageId = '',
  lang = 'pt',
  navTag = 'IR PARA',
  jumpTo = null
} = {}) {
  const isEn = lang === 'en';
  const items = [];
  const scrollLocal = (id) => {
    if (typeof jumpTo === 'function') {
      jumpTo(`#${id}`);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      target.focus({ preventScroll: true });
    }
  };

  // 1. Current page's own sections first (fast local scroll)
  const currentMod = WORKSPACE_MODULES.find((m) => m.id === pageId);
  if (currentMod && Array.isArray(currentMod.sections)) {
    currentMod.sections.forEach((sec, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      const secLabel = isEn ? sec.label.en : sec.label.pt;
      items.push({
        label: `${num} · ${secLabel}`,
        tag: navTag,
        keywords: `${currentMod.id} ${currentMod.path} ${sec.id} ${sec.path} ${sec.label.pt} ${sec.label.en}`.toLowerCase(),
        run: () => scrollLocal(sec.id)
      });
    });
  }

  // 2. All other modules + every submenu item inside them
  WORKSPACE_MODULES.filter((m) => m.id !== pageId).forEach((m) => {
    const modLabel = isEn ? m.label.en : m.label.pt;
    const modKw = `${m.id} ${m.path} ${m.label.pt} ${m.label.en}`.toLowerCase();
    items.push({
      label: `${m.icon} ${modLabel} (${m.path})`,
      tag: navTag,
      keywords: modKw,
      run: () => { window.location.href = m.href; }
    });
    if (Array.isArray(m.sections)) {
      m.sections.forEach((sec) => {
        const secLabel = isEn ? sec.label.en : sec.label.pt;
        items.push({
          label: `${m.icon} ${modLabel} → ${secLabel}`,
          tag: m.path,
          keywords: `${modKw} ${sec.id} ${sec.path} ${sec.label.pt} ${sec.label.en}`.toLowerCase(),
          run: () => { window.location.href = `${m.href}#${sec.id}`; }
        });
      });
    }
  });

  return items;
}
