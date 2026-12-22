const CACHE_NAME = 'follow-object-v3';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  // Стратегия network-first: при наличии сети берём свежий файл,
  // а при отсутствии сети отдаём из кэша.
  event.respondWith(
    fetch(event.request).then((resp) => {
      try {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
      } catch (e) {}
      return resp;
    }).catch(() => {
      return caches.match(event.request).then((cached) => cached || caches.match('./index.html'));
    })
  );
});
