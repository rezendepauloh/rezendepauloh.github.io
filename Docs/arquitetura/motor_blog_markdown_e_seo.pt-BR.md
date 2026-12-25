🌐 **Language / Idioma:** [English](motor_blog_markdown_e_seo.md) | **Português (PT-BR)**

# Motor de Blog Markdown e SEO

[← Voltar ao Índice Docs](../README.pt-BR.md)

## Arquitetura Híbrida Estática + Client-Side

O blog combina **renderização Markdown no navegador** (`src/js/blog.js`) com **geração estática de metadados SEO no build** (`scripts/build.mjs`):

1. **Fonte única da verdade:** Arquivos Markdown em `src/blog/*.md` listados em `src/blog/posts.json`.
2. **SEO em tempo de build (`scripts/build.mjs`):** Para cada entrada em `posts.json`, o script lê o frontmatter YAML (`title`, `summary`, `date`, `image`/`cover` ou a primeira imagem do texto) e gera `_site/blog/<slug>.html` a partir de `src/pages/blog.html` injetando:
   - `<title>` e `<meta name="description">`
   - `<link rel="canonical" href="https://rezendepauloh.github.io/blog/<slug>">`
   - Tags Open Graph (`og:type="article"`, `og:url`, `og:title`, `og:description`, `og:image`)
   - Tags Twitter Card (`summary_large_image`)
3. **Sitemap e Robots:** Gera automaticamente `_site/sitemap.xml` (prioridades: `1.0` raiz, `0.9` `/blog/`, `0.8` módulos, `0.7` posts com `lastmod`) e `_site/robots.txt`.
4. **Runtime client-side (`blog.js`):** Carrega `posts.json` e os arquivos `.md`, renderiza Markdown formatado, figuras, tempo de leitura, busca textual, filtro por tags, paginação (9 posts/página) e comentários Giscus sincronizados com o tema Omarchy e idioma ativos.

## Redirecionamento de Links Legados

Links antigos para `/src/pages/blog.html#<slug>` são redirecionados automaticamente para `/blog/<slug>`.
