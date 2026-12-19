// Paulo Henrique Rezende — Offline-Ready Service Worker (Network-First for app shell)
const CACHE_NAME = 'phr-portfolio-v14';
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/404.html',
  '/manifest.webmanifest',
  '/src/pages/tools.html',
  '/src/pages/blog.html',
  '/src/pages/arcade.html',
  '/src/pages/finance.html',
  '/src/pages/uses.html',
  '/src/pages/lab.html',
  '/src/css/styles.css',
  '/src/js/app.js',
  '/src/js/nav.js',
  '/src/js/shell.js',
  '/src/js/sfx.js',
  '/src/js/tools.js',
  '/src/js/blog.js',
  '/src/js/arcade.js',
  '/src/js/finance.js',
  '/src/js/uses.js',
  '/src/js/setup3d.js',
  '/src/js/lab.js',
  '/src/blog/posts.json',
  '/src/assets/favicon.svg',
  '/src/assets/icon-192.png',
  '/src/assets/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
      .catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(request).then((cached) => cached || caches.match('/index.html')))
  );
});
