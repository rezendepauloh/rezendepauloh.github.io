🌐 **Language / Idioma:** **English** | [Português (PT-BR)](desenvolvimento_local_e_build.pt-BR.md)

# Local Development & Build Guide

[← Back to Docs Index](../README.md)

## Requirements

- **Node.js 22+** (used for `node --check` and `scripts/build.mjs`)
- **Python 3** (used for `scripts/serve.py`)
- **Bash**

## Running Locally

Always use `./build.sh --serve` so the local server mimics GitHub Pages extensionless routing:

```bash
./build.sh --serve        # default port 8000
./build.sh --serve 3000   # custom port
```

Then open `http://localhost:8000`. Press `Ctrl+C` to stop.

> ⚠️ Do not use `python3 -m http.server`: it does not resolve extensionless URLs (`/tools` returns 404 locally even though it works on GitHub Pages).

## Friendly URLs Mapping

| Page | URL | Source File |
|---|---|---|
| Portfolio | `/` | `index.html` |
| Modules | `/tools`, `/arcade`, `/finance`, `/uses`, `/lab` | `src/pages/<name>.html` |
| Blog index | `/blog/` | `src/pages/blog.html` |
| Blog post | `/blog/<slug>` | `src/blog/<slug>.md` |
