(() => {
  'use strict';
  let deferredInstallPrompt = null;
  const scriptUrl = document.currentScript?.src || new URL('pwa.js', location.href).href;

  // Capture this event immediately: browsers dispatch it only once per page load.
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    const button = document.getElementById('installAppButton');
    if (button) {
      button.hidden = false;
      button.textContent = 'Install app ↓';
      button.dataset.ready = 'true';
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    const button = document.getElementById('installAppButton');
    const help = document.getElementById('installHelp');
    if (button) button.hidden = true;
    if (help) {
      help.hidden = false;
      help.textContent = 'ConvertHub has been installed on this device.';
    }
  });

  function initialiseInstallExperience() {
    const button = document.getElementById('installAppButton');
    const help = document.getElementById('installHelp');
    const standalone = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;

    if (standalone && button) button.hidden = true;
    if (button && deferredInstallPrompt) button.dataset.ready = 'true';

    if (button) {
      button.addEventListener('click', async () => {
        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          const choice = await deferredInstallPrompt.userChoice;
          if (help) {
            help.hidden = false;
            help.textContent = choice.outcome === 'accepted'
              ? 'Installation accepted. Look for ConvertHub in your apps.'
              : 'Installation was cancelled. You can install it later from your browser menu.';
          }
          deferredInstallPrompt = null;
          button.dataset.ready = 'false';
          return;
        }
        if (help) {
          help.hidden = false;
          help.textContent = /iphone|ipad|ipod/i.test(navigator.userAgent)
            ? 'On iPhone or iPad: open ConvertHub in Safari, tap Share, then choose Add to Home Screen.'
            : 'In Chrome or Edge: open the browser menu and choose Install ConvertHub or Apps → Install this site as an app.';
        }
      });
    }

    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      const workerUrl = new URL('sw.js', scriptUrl);
      navigator.serviceWorker.register(workerUrl.href, { scope: workerUrl.pathname.slice(0, -5) })
        .catch(error => console.warn('ConvertHub app-shell caching could not be enabled:', error));
    }
  }

  // Converter workspaces create their header on DOMContentLoaded. A deferred
  // script runs while readyState is "interactive", before that event fires.
  if (!document.getElementById('installAppButton')) {
    document.addEventListener('DOMContentLoaded', initialiseInstallExperience, { once: true });
  } else {
    initialiseInstallExperience();
  }
})();