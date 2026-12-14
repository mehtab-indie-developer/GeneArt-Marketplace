(() => {
  'use strict';

  // ConvertHub is browser-first. Keep offline app-shell caching,
  // but do not expose an app-install prompt.
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    const scriptUrl = document.currentScript?.src || new URL('pwa.js', location.href).href;
    const workerUrl = new URL('sw.js', scriptUrl);
    navigator.serviceWorker.register(workerUrl.href, {
      scope: workerUrl.pathname.slice(0, -5)
    }).catch(error => {
      console.warn('ConvertHub browser cache could not be enabled:', error);
    });
  }
})();
