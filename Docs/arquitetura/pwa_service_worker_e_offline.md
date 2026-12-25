🌐 **Language / Idioma:** **English** | [Português (PT-BR)](pwa_service_worker_e_offline.pt-BR.md)

# PWA, Service Worker & Offline Strategy

[← Back to Docs Index](../README.md)

## Service Worker (`sw.js`)

The Service Worker operates at the root scope (`/`) using a **Network-First with Cache Fallback** strategy:

- **Cache Name:** `phr-portfolio-v20` (bump this version whenever cached core assets change significantly).
- **Install Phase:** Precaches the root entrypoint (`/`), `404.html`, `manifest.webmanifest`, all module routes (`/tools`, `/blog/`, `/arcade`, `/finance`, `/uses`, `/lab`), `src/css/styles.css`, all JS modules in `src/js/`, `src/blog/posts.json`, and PWA icons, then calls `self.skipWaiting()`.
- **Activate Phase:** Deletes any cache whose key differs from `CACHE_NAME` and calls `self.clients.claim()`.
- **Fetch Phase:** Only intercepts same-origin `GET` requests. Attempts network first; on HTTP `200` (`basic`), clones and stores the response in `CACHE_NAME`. If offline or network fails, falls back to the cached match or `/`.

## Web App Manifest (`manifest.webmanifest`)

- **Display mode:** `standalone` (`start_url: "/"`, `scope: "/"`)
- **Theme colors:** `#1a1b26` (Tokyo Night dark background)
- **Icons:** `icon-192.png` (maskable), `icon-512.png` (maskable), and `favicon.svg`
- **Shortcuts:** Quick OS-level app shortcuts to `~/tools` (`/tools`) and `~/home` (`/`).
