// ============================================================================
// ~/blog — Markdown Blog Engine (blog/*.md + blog/posts.json)
// ============================================================================

import { createWorkspaceShell } from './shell.js';

let rerenderBlog = null;

const shell = createWorkspaceShell({
  nav: {
    pageId: 'blog',
    groupLabel: { pt: 'MÓDULOS // OMARCHY', en: 'MODULES // OMARCHY' },
    sections: null
  },
  translations: {
    pt: {
      docTitle: 'Blog & Notas Técnicas — Paulo Henrique Rezende | ~/blog',
      blogSideSub: 'Blog & Notas Markdown',
      blogBadge: 'MARKDOWN // DIGITAL GARDEN',
      blogKicker: 'NOTAS TÉCNICAS // BLOG/*.MD',
      blogSubLoc: 'Artigos em Markdown com frontmatter e busca por tags',
      blogTitlePrefix: 'Blog & Notas',
      blogSubtitle: 'Artigos curtos, aprendizados de produção, automação corporativa, Linux Wayland, Rust, Python e finanças aplicadas.',
      blogSearchLabel: 'Buscar artigos',
      blogSearchPlaceholder: 'Buscar por título, tag ou assunto...',
      blogEmpty: 'Nenhum artigo encontrado com esse filtro.',
      blogBackBtn: '← Todos os Artigos',
      blogCopyLink: 'Copiar Link',
      blogAllTags: 'Todos',
      blogReadMore: 'Ler artigo →',
      blogMinRead: (m) => `${m} min de leitura`,
      blogLoadErr: 'Não foi possível carregar os artigos (abra via servidor HTTP local ou GitHub Pages).',
      blogTagsMore: (n) => `+ ver mais (${n})`,
      blogTagsLess: '− mostrar menos',
      blogPagePrev: '← Anterior',
      blogPageNext: 'Próxima →',
      blogPaginationAria: 'Paginação de artigos'
    },
    en: {
      docTitle: 'Blog & Tech Notes — Paulo Henrique Rezende | ~/blog',
      blogSideSub: 'Markdown Blog & Notes',
      blogBadge: 'MARKDOWN // DIGITAL GARDEN',
      blogKicker: 'TECH NOTES // BLOG/*.MD',
      blogSubLoc: 'Markdown articles with frontmatter and tag search',
      blogTitlePrefix: 'Blog & Notes',
      blogSubtitle: 'Short technical articles, production lessons, enterprise automation, Linux Wayland, Rust, Python, and applied finance.',
      blogSearchLabel: 'Search articles',
      blogSearchPlaceholder: 'Search by title, tag, or topic...',
      blogEmpty: 'No articles match that filter.',
      blogBackBtn: '← All Articles',
      blogCopyLink: 'Copy Link',
      blogAllTags: 'All',
      blogReadMore: 'Read article →',
      blogMinRead: (m) => `${m} min read`,
      blogLoadErr: 'Could not load articles (serve via local HTTP server or GitHub Pages).',
      blogTagsMore: (n) => `+ show more (${n})`,
      blogTagsLess: '− show less',
      blogPagePrev: '← Previous',
      blogPageNext: 'Next →',
      blogPaginationAria: 'Article pagination'
    }
  },
  onLangChange: () => { if (typeof rerenderBlog === 'function') rerenderBlog(); }
});

// ============================================================================
// Frontmatter & Safe Markdown Renderer
// ============================================================================

function parseFrontmatter(raw) {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    return { meta: {}, body: normalized };
  }
  const meta = {};
  match[1].split('\n').forEach((line) => {
    const idx = line.indexOf(':');
    if (idx <= 0) return;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    if (val.startsWith('[') && val.endsWith(']')) {
      meta[key] = val.slice(1, -1).split(',').map((t) => t.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    } else {
      meta[key] = val.replace(/^["']|["']$/g, '');
    }
  });
  return { meta, body: match[2].trim() };
}

function splitBilingualBody(body, defaultLang = 'pt') {
  const markerRe = /^<!--\s*lang\s*:\s*(pt|en)\s*-->\s*$/gim;
  const matches = [...body.matchAll(markerRe)];
  if (!matches.length) {
    return { [defaultLang]: body.trim() };
  }
  const sections = {};
  for (let i = 0; i < matches.length; i++) {
    const lang = matches[i][1].toLowerCase();
    const start = matches[i].index + matches[i][0].length;
    const end = i + 1 < matches.length ? matches[i + 1].index : body.length;
    sections[lang] = body.slice(start, end).trim();
  }
  return sections;
}

function getLocalizedPost(post, lang) {
  const hasPt = Boolean(post.bodies.pt);
  const hasEn = Boolean(post.bodies.en);
  const activeLang = post.bodies[lang] ? lang : (hasPt ? 'pt' : 'en');
  const title = activeLang === 'en' ? (post.meta.title_en || post.meta.title || post.slug) : (post.meta.title || post.meta.title_en || post.slug);
  const body = post.bodies[activeLang] || '';
  const summary = activeLang === 'en'
    ? (post.meta.summary_en || post.meta.summary || `${body.slice(0, 140)}...`)
    : (post.meta.summary || post.meta.summary_en || `${body.slice(0, 140)}...`);
  const tags = activeLang === 'en' && Array.isArray(post.meta.tags_en) && post.meta.tags_en.length
    ? post.meta.tags_en
    : (Array.isArray(post.meta.tags) ? post.meta.tags : []);
  const words = body.split(/\s+/).filter(Boolean).length;
  const langBadge = hasPt && hasEn ? 'PT · EN' : (activeLang === 'en' ? 'EN-US' : 'PT-BR');
  return {
    ...post,
    activeLang,
    langBadge,
    title,
    summary,
    tags,
    body,
    readMins: Math.max(1, Math.ceil(words / 200))
  };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderInline(escaped) {
  return escaped
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
      const clean = url.trim();
      if (/^(https?:\/\/|mailto:|#|\/)/i.test(clean)) {
        return `<a href="${clean}" target="_blank" rel="noopener noreferrer">${label}</a>`;
      }
      return label;
    });
}

function renderMarkdown(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let inCode = false;
  let codeLang = '';
  let codeBuf = [];
  let listType = null;

  const closeList = () => {
    if (listType) {
      out.push(`</${listType}>`);
      listType = null;
    }
  };

  for (const raw of lines) {
    if (raw.trim().startsWith('```')) {
      closeList();
      if (!inCode) {
        inCode = true;
        codeLang = raw.trim().slice(3).trim();
        codeBuf = [];
      } else {
        const langBadge = codeLang ? `<span class="blog-code-lang">${escapeHtml(codeLang)}</span>` : '';
        out.push(`<div class="blog-code-wrap">${langBadge}<pre><code>${escapeHtml(codeBuf.join('\n'))}</code></pre></div>`);
        inCode = false;
        codeLang = '';
      }
      continue;
    }
    if (inCode) {
      codeBuf.push(raw);
      continue;
    }

    const trimmed = raw.trim();
    if (!trimmed) { closeList(); continue; }
    if (/^(-{3,}|\*{3,})$/.test(trimmed)) { closeList(); out.push('<hr>'); continue; }

    const h = trimmed.match(/^(#{1,6})\s+(.+)$/);
    if (h) {
      closeList();
      const lvl = Math.min(6, h[1].length + 1); // reserve h1 for page title
      out.push(`<h${lvl}>${renderInline(escapeHtml(h[2]))}</h${lvl}>`);
      continue;
    }

    if (trimmed.startsWith('![')) {
      const img = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (img) {
        closeList();
        const alt = escapeHtml(img[1]);
        const src = img[2].trim();
        if (/^(\.\/|\/|https?:\/\/)/i.test(src)) {
          const cap = alt ? `<figcaption>${alt}</figcaption>` : '';
          out.push(`<figure class="blog-figure"><img src="${escapeHtml(src)}" alt="${alt}" loading="lazy" decoding="async">${cap}</figure>`);
          continue;
        }
      }
    }

    if (trimmed.startsWith('> ')) {
      closeList();
      out.push(`<blockquote><p>${renderInline(escapeHtml(trimmed.slice(2)))}</p></blockquote>`);
      continue;
    }

    const ul = trimmed.match(/^[-*+]\s+(.+)$/);
    if (ul) {
      if (listType !== 'ul') { closeList(); listType = 'ul'; out.push('<ul>'); }
      out.push(`<li>${renderInline(escapeHtml(ul[1]))}</li>`);
      continue;
    }

    const ol = trimmed.match(/^\d+\.\s+(.+)$/);
    if (ol) {
      if (listType !== 'ol') { closeList(); listType = 'ol'; out.push('<ol>'); }
      out.push(`<li>${renderInline(escapeHtml(ol[1]))}</li>`);
      continue;
    }

    closeList();
    out.push(`<p>${renderInline(escapeHtml(trimmed))}</p>`);
  }

  closeList();
  if (inCode) {
    out.push(`<div class="blog-code-wrap"><pre><code>${escapeHtml(codeBuf.join('\n'))}</code></pre></div>`);
  }
  return out.join('\n');
}

// ============================================================================
// Blog App
// ============================================================================

async function initBlog() {
  const searchInput = document.getElementById('blog-search');
  const tagsContainer = document.getElementById('blog-tags');
  const gridEl = document.getElementById('blog-grid');
  const emptyEl = document.getElementById('blog-empty');
  const paginationEl = document.getElementById('blog-pagination');
  const listSection = document.getElementById('blog-list-section');
  const readerSection = document.getElementById('blog-reader-section');
  const waybarPath = document.getElementById('blog-waybar-path');

  const artMeta = document.getElementById('blog-art-meta');
  const artTitle = document.getElementById('blog-art-title');
  const artSummary = document.getElementById('blog-art-summary');
  const artTags = document.getElementById('blog-art-tags');
  const artBody = document.getElementById('blog-art-body');
  const commentsEl = document.getElementById('blog-comments');
  const tocAside = document.getElementById('blog-toc');
  const tocTitle = document.getElementById('blog-toc-title');
  const tocList = document.getElementById('blog-toc-list');

  const MAX_VISIBLE_TAGS = 8;
  const POSTS_PER_PAGE = 9;

  let posts = [];
  let activeTag = 'all';
  let tagsExpanded = false;
  let currentPage = 1;
  let tocObserver = null;

  function slugifyHeading(text) {
    return (text || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-') || 'section';
  }

  function buildBlogToc() {
    if (tocObserver) {
      tocObserver.disconnect();
      tocObserver = null;
    }
    if (!tocAside || !tocList) return;

    const headings = [...artBody.querySelectorAll('h2, h3')];
    if (headings.length < 2) {
      tocList.innerHTML = '';
      tocAside.hidden = true;
      return;
    }

    const isEn = shell.getLang() === 'en';
    if (tocTitle) tocTitle.textContent = isEn ? 'ON THIS PAGE' : 'NESTA PÁGINA';
    tocAside.setAttribute('aria-label', isEn ? 'On this page' : 'Nesta página');

    const used = new Set();
    headings.forEach((h) => {
      if (!h.id) {
        let base = slugifyHeading(h.textContent);
        let id = base;
        let i = 2;
        while (used.has(id) || document.getElementById(id)) id = `${base}-${i++}`;
        h.id = id;
      }
      used.add(h.id);
    });

    tocList.innerHTML = headings.map((h) => {
      const levelClass = h.tagName === 'H3' ? ' toc-h3' : '';
      return `<li><a href="#${escapeHtml(h.id)}" class="blog-toc-link${levelClass}">${escapeHtml(h.textContent.trim())}</a></li>`;
    }).join('');
    tocAside.hidden = false;

    const links = [...tocList.querySelectorAll('.blog-toc-link')];
    const setActive = (id) => {
      links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
    };

    tocList.onclick = (e) => {
      const a = e.target.closest('.blog-toc-link');
      if (!a) return;
      e.preventDefault();
      const id = decodeURIComponent(a.getAttribute('href').slice(1));
      const target = document.getElementById(id);
      if (target) {
        setActive(id);
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    tocObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-18% 0px -70% 0px', threshold: 0 }
    );
    headings.forEach((h) => tocObserver.observe(h));
    setActive(headings[0].id);
  }

  function formatDate(dateStr) {
    if (!dateStr) return '';
    try {
      const [y, m, d] = dateStr.split('-').map(Number);
      const dt = new Date(y, (m || 1) - 1, d || 1);
      return new Intl.DateTimeFormat(shell.getLang() === 'en' ? 'en-US' : 'pt-BR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }).format(dt);
    } catch (_) {
      return dateStr;
    }
  }

  function getLocalizedPosts() {
    const lang = shell.getLang();
    return posts.map((p) => getLocalizedPost(p, lang));
  }

  function renderTags() {
    const localized = getLocalizedPosts();
    const counts = new Map();
    localized.forEach((p) => {
      p.tags.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1));
    });
    if (activeTag !== 'all' && !counts.has(activeTag)) {
      activeTag = 'all';
    }
    const d = shell.getDict();
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    const hasMore = sorted.length > MAX_VISIBLE_TAGS;
    let visible = tagsExpanded || !hasMore ? sorted : sorted.slice(0, MAX_VISIBLE_TAGS);

    // Keep the active tag visible even if it sits outside the top tags
    if (!tagsExpanded && hasMore && activeTag !== 'all' && !visible.some(([t]) => t === activeTag)) {
      const activeEntry = sorted.find(([t]) => t === activeTag);
      if (activeEntry) visible = [...visible, activeEntry];
    }

    const btns = [
      `<button type="button" class="filter-btn" data-blog-tag="all" aria-pressed="${activeTag === 'all'}">${d.blogAllTags} (${localized.length})</button>`
    ];
    visible.forEach(([tag, count]) => {
      btns.push(`<button type="button" class="filter-btn" data-blog-tag="${escapeHtml(tag)}" aria-pressed="${activeTag === tag}">#${escapeHtml(tag)} (${count})</button>`);
    });
    if (hasMore) {
      const hiddenCount = sorted.length - visible.length;
      const label = tagsExpanded ? d.blogTagsLess : d.blogTagsMore(hiddenCount);
      btns.push(`<button type="button" class="filter-btn filter-toggle-btn" data-toggle-tags aria-expanded="${tagsExpanded}">${label}</button>`);
    }
    tagsContainer.innerHTML = btns.join('');
  }

  function renderPagination(totalPages) {
    if (!paginationEl) return;
    if (totalPages <= 1) {
      paginationEl.innerHTML = '';
      paginationEl.hidden = true;
      return;
    }
    const d = shell.getDict();
    paginationEl.setAttribute('aria-label', d.blogPaginationAria);
    const items = [];
    items.push(`<button type="button" class="filter-btn blog-page-btn" data-blog-page="${currentPage - 1}" ${currentPage <= 1 ? 'disabled' : ''}>${d.blogPagePrev}</button>`);
    for (let i = 1; i <= totalPages; i++) {
      const active = i === currentPage;
      items.push(`<button type="button" class="filter-btn blog-page-btn" data-blog-page="${i}" aria-pressed="${active}" ${active ? 'aria-current="page"' : ''}>${i}</button>`);
    }
    items.push(`<button type="button" class="filter-btn blog-page-btn" data-blog-page="${currentPage + 1}" ${currentPage >= totalPages ? 'disabled' : ''}>${d.blogPageNext}</button>`);
    paginationEl.innerHTML = items.join('');
    paginationEl.hidden = false;
  }

  function renderList() {
    const q = (searchInput?.value || '').trim().toLowerCase();
    const d = shell.getDict();
    const localized = getLocalizedPosts();

    const filtered = localized.filter((p) => {
      const matchTag = activeTag === 'all' || p.tags.includes(activeTag);
      const hay = `${p.title} ${p.summary} ${p.tags.join(' ')} ${p.body}`.toLowerCase();
      return matchTag && (!q || hay.includes(q));
    });

    if (!filtered.length) {
      gridEl.innerHTML = '';
      emptyEl.hidden = false;
      renderPagination(0);
      return;
    }
    emptyEl.hidden = true;

    const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    const start = (currentPage - 1) * POSTS_PER_PAGE;
    const pageItems = filtered.slice(start, start + POSTS_PER_PAGE);

    gridEl.innerHTML = pageItems.map((p) => `
      <article class="project-card blog-card">
        <div class="project-header">
          <span class="project-cat">${formatDate(p.date)} · ${escapeHtml(p.langBadge)}</span>
          <span class="project-org">${d.blogMinRead(p.readMins)}</span>
        </div>
        <h2 class="project-title"><a href="/blog/${encodeURIComponent(p.slug)}" data-post-link class="blog-title-link">${escapeHtml(p.title)}</a></h2>
        <p class="project-desc">${escapeHtml(p.summary)}</p>
        <ul role="list" class="tag-list">${p.tags.map((t) => `<li>#${escapeHtml(t)}</li>`).join('')}</ul>
        <div class="project-footer">
          <a href="/blog/${encodeURIComponent(p.slug)}" data-post-link class="project-link">${d.blogReadMore}</a>
          <span class="project-repo-slug">${escapeHtml(p.file)}</span>
        </div>
      </article>
    `).join('');
    renderPagination(totalPages);
  }

  function getGiscusTheme() {
    return document.documentElement.dataset.theme === 'flexoki-light' ? 'light' : 'dark_dimmed';
  }

  function renderGiscus() {
    if (!commentsEl) return;
    commentsEl.innerHTML = '';
    const lang = shell.getLang() === 'en' ? 'en' : 'pt';
    commentsEl.setAttribute('aria-label', lang === 'en' ? 'Comments' : 'Comentários');
    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.setAttribute('data-repo', 'rezendepauloh/rezendepauloh.github.io');
    script.setAttribute('data-repo-id', 'R_kgDOWRTt1Q');
    script.setAttribute('data-category', 'Announcements');
    script.setAttribute('data-category-id', 'DIC_kwDOWRTt1c4DONWA');
    script.setAttribute('data-mapping', 'pathname');
    script.setAttribute('data-strict', '0');
    script.setAttribute('data-reactions-enabled', '1');
    script.setAttribute('data-emit-metadata', '0');
    script.setAttribute('data-input-position', 'bottom');
    script.setAttribute('data-theme', getGiscusTheme());
    script.setAttribute('data-lang', lang);
    commentsEl.appendChild(script);
  }

  // Sync Giscus theme dynamically when user switches site theme
  new MutationObserver(() => {
    const iframe = commentsEl?.querySelector('iframe.giscus-frame');
    if (!iframe?.contentWindow) return;
    iframe.contentWindow.postMessage(
      { giscus: { setConfig: { theme: getGiscusTheme() } } },
      'https://giscus.app'
    );
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  function openPostBySlug(slug) {
    const rawPost = posts.find((p) => p.slug === slug);
    if (!rawPost) {
      listSection.hidden = false;
      readerSection.hidden = true;
      if (tocObserver) { tocObserver.disconnect(); tocObserver = null; }
      if (tocAside) tocAside.hidden = true;
      if (commentsEl) commentsEl.innerHTML = '';
      if (waybarPath) waybarPath.textContent = 'paulo@rezendepauloh:~/blog';
      return;
    }

    const post = getLocalizedPost(rawPost, shell.getLang());
    const d = shell.getDict();
    listSection.hidden = true;
    readerSection.hidden = false;
    if (waybarPath) waybarPath.textContent = `paulo@rezendepauloh:~/blog/${post.slug}.md`;

    artMeta.innerHTML = `<span>${formatDate(post.date)}</span><span>·</span><span>${d.blogMinRead(post.readMins)}</span><span>·</span><span>${escapeHtml(post.langBadge)}</span>`;
    artTitle.textContent = post.title;
    artSummary.textContent = post.summary;
    artTags.innerHTML = post.tags.map((t) => `<button type="button" class="shell-chip" data-jump-tag="${escapeHtml(t)}">#${escapeHtml(t)}</button>`).join('');
    artBody.innerHTML = renderMarkdown(post.body);
    buildBlogToc();
    renderGiscus();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const BLOG_ROOT = '/blog/';
  const postUrl = (slug) => `${BLOG_ROOT}${encodeURIComponent(slug)}`;

  function syncRoute() {
    const m = window.location.pathname.match(/^\/blog\/([^/]+?)(?:\.html)?\/?$/);
    const slug = m && m[1] !== 'index' ? decodeURIComponent(m[1]) : '';
    // Legacy links (/blog/#slug or old blog.html#slug) -> /blog/slug
    if (!slug) {
      const legacy = decodeURIComponent(window.location.hash.replace(/^#/, ''));
      if (legacy) history.replaceState(null, '', postUrl(legacy));
      openPostBySlug(legacy || '');
      return;
    }
    openPostBySlug(slug);
  }

  tagsContainer.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('[data-toggle-tags]');
    if (toggleBtn) {
      tagsExpanded = !tagsExpanded;
      shell.sfx.click();
      renderTags();
      return;
    }
    const btn = e.target.closest('[data-blog-tag]');
    if (!btn) return;
    activeTag = btn.dataset.blogTag;
    currentPage = 1;
    shell.sfx.click();
    if (window.location.pathname !== BLOG_ROOT) history.pushState(null, '', BLOG_ROOT);
    openPostBySlug('');
    renderTags();
    renderList();
  });

  paginationEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-blog-page]');
    if (!btn || btn.disabled) return;
    const next = Number(btn.dataset.blogPage);
    if (!Number.isFinite(next) || next === currentPage) return;
    currentPage = next;
    shell.sfx.click();
    renderList();
    listSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  artTags.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-jump-tag]');
    if (!btn) return;
    activeTag = btn.dataset.jumpTag;
    currentPage = 1;
    history.pushState(null, '', BLOG_ROOT);
    openPostBySlug('');
    renderTags();
    renderList();
  });

  searchInput?.addEventListener('input', () => {
    currentPage = 1;
    if (!readerSection.hidden) {
      history.pushState(null, '', BLOG_ROOT);
      openPostBySlug('');
    }
    renderList();
  });

  document.getElementById('blog-back-btn')?.addEventListener('click', () => {
    history.pushState(null, '', BLOG_ROOT);
    openPostBySlug('');
  });

  document.getElementById('blog-share-btn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      shell.showToast(shell.getDict().toastCopied);
      shell.sfx.confirm();
    } catch (_) {}
  });

  window.addEventListener('popstate', syncRoute);
  window.addEventListener('hashchange', syncRoute);
  gridEl.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-post-link]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    history.pushState(null, '', a.getAttribute('href'));
    syncRoute();
  });

  try {
    const idxRes = await fetch('/src/blog/posts.json');
    if (!idxRes.ok) throw new Error('posts.json not found');
    const files = await idxRes.json();

    const loaded = await Promise.all(files.map(async (file) => {
      const res = await fetch(`/src/blog/${file}`);
      if (!res.ok) return null;
      const raw = await res.text();
      const { meta, body } = parseFrontmatter(raw);
      const bodies = splitBilingualBody(body, (meta.lang || 'pt').toLowerCase());
      return {
        file,
        slug: file.replace(/\.md$/i, ''),
        date: meta.date || '',
        meta,
        bodies
      };
    }));

    posts = loaded.filter(Boolean).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    rerenderBlog = () => {
      renderTags();
      renderList();
      syncRoute();
    };
    rerenderBlog();
  } catch (_) {
    gridEl.innerHTML = `<p class="mono-muted">${shell.getDict().blogLoadErr}</p>`;
  }
}

initBlog();
