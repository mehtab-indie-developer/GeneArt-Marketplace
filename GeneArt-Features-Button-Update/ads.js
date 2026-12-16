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

  let pendingDownloadControl = null;
  let replayingDownload = false;

  function findDownloadControl(event) {
    const target = event.target instanceof Element ? event.target : event.target && event.target.parentElement;
    if (!target) return null;
    const selectors = [
      'a.download-option',
      'a[data-ga-music-download][href]',
      'a[data-audio-pack-download][href]',
      '[data-download-material]',
      '[data-vrm-download]',
      'button.ga-ui-pack-button[data-ga-ui-pack-asset]',
      '[data-art-download]',
      '[data-art-hdr-download]',
      '[data-art-polyhaven-download]',
      '[data-download-ui-audio]',
      '[data-ga-model-download]',
      'a.ga-play-download-button[href]',
      'a.ga-tool-download-button[href]',
      'a.ga-animation-download-button[href]',
      'button.ga-audio-zip-button',
      'a[download]'
    ].join(',');
    const control = target.closest(selectors);
    if (!control || control.disabled || control.getAttribute('aria-disabled') === 'true') return null;

    const label = [
      control.textContent || '',
      control.getAttribute('aria-label') || '',
      control.getAttribute('title') || ''
    ].join(' ').replace(/\s+/g, ' ').trim();
    const hasDownloadIntent = /\bdownload\b/i.test(label) ||
      control.hasAttribute('download') ||
      control.matches('[data-art-download], [data-art-hdr-download], [data-art-polyhaven-download], [data-download-ui-audio], [data-ga-model-download], [data-ga-ui-pack-asset], [data-download-material], [data-vrm-download], [data-audio-pack-download]');
    if (!hasDownloadIntent) return null;
    if (control.tagName === 'A') {
      const href = control.getAttribute('href');
      if (!href || href === '#' || /^javascript:/i.test(href)) return null;
    }
    return control;
  }

  function dismissDownloadAdPrompt(resumeDownload) {
    const overlay = document.getElementById('gaDownloadAdPrompt');
    const control = pendingDownloadControl;
    pendingDownloadControl = null;
    if (overlay && overlay._gaEscapeHandler) {
      document.removeEventListener('keydown', overlay._gaEscapeHandler, true);
    }
    if (overlay) overlay.remove();

    if (resumeDownload && control && control.isConnected && !control.disabled) {
      replayingDownload = true;
      try {
        control.click();
      } finally {
        window.setTimeout(function () { replayingDownload = false; }, 0);
      }
    } else if (control && control.isConnected) {
      control.focus({ preventScroll: true });
    }
  }

  function showDownloadAdPrompt(control) {
    if (!control || document.getElementById('gaDownloadAdPrompt')) return;
    pendingDownloadControl = control;

    const overlay = document.createElement('div');
    overlay.id = 'gaDownloadAdPrompt';
    overlay.className = 'ga-download-ad-prompt';
    overlay.setAttribute('role', 'presentation');
    overlay.innerHTML =
      '<section class="ga-download-ad-dialog" role="dialog" aria-modal="true" aria-labelledby="gaDownloadAdTitle">' +
        '<button class="ga-download-ad-close" type="button" aria-label="Close download prompt">×</button>' +
        '<span class="ga-download-ad-kicker">GENEART / DOWNLOAD GATEWAY</span>' +
        '<h2 id="gaDownloadAdTitle">Your download is ready</h2>' +
        '<p class="ga-download-ad-copy">A sponsored placement appears below. Continue whenever you are ready; you do not need to click the advertisement.</p>' +
        '<div class="ga-download-ad-slot-wrap"><span class="ga-ad-slot-label">ADVERTISEMENT</span>' +
          '<div class="ga-ad-slot-frame" data-ga-ad-slot="download-prompt" aria-label="Sponsored advertisement"></div>' +
        '</div>' +
        '<div class="ga-download-ad-actions">' +
          '<button class="ga-download-ad-cancel" type="button">Cancel</button>' +
          '<button class="ga-download-ad-continue" type="button">Continue to download <span aria-hidden="true">↓</span></button>' +
        '</div>' +
        '<small class="ga-download-ad-foot">The advertisement is optional to interact with. Do not click ads unless you are interested.</small>' +
      '</section>';

    overlay.addEventListener('click', function (event) {
      if (event.target === overlay || event.target.closest('.ga-download-ad-close, .ga-download-ad-cancel')) {
        dismissDownloadAdPrompt(false);
        return;
      }
      if (event.target.closest('.ga-download-ad-continue')) {
        event.preventDefault();
        dismissDownloadAdPrompt(true);
      }
    });

    const escapeHandler = function (event) {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      dismissDownloadAdPrompt(false);
    };
    overlay._gaEscapeHandler = escapeHandler;
    document.addEventListener('keydown', escapeHandler, true);
    document.body.appendChild(overlay);

    const slot = overlay.querySelector('[data-ga-ad-slot="download-prompt"]');
    createSlotAd(slot, responsiveBanner(slotWidth(slot) || window.innerWidth || document.documentElement.clientWidth));
    const continueButton = overlay.querySelector('.ga-download-ad-continue');
    if (continueButton) continueButton.focus({ preventScroll: true });
  }

  function captureDownloadClicks(event) {
    if (replayingDownload || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const control = findDownloadControl(event);
    if (!control) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    showDownloadAdPrompt(control);
  }

  function init() {
    window.addEventListener('click', captureDownloadClicks, true);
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
