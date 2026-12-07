const CACHE_NAME = 'medxpert-shell-v1';
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/medxpert.html',
  '/manifest.webmanifest',
  '/favicon.ico',
  '/pwa-icons/apple-touch-icon.png',
  '/pwa-icons/medxpert-192.png',
  '/pwa-icons/medxpert-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys
        .filter((key) => key.startsWith('medxpert-') && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (
    request.method !== 'GET' ||
    url.origin !== self.location.origin ||
    url.pathname === '/api' ||
    url.pathname.startsWith('/api/')
  ) {
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(async () => (
        await caches.match(request, { ignoreSearch: true }) ||
        await caches.match('/index.html')
      ))
    );
    return;
  }

  const isPublicAsset = (
    request.destination === 'script' ||
    request.destination === 'style' ||
    request.destination === 'font' ||
    url.pathname.startsWith('/assets/') ||
    url.pathname.startsWith('/pwa-icons/') ||
    url.pathname.startsWith('/default-') ||
    url.pathname === '/favicon.ico'
  );

  if (!isPublicAsset) return;

  event.respondWith(
    fetch(request).then(async (response) => {
      if (response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    }).catch(async () => (
      await caches.match(request) ||
      Response.error()
    ))
  );
});
