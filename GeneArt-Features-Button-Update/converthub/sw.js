'use strict';
const CACHE_NAME = 'geneart-converthub-shell-v2';
const SHELL = [
  './',
  './index.html',
  './converthub.css?v=20261209-pwa',
  './converthub.css?v=20261209-engines',
  './converthub.js?v=20261209-engines',
  './pwa.js?v=20261209-pwa',
  './manifest.json',
  './icon-192.svg',
  './icon-512.svg',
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
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('geneart-converthub-') && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(response => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      return response;
    }).catch(async () => (await caches.match(request)) || (await caches.match('./index.html'))));
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
    }
    return response;
  })));
});
