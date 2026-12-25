🌐 **Language / Idioma:** **English** | [Português (PT-BR)](publicacao_artigos_blog.pt-BR.md)

# Publishing Blog Articles Guide

[← Back to Docs Index](../README.md)

## Step-by-Step Workflow

1. **Create the Markdown file** in `src/blog/YYYY-MM-slug.md` with YAML frontmatter:
   ```markdown
   ---
   title: "Article Title"
   date: "2026-12-25"
   tags: ["Architecture", "PWA"]
   summary: "Short summary used for cards, meta description, and Open Graph."
   ---
   ```
2. **Add images (optional)** under `src/blog/img/YYYY/` and reference them with Markdown image syntax. The first image (or `image:`/`cover:` frontmatter) is automatically used as the post's `og:image`.
3. **Register the filename** in `src/blog/posts.json`.
4. **Build and validate:**
   ```bash
   ./build.sh
   ```
   This verifies every entry in `posts.json` exists and generates `_site/blog/<slug>.html` plus updates `sitemap.xml`.
5. **Commit and push** to `main`.
