🌐 **Language / Idioma:** **English** | [Português (PT-BR)](modulos_frontend_e_webgl2.pt-BR.md)

# Frontend Modules & WebGL2 Engine

[← Back to Docs Index](../README.md)

## Shared Core Modules (`src/js/`)

| File | Responsibility |
|---|---|
| `app.js` | Main portfolio logic: `fastfetch` / interactive `shell` toggle, project category filtering, `<dialog>` case studies, live GitHub telemetry (cached in `sessionStorage`, 30-min TTL), and Web3Forms contact form. |
| `nav.js` | Adaptive collapsible sidebar (`Ctrl+B`), mobile `<dialog>` drawer, `Ctrl+K` command palette, theme/language switchers, and footer. |
| `shell.js` | Shared workspace chrome across secondary modules (`tools`, `blog`, `arcade`, `finance`, `uses`, `lab`). |
| `sfx.js` | Optional 8-bit chiptune sound synthesizer via Web Audio API (off by default) and Service Worker registration. |

## Secondary Modules (`src/pages/` + `src/js/`)

- **Web Tools (`/tools` · `tools.js`):** 11 100% client-side utilities with quick search and `localStorage` favorites: Password/Passphrase Generator, Image Compressor/Converter (Canvas), IPv4/CIDR Subnet Calculator, Quick Dev Kit (JSON/Base64/URL/UUID v4), Hash & Checksum Comparator (MD5/SHA-1/256/384/512), AES Text Encryption (Web Crypto API + PBKDF2-SHA256), Universal Converter (JSON/YAML/TOML/XML/Markdown/HTML), Date & Time Converter, Color Converter (WCAG contrast), LCS Text/Code Diff, and Live Regex Tester.
- **Blog (`/blog/` · `blog.js`):** Client-side Markdown renderer with YAML frontmatter, search, collapsible tag filter, pagination (9 posts/page), and Giscus comments synced with theme & language.
- **8-bit Arcade (`/arcade` · `arcade.js`):** Retro Canvas games with local high scores and favorites (Snake with mobile D-pad, Code Typing Test in Python/Rust/C#/Bash, Breakout, 2048, and Memory).
- **Finance & Accounting (`/finance` · `finance.js`):** Interactive financial simulators with Canvas charts and installment tables (Compound Interest, SAC vs Price, Fisher real return, and additional calculators).
- **My Setup (`/uses` · `uses.js` + `setup3d.js`):** Zero-dependency **60 FPS WebGL2 3D scene** with custom GLSL shaders, orbital camera presets (`Room`, `Desk`, `PC Rig`, `Server`, `Orbit`), spinning fans, raycasting hardware selection modals, and full hardware inventory.
- **ML & Algorithms Lab (`/lab` · `lab.js`):** Interactive Canvas visualizations for Linear Regression (OLS), K-Means Clustering, and A\* vs BFS grid pathfinding.
