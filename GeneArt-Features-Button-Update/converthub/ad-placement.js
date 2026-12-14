/* Move ConvertHub's compact ad immediately below the conversion/results area. */
(() => {
  'use strict';
  const root = document.querySelector('.tool-root');
  const ad = document.querySelector('.ga-feature-ad-section.ga-converter-inline-ad');
  if (!root || !ad) return;

  const placeAd = () => {
    const main = root.querySelector('.tool-main');
    const results = main && main.querySelector('#resultsPanel');
    const help = main && main.querySelector('.help-panel');
    if (!main || !results || !help) return false;

    if (ad.parentElement !== main || ad.previousElementSibling !== results) {
      main.insertBefore(ad, help);
    }
    return true;
  };

  if (placeAd()) return;
  const observer = new MutationObserver(() => {
    if (placeAd()) observer.disconnect();
  });
  observer.observe(root, { childList: true, subtree: true });
})();
