🌐 **Language / Idioma:** **English** | [Português (PT-BR)](README.pt-BR.md)

# 📚 Technical Documentation — rezendepauloh.github.io

> **Unified hub for engineering, architecture, operational manuals, and system guides.**  
> Omarchy × 8-bit terminal-inspired personal portfolio and offline-first PWA built in **pure vanilla HTML, CSS, and JavaScript** — featuring a 60 FPS WebGL2 3D workstation, 11 client-side dev tools, bilingual Markdown blog, 8-bit arcade, finance simulators, and ML/algorithms visual lab.

---

## 🗂️ Documentation Structure & Navigation Map

```text
Docs/
├── README.md                                         # This unified master index (English)
├── README.pt-BR.md                                   # Unified master index (Portuguese)
│
├── 🏛️ arquitetura/                                   # Core engineering and design decisions
│   ├── dossie_arquitetura_sistema.md                 # Global architecture, directory map, and data flow
│   ├── modulos_frontend_e_webgl2.md                  # Portfolio modules, WebGL2 3D scene, tools, arcade & lab
│   ├── motor_blog_markdown_e_seo.md                  # Client-side Markdown engine, static SEO & sitemap generation
│   ├── pwa_service_worker_e_offline.md               # Service Worker (Network-First), caching & installable PWA
│   └── temas_omarchy_i18n_e_design_system.md         # 6 Omarchy themes, EN/PT-BR i18n, sidebar & @media print
│
├── 📖 guias/                                         # Practical operation, build, and deployment manuals
│   ├── desenvolvimento_local_e_build.md              # Local server (serve.py), build.sh & friendly URLs
│   ├── publicacao_artigos_blog.md                    # How to write, register, and publish bilingual blog posts
│   ├── deploy_github_pages_e_actions.md              # GitHub Actions CI/CD pipeline & GitHub Pages setup
│   └── configuracao_formulario_contato.md            # Web3Forms integration, honeypot & mailto: fallback
│
├── 🧪 testes/                                        # Validation scripts and quality checks
│   └── validacao_sintaxe_e_checklist_build.md        # Automated JS syntax checks, post integrity & manual QA
│
└── 🚨 issues/                                        # Roadmap, backlog, and improvement log
    └── backlog_e_historico_de_issues.md              # Feature history and planned enhancements
```

---

## 🚀 Most Used Quick Links

### 1. Local Development & Operations
- **How to run the site locally with friendly URLs:** [Local Development & Build Guide](guias/desenvolvimento_local_e_build.md)
- **How to publish a new blog post:** [Publishing Blog Articles Guide](guias/publicacao_artigos_blog.md)
- **How automated deployment works:** [GitHub Pages & Actions Deployment](guias/deploy_github_pages_e_actions.md)
- **How to configure the contact form:** [Contact Form Setup (Web3Forms)](guias/configuracao_formulario_contato.md)

### 2. Software Engineering & Architecture
- **Macro view and repository structure:** [Global Architecture Dossier](arquitetura/dossie_arquitetura_sistema.md)
- **Secondary modules & 60 FPS WebGL2 scene:** [Frontend Modules & WebGL2 Engine](arquitetura/modulos_frontend_e_webgl2.md)
- **Markdown parser & automatic SEO build:** [Markdown Blog Engine & SEO](arquitetura/motor_blog_markdown_e_seo.md)
- **Offline-first caching & installability:** [PWA, Service Worker & Offline Strategy](arquitetura/pwa_service_worker_e_offline.md)
- **Themes, EN/PT-BR switching & print layout:** [Omarchy Themes, i18n & Design System](arquitetura/temas_omarchy_i18n_e_design_system.md)

### 3. Quality, Validation & Roadmap
- **Build-time validation & QA checklist:** [Syntax Validation & Build Checklist](testes/validacao_sintaxe_e_checklist_build.md)
- **Planned improvements & history:** [Backlog & Issue History](issues/backlog_e_historico_de_issues.md)

---

## 📎 Related Root Files
- [README.md](../README.md) — Project overview (English)
- [README.pt-BR.md](../README.pt-BR.md) — Project overview (Portuguese)
- [build.sh](../build.sh) — Build & validation script
- [scripts/build.mjs](../scripts/build.mjs) — Static site assembler (`_site/`)
- [scripts/serve.py](../scripts/serve.py) — Local GitHub Pages-compatible server
