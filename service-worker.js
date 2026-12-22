const CACHE_NAME = 'vmctk-library-v3';
const ASSETS_TO_CACHE = [
  './manifest.json',
  './LOGO VMC.webp',
  './LOGO_VMC_white.webp',
  './LOGO_192.png',
  './LOGO_512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = event.request.url;
  if (
    event.request.mode === 'navigate' ||
    url.endsWith('.html') ||
    url.includes('docs.google.com') ||
    url.includes('script.google.com')
  ) {
    event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
    return;
  }
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
});
