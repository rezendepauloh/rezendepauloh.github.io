🌐 **Language / Idioma:** **English** | [Português (PT-BR)](backlog_e_historico_de_issues.pt-BR.md)

# Backlog & Issue History

[← Back to Docs Index](../README.md)

## Delivered Milestones

- **Core Portfolio & Omarchy Design System:** 6 themes, EN/PT-BR i18n, collapsible sidebar (`Ctrl+B`), mobile `<dialog>` drawer, `Ctrl+K` command palette, interactive `shell`, and `@media print` CV.
- **Modularization & Friendly URLs:** Organized sources under `src/`, introduced `build.sh` + `scripts/build.mjs` + `scripts/serve.py` and GitHub Actions deployment (`.github/workflows/pages.yml`).
- **Secondary Modules:** 11 client-side tools (`/tools`), Markdown blog with Giscus and per-post SEO (`/blog/`), 8-bit arcade (`/arcade`), finance simulators (`/finance`), 60 FPS WebGL2 3D setup (`/uses`), and ML/algorithms lab (`/lab`).
- **Offline-First PWA:** Root-scoped `sw.js` (`phr-portfolio-v20`) and `manifest.webmanifest`.
- **Standardized Bilingual Docs (`Docs/`):** Added unified English and Portuguese documentation matching the repository family layout (`arquitetura/`, `guias/`, `testes/`, `issues/`).

## Potential Future Improvements

- Add automated Playwright/Lighthouse CI checks for accessibility, contrast across all 6 themes, and Core Web Vitals.
- Add RSS/Atom feed generation inside `scripts/build.mjs` for `/blog/`.
- Expand WebGL2 scene assets and add automated link checking for blog Markdown files.
