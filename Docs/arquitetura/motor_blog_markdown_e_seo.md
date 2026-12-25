🌐 **Language / Idioma:** **English** | [Português (PT-BR)](motor_blog_markdown_e_seo.pt-BR.md)

# Markdown Blog Engine & SEO

[← Back to Docs Index](../README.md)

## Hybrid Static + Client-Side Architecture

The blog combines **client-side Markdown rendering** (`src/js/blog.js`) with **build-time static SEO page generation** (`scripts/build.mjs`):

1. **Source of truth:** Markdown files in `src/blog/*.md` listed in `src/blog/posts.json`.
2. **Build-time SEO (`scripts/build.mjs`):** For every entry in `posts.json`, the build reads YAML frontmatter (`title`, `summary`, `date`, `image`/`cover`, or the first Markdown image) and writes `_site/blog/<slug>.html` from `src/pages/blog.html` with injected:
   - `<title>` and `<meta name="description">`
   - `<link rel="canonical" href="https://rezendepauloh.github.io/blog/<slug>">`
   - Open Graph tags (`og:type="article"`, `og:url`, `og:title`, `og:description`, `og:image`)
   - Twitter Card tags (`summary_large_image`)
3. **Sitemap & Robots:** Automatically outputs `_site/sitemap.xml` (priorities: `1.0` root, `0.9` `/blog/`, `0.8` modules, `0.7` posts with `lastmod`) and `_site/robots.txt`.
4. **Client-side runtime (`blog.js`):** Fetches `posts.json` and the `.md` files, renders formatted Markdown, figures, reading time, full-text search, collapsible tag filtering, pagination (9 posts/page), and Giscus comments synced with the active Omarchy theme and language.

## Legacy Hash Redirects

Links pointing to `/src/pages/blog.html#<slug>` are redirected via generated stub pages to `/blog/<slug>`.
