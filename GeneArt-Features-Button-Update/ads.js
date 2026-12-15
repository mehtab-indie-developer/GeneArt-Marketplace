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
    if (width >= 748) return AD.iframe.desktop;
    if (width >= 488) return AD.iframe.tablet;
    return AD.iframe.mobile;
  }
  function responsiveCategoryBanner(width) {
    return width >= 488 ? AD.iframe.tablet : AD.iframe.mobile;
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


  let nativeWrap = null;
  let nativeHomeParent = null;
  let nativeHomeNextSibling = null;

  function rememberNativeWrap() {
    if (nativeWrap) return;
    nativeWrap = document.querySelector('.ga-native-ad-wrap');
    if (!nativeWrap) return;
    nativeHomeParent = nativeWrap.parentNode;
    nativeHomeNextSibling = nativeWrap.nextSibling;
  }

  function createPopupAdGroup(target, className) {
    if (!target) return null;
    let group = Array.from(target.children).find(child => child.classList && child.classList.contains(className));
    if (group) return group;
    group = document.createElement('section');
    group.className = className;
    group.setAttribute('aria-label', 'Sponsored banner and native advertisements');
    group.innerHTML =
      '<span class="ga-ad-slot-label">ADVERTISEMENT</span>' +
      '<div class="ga-ad-slot-frame" data-ga-ad-slot="popup-banner"></div>' +
      '<div class="ga-native-ad-dock" data-ga-native-dock></div>';
    target.appendChild(group);
    const banner = group.querySelector('[data-ga-ad-slot="popup-banner"]');
    createSlotAd(banner, responsiveBanner(slotWidth(group) || window.innerWidth || document.documentElement.clientWidth));
    return group;
  }

  function mountModalAds() {
    const host = document.getElementById('modalContent');
    if (!host || !host.children.length) return;
    const target = host.querySelector('.support-popup-content') ||
      host.querySelector('.asset-detail-page, .material-detail-page, .ga-model-detail-page, .ga-vrm-detail-page, .audio-detail-page, .ga-app-store-page, .ga-tools-detail-page, .ga-animation-detail-page, .ga-art-detail, .ga-vfx-detail-page') ||
      host;
    createPopupAdGroup(target, 'ga-popup-ad-group');
    syncNativePlacement();
  }

  function mountAboutAds() {
    const overlay = document.getElementById('aboutOverlay');
    if (!overlay || overlay.hidden) return;
    const main = overlay.querySelector('.about-overlay-main');
    if (!main) return;
    const group = createPopupAdGroup(main, 'ga-about-popup-ad-group');
    const footer = main.querySelector('.about-overlay-foot');
    if (group && footer && group.nextElementSibling !== footer) main.insertBefore(group, footer);
    syncNativePlacement();
  }

  function syncNativePlacement() {
    rememberNativeWrap();
    if (!nativeWrap) return;
    const modal = document.getElementById('modalBackdrop');
    const about = document.getElementById('aboutOverlay');
    let dock = null;
    if (modal && !modal.hidden) {
      dock = document.querySelector('#modalContent [data-ga-native-dock]');
    }
    if (!dock && about && !about.hidden) {
      dock = document.querySelector('#aboutOverlay [data-ga-native-dock]');
    }
    if (dock) {
      if (nativeWrap.parentNode !== dock) dock.appendChild(nativeWrap);
      nativeWrap.classList.add('ga-native-ad-in-popup');
      return;
    }
    nativeWrap.classList.remove('ga-native-ad-in-popup');
    if (nativeHomeParent && nativeWrap.parentNode !== nativeHomeParent) {
      if (nativeHomeNextSibling && nativeHomeNextSibling.parentNode === nativeHomeParent) {
        nativeHomeParent.insertBefore(nativeWrap, nativeHomeNextSibling);
      } else {
        nativeHomeParent.appendChild(nativeWrap);
      }
    }
  }

  function mountStaticSlots() {
    const viewportWidth = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
    const viewportHeight = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);
    document.querySelectorAll('[data-ga-ad-slot="wide"], [data-ga-ad-slot="about-section"], [data-ga-ad-slot="upload-top"], [data-ga-ad-slot="upload-footer"]').forEach(function (slot) {
      createSlotAd(slot, responsiveBanner(slotWidth(slot) || viewportWidth));
    });
    document.querySelectorAll('[data-ga-ad-slot="sidebar"]').forEach(function (slot) {
      createSlotAd(slot, responsiveSidebar(viewportWidth, viewportHeight));
    });
  }

  function mountCategoryAd() {
    const section = document.getElementById('categoryInlineAd');
    const label = document.getElementById('resultsLabel');
    if (!section || !label) return;
    const labelText = String(label.textContent || '');
    const isCategoryView = !!labelText.trim() && !/all categories/i.test(labelText);
    section.hidden = !isCategoryView;
    if (!isCategoryView) return;
    const slot = section.querySelector('[data-ga-ad-slot="category-inline"]');
    const width = slotWidth(slot) || window.innerWidth || document.documentElement.clientWidth;
    createSlotAd(slot, responsiveCategoryBanner(width));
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
    rememberNativeWrap();
    mountStaticSlots();
    const modalHost = document.getElementById('modalContent');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const aboutOverlay = document.getElementById('aboutOverlay');

    if ('MutationObserver' in window) {
      const assetGrid = document.getElementById('assetGrid');
      if (assetGrid) {
        const categoryAdObserver = new MutationObserver(mountCategoryAd);
        categoryAdObserver.observe(assetGrid, { childList: true });
      }
      if (modalHost) {
        const modalObserver = new MutationObserver(mountModalAds);
        modalObserver.observe(modalHost, { childList: true, subtree: true });
      }
      if (modalBackdrop) {
        const modalVisibilityObserver = new MutationObserver(function () {
          mountModalAds();
          syncNativePlacement();
        });
        modalVisibilityObserver.observe(modalBackdrop, { attributes: true, attributeFilter: ['hidden', 'aria-hidden'] });
      }
      if (aboutOverlay) {
        const aboutObserver = new MutationObserver(function () {
          if (!aboutOverlay.hidden) mountAboutAds();
          syncNativePlacement();
        });
        aboutObserver.observe(aboutOverlay, { attributes: true, attributeFilter: ['hidden'] });
      }
    }

    if (modalHost && modalHost.children.length) mountModalAds();
    if (aboutOverlay && !aboutOverlay.hidden) mountAboutAds();
    mountCategoryAd();
    syncNativePlacement();
    mountSocialBar();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
