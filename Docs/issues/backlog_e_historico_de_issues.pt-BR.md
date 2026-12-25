🌐 **Language / Idioma:** [English](backlog_e_historico_de_issues.md) | **Português (PT-BR)**

# Backlog e Histórico de Issues

[← Voltar ao Índice Docs](../README.pt-BR.md)

## Marcos Entregues

- **Portfólio Principal & Design System Omarchy:** 6 temas, i18n EN/PT-BR, sidebar recolhível (`Ctrl+B`), drawer mobile `<dialog>`, paleta `Ctrl+K`, `shell` interativo e currículo `@media print`.
- **Modularização & URLs Amigáveis:** Fontes organizadas em `src/`, criação de `build.sh` + `scripts/build.mjs` + `scripts/serve.py` e deploy via GitHub Actions (`.github/workflows/pages.yml`).
- **Módulos Secundários:** 11 ferramentas client-side (`/tools`), blog Markdown com Giscus e SEO por post (`/blog/`), arcade 8-bit (`/arcade`), simuladores financeiros (`/finance`), setup 3D WebGL2 a 60 FPS (`/uses`) e laboratório de ML/algoritmos (`/lab`).
- **PWA Offline-First:** `sw.js` na raiz (`phr-portfolio-v20`) e `manifest.webmanifest`.
- **Documentação Bilíngue Padronizada (`Docs/`):** Criação da estrutura `Docs/` em inglês e português seguindo o padrão dos demais repositórios (`arquitetura/`, `guias/`, `testes/`, `issues/`).

## Melhorias Futuras Sugeridas

- Adicionar checagens automatizadas (Playwright/Lighthouse CI) para acessibilidade, contraste nos 6 temas e Core Web Vitals.
- Gerar feed RSS/Atom automaticamente em `scripts/build.mjs` para `/blog/`.
- Expandir a cena 3D WebGL2 e adicionar validação automática de links internos nos artigos Markdown.
