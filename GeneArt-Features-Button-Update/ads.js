/* GeneArt advertising placements — Adsterra publisher codes supplied by the site owner. */
(function () {
  'use strict';
  const AD = {
    socialBar: 'https://bicea.org/14/8cdb9ef4b2ca5a19d26a7e563cef990e',
    iframe: {
      mobile: { key: 'cdc1bb443643ee189dab984ad8148cb5', width: 320, height: 50 },
      tablet: { key: '9483b0dbacf3dfe163121892945e1925', width: 468, height: 60 },
      desktop: { key: '2bd65811290aa2c96f77717f48754553', width: 728, height: 90 },
      square: { key: '417ff172420d30a0d83d9a430a06b427', width: 300, height: 250 },
      verticalCompact: { key: 'acc27723904130147aff765b2845f298', width: 160, height: 300 },
      verticalTall: { key: '0663b2515a165cc45c4353cb44536115', width: 160, height: 600 }
    }
  };
  let iframeQueue = Promise.resolve();

  function createSlotAd(slot, unit) {
    if (!slot || slot.dataset.gaAdMounted === 'true') return;
    slot.dataset.gaAdMounted = 'true';
    slot.classList.add('ga-ad-slot-mounted');
    iframeQueue = iframeQueue.then(function () {
      return new Promise(function (resolve) {
        window.atOptions = {
          key: unit.key, format: 'iframe',
          height: unit.height, width: unit.width, params: {}
        };
        const script = document.createElement('script');
        script.setAttribute('data-cfasync', 'false');
        script.async = false;
        script.src = 'https://bicea.org/22/' + unit.key;
        let settled = false;
        const finish = function () {
          if (settled) return;
          settled = true;
          resolve();
        };
        script.onload = finish;
        script.onerror = function () {
          slot.dataset.gaAdError = 'true';
          finish();
        };
        window.setTimeout(finish, 12000);
        slot.appendChild(script);
      });
    });
  }

  function responsiveBanner(width) {
    if (width >= 700) return AD.iframe.desktop;
    if (width >= 450) return AD.iframe.tablet;
    return AD.iframe.mobile;
  }
  function responsiveSidebar(width, height) {
    if (width >= 1350 && height >= 760) return AD.iframe.verticalTall;
    if (width >= 1000) return AD.iframe.verticalCompact;
    return AD.iframe.square;
  }
  function slotWidth(slot) {
    const parentWidth = slot && slot.parentElement ? slot.parentElement.getBoundingClientRect().width : 0;
    const ownWidth = slot ? slot.getBoundingClientRect().width : 0;
    return Math.max(0, Math.floor(Math.min(
      ownWidth || Number.POSITIVE_INFINITY,
      parentWidth || Number.POSITIVE_INFINITY,
      window.innerWidth || document.documentElement.clientWidth || 0
    )));
  }


  function mountStaticSlots() {
    const viewportWidth = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
    const viewportHeight = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);
    document.querySelectorAll('[data-ga-ad-slot="wide"], [data-ga-ad-slot="upload-footer"]').forEach(function (slot) {
      createSlotAd(slot, responsiveBanner(slotWidth(slot) || viewportWidth));
    });
    document.querySelectorAll('[data-ga-ad-slot="sidebar"]').forEach(function (slot) {
      createSlotAd(slot, responsiveSidebar(viewportWidth, viewportHeight));
    });
  }

  function mountModalAd() {
    const host = document.getElementById('modalContent');
    if (!host) return;
    const detail = host.querySelector(
      '.asset-detail-page, .material-detail-page, .ga-model-detail-page, ' +
      '.ga-vrm-detail-page, .audio-detail-page, .ga-app-store-page, ' +
      '.ga-tools-detail-page, .ga-animation-detail-page, .ga-art-detail, .ga-vfx-detail-page'
    );
    if (!detail || detail.querySelector('.ga-modal-ad-slot')) return;
    const section = document.createElement('section');
    section.className = 'ga-modal-ad-slot';
    section.setAttribute('aria-label', 'Sponsored advertisement');
    section.innerHTML =
      '<span class="ga-ad-slot-label">ADVERTISEMENT</span>' +
      '<div class="ga-ad-slot-frame" data-ga-ad-slot="detail"></div>';
    detail.appendChild(section);
    const detailSlot = section.querySelector('[data-ga-ad-slot="detail"]');
    const width = slotWidth(detail) || window.innerWidth || document.documentElement.clientWidth;
    createSlotAd(detailSlot, responsiveBanner(width));
  }

  function mountSocialBar() {
    if (document.documentElement.dataset.gaSocialBarLoaded === 'true') return;
    document.documentElement.dataset.gaSocialBarLoaded = 'true';
    const script = document.createElement('script');
    script.setAttribute('data-cfasync', 'false');
    script.src = AD.socialBar;
    script.async = true;
    script.onerror = function () { document.documentElement.dataset.gaSocialBarError = 'true'; };
    document.body.appendChild(script);
  }

  function init() {
    mountStaticSlots();
    const modalHost = document.getElementById('modalContent');
    if (modalHost && 'MutationObserver' in window) {
      const observer = new MutationObserver(mountModalAd);
      observer.observe(modalHost, { childList: true, subtree: true });
    }
    mountSocialBar();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
