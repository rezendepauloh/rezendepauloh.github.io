🌐 **Language / Idioma:** [English](pwa_service_worker_e_offline.md) | **Português (PT-BR)**

# PWA, Service Worker e Estratégia Offline

[← Voltar ao Índice Docs](../README.pt-BR.md)

## Service Worker (`sw.js`)

O Service Worker opera no escopo raiz (`/`) utilizando estratégia **Network-First com Fallback de Cache**:

- **Nome do Cache:** `phr-portfolio-v20` (incremente esta versão sempre que assets essenciais mudarem).
- **Fase Install:** Faz pré-cache da raiz (`/`), `404.html`, `manifest.webmanifest`, todas as rotas dos módulos (`/tools`, `/blog/`, `/arcade`, `/finance`, `/uses`, `/lab`), `src/css/styles.css`, todos os módulos em `src/js/`, `src/blog/posts.json` e ícones PWA, chamando `self.skipWaiting()`.
- **Fase Activate:** Remove caches antigos cuja chave seja diferente de `CACHE_NAME` e executa `self.clients.claim()`.
- **Fase Fetch:** Intercepta apenas requisições `GET` da mesma origem. Tenta a rede primeiro; em respostas HTTP `200` (`basic`), clona e armazena no `CACHE_NAME`. Se offline, retorna o cache correspondente ou `/`.

## Web App Manifest (`manifest.webmanifest`)

- **Modo de exibição:** `standalone` (`start_url: "/"`, `scope: "/"`)
- **Cores do tema:** `#1a1b26` (fundo escuro Tokyo Night)
- **Ícones:** `icon-192.png` (maskable), `icon-512.png` (maskable) e `favicon.svg`
- **Atalhos:** Atalhos rápidos no sistema operacional para `~/tools` (`/tools`) e `~/home` (`/`).
