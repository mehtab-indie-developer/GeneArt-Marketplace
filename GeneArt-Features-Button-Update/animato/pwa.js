(() => {
  'use strict';

  let deferredInstallPrompt = null;
  const installButton = document.getElementById('installAppButton');
  const installHelp = document.getElementById('installHelp');
  const installRequested = new URLSearchParams(location.search).get('install') === '1';

  function showInstallHelp(message) {
    if (!installHelp) return;
    installHelp.textContent = message;
    installHelp.hidden = false;
  }

  function isAppleMobile() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function isStandalone() {
    return Boolean(
      window.matchMedia?.('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    );
  }

  if (isStandalone() && installButton) {
    installButton.hidden = true;
  } else if (installRequested && installButton) {
    showInstallHelp('Add Animato to your device using the Install Animato button. Your browser will offer installation when this site is eligible.');
    installButton.classList.add('is-install-target');
    installButton.focus({ preventScroll: true });
  }

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    if (installButton) {
      installButton.hidden = false;
      installButton.textContent = 'Install Animato ↓';
      installButton.dataset.ready = 'true';
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (installButton) installButton.hidden = true;
    showInstallHelp('Animato is installed. Open it from your desktop or apps menu.');
  });

  if (installButton) {
    installButton.addEventListener('click', async () => {
      if (deferredInstallPrompt) {
        const promptEvent = deferredInstallPrompt;
        deferredInstallPrompt = null;
        installButton.disabled = true;
        try {
          await promptEvent.prompt();
          const choice = await promptEvent.userChoice;
          showInstallHelp(choice?.outcome === 'accepted'
            ? 'Installation accepted. Look for Animato in your apps.'
            : 'Installation was cancelled. You can install Animato later from your browser menu.');
        } catch (error) {
          console.warn('Animato installation prompt could not be opened:', error);
          showInstallHelp('Open the browser menu and choose “Install Animato” or “Apps → Install this site as an app”.');
        } finally {
          installButton.disabled = false;
        }
        return;
      }

      if (isAppleMobile()) {
        showInstallHelp('On iPhone or iPad, open Animato in Safari, tap Share, then choose Add to Home Screen.');
      } else {
        showInstallHelp('In Chrome or Edge, open the browser menu and choose “Install Animato” or “Apps → Install this site as an app”.');
      }
    });
  }

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register(new URL('./sw.js', location.href), { scope: './' })
      .catch(error => console.warn('Animato offline app shell could not be registered:', error));
  }
})();
