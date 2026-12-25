🌐 **Language / Idioma:** [English](publicacao_artigos_blog.md) | **Português (PT-BR)**

# Guia de Publicação de Artigos no Blog

[← Voltar ao Índice Docs](../README.pt-BR.md)

## Passo a Passo

1. **Crie o arquivo Markdown** em `src/blog/AAAA-MM-slug.md` com frontmatter YAML:
   ```markdown
   ---
   title: "Título do Artigo"
   date: "2026-12-25"
   tags: ["Arquitetura", "PWA"]
   summary: "Resumo curto usado nos cards, meta description e Open Graph."
   ---
   ```
2. **Adicione imagens (opcional)** em `src/blog/img/AAAA/` e referencie com sintaxe Markdown. A primeira imagem (ou o campo `image:`/`cover:`) é usada automaticamente como `og:image`.
3. **Registre o nome do arquivo** em `src/blog/posts.json`.
4. **Valide e monte o site:**
   ```bash
   ./build.sh
   ```
   O script verifica se todos os arquivos listados em `posts.json` existem, gera `_site/blog/<slug>.html` e atualiza o `sitemap.xml`.
5. **Faça commit e push** para a branch `main`.
