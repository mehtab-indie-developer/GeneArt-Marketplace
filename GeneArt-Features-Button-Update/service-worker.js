const CACHE_PREFIX = "geneart-shell-";
const CACHE_NAME = "geneart-shell-v2";
const OFFLINE_URL = "/offline.html";
const WIDGET_TAG = "geneart-quick-links";

const CORE_ASSETS = [
  "/",
  "/index.html",
  "/upload.html",
  "/notes.html",
  "/share.html",
  OFFLINE_URL,
  "/manifest.webmanifest",
  "/styles.css",
  "/pwa-window-controls.css",
  "/widgets/geneart-quick-links-template.json",
  "/widgets/geneart-quick-links-data.json",
  "/app.js",
  "/upload.css",
  "/upload.js",
  "/upload-providers.js",
  "/music-player.css",
  "/music-player.js",
  "/ui-asset-packs.js",
  "/apps-games-extra.js",
  "/texture-library.js",
  "/texture-library-batch-02.js",
  "/texture-library-batch-03.js",
  "/vfx-lab.js",
  "/ads.js",
  "/category-ads.css",
  "/feature-ads.css",
  "/art-globe.css",
  "/assets/branding/geneart-logo.webp",
  "/assets/pwa/geneart-icon-192-20261214.png",
  "/assets/pwa/geneart-icon-512-20261214.png",
  "/assets/pwa/geneart-maskable-512-20261214.png"
];

async function cacheOne(cache, path) {
  try {
    const request = new Request(path, { cache: "reload", credentials: "same-origin" });
    const response = await fetch(request);
    if (response && response.ok && response.type !== "opaque") {
      await cache.put(path, response.clone());
    }
  } catch (error) {
    // A single unavailable optional asset must not prevent the app shell installing.
  }
}

async function refreshShellAssets() {
  const cache = await caches.open(CACHE_NAME);
  await Promise.all(CORE_ASSETS.map(path => cacheOne(cache, path)));
}

async function updateGeneArtWidget(widget) {
  if (!self.widgets || !widget || !widget.definition) return;
  const definition = widget.definition;
  const templatePath = definition.msAcTemplate || definition.ms_ac_template;
  const dataPath = definition.data;
  if (!templatePath) return;

  const templateUrl = new URL(templatePath, self.location.origin);
  const dataUrl = dataPath ? new URL(dataPath, self.location.origin) : null;
  if (templateUrl.origin !== self.location.origin || (dataUrl && dataUrl.origin !== self.location.origin)) return;

  const templateResponse = await fetch(templateUrl, { cache: "no-store" });
  if (!templateResponse.ok) return;
  const template = await templateResponse.text();

  let data = "{}";
  if (dataUrl) {
    const dataResponse = await fetch(dataUrl, { cache: "no-store" });
    if (!dataResponse.ok) return;
    data = await dataResponse.text();
  }

  await self.widgets.updateByTag(definition.tag || WIDGET_TAG, { template, data });
}

async function updateWidgetByTag() {
  if (!self.widgets || typeof self.widgets.getByTag !== "function") return;
  const widget = await self.widgets.getByTag(WIDGET_TAG);
  if (widget) await updateGeneArtWidget(widget);
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    refreshShellAssets().then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
      .then(() => updateWidgetByTag().catch(() => {}))
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/model-proxy/")) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          await cache.put(url.pathname, response.clone());
        }
        return response;
      } catch (error) {
        const cached = await cache.match(request, { ignoreSearch: true })
          || (url.pathname !== "/" ? await cache.match("/") : null)
          || await cache.match(OFFLINE_URL);
        return cached || new Response(
          "GeneArt is offline. Please reconnect and try again.",
          { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } }
        );
      }
    })());
    return;
  }

  // Cache app resources and small images; never cache APIs, uploads, audio, video or archives.
  if (/\.(?:css|js|mjs|png|jpe?g|webp|svg|ico|woff2?)$/i.test(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request, { ignoreSearch: true });
      try {
        const response = await fetch(request);
        const contentLength = Number(response.headers.get("content-length") || 0);
        if (response && response.ok && response.type !== "opaque" && (!contentLength || contentLength <= 5 * 1024 * 1024)) {
          await cache.put(url.pathname, response.clone());
        }
        return response;
      } catch (error) {
        return cached || new Response("This GeneArt resource is not available offline.", {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
      }
    })());
  }
});

// Background Sync: refresh the GeneArt app shell when connectivity is restored.
self.addEventListener("sync", (event) => {
  if (event.tag === "geneart-refresh-shell") {
    event.waitUntil(refreshShellAssets());
  }
});

// Periodic Background Sync: request a daily refresh where the browser permits it.
self.addEventListener("periodicsync", (event) => {
  if (event.tag === "geneart-periodic-refresh") {
    event.waitUntil(refreshShellAssets());
  } else if (event.tag === WIDGET_TAG) {
    event.waitUntil(updateWidgetByTag());
  }
});

// Push display handling is ready for a push service. Delivery still requires a
// VAPID key, stored subscriptions and a server endpoint to send messages.
self.addEventListener("push", (event) => {
  let payload = {};
  try { payload = event.data ? event.data.json() : {}; }
  catch (error) { payload = { body: event.data ? event.data.text() : "" }; }

  const title = String(payload.title || "GeneArt update").slice(0, 90);
  const body = String(payload.body || "There is a new update from GeneArt.").slice(0, 220);
  let target = "/";
  try {
    const candidate = new URL(payload.url || "/", self.location.origin);
    if (candidate.origin === self.location.origin) target = candidate.pathname + candidate.search + candidate.hash;
  } catch (error) {}

  event.waitUntil(self.registration.showNotification(title, {
    body,
    icon: "/assets/pwa/geneart-icon-192-20261214.png",
    badge: "/assets/pwa/geneart-icon-192-20261214.png",
    tag: "geneart-update",
    data: { url: target }
  }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target = event.notification.data && event.notification.data.url
    ? event.notification.data.url
    : "/";
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      if ("focus" in client) {
        await client.focus();
        if ("navigate" in client) await client.navigate(target);
        return;
      }
    }
    await self.clients.openWindow(target);
  })());
});

// Windows 11 PWA Widgets (available only in supported Windows/Edge widget hosts).
self.addEventListener("widgetinstall", (event) => {
  if (!event.widget || !event.widget.definition || (event.widget.definition.tag || WIDGET_TAG) !== WIDGET_TAG) return;
  event.waitUntil((async () => {
    if (self.registration.periodicSync) {
      try {
        const tags = await self.registration.periodicSync.getTags();
        if (!tags.includes(WIDGET_TAG)) {
          await self.registration.periodicSync.register(WIDGET_TAG, { minInterval: 24 * 60 * 60 * 1000 });
        }
      } catch (error) {}
    }
    await updateGeneArtWidget(event.widget);
  })());
});

self.addEventListener("widgetresume", (event) => {
  if (event.widget && event.widget.definition && (event.widget.definition.tag || WIDGET_TAG) === WIDGET_TAG) {
    event.waitUntil(updateGeneArtWidget(event.widget));
  }
});

self.addEventListener("widgetuninstall", (event) => {
  if (!event.widget || !self.registration.periodicSync) return;
  const tag = event.widget.definition && event.widget.definition.tag;
  if (tag === WIDGET_TAG) {
    event.waitUntil(
      self.registration.periodicSync.getTags()
        .then(tags => tags.includes(WIDGET_TAG) ? self.registration.periodicSync.unregister(WIDGET_TAG) : undefined)
        .catch(() => {})
    );
  }
});

self.addEventListener("widgetclick", (event) => {
  const destinations = {
    "open-explore": "/#explore",
    "open-upload": "/upload.html",
    "open-notes": "/notes.html?new=1"
  };
  const target = destinations[event.action];
  if (target) event.waitUntil(self.clients.openWindow(target));
});
