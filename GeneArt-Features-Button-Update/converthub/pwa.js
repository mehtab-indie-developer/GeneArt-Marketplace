(() => {
  'use strict';

  let deferredInstallPrompt = null;
  const scriptUrl = document.currentScript?.src || new URL('pwa.js', location.href).href;
  const installRequested = new URLSearchParams(location.search).get('install') === '1';

  function showHelp(text) {
    const help = document.getElementById('installHelp');
    if (!help) return;
    help.textContent = text;
    help.hidden = false;
  }

  function isAppleMobile() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  // Capture the browser's one-time install event as soon as it is available.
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
    if (button) button.hidden = true;
    showHelp('ConvertHub has been installed on this device. You can open it from your apps.');
  });

  function initialiseInstallExperience() {
    const button = document.getElementById('installAppButton');
    const standalone = window.matchMedia &&
      (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true);

    if (standalone && button) button.hidden = true;
    if (button && deferredInstallPrompt) button.dataset.ready = 'true';

    if (installRequested && !standalone) {
      showHelp('To add ConvertHub to your device, select “Install app” in this header. Your browser will show the installation option when supported.');
      if (button) {
        button.classList.add('is-install-target');
        button.focus({ preventScroll: true });
      }
    }

    if (button && !button.dataset.installHandler) {
      button.dataset.installHandler = 'true';
      button.addEventListener('click', async () => {
        if (!deferredInstallPrompt) {
          showHelp(isAppleMobile()
            ? 'On iPhone or iPad, open this page in Safari, tap Share, then choose Add to Home Screen.'
            : 'In Chrome or Edge, open the browser menu and choose “Install ConvertHub” or “Apps → Install this site as an app”. Installation is available only when the browser and site meet install requirements.');
          return;
        }

        const promptEvent = deferredInstallPrompt;
        deferredInstallPrompt = null;
        button.disabled = true;
        try {
          await promptEvent.prompt();
          const choice = await promptEvent.userChoice;
          showHelp(choice?.outcome === 'accepted'
            ? 'Installation accepted. Look for ConvertHub in your apps.'
            : 'Installation was cancelled. You can install it later from your browser menu.');
          button.dataset.ready = 'false';
        } catch (error) {
          console.warn('ConvertHub install prompt could not be opened:', error);
          showHelp('The browser could not open its installation prompt. Open the browser menu and choose “Install ConvertHub” or “Add to Home Screen”.');
          button.dataset.ready = 'false';
        } finally {
          button.disabled = false;
        }
      });
    }

    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      const workerUrl = new URL('sw.js', scriptUrl);
      navigator.serviceWorker.register(workerUrl.href, { scope: workerUrl.pathname.slice(0, -5) })
        .catch(error => console.warn('ConvertHub app-shell caching could not be enabled:', error));
    }
  }

  // The tool header is built at DOMContentLoaded; register after it exists.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialiseInstallExperience, { once: true });
  } else {
    initialiseInstallExperience();
  }
})();