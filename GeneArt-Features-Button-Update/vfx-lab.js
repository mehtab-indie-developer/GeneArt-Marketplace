'use strict';

let geneArtVFXRuntime = null;
function cleanupGeneArtVFXRuntime() {
  const runtime = geneArtVFXRuntime;
  if (!runtime) return;
  if (runtime.raf) cancelAnimationFrame(runtime.raf);
  if (runtime.resizeObserver) runtime.resizeObserver.disconnect();
  if (runtime.resizeHandler) window.removeEventListener('resize', runtime.resizeHandler);
  if (runtime.root && runtime.handlers) {
    runtime.root.removeEventListener('click', runtime.handlers.click);
    runtime.root.removeEventListener('input', runtime.handlers.input);
    runtime.root.removeEventListener('change', runtime.handlers.change);
  }
  if (runtime.stage && runtime.pointerHandlers) {
    runtime.stage.removeEventListener('pointermove', runtime.pointerHandlers.move);
    runtime.stage.removeEventListener('pointerdown', runtime.pointerHandlers.down);
    runtime.stage.removeEventListener('pointerleave', runtime.pointerHandlers.leave);
  }
  geneArtVFXRuntime = null;
}

function showGeneArtVFXAsset(asset) {
  cleanupGeneArtVFXRuntime();
  const saved = state.saved.includes(asset.id);
  const creator = String(asset.creatorName || asset.creator || asset.author || 'Creator details not supplied').trim();
  const license = String(asset.license || asset.licence || 'License not supplied').trim();
  const platforms = (Array.isArray(asset.platforms) ? asset.platforms : []).map(platformMarkup).join('');
  const tags = (Array.isArray(asset.tags) ? asset.tags : []).map(tag => '<span class="ga-vfx-tag">#' + escapeHTML(tag) + '</span>').join('');
  const subtypes = (Array.isArray(asset.subcategories) ? asset.subcategories : []).join(' · ');
  const isSourcePack = !!(asset && asset.vfxAssetPack && asset.downloadUrl);
  const sourcePackPreviewMarkup = '<div class="ga-vfx-screen-shell"><div class="ga-vfx-screen ga-vfx-source-pack-screen">' +
    '<img src="' + escapeHTML(geneArtResolveAssetUrl(asset.image || '')) + '" alt="' + escapeHTML(asset.name + ' official original particle atlas preview') + '" loading="lazy" decoding="async">' +
    '<span class="ga-vfx-source-pack-label">' + escapeHTML(asset.vfxPreviewCaption || 'ORIGINAL SOURCE PACK PREVIEW · PNG TEXTURES') + '</span>' +
    '</div></div>';
  const sourcePackDetailsMarkup = isSourcePack && Array.isArray(asset.vfxPackDetails) && asset.vfxPackDetails.length
    ? '<div class="ga-vfx-info-divider"></div><div class="ga-vfx-spec-heading"><span>PACK CONTENTS</span><small>VERIFIED SOURCE FILES</small></div>' +
      '<div class="ga-vfx-spec-grid">' + asset.vfxPackDetails.map(item =>
        '<div><small>' + escapeHTML(item.label || 'DETAIL') + '</small><strong>' + escapeHTML(item.value || '') + '</strong></div>'
      ).join('') + '</div>'
    : '';
  const sourcePackWorkflowMarkup = isSourcePack && Array.isArray(asset.vfxWorkflowGuidance) && asset.vfxWorkflowGuidance.length
    ? '<div class="ga-vfx-info-divider"></div><div class="ga-vfx-spec-heading"><span>ENGINE WORKFLOW NOTES</span><small>TEXTURES ONLY · NO NATIVE PROJECTS</small></div>' +
      '<div class="ga-vfx-spec-grid">' + asset.vfxWorkflowGuidance.map(item =>
        '<div><small>' + escapeHTML(item.label || 'WORKFLOW') + '</small><strong>' + escapeHTML(item.value || '') + '</strong></div>'
      ).join('') + '</div>'
    : '';
  const sourcePackDownloadMarkup = '<div class="ga-vfx-transport ga-vfx-source-pack-transport">' +
    '<a class="ga-vfx-source-download" href="' + escapeHTML(geneArtResolveAssetUrl(asset.downloadUrl || '')) + '" download="' + escapeHTML(asset.downloadFilename || 'source-pack.zip') + '">↓ DOWNLOAD ORIGINAL SOURCE ZIP</a>' +
    '<span class="ga-vfx-transport-note">' + escapeHTML(asset.fileSize || 'SOURCE ZIP') + ' · ' + escapeHTML(license) + '</span>' +
    '</div>';
  const markup =
    '<div class="ga-vfx-detail-page">' +
      '<header class="ga-vfx-topbar">' +
        '<div class="ga-vfx-brand"><span class="ga-vfx-brand-mark">FX</span><div><strong>GENEART / VFX LAB</strong><small>INTERACTIVE EFFECT LIBRARY</small></div></div>' +
        '<div class="ga-vfx-top-status"><i></i> ' + (isSourcePack ? 'ORIGINAL ASSET PACK' : 'REALTIME VIEWPORT') + ' <span>·</span> ' + (isSourcePack ? 'SOURCE PNG FILES' : 'BROWSER SIMULATION') + '</div>' +
        '<a class="ga-vfx-close" href="./index.html?home=1#top" aria-label="Return to GeneArt home">← BACK TO HOME</a>' +
      '</header>' +
      '<main class="ga-vfx-main">' +
        '<div class="ga-vfx-hero-grid">' +
          '<section class="ga-vfx-preview-column">' +
            '<div class="ga-vfx-section-heading"><div><span class="ga-vfx-section-kicker">01 / ' + (isSourcePack ? 'ORIGINAL ASSET FILES' : 'LIVE EFFECT STAGE') + '</span><h2>' + (isSourcePack ? 'Source Pack' : 'VFX Preview') + ' <em>' + (isSourcePack ? 'Preview' : 'Viewport') + '</em></h2></div><span class="ga-vfx-live-chip"><i></i> ' + (isSourcePack ? 'SOURCE FILES' : 'LIVE SIMULATION') + '</span></div>' +
            '<div class="ga-vfx-screen-shell"' + (isSourcePack ? ' hidden' : '') + '>' +
              '<div class="ga-vfx-screen" data-vfx-stage data-environment="nebula" data-lighting="cinematic">' +
                '<canvas data-vfx-canvas aria-label="Animated procedural visual effects preview"></canvas>' +
                '<div class="ga-vfx-screen-vignette"></div>' +
                '<div class="ga-vfx-hud-top"><span><i></i> GENEART FX / ' + escapeHTML(String(asset.vfxScene || 'particles').toUpperCase()) + '</span><span data-vfx-clock>00:00.00</span></div>' +
                '<div class="ga-vfx-crosshair" aria-hidden="true"><i></i><b></b></div>' +
                '<div class="ga-vfx-hud-bottom"><span>CLICK THE STAGE TO TRIGGER A PULSE</span><span>WEB RENDER / INTERACTIVE</span></div>' +
                '<span class="ga-vfx-screen-corner ga-vfx-corner-tl"></span><span class="ga-vfx-screen-corner ga-vfx-corner-tr"></span><span class="ga-vfx-screen-corner ga-vfx-corner-bl"></span><span class="ga-vfx-screen-corner ga-vfx-corner-br"></span>' +
              '</div>' +
            '</div>' +
            '<div class="ga-vfx-transport"' + (isSourcePack ? ' hidden' : '') + '>' +
              '<button type="button" class="ga-vfx-transport-primary" data-vfx-action="play" aria-pressed="true">Ⅱ PAUSE PREVIEW</button>' +
              '<button type="button" data-vfx-action="burst">✦ TRIGGER PULSE</button>' +
              '<button type="button" data-vfx-action="restart">↺ RESTART</button>' +
              '<button type="button" class="ga-vfx-download-button" data-vfx-action="download">↓ DOWNLOAD PREVIEW PNG</button>' +
              '<span class="ga-vfx-transport-note">PNG EXPORT / CURRENT FRAME</span>' +
            '</div>' +
            (isSourcePack ? sourcePackPreviewMarkup + sourcePackDownloadMarkup : '') +
            '<section class="ga-vfx-control-deck" aria-label="VFX viewport controls"' + (isSourcePack ? ' hidden' : '') + '>' +
              '<div class="ga-vfx-control-heading"><span>02 / ENVIRONMENT & LIGHTING</span><small>VIEWPORT CONTROLS</small></div>' +
              '<div class="ga-vfx-control-grid">' +
                '<label class="ga-vfx-field"><span>ENVIRONMENT</span><select data-vfx-environment><option value="nebula">Nebula Expanse</option><option value="storm">Stormfront Ridge</option><option value="frozen">Frozen Night</option><option value="desert">Ember Dunes</option></select></label>' +
                '<label class="ga-vfx-field"><span>LIGHTING RIG</span><select data-vfx-lighting><option value="cinematic">Cinematic Rim Light</option><option value="reactor">Reactor / High Energy</option><option value="moonlit">Moonlit Soft Fill</option></select></label>' +
                '<label class="ga-vfx-slider"><span>ENERGY / BLOOM <output data-vfx-energy-value>78%</output></span><input type="range" min="20" max="100" value="78" data-vfx-energy></label>' +
                '<label class="ga-vfx-slider"><span>LIGHTNING <output data-vfx-lightning-value>62%</output></span><input type="range" min="0" max="100" value="62" data-vfx-lightning></label>' +
                '<label class="ga-vfx-slider ga-vfx-slider-wide"><span>SIMULATION SPEED <output data-vfx-speed-value>100%</output></span><input type="range" min="40" max="160" value="100" data-vfx-speed></label>' +
              '</div>' +
              '<p class="ga-vfx-control-hint">Change the environment, lighting and electrical intensity while the effect is running. Move the pointer across the viewport for a subtle parallax response.</p>' +
            '</section>' +
          '</section>' +
          '<aside class="ga-vfx-info-panel">' +
            '<div class="ga-vfx-info-kicker"><span>VFX ASSET / SHOWCASE</span><i></i><span>' + escapeHTML(subtypes || 'VISUAL EFFECTS') + '</span></div>' +
            '<h1 id="modalTitle">' + escapeHTML(asset.name) + '</h1>' +
            '<div class="ga-vfx-badges">' + (isSourcePack ? '<span>CC0 SOURCE PACK</span><span>ORIGINAL PNGS</span><span>DIRECT ZIP DOWNLOAD</span>' : '<span>✦ REALTIME PREVIEW</span><span>FREE SHOWCASE</span><span>INTERACTIVE</span>') + '</div>' +
            '<p class="ga-vfx-description">' + escapeHTML(asset.description || 'Explore this interactive visual effect in the GeneArt viewport.') + '</p>' +
            '<div class="ga-vfx-info-divider"></div>' +
            '<div class="ga-vfx-spec-heading"><span>03 / EFFECT PROFILE</span><small>SIMULATION DATA</small></div>' +
            '<div class="ga-vfx-spec-grid">' +
              '<div><small>EFFECT FAMILY</small><strong>' + escapeHTML(asset.vfxType || subtypes || 'Visual Effects') + '</strong></div>' +
              '<div><small>PREVIEW MODE</small><strong>' + escapeHTML(isSourcePack ? 'Original source-pack image' : (asset.vfxQuality || 'Realtime browser preview')) + '</strong></div>' +
              '<div class="ga-vfx-spec-wide"><small>RENDER PIPELINE</small><strong>' + escapeHTML(asset.vfxPipeline || 'Procedural realtime effect') + '</strong></div>' +
              '<div class="ga-vfx-spec-wide"><small>PACKAGE STATUS</small><strong>' + (isSourcePack ? 'Original source ZIP attached · direct download available' : 'Interactive demo · source package not attached') + '</strong></div>' +
            '</div>' +
            sourcePackDetailsMarkup +
            sourcePackWorkflowMarkup +
            '<div class="ga-vfx-info-divider"></div>' +
            '<section class="ga-vfx-owner-block">' +
              '<div class="ga-vfx-meta-heading"><span>04 / CREATOR</span><small>ORIGIN & ATTRIBUTION</small></div>' +
              '<div class="ga-vfx-creator-row"><span class="ga-vfx-owner-avatar">ZN</span><div><small>CREATED BY</small><strong>' + escapeHTML(creator) + '</strong><span>GeneArt showcase contributor</span></div><button type="button" class="ga-vfx-copy-button" data-vfx-copy-creator="' + escapeHTML(creator) + '">COPY CREATOR</button></div>' +
            '</section>' +
            '<section class="ga-vfx-license-block">' +
              '<div class="ga-vfx-meta-heading"><span>05 / LICENSE</span><small>USAGE INFORMATION</small></div>' +
              '<div class="ga-vfx-license-card"><div><small>LISTING LICENSE</small><strong>' + escapeHTML(license) + '</strong></div><button type="button" class="ga-vfx-copy-license" data-copy-license="' + escapeHTML(getAssetAttribution(asset)) + '" title="Copy asset, creator and license">COPY ATTRIBUTION ↗</button></div>' +
              '<p>' + escapeHTML(asset.licenseNote || (isSourcePack ? 'Original source files are provided in the ZIP. Check the included license text before redistribution.' : 'This is a browser showcase. No native project, plugin, source simulation or redistribution package is attached to this demo.')) + '</p>' +
              (isSourcePack && asset.sourceUrl ? '<p class="ga-vfx-source-page-link"><a href="' + escapeHTML(asset.sourceUrl) + '" target="_blank" rel="noopener noreferrer">OPEN ORIGINAL CREATOR PAGE ↗</a></p>' : '') +
            '</section>' +
            '<section class="ga-vfx-platform-block">' +
              '<div class="ga-vfx-meta-heading"><span>06 / PLATFORM COMPATIBILITY</span><small>WORKFLOW TARGETS</small></div>' +
              '<div class="ga-vfx-platforms">' + (platforms || '<span class="ga-vfx-platform-note">Platform details not supplied.</span>') + '</div>' +
              '<p>' + escapeHTML(asset.compatibility || 'Compatibility guidance is a workflow reference, not a verified native project package.') + '</p>' +
            '</section>' +
            '<div class="ga-vfx-tag-list">' + tags + '</div>' +
            '<div class="ga-vfx-action-row"><button type="button" class="ga-vfx-save-button" data-modal-save="' + escapeHTML(asset.id) + '">' + (saved ? '♥ SAVED TO LIBRARY' : '♡ SAVE TO LIBRARY') + '</button><span>GENEART / ZGENE NETWORK STUDIO</span></div>' +
          '</aside>' +
        '</div>' +
        '<section class="ga-vfx-related-wrap" aria-label="Related VFX examples">' + relatedItemsMarkup(asset) + '</section>' +
        '<footer class="ga-vfx-footer"><span>GENEART / VISUAL EFFECTS LIBRARY</span><span>SIMULATE · EXPLORE · CREATE</span></footer>' +
      '</main>' +
    '</div>';
  openModal(markup);
  const panel = $('.modal-panel');
  if (panel) panel.classList.add('ga-vfx-modal-panel');
  const backdrop = $('#modalBackdrop');
  if (backdrop) backdrop.classList.add('ga-fullscreen-detail-open');
  const root = $('#modalContent .ga-vfx-detail-page');
  if (!root) return;

  // Close the in-page detail modal rather than reloading the homepage.
  // The shared close routine restores the exact card/page scroll position and
  // clears all modal scroll locks without resetting the user's current listing.
  const backHomeButton = root.querySelector('.ga-vfx-close');
  if (backHomeButton && !backHomeButton.dataset.vfxBackClickBound) {
    backHomeButton.dataset.vfxBackClickBound = 'true';
    backHomeButton.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      closeModal();
    });
  }

  // Source-pack ZIPs are fetched explicitly and saved as a Blob. This avoids
  // browser/static-host inconsistencies with the download attribute on large files.
  const sourceZipLink = root.querySelector('.ga-vfx-source-download');
  if (sourceZipLink && !sourceZipLink.dataset.vfxDownloadClickBound) {
    sourceZipLink.dataset.vfxDownloadClickBound = 'true';
    sourceZipLink.addEventListener('click', async event => {
      event.preventDefault();
      event.stopPropagation();
      if (sourceZipLink.dataset.vfxDownloading === 'true') return;
      const sourceUrl = sourceZipLink.href;
      if (!sourceUrl) {
        showToast('The original VFX ZIP URL is missing.');
        return;
      }
      const originalLabel = sourceZipLink.textContent;
      sourceZipLink.dataset.vfxDownloading = 'true';
      sourceZipLink.setAttribute('aria-busy', 'true');
      sourceZipLink.textContent = 'PREPARING SOURCE ZIP…';
      try {
        const response = await fetch(sourceUrl, { credentials: 'same-origin', cache: 'force-cache' });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const blob = await response.blob();
        if (!blob.size) throw new Error('The ZIP file is empty.');
        const objectUrl = URL.createObjectURL(blob);
        const downloadLink = document.createElement('a');
        downloadLink.href = objectUrl;
        downloadLink.download = sourceZipLink.getAttribute('download') || 'source-pack.zip';
        downloadLink.style.display = 'none';
        document.body.appendChild(downloadLink);
        downloadLink.click();
        downloadLink.remove();
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 30000);
        showGeneArtDownloadAnimation(asset.name, 'ORIGINAL SOURCE ZIP');
      } catch (error) {
        console.error('GeneArt VFX source ZIP download failed:', error);
        showToast('Could not download the original VFX ZIP. Please retry.');
      } finally {
        sourceZipLink.dataset.vfxDownloading = 'false';
        sourceZipLink.removeAttribute('aria-busy');
        if (sourceZipLink.isConnected) sourceZipLink.textContent = originalLabel;
      }
    });
  }

  // Source-pack pages do not start the live canvas runtime, so common actions
  // must be bound here rather than only inside initGeneArtVFXViewport().
  const creatorCopyButton = root.querySelector('[data-vfx-copy-creator]');
  if (creatorCopyButton && !creatorCopyButton.dataset.copyClickBound) {
    creatorCopyButton.dataset.copyClickBound = 'true';
    creatorCopyButton.addEventListener('click', async event => {
      event.preventDefault();
      event.stopPropagation();
      const originalLabel = creatorCopyButton.dataset.originalLabel || creatorCopyButton.textContent.trim() || 'COPY CREATOR';
      creatorCopyButton.dataset.originalLabel = originalLabel;
      creatorCopyButton.disabled = true;
      creatorCopyButton.textContent = 'COPYING…';
      try {
        await copyTextToClipboard(creatorCopyButton.dataset.vfxCopyCreator || '');
        creatorCopyButton.textContent = 'COPIED ✓';
        showToast('Creator name copied.');
      } catch (_) {
        creatorCopyButton.textContent = 'RETRY COPY';
        showToast('Could not copy the creator name. Check browser clipboard permissions.');
      }
      window.setTimeout(() => {
        if (!creatorCopyButton.isConnected) return;
        creatorCopyButton.disabled = false;
        creatorCopyButton.textContent = originalLabel;
      }, 1400);
    });
  }

  const licenseCopyButton = root.querySelector('[data-copy-license]');
  if (licenseCopyButton && !licenseCopyButton.dataset.vfxCopyClickBound) {
    licenseCopyButton.dataset.vfxCopyClickBound = 'true';
    licenseCopyButton.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      handleLicenseCopy(licenseCopyButton);
    });
  }

  const saveButton = root.querySelector('.ga-vfx-save-button');
  if (saveButton && !saveButton.dataset.vfxSaveClickBound) {
    saveButton.dataset.vfxSaveClickBound = 'true';
    saveButton.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      toggleSaved(asset.id);
      showGeneArtVFXAsset(asset);
    });
  }

  bindAssetOpeners(root);
  if (!isSourcePack) initGeneArtVFXViewport(asset);
}

function initGeneArtVFXViewport(asset) {
  cleanupGeneArtVFXRuntime();
  const root = $('#modalContent .ga-vfx-detail-page');
  const stage = root && root.querySelector('[data-vfx-stage]');
  const canvas = root && root.querySelector('[data-vfx-canvas]');
  if (!root || !stage || !canvas) return;
  const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
  if (!ctx) return;
  const state = {
    running: true, elapsed: 0, lastFrame: 0, lastClockTick: -1, dpr: 1, width: 1, height: 1,
    environment: 'nebula', lighting: 'cinematic', energy: 0.78, lightning: 0.62,
    speed: 1, pointerX: 0, pointerY: 0, burstAt: -10, burstX: 0.5, burstY: 0.5
  };
  const palettes = {
    nebula: { top: '#050716', mid: '#101d43', low: '#070b19', glow: '#6879ff', haze: 'rgba(97,70,255,.25)', horizon: '#101a39' },
    storm: { top: '#050a15', mid: '#142b42', low: '#08101b', glow: '#68c9ff', haze: 'rgba(61,137,191,.25)', horizon: '#102638' },
    frozen: { top: '#071321', mid: '#123c50', low: '#07121c', glow: '#9aeaff', haze: 'rgba(90,218,255,.23)', horizon: '#123549' },
    desert: { top: '#1a0b13', mid: '#512326', low: '#100b13', glow: '#ffad60', haze: 'rgba(255,112,60,.21)', horizon: '#341722' }
  };
  const seeded = function (value) {
    const x = Math.sin(value * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  const resize = function () {
    if (!stage.isConnected) return;
    const rect = stage.getBoundingClientRect();
    state.width = Math.max(1, rect.width);
    state.height = Math.max(1, rect.height);
    state.dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    canvas.width = Math.round(state.width * state.dpr);
    canvas.height = Math.round(state.height * state.dpr);
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
  };
  const setControlReadouts = function () {
    const energy = root.querySelector('[data-vfx-energy-value]');
    const lightning = root.querySelector('[data-vfx-lightning-value]');
    const speed = root.querySelector('[data-vfx-speed-value]');
    if (energy) energy.textContent = Math.round(state.energy * 100) + '%';
    if (lightning) lightning.textContent = Math.round(state.lightning * 100) + '%';
    if (speed) speed.textContent = Math.round(state.speed * 100) + '%';
  };
  const drawBackground = function (t, w, h) {
    const p = palettes[state.environment] || palettes.nebula;
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, p.top); bg.addColorStop(0.55, p.mid); bg.addColorStop(1, p.low);
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    const cx = w * (0.5 + state.pointerX * 0.018);
    const cy = h * (0.49 + state.pointerY * 0.014);
    const haze = ctx.createRadialGradient(cx, cy, 3, cx, cy, Math.max(w, h) * 0.58);
    haze.addColorStop(0, p.haze); haze.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = haze; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 74; i++) {
      const x = seeded(i + 4) * w, y = seeded(i + 117) * h * 0.78;
      const twinkle = 0.24 + (0.5 + 0.5 * Math.sin(t * (0.7 + seeded(i + 44)) + i)) * 0.55;
      ctx.fillStyle = 'rgba(225,244,255,' + twinkle.toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(x, y, 0.45 + seeded(i + 77) * 1.25, 0, Math.PI * 2); ctx.fill();
    }
    if (state.environment === 'storm' || state.environment === 'desert' || state.environment === 'frozen') {
      const base = h * 0.72;
      ctx.fillStyle = p.horizon; ctx.beginPath(); ctx.moveTo(0, h);
      for (let x = 0; x <= w + 20; x += Math.max(18, w / 28)) {
        const y = base + Math.sin(x * 0.012 + t * 0.08) * h * 0.025 + Math.sin(x * 0.031) * h * 0.018;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    }
    const horizon = h * 0.73;
    ctx.save();
    ctx.strokeStyle = state.environment === 'desert' ? 'rgba(255,174,115,.12)' : 'rgba(113,207,255,.105)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 11; i++) {
      const progress = i / 10, y = horizon + progress * progress * h * 0.38;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    const vanishing = w * 0.5 + state.pointerX * 16;
    for (let i = -10; i <= 10; i++) {
      ctx.beginPath(); ctx.moveTo(vanishing, horizon); ctx.lineTo(vanishing + i * w * 0.11, h); ctx.stroke();
    }
    ctx.restore();
  };
  const drawPortal = function (t, w, h, scale) {
    const cx = w * (0.5 + state.pointerX * 0.022), cy = h * (0.49 + state.pointerY * 0.018);
    const radius = Math.min(w, h) * 0.245 * (scale || 1);
    const p = palettes[state.environment] || palettes.nebula;
    const power = state.energy * (state.lighting === 'reactor' ? 1.35 : state.lighting === 'moonlit' ? 0.72 : 1);
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    const halo = ctx.createRadialGradient(cx, cy, radius * 0.12, cx, cy, radius * 2.45);
    halo.addColorStop(0, 'rgba(205,244,255,' + (0.12 * power) + ')'); halo.addColorStop(0.35, p.haze); halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo; ctx.fillRect(cx - radius * 2.5, cy - radius * 2.5, radius * 5, radius * 5);
    ctx.translate(cx, cy); ctx.scale(1, 0.78);
    for (let i = 0; i < 5; i++) {
      ctx.save(); ctx.rotate(t * (i % 2 ? -0.19 : 0.13) + i * 0.37);
      ctx.beginPath(); ctx.ellipse(0, 0, radius * (1 + i * 0.105), radius * (1 + i * 0.105), 0, 0, Math.PI * 2);
      ctx.setLineDash(i % 2 ? [7, 12] : [2, 9]); ctx.lineDashOffset = -t * (17 + i * 9);
      ctx.lineWidth = i === 0 ? 3.4 : 1.2;
      ctx.strokeStyle = i % 2 ? 'rgba(131,215,255,.62)' : 'rgba(215,225,255,.8)';
      ctx.shadowColor = p.glow; ctx.shadowBlur = 13 + state.energy * 24; ctx.stroke(); ctx.restore();
    }
    ctx.setLineDash([]);
    const core = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 0.93);
    core.addColorStop(0, 'rgba(247,254,255,' + (0.78 * power) + ')');
    core.addColorStop(0.18, 'rgba(128,224,255,' + (0.56 * power) + ')');
    core.addColorStop(0.48, 'rgba(91,105,255,.34)'); core.addColorStop(1, 'rgba(39,31,111,0)');
    ctx.fillStyle = core; ctx.beginPath(); ctx.arc(0, 0, radius * 0.96, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 56; i++) {
      const angle = i * 2.399 + t * (0.25 + (i % 3) * 0.09);
      const orbit = radius * (0.78 + seeded(i + 19) * 0.78);
      const x = cx + Math.cos(angle) * orbit, y = cy + Math.sin(angle) * orbit * 0.78;
      const r = 0.7 + seeded(i + 51) * 1.9;
      ctx.fillStyle = i % 4 ? 'rgba(166,229,255,.8)' : 'rgba(255,255,255,.95)';
      ctx.shadowColor = p.glow; ctx.shadowBlur = 7 + state.energy * 12;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };
  const drawLightning = function (t, w, h) {
    if (state.lightning <= 0.01) return;
    const phase = (t * 0.83) % 1;
    if (phase > 0.16) return;
    const flash = (1 - phase / 0.16) * state.lightning, p = palettes[state.environment] || palettes.nebula;
    const targetX = w * (0.5 + state.pointerX * 0.06), targetY = h * 0.46;
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    const boltCount = state.environment === 'storm' ? 4 : 2;
    for (let b = 0; b < boltCount; b++) {
      const startX = w * (0.18 + seeded(b + 67) * 0.64), endX = targetX + (seeded(b + 100) - 0.5) * w * 0.6;
      const endY = targetY + (seeded(b + 123) - 0.5) * h * 0.48;
      let x = startX, y = -h * 0.04;
      ctx.beginPath(); ctx.moveTo(x, y);
      for (let i = 1; i <= 12; i++) {
        const k = i / 12;
        x = startX + (endX - startX) * k + (seeded(Math.floor(t * 11) * 13 + i * 9 + b) - 0.5) * w * 0.09;
        y = -h * 0.04 + (endY + h * 0.04) * k; ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(116,217,255,' + (0.76 * flash) + ')';
      ctx.lineWidth = 1.4 + state.lightning * 2; ctx.shadowColor = '#a9efff'; ctx.shadowBlur = 22 * flash; ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,' + (0.82 * flash) + ')'; ctx.lineWidth = 0.8 + state.lightning; ctx.shadowBlur = 8 * flash; ctx.stroke();
    }
    const glow = ctx.createRadialGradient(targetX, targetY, 0, targetX, targetY, Math.max(w, h) * 0.54);
    glow.addColorStop(0, 'rgba(181,236,255,' + (0.24 * flash) + ')'); glow.addColorStop(1, 'rgba(70,150,255,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h); ctx.restore();
  };
  const drawParticles = function (t, w, h) {
    const cx = w * 0.5, cy = h * 0.5, radius = Math.min(w, h) * 0.36;
    const p = palettes[state.environment] || palettes.nebula;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 150; i++) {
      const angle = i * 2.399 + t * (0.12 + seeded(i + 44) * 0.48);
      const wave = 0.66 + 0.28 * Math.sin(t * 1.45 + i * 0.21);
      const distance = radius * (0.18 + seeded(i + 3) * wave);
      const x = cx + Math.cos(angle) * distance * (1 + state.pointerX * 0.05);
      const y = cy + Math.sin(angle) * distance * 0.72;
      const r = (0.55 + seeded(i + 92) * 2.1) * (0.6 + state.energy * 0.75);
      ctx.fillStyle = i % 7 === 0 ? 'rgba(255,255,255,.96)' : p.glow;
      ctx.shadowColor = p.glow; ctx.shadowBlur = 7 + 15 * state.energy;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = 0; i < 22; i++) {
      const angle = i * Math.PI / 11 + t * 0.3, inner = radius * 0.13, outer = radius * (0.54 + 0.1 * Math.sin(t * 1.7 + i));
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
      ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer * 0.72);
      ctx.strokeStyle = 'rgba(159,225,255,' + (0.12 + state.energy * 0.42) + ')'; ctx.lineWidth = 0.6 + (i % 3) * 0.42; ctx.stroke();
    }
    const shock = (t * 0.42) % 1;
    ctx.beginPath(); ctx.ellipse(cx, cy, radius * (0.25 + shock * 1.05), radius * (0.18 + shock * 0.74), 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(179,231,255,' + ((1 - shock) * 0.48 * state.energy) + ')';
    ctx.lineWidth = 1 + (1 - shock) * 3; ctx.shadowBlur = 14; ctx.stroke(); ctx.restore();
  };
  const drawEmbers = function (t, w, h) {
    const p = palettes[state.environment] || palettes.desert, cx = w * 0.5, cy = h * 0.66;
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(w, h) * 0.52);
    glow.addColorStop(0, 'rgba(255,169,78,' + (0.3 * state.energy) + ')'); glow.addColorStop(0.42, 'rgba(217,76,48,.12)'); glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 115; i++) {
      const x = seeded(i + 11) * w + Math.sin(t * 0.8 + i) * 14;
      const travel = (seeded(i + 31) * 1.3 + t * (0.08 + seeded(i + 45) * 0.18)) % 1;
      const y = h * (0.97 - travel * 0.88), r = 0.6 + seeded(i + 65) * 2.5;
      const alpha = 0.22 + (1 - travel) * 0.62;
      ctx.fillStyle = i % 6 ? 'rgba(255,128,54,' + alpha + ')' : 'rgba(255,232,174,' + alpha + ')';
      ctx.shadowColor = p.glow; ctx.shadowBlur = 5 + state.energy * 12;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };
  const drawFrame = function (timestamp) {
    if (!root.isConnected) { cleanupGeneArtVFXRuntime(); return; }
    if (!state.lastFrame) state.lastFrame = timestamp;
    const dt = Math.min(0.05, Math.max(0, (timestamp - state.lastFrame) / 1000));
    state.lastFrame = timestamp;
    if (state.running) state.elapsed += dt * state.speed;
    const w = state.width, h = state.height, t = state.elapsed;
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    drawBackground(t, w, h);
    if (asset.vfxScene === 'portal') drawPortal(t, w, h, 1.08);
    else if (asset.vfxScene === 'lightning') { drawPortal(t, w, h, 0.86); drawParticles(t, w, h); }
    else if (asset.vfxScene === 'embers') { drawEmbers(t, w, h); drawPortal(t * 0.6, w, h, 0.62); }
    else { drawPortal(t, w, h, 0.85); drawParticles(t, w, h); }
    drawLightning(t, w, h);
    const burstAge = t - state.burstAt;
    if (burstAge >= 0 && burstAge < 1.15) {
      const r = Math.min(w, h) * (0.05 + burstAge * 0.62);
      ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.beginPath();
      ctx.arc(state.burstX * w, state.burstY * h, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(204,244,255,' + ((1 - burstAge / 1.15) * 0.8) + ')';
      ctx.lineWidth = 2.5; ctx.shadowColor = '#7ddfff'; ctx.shadowBlur = 22; ctx.stroke(); ctx.restore();
    }
    const clock = root.querySelector('[data-vfx-clock]');
    if (clock && Math.floor(timestamp / 180) !== state.lastClockTick) {
      state.lastClockTick = Math.floor(timestamp / 180);
      const seconds = Math.floor(t);
      clock.textContent = String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0') + '.' + String(Math.floor((t % 1) * 100)).padStart(2, '0');
    }
    geneArtVFXRuntime.raf = requestAnimationFrame(drawFrame);
  };
  const change = function (event) {
    const target = event.target;
    if (target.matches('[data-vfx-environment]')) {
      state.environment = target.value; stage.dataset.environment = state.environment;
    } else if (target.matches('[data-vfx-lighting]')) {
      state.lighting = target.value; stage.dataset.lighting = state.lighting;
    }
  };
  const input = function (event) {
    const target = event.target;
    if (target.matches('[data-vfx-energy]')) state.energy = Number(target.value) / 100;
    if (target.matches('[data-vfx-lightning]')) state.lightning = Number(target.value) / 100;
    if (target.matches('[data-vfx-speed]')) state.speed = Number(target.value) / 100;
    const energy = root.querySelector('[data-vfx-energy-value]');
    const lightning = root.querySelector('[data-vfx-lightning-value]');
    const speed = root.querySelector('[data-vfx-speed-value]');
    if (energy) energy.textContent = Math.round(state.energy * 100) + '%';
    if (lightning) lightning.textContent = Math.round(state.lightning * 100) + '%';
    if (speed) speed.textContent = Math.round(state.speed * 100) + '%';
  };
  const click = async function (event) {
    const action = event.target.closest('[data-vfx-action]');
    if (action) {
      const kind = action.dataset.vfxAction;
      if (kind === 'play') {
        state.running = !state.running;
        action.textContent = state.running ? 'Ⅱ PAUSE PREVIEW' : '▶ PLAY PREVIEW';
        action.setAttribute('aria-pressed', String(state.running));
      } else if (kind === 'restart') {
        state.elapsed = 0; state.burstAt = -10; state.running = true;
        const play = root.querySelector('[data-vfx-action="play"]');
        if (play) { play.textContent = 'Ⅱ PAUSE PREVIEW'; play.setAttribute('aria-pressed', 'true'); }
      } else if (kind === 'burst') {
        state.burstAt = state.elapsed; state.burstX = 0.5; state.burstY = 0.5;
      } else if (kind === 'download') {
        if (typeof canvas.toBlob !== 'function') {
          showToast('PNG export is not supported by this browser.');
        } else {
          const fileName = String(asset.name || 'geneart-vfx-preview')
            .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-preview.png';
          canvas.toBlob(blob => {
            if (!blob) { showToast('Could not export this VFX frame.'); return; }
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url; link.download = fileName;
            document.body.appendChild(link); link.click(); link.remove();
            window.setTimeout(() => URL.revokeObjectURL(url), 1500);
            showToast('VFX preview PNG downloaded.');
          }, 'image/png');
        }
      }
    }
  };
  const pointerMove = function (event) {
    const rect = stage.getBoundingClientRect();
    state.pointerX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
    state.pointerY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
  };
  const pointerDown = function (event) {
    const rect = stage.getBoundingClientRect();
    state.burstX = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    state.burstY = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    state.burstAt = state.elapsed;
    stage.classList.add('is-vfx-pulsing');
  };
  const pointerLeave = function () {
    state.pointerX *= 0.25; state.pointerY *= 0.25; stage.classList.remove('is-vfx-pulsing');
  };
  root.addEventListener('click', click); root.addEventListener('input', input); root.addEventListener('change', change);
  stage.addEventListener('pointermove', pointerMove); stage.addEventListener('pointerdown', pointerDown); stage.addEventListener('pointerleave', pointerLeave);
  const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  const resizeHandler = resize;
  if (resizeObserver) resizeObserver.observe(stage); else window.addEventListener('resize', resizeHandler);
  resize();
  const runtime = { root: root, stage: stage, raf: 0, resizeObserver: resizeObserver, resizeHandler: resizeHandler,
    handlers: { click: click, input: input, change: change },
    pointerHandlers: { move: pointerMove, down: pointerDown, leave: pointerLeave } };
  geneArtVFXRuntime = runtime;
  runtime.raf = requestAnimationFrame(drawFrame);
}
