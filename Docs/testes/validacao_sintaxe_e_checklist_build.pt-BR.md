🌐 **Language / Idioma:** [English](validacao_sintaxe_e_checklist_build.md) | **Português (PT-BR)**

# Validação de Sintaxe e Checklist de Build

[← Voltar ao Índice Docs](../README.pt-BR.md)

## Checagens Automatizadas (`./build.sh`)

Ao executar `./build.sh`, três validações automáticas rodam antes do deploy:

1. **Sintaxe JavaScript:** Executa `node --check` em todos os arquivos `src/js/*.js`, `sw.js` e `scripts/*.mjs`.
2. **Integridade do índice do blog:** Lê `src/blog/posts.json` e retorna erro (código `1`) se algum arquivo Markdown listado não existir em `src/blog/`.
3. **Montagem completa do site:** Executa `node scripts/build.mjs` reconstruindo `_site/` do zero com todas as URLs amigáveis, páginas de posts, `sitemap.xml`, `robots.txt` e redirecionamentos legados.

## Checklist Manual de QA Pré-Release

- [ ] Testar `/` e rotas secundárias (`/tools`, `/blog/`, `/arcade`, `/finance`, `/uses`, `/lab`) via `./build.sh --serve`.
- [ ] Validar a troca dos 6 temas Omarchy e persistência ao recarregar a página.
- [ ] Validar a alternância EN-US / PT-BR e os parâmetros `?lang=en` / `?lang=pt`.
- [ ] Confirmar funcionamento offline após o primeiro carregamento (cache `phr-portfolio-v20`).
- [ ] Confirmar visualização de impressão (`Ctrl+P` / botão CV) em fundo branco.
