// ============================================================================
// Shared Adaptive Sidebar & Mobile Drawer Navigation Component
// Renders: [Current Page Sections] + [Dashed Divider] + [Other Workspace Modules]
// ============================================================================

export const WORKSPACE_MODULES = [
  { id: 'home', href: './index.html', icon: '⌂', path: '~/home', label: { pt: 'Portfólio', en: 'Portfolio' } },
  { id: 'tools', href: './tools.html', icon: '⚙', path: '~/tools', label: { pt: 'Ferramentas', en: 'Tools' } },
  { id: 'blog', href: './blog.html', icon: '✎', path: '~/blog', label: { pt: 'Blog & Notas', en: 'Blog & Notes' } },
  { id: 'arcade', href: './arcade.html', icon: '★', path: '~/arcade', label: { pt: 'Arcade 8-bit', en: '8-bit Arcade' } },
  { id: 'finance', href: './finance.html', icon: '$', path: '~/financas', label: { pt: 'Finanças', en: 'Finance' } },
  { id: 'uses', href: './uses.html', icon: '>', path: '~/uses', label: { pt: 'Meu Setup', en: 'My Setup' } },
  { id: 'lab', href: './lab.html', icon: '◈', path: '~/lab', label: { pt: 'Lab ML & Algo', en: 'ML & Algo Lab' } }
];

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

    // 3. All other workspace modules
    itemsHtml += WORKSPACE_MODULES
      .filter((m) => m.id !== pageId)
      .map((m) => `<li><a href="${m.href}" class="nav-link"><span class="nav-idx">${m.icon}</span><span class="nav-text">${isEn ? m.label.en : m.label.pt}</span><span class="nav-path">${m.path}</span></a></li>`)
      .join('');
  } else {
    // Module-list mode (e.g. ~/blog)
    itemsHtml = WORKSPACE_MODULES.map((m, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      const isCurrent = m.id === pageId;
      return `<li><a href="${m.href}" class="nav-link${isCurrent ? ' target-current' : ''}"${isCurrent ? ' aria-current="page"' : ''}><span class="nav-idx">${num}</span><span class="nav-text">${isEn ? m.label.en : m.label.pt}</span><span class="nav-path">${m.path}</span></a></li>`;
    }).join('');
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
