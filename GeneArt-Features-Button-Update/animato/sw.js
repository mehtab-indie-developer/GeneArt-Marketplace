'use strict';

const CACHE_NAME = 'geneart-animato-shell-v6';
const ENGINE_CACHE = CACHE_NAME + '-engines';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './animato-icon.svg',
  './animato.css?v=20261210-upright-character-motion-fix-01',
  './animato.js?v=20261210-upright-character-motion-fix-01',
  './pwa.js?v=20261210-upright-character-motion-fix-01',
  '../assets/features/cards/animato.webp',
  '../assets/3dmodel/scene.gltf',
  '../assets/3dmodel/scene.bin',
  '../assets/3dmodel/Boots_baseColor.jpeg',
  '../assets/3dmodel/Hair_baseColor.jpeg',
  '../assets/3dmodel/Implants_baseColor.jpeg',
  '../assets/3dmodel/Pants_baseColor.jpeg',
  '../assets/3dmodel/Pouch_baseColor.jpeg',
  '../assets/3dmodel/Switer_baseColor.jpeg',
  '../assets/3dmodel/VioletBody_baseColor.jpeg'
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
        key.startsWith('geneart-animato-') &&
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
  const approvedEngineHosts = ['cdn.jsdelivr.net', 'storage.googleapis.com'];

  // Cache browser-loaded Three.js and camera pose dependencies after first online use.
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
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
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
