// Paulo Henrique Rezende — Offline-Ready Service Worker (Network-First for app shell)
const CACHE_NAME = 'phr-portfolio-v10';
const PRECACHE_URLS = [
  './',
  './index.html',
  './tools.html',
  './blog.html',
  './arcade.html',
  './finance.html',
  './uses.html',
  './lab.html',
  './404.html',
  './styles.css',
  './app.js',
  './tools.js',
  './blog.js',
  './blog/posts.json',
  './shell.js',
  './nav.js',
  './setup3d.js',
  './arcade.js',
  './finance.js',
  './uses.js',
  './lab.js',
  './sfx.js',
  './favicon.svg',
  './icon-192.png',
  './icon-512.png',
  './manifest.webmanifest'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // Only cache same-origin static assets (never intercept GitHub/Web3Forms external APIs)
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(() => caches.match(request).then((cached) => cached || caches.match('./index.html')))
  );
});
