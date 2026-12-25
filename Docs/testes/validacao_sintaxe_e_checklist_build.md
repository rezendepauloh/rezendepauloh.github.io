🌐 **Language / Idioma:** **English** | [Português (PT-BR)](validacao_sintaxe_e_checklist_build.pt-BR.md)

# Syntax Validation & Build Checklist

[← Back to Docs Index](../README.md)

## Automated Checks (`./build.sh`)

Running `./build.sh` performs three automated checks before deployment:

1. **JavaScript syntax verification:** Runs `node --check` on every file matching `src/js/*.js`, `sw.js`, and `scripts/*.mjs`.
2. **Blog index integrity:** Reads `src/blog/posts.json` and exits with code `1` if any referenced Markdown file is missing under `src/blog/`.
3. **Full site assembly:** Executes `node scripts/build.mjs` to rebuild `_site/` cleanly from scratch, outputting every friendly URL, blog post page, `sitemap.xml`, `robots.txt`, and legacy redirect.

## Pre-Release Manual QA Checklist

- [ ] Test `/` and secondary routes (`/tools`, `/blog/`, `/arcade`, `/finance`, `/uses`, `/lab`) via `./build.sh --serve`.
- [ ] Verify theme switching across all 6 Omarchy themes and persistence across reload.
- [ ] Verify EN-US / PT-BR toggle and `?lang=en` / `?lang=pt` query parameter.
- [ ] Confirm offline behavior after loading the page once (Service Worker cache `phr-portfolio-v20`).
- [ ] Confirm print preview (`Ctrl+P` / CV button) renders cleanly on white paper.
