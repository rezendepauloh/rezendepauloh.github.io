🌐 **Language / Idioma:** [English](desenvolvimento_local_e_build.md) | **Português (PT-BR)**

# Guia de Desenvolvimento Local e Build

[← Voltar ao Índice Docs](../README.pt-BR.md)

## Requisitos

- **Node.js 22+** (usado para `node --check` e `scripts/build.mjs`)
- **Python 3** (usado para `scripts/serve.py`)
- **Bash**

## Rodando Localmente

Use sempre `./build.sh --serve` para que o servidor local imite o roteamento sem extensão do GitHub Pages:

```bash
./build.sh --serve        # porta padrão 8000
./build.sh --serve 3000   # porta customizada
```

Depois abra `http://localhost:8000`. Pressione `Ctrl+C` para parar.

> ⚠️ Não use `python3 -m http.server`: ele não resolve URLs sem extensão (`/tools` retorna 404 localmente mesmo funcionando no GitHub Pages).

## Mapeamento de URLs Amigáveis

| Página | URL | Arquivo-Fonte |
|---|---|---|
| Portfólio | `/` | `index.html` |
| Módulos | `/tools`, `/arcade`, `/finance`, `/uses`, `/lab` | `src/pages/<nome>.html` |
| Índice do Blog | `/blog/` | `src/pages/blog.html` |
| Artigo | `/blog/<slug>` | `src/blog/<slug>.md` |
