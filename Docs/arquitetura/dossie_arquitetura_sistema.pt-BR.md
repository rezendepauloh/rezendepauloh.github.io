🌐 **Language / Idioma:** [English](dossie_arquitetura_sistema.md) | **Português (PT-BR)**

# Dossiê de Arquitetura do Sistema

[← Voltar ao Índice Docs](../README.pt-BR.md)

## Visão Geral

`rezendepauloh.github.io` é um portfólio pessoal e Progressive Web App (PWA) **100% estático e zero-dependências**, construído em HTML, CSS e JavaScript puros (vanilla). Em vez de depender de frameworks ou bundlers em runtime (React, Vite, Next.js), o repositório separa os **arquivos-fonte organizados** (`src/`) do **artefato final de publicação** (`_site/`, ignorado pelo Git), gerado por `build.sh` e `scripts/build.mjs`.

## Princípios Arquiteturais

1. **Zero Dependências de Runtime** — Todos os recursos interativos (motor 3D WebGL2, criptografia Web Crypto, parser Markdown, gráficos em Canvas, sintetizador chiptune Web Audio e laboratório de algoritmos) usam exclusivamente APIs nativas do navegador.
2. **Offline-First & Privacidade Client-Side** — Todas as 11 ferramentas processam dados estritamente em memória, sem uploads para servidores. O Service Worker (`sw.js`) faz cache do app shell na raiz para uso offline.
3. **URLs Amigáveis via Build Estático** — As páginas-fonte ficam em `src/pages/*.html`, enquanto `scripts/build.mjs` as promove para URLs limpas sem extensão (`/tools`, `/arcade`, `/finance`, `/uses`, `/lab`, `/blog/` e `/blog/<slug>`).
4. **Padrão de Shell Compartilhado** — Todos os módulos secundários compartilham `src/js/nav.js` (sidebar adaptativa, paleta `Ctrl+K`, controles de tema/idioma e rodapé) e `src/js/shell.js`.

## Mapa de Diretórios

```text
.
├── index.html                    # Entrada principal do portfólio (/)
├── 404.html                      # Fallback 404 temático de terminal
├── sw.js                         # Service Worker (Network-First, CACHE_NAME='phr-portfolio-v20')
├── manifest.webmanifest          # Manifesto PWA (ícones, standalone, atalhos)
├── .nojekyll                     # Desativa o processamento Jekyll no GitHub Pages
├── build.sh                      # Wrapper de validação e build (opção --serve)
├── .github/workflows/pages.yml   # Pipeline de deploy via GitHub Actions
├── scripts/
│   ├── build.mjs                 # Monta _site/ (páginas, SEO do blog, sitemap, redirects)
│   └── serve.py                  # Servidor HTTP local que imita o roteamento do GitHub Pages
└── src/
    ├── pages/                    # Shells HTML dos módulos secundários
    ├── css/styles.css            # Design tokens (6 temas), layout e @media print
    ├── js/                       # Módulos JS vanilla (app, nav, shell, sfx, tools, blog, ...)
    ├── assets/                   # Ícones (SVG/PNG) e imagem Open Graph
    └── blog/                     # Índice posts.json, mídia img/ e artigos *.md
```

## Fluxo de Build e Publicação

```mermaid
flowchart LR
    Src["src/ + arquivos da raiz"] --> Build["./build.sh (node --check + build.mjs)"]
    Build --> Site["_site/ (ignorado no git)"]
    Site --> Local["scripts/serve.py (localhost:8000)"]
    Site --> Pages["GitHub Pages (actions/deploy-pages@v4)"]
```

## Compatibilidade com Links Legados

Durante a montagem, `scripts/build.mjs` gera páginas leves de redirecionamento em `_site/src/pages/*.html` para que links antigos (`/src/pages/tools.html`, `/src/pages/blog.html#slug`) sejam encaminhados para `/tools` e `/blog/<slug>` com `rel="canonical"` e `noindex`.
