// Monta o site publicado em _site/ (não versionado), mantendo o repositório organizado:
//   src/pages/<pagina>.html  -> _site/<pagina>.html      (URL: /<pagina>)
//   src/pages/blog.html      -> _site/blog/index.html    (URL: /blog/)
//   cada post do posts.json  -> _site/blog/<slug>.html   (URL: /blog/<slug>)
//   links antigos /src/pages/*.html -> páginas de redirecionamento
//
// Uso: node scripts/build.mjs   (o ./build.sh já chama isso)
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, '_site');
const SITE = 'https://rezendepauloh.github.io';

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

// 1) Arquivos da raiz + src/ (exceto src/pages, que é tratado abaixo)
for (const f of ['index.html', '404.html', 'sw.js', 'manifest.webmanifest', '.nojekyll']) {
  cpSync(join(root, f), join(out, f));
}
cpSync(join(root, 'src'), join(out, 'src'), {
  recursive: true,
  filter: (p) => !p.startsWith(join(root, 'src', 'pages'))
});

// 2) Páginas com URL amigável + canonical
const pagesDir = join(root, 'src', 'pages');
const pages = readdirSync(pagesDir).filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5));
const sitemapUrls = [{ loc: `${SITE}/`, priority: '1.0' }];
mkdirSync(join(out, 'blog'), { recursive: true });
for (const name of pages) {
  const urlPath = name === 'blog' ? '/blog/' : `/${name}`;
  const dest = name === 'blog' ? join(out, 'blog', 'index.html') : join(out, `${name}.html`);
  let html = readFileSync(join(pagesDir, `${name}.html`), 'utf8');
  if (!html.includes('rel="canonical"')) {
    html = html.replace('</head>', `  <link rel="canonical" href="${SITE}${urlPath}">\n</head>`);
  }
  writeFileSync(dest, html);
  sitemapUrls.push({ loc: `${SITE}${urlPath}`, priority: name === 'blog' ? '0.9' : '0.8' });
  console.log(`✓ ${urlPath}`);
}

// 3) Uma página por post do blog (com metadados SEO e Open Graph do frontmatter)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const field = (md, key) => {
  const fm = md.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const m = fm && fm[1].match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
  return m ? m[1].trim().replace(/^["']|["']$/g, '') : '';
};
const blogTemplate = readFileSync(join(pagesDir, 'blog.html'), 'utf8');
const posts = JSON.parse(readFileSync(join(root, 'src/blog/posts.json'), 'utf8'));
for (const file of posts) {
  const slug = file.replace(/\.md$/i, '');
  const md = readFileSync(join(root, 'src/blog', file), 'utf8');
  const title = field(md, 'title') || slug;
  const summary = field(md, 'summary') || `Artigo técnico: ${title}`;
  const date = field(md, 'date');
  const imgMatch = md.match(/!\[[^\]]*\]\(([^)\s]+)\)/);
  const rawImg = field(md, 'image') || field(md, 'cover') || (imgMatch ? imgMatch[1].trim() : '');
  const ogImage = rawImg
    ? (/^https?:\/\//i.test(rawImg) ? rawImg : `${SITE}${rawImg.startsWith('/') ? '' : '/'}${rawImg.replace(/^\.\//, '')}`)
    : `${SITE}/src/assets/og-image.png`;
  const url = `${SITE}/blog/${slug}`;
  const metaTags = [
    `  <link rel="canonical" href="${url}">`,
    `  <meta property="og:type" content="article">`,
    `  <meta property="og:url" content="${url}">`,
    `  <meta property="og:title" content="${esc(title)} — Paulo Henrique Rezende">`,
    `  <meta property="og:description" content="${esc(summary)}">`,
    `  <meta property="og:image" content="${esc(ogImage)}">`,
    `  <meta name="twitter:card" content="summary_large_image">`,
    `  <meta name="twitter:title" content="${esc(title)} — Paulo Henrique Rezende">`,
    `  <meta name="twitter:description" content="${esc(summary)}">`,
    `  <meta name="twitter:image" content="${esc(ogImage)}">`
  ].join('\n');
  const html = blogTemplate
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)} — Paulo Henrique Rezende | ~/blog</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(summary)}">`)
    .replace('</head>', `${metaTags}\n</head>`);
  writeFileSync(join(out, 'blog', `${slug}.html`), html);
  sitemapUrls.push({ loc: url, lastmod: date || undefined, priority: '0.7' });
  console.log(`✓ /blog/${slug}`);
}

// 4) sitemap.xml e robots.txt
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((u) => `  <url>
    <loc>${esc(u.loc)}</loc>${u.lastmod ? `\n    <lastmod>${esc(u.lastmod)}</lastmod>` : ''}
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;
writeFileSync(join(out, 'sitemap.xml'), sitemapXml);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`✓ /sitemap.xml (${sitemapUrls.length} URLs)`);
console.log('✓ /robots.txt');

// 4) Redirecionamentos dos links antigos (/src/pages/*.html)
mkdirSync(join(out, 'src', 'pages'), { recursive: true });
for (const name of pages) {
  const target = name === 'blog' ? '/blog/' : `/${name}`;
  const js = name === 'blog'
    ? `var h=location.hash.replace(/^#/,'');location.replace('/blog/'+h);`
    : `location.replace('${target}'+location.hash);`;
  writeFileSync(join(out, 'src', 'pages', `${name}.html`), `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>Redirecionando…</title>
<link rel="canonical" href="${SITE}${target}"><meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${target}"><script>${js}</script>
</head><body><a href="${target}">${target}</a></body></html>
`);
}

console.log(`\nSite montado em _site/ (${pages.length} páginas, ${posts.length} posts)`);
