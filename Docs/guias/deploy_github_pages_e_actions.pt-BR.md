🌐 **Language / Idioma:** [English](deploy_github_pages_e_actions.md) | **Português (PT-BR)**

# Deploy GitHub Pages e Actions

[← Voltar ao Índice Docs](../README.pt-BR.md)

## Pipeline CI/CD (`.github/workflows/pages.yml`)

Todo push na branch `main` (ou disparo manual via `workflow_dispatch`) executa o workflow `Deploy GitHub Pages`:

1. Faz checkout do repositório (`actions/checkout@v4`).
2. Configura o Node.js 22 (`actions/setup-node@v4`).
3. Executa `bash build.sh` para validar a sintaxe JS, checar `src/blog/posts.json` e montar `_site/`.
4. Configura o GitHub Pages (`actions/configure-pages@v5`).
5. Envia `_site` como artefato (`actions/upload-pages-artifact@v3`).
6. Publica no GitHub Pages (`actions/deploy-pages@v4`).

## Configuração Única no Repositório

Em **Settings → Pages → Build and deployment → Source**, selecione **GitHub Actions**. A concorrência está configurada com `cancel-in-progress: true` no grupo `pages`.
