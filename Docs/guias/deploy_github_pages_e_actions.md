🌐 **Language / Idioma:** **English** | [Português (PT-BR)](deploy_github_pages_e_actions.pt-BR.md)

# GitHub Pages & Actions Deployment

[← Back to Docs Index](../README.md)

## CI/CD Pipeline (`.github/workflows/pages.yml`)

Every push to `main` (or manual `workflow_dispatch`) triggers the `Deploy GitHub Pages` workflow:

1. Checks out the repository (`actions/checkout@v4`).
2. Installs Node.js 22 (`actions/setup-node@v4`).
3. Runs `bash build.sh` to validate JS syntax, verify `src/blog/posts.json`, and assemble `_site/`.
4. Configures GitHub Pages (`actions/configure-pages@v5`).
5. Uploads `_site` as the Pages artifact (`actions/upload-pages-artifact@v3`).
6. Deploys to GitHub Pages (`actions/deploy-pages@v4`).

## One-Time Repository Configuration

Under **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**. Concurrency is configured with `cancel-in-progress: true` for the `pages` group.
