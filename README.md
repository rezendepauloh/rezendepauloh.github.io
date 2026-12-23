# Paulo Henrique Gonçalves Rezende — Portfolio

🌐 **Language / Idioma:** **English** | [Português (PT-BR)](README.pt-BR.md)

> Personal portfolio built with vanilla HTML, CSS, and JavaScript featuring an **Omarchy** and **8-bit terminal** aesthetic, hosted on **GitHub Pages**.

🔗 **Live site:** [rezendepauloh.github.io](https://rezendepauloh.github.io/)

![Portfolio Preview](./og-image.png)

---

## Key Features

- **6 Omarchy Themes** with `localStorage` persistence and cross-tab sync: `Tokyo Night`, `Hackerman`, `Catppuccin Mocha`, `Everforest`, `Kanagawa`, and `Flexoki Light`.
- **Bilingual (EN-US / PT-BR)** with automatic browser language detection (English by default, Portuguese when `navigator.language` starts with `pt`), `localStorage` persistence (`phr-lang`), instant switching without page reload, and querystring support (`?lang=en` or `?lang=pt`).
- **Collapsible Sidebar (Desktop) & Native Drawer (Mobile):**
  - Hamburger button in the top bar (`.waybar`) + **`Ctrl+B`** (`Cmd+B`) shortcut to collapse/expand the sidebar.
  - Native `<dialog>` mobile drawer with scroll-snap support.
- **Command Palette (`Ctrl+K`):** quick navigation between sections, theme/language switching, sidebar toggle, CV printing, and email copy.
- **8-bit Canvas Hero & Interactive Terminal:** toggle between the `fastfetch` card and a functional, vertically resizable `shell` (`help`, `whoami`, `projects`, `skills`, `papers`, `theme`, `lang`, `cv`, `contact`, `clear` + quick command chips).
- **Projects (8), Case Studies & Open Source Contributions:**
  - Category filtering (*Automation*, *Web & Data*, *Desktop & Linux*, *ML & Research*), including corporate projects, `Pop!_OS Workstation Setup`, and `UmbrelOS Scripts`.
  - Native `<dialog>` modals detailing *Problem*, *Architecture*, and *Impact* for each project.
  - Dedicated **Open Source Contributions** section in Rust (Artcraft / Storytold ecosystem): **WordCraft** (*Issues & Pull Requests*) and **PdfCraft** (*Issues & QA*).
- **Live GitHub Telemetry:**
  - 6 real-time indicators (contributions in the last 12 months, recent commits, public repositories, Pull Requests, Issues, and total stars).
  - **8-bit Contribution Heatmap** that dynamically adapts to all 6 Omarchy themes.
  - **Recent Public Activity Feed** (pushes, PRs, issues, and new repositories), cached in `sessionStorage` (30-min TTL).
- **Publications & Technical Notes (`~/papers`):** highlights the paper published in *Brazilian Journal of Development*, presentation at the 71st SBPC, and expandable engineering notes (`<details>`).
- **Installable PWA & Offline Support (`manifest.webmanifest` + `sw.js`):** the portfolio and all tools can be installed as an app on mobile or desktop and work offline.
- **Optional 8-bit Sound Effects (`sfx.js`):** lightweight chiptune synthesizer via Web Audio API (off by default, `SFX: OFF/ON` button in the top bar, `Ctrl+K` palette, and `sfx` shell command).
- **Terminal-Themed `404.html`:** custom GitHub Pages fallback inheriting the active Omarchy theme and language.
- **Web Tools (`tools.html` / `~/tools`):** dedicated 100% client-side suite with **quick search**, **favorites (`★`)** saved in `localStorage`, zero uploads, and 11 utilities:
  - **01 · Password & Passphrase Generator** (`crypto.getRandomValues()` + bit entropy calculation).
  - **02 · Image Compressor & Converter** (WebP / JPG / PNG + resizing via Canvas API).
  - **03 · IPv4 / CIDR Subnet Calculator** (network, broadcast, mask, wildcard, hosts, and binary).
  - **04 · Quick Dev Kit** (JSON Formatter/Validator, UTF-8 Base64/URL, and UUID v4 Generator).
  - **05 · Hash & Checksum Comparator** (MD5, SHA-1, SHA-256, SHA-384, and SHA-512 for text and local files + automatic verification and direct two-hash comparison).
  - **06 · Text Encryption & Decryption** (`AES-256-GCM`, `AES-128-GCM`, and `AES-256-CBC` via native Web Crypto API + `PBKDF2-SHA256` with random salt and IV).
  - **07 · Universal Converter** (`JSON ↔ YAML ↔ TOML ↔ XML` in all combinations + `Markdown ↔ HTML` with rendered preview).
  - **08 · Date & Time Converter** (Local, ISO 8601, ISO 9075/SQL, RFC 3339, UTC, Unix, ms, Mongo ObjectID, and Excel Serial + live clock).
  - **09 · Color Converter** (HSVA dropdown picker with opacity + bidirectional HEX/HEXA, RGB/RGBA, HSL, HWB, OKLCH, CMYK, CSS name, and WCAG contrast).
  - **10 · Text & Code Diff** (line-by-line LCS comparison with `+`/`-` highlights, counts, and ignore whitespace/case options).
  - **11 · Live Regex Tester** (match highlighting, capture groups `$1..$n`, and quick presets).
- **Blog & Technical Notes (`blog.html` / `~/blog`):** client-side Markdown blog engine reading `blog/*.md` + `blog/posts.json`, with YAML frontmatter (`title`, `date`, `tags`, `summary`), reading time, full-text search, collapsible tag filtering, pagination (9 posts per page), and Giscus comments synced with theme and language (via GitHub Discussions).
- **8-bit Arcade (`arcade.html` / `~/arcade`):** 8-bit Snake on Canvas (keyboard + mobile D-pad + local high score) and Code Typing Test (WPM and accuracy in Python, Rust, C#, and Bash).
- **Finance & Accounting (`finance.html` / `~/financas`):** Compound Interest with Canvas chart, SAC vs Price Simulator (with installment table), and Real Return via Fisher Equation.
- **My Setup (`uses.html` / `~/uses`):** **60 FPS interactive WebGL2 3D scene** (zero dependencies) recreating the workstation (Ultrawide Monitor + top TV + PC Rig with spinning fans on the right + vertical UmbrelOS Mini PC Homelab on the left), `Room / Desk / PC Rig / Server / Orbit` cameras, clickable raycasting with specs pop-up, and full inventory.
- **ML & Algorithms Visual Lab (`lab.html` / `~/lab`):** interactive Linear Regression (OLS) and K-Means Clustering on Canvas + **A\*** vs **BFS** grid pathfinding.
- **Color PDF Resume (`@media print`):** **CV / PDF** button formatting the portfolio into a clean white-paper layout while preserving colors, 8-bit skill bars, heatmap, and full links on separate lines.
- **Direct Contact Form:** integrated with **Web3Forms** featuring accessible validation (`:user-invalid` + `aria-invalid`), anti-spam protection (*honeypot*), and automatic `mailto:` fallback.
- **SEO & Social Sharing:** Open Graph image (`og-image.png`), Twitter Card (`summary_large_image`), and `Person` structured data in `JSON-LD`.

---

## Project Structure

```text
.
├── index.html                  # Main portfolio (GitHub Pages root entrypoint)
├── 404.html                    # Terminal-themed 404 page (GitHub Pages root)
├── sw.js                       # Service Worker (Network-First + offline cache, '/' scope)
├── manifest.webmanifest        # PWA Manifest (installable on mobile and desktop)
├── .nojekyll                   # Disables Jekyll processing on GitHub Pages
├── README.md                   # English documentation (default)
├── README.pt-BR.md             # Portuguese documentation
├── build.sh                    # Validates and assembles the published site in _site/ (--serve runs a local server)
├── .github/workflows/pages.yml # Deploy: runs build.sh and publishes _site/ to GitHub Pages
├── scripts/
│   ├── build.mjs               # Assembles _site/: friendly-URL pages, one page per post, and legacy redirects
│   └── serve.py                # Local server that mimics GitHub Pages
└── src/
    ├── pages/                  # Secondary modules (published without /src/pages and without .html)
    │   ├── tools.html          # Suite of 11 offline web tools (/tools)
    │   ├── blog.html           # Bilingual Markdown Blog & Notes (/blog/ and /blog/<slug>)
    │   ├── arcade.html         # 8-bit Arcade: Snake, Typing, Breakout, 2048 & Memory (/arcade)
    │   ├── finance.html        # Finance & Accounting: 8 interactive simulators (/finance)
    │   ├── uses.html           # Interactive 3D Setup & Hardware Inventory (/uses)
    │   └── lab.html            # Visual Lab: ML (OLS/K-Means) & A*/BFS Pathfinding (/lab)
    ├── css/
    │   └── styles.css          # Design tokens for 6 themes, responsive layout, and @media print
    ├── js/
    │   ├── app.js              # Main portfolio logic, terminal, GitHub telemetry & contact form
    │   ├── nav.js              # Shared adaptive sidebar, submenus, Ctrl+K palette & footer
    │   ├── shell.js            # Shared workspace shell across secondary modules
    │   ├── sfx.js              # Optional 8-bit sound synthesizer (Web Audio API) + PWA registration
    │   ├── tools.js            # Logic for 11 offline tools, search, and favorites
    │   ├── blog.js             # Bilingual PT/EN Markdown parser, figures & tag filtering
    │   ├── arcade.js           # 5 retro 8-bit games + favorites & high scores
    │   ├── finance.js          # 8 financial/accounting calculators + Canvas chart & favorites
    │   ├── uses.js             # Localization, clickable hardware modals, and 3D wiring
    │   ├── setup3d.js          # 60 FPS WebGL2 engine (GLSL shaders, orbital camera & raycasting)
    │   └── lab.js              # Linear Regression, K-Means, and A*/BFS Pathfinding on Canvas
    ├── assets/
    │   ├── favicon.svg         # 8-bit vector icon
    │   ├── icon-192.png        # 192×192 PWA icon
    │   ├── icon-512.png        # 512×512 PWA icon
    │   └── og-image.png        # Social media preview card (1200×630)
    └── blog/
        ├── posts.json          # Blog article index
        ├── img/                # Article screenshots & media
        └── *.md                # Bilingual PT/EN Markdown articles
```

---

## Running Locally

The site is 100% static. Use the root script, which generates the blog post pages, validates the files, and starts a local server that mimics GitHub Pages (extensionless URLs such as `/tools` and `/blog/<slug>`, plus the `404.html` fallback):

```bash
./build.sh --serve        # default port 8000
./build.sh --serve 3000   # custom port
```

Then open `http://localhost:8000`. To stop, press `Ctrl+C`.

> ⚠️ Don't use `python3 -m http.server`: it doesn't resolve extensionless URLs (`/tools` would 404 locally, even though it works on GitHub Pages).

### Friendly URLs

| Page | URL |
|---|---|
| Portfolio | `/` |
| Modules | `/tools`, `/arcade`, `/finance`, `/uses`, `/lab` |
| Blog | `/blog/` and `/blog/<post-slug>` |

Source files stay organized in `src/pages/`; `./build.sh` assembles the published version in `_site/` (git-ignored), with pages at the root, one page per post (`/blog/<slug>`), redirects for legacy links (`/src/pages/*.html`, `blog.html#slug`), and automatic SEO outputs (`sitemap.xml`, `robots.txt`, canonical links, and per-post Open Graph / meta description tags).

> ⚙️ **One-time GitHub setup:** under *Settings → Pages → Build and deployment → Source*, select **GitHub Actions**. From then on, every push to `main` runs the workflow and publishes the site.

---

## Contact Form Setup (Web3Forms)

In `src/js/app.js`, set your public [Web3Forms](https://web3forms.com) **Access Key**:

```js
const CONTACT_FORM_CONFIG = {
  web3formsAccessKey: 'your-access-key-here'
};
```

> **Security note:** the Web3Forms `access_key` is a public client-side identifier (it does not grant access to your account or email). While empty, the form automatically falls back to opening the user's email client (`mailto:`).

---

## Deployment

Deployment is automatic via **GitHub Pages** from the `main` branch:

Before committing, **always** run the pre-deploy script (especially when adding/removing posts):

```bash
./build.sh
git add .
git commit -m "feat: update portfolio"
git push origin main
```

---

## Contact

- **Email:** rezendepauloh@gmail.com
- **LinkedIn:** [linkedin.com/in/rezendepaulo](https://www.linkedin.com/in/rezendepaulo/)
- **GitHub:** [github.com/rezendepauloh](https://github.com/rezendepauloh)
- **X:** [@dash_01](https://x.com/dash_01)
