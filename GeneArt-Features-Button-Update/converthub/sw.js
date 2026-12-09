'use strict';
const CACHE_NAME = 'geneart-converthub-shell-v10';
const ENGINE_CACHE = CACHE_NAME + '-engines';
const SHELL = [
  './',
  './index.html',
  './converthub.css?v=20261209-home-install-01',
  './converthub.js?v=20261209-home-button-01',
  './pwa.js?v=20261209-pwa06',
  './manifest.json',
  './icon-192.svg',
  './icon-512.svg',
  './visuals/image.svg',
  './visuals/audio.svg',
  './visuals/video.svg',
  './visuals/pdf.svg',
  './visuals/documents.svg',
  './visuals/data.svg',
  './visuals/archives.svg',
  './visuals/models3d.svg',
  './visuals/depth.svg',
  './visuals/vector.svg',
  './tools/image.html',
  './tools/audio.html',
  './tools/video.html',
  './tools/pdf.html',
  './tools/documents.html',
  './tools/data.html',
  './tools/archives.html',
  './tools/3d-models.html',
  './tools/2d-to-3d.html',
  './tools/vector.html'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key =>
        key.startsWith('geneart-converthub-') &&
        key !== CACHE_NAME &&
        key !== ENGINE_CACHE
      ).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const approvedEngineHosts = [
    'cdn.jsdelivr.net',
    'esm.sh',
    'unpkg.com',
    'cdnjs.cloudflare.com'
  ];

  // Browser engines are fetched from public CDNs on first use. Cache
  // successful CORS responses so that previously used engines can work offline.
  if (approvedEngineHosts.includes(url.hostname)) {
    event.respondWith(
      caches.open(ENGINE_CACHE).then(async cache => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok && response.type !== 'opaque') {
          await cache.put(request, response.clone());
        }
        return response;
      }).catch(async error => {
        const cached = await caches.match(request);
        if (cached) return cached;
        throw error;
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then(response => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        return response;
      }).catch(async () =>
        (await caches.match(request)) || (await caches.match('./index.html'))
      )
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }))
  );
});
