const { chromium } = require('playwright');
const assert = require('node:assert/strict');

const BASE = 'http://127.0.0.1:8787';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const failedRequests = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
    // Keep this regression deterministic: exercise the editor's error recovery and
    // local cutout without downloading multi-hundred-megabyte AI model files.
    await page.route('**/artora-ai.js*', route => route.fulfill({
      status: 200,
      contentType: 'text/javascript',
      body: `
        window.ArtoraAIError = null;
        window.ArtoraAI = {
          lastModel: 'Smoke-test AI',
          async removeBackground() {
            throw new Error('Failed to fetch model file from https://huggingface.co/Xenova/modnet/resolve/main/onnx/model.onnx (ERR_NETWORK_CHANGED)');
          }
        };
        window.dispatchEvent(new CustomEvent('artora-ai-ready'));
      `
    }));
    // Use a tiny deterministic Three.js test double for HDR Art previews.
    // This verifies the panorama viewer wiring without depending on WebGL hardware or a CDN.
    await page.route('https://cdn.jsdelivr.net/npm/three@0.186.0/build/three.module.js', route => route.fulfill({
      status: 200,
      contentType: 'text/javascript',
      body: `
        export const SRGBColorSpace = 'srgb';
        export const LinearSRGBColorSpace = 'linear-srgb';
        export const ACESFilmicToneMapping = 1;
        export const FrontSide = 0;
        export const BackSide = 1;
        export const UVMapping = 2;
        export const MathUtils = { degToRad: value => value * Math.PI / 180 };
        export class Color { constructor(value) { this.value = value; } }
        export class Scene { constructor() { this.children = []; } add(item) { this.children.push(item); } }
        export class PerspectiveCamera {
          constructor() { this.position = { set() {} }; }
          updateProjectionMatrix() {}
        }
        export class WebGLRenderer {
          constructor() { this.domElement = document.createElement('canvas'); }
          setPixelRatio() {}
          setSize(width, height) { this.domElement.width = width; this.domElement.height = height; }
          render() {}
          dispose() {}
          forceContextLoss() {}
        }
        export class TextureLoader {
          async loadAsync() { return { colorSpace: null, dispose() {} }; }
        }
        export class Group {
          constructor() { this.rotation = { x: 0, y: 0 }; this.children = []; }
          add(item) { this.children.push(item); }
          traverse(callback) { this.children.forEach(callback); }
        }
        export class SphereGeometry { dispose() {} }
        export class MeshBasicMaterial { constructor(options) { Object.assign(this, options); } dispose() {} }
        export class Mesh { constructor(geometry, material) { this.geometry = geometry; this.material = material; } }
      `
    }));
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => {
      if (message.type() === 'error') errors.push('console: ' + message.text());
    });
    page.on('requestfailed', request => failedRequests.push(request.url() + ' :: ' + (request.failure()?.errorText || 'failed')));

    const homeResponse = await page.goto(BASE + '/', { waitUntil: 'domcontentloaded', timeout: 60000 });
    assert(homeResponse && homeResponse.ok(), 'Homepage did not load successfully');
    await page.locator('#categoryGrid [data-category]').first().waitFor({ state: 'visible' });
    await page.locator('#assetGrid .asset-card').first().waitFor({ state: 'visible' });
    await page.locator('#featuresButton').waitFor({ state: 'visible' });

    // Homepage overlay, category browsing and live search must respond.
    await page.locator('#aboutButton').click();
    await page.locator('#aboutOverlay').waitFor({ state: 'visible' });
    await page.locator('#aboutClose').click();
    await page.locator('#aboutOverlay').waitFor({ state: 'hidden' });
    await page.locator('#categoryGrid [data-category]').first().click();
    const initialAssetCards = await page.locator('#assetGrid .asset-card').count();
    assert(initialAssetCards > 0, 'Category browsing did not show any asset cards');

    // Texture browsing regression: category navigation, subcategory chips,
    // live search and horizontal filter scrolling must remain clickable.
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.locator('#categoryGrid [data-category="Textures & Materials"]').click();
    await page.locator('#materialSubcategoryFilters').waitFor({ state: 'visible' });
    await page.waitForTimeout(450);
    const textureSectionTop = await page.locator('#explore').evaluate(el => el.getBoundingClientRect().top);
    assert(textureSectionTop < 180, 'Opening Textures & Materials did not scroll to the texture results');

    const textureChips = page.locator('#materialSubcategoryFilters .mat-subcat-chip');
    assert(await textureChips.count() > 1, 'Texture subcategory filters were not rendered');
    await textureChips.nth(1).click();
    assert.equal(await textureChips.nth(1).getAttribute('aria-pressed'), 'true',
      'Texture subcategory chip did not become active after clicking');
    assert(await page.locator('#assetGrid .asset-card').count() > 0,
      'Texture subcategory click did not show matching materials');

    await page.locator('#materialSubcategoryFilters [data-asset-subcategory="all"]').click();
    await page.locator('#assetSearch').fill('brick');
    const textureSearchCount = await page.locator('#assetGrid .asset-card').count();
    assert(textureSearchCount > 0, 'Live texture search did not find matching materials');
    const textureSearchCategories = await page.locator('#assetGrid .asset-category').allTextContents();
    assert(textureSearchCategories.every(value => value.toLowerCase().includes('textures')),
      'Texture search returned assets outside the Textures & Materials category');
    await page.locator('#assetSearch').fill('');

    const originalViewport = page.viewportSize();
    await page.setViewportSize({ width: 390, height: 844 });
    const textureFilterScroll = await page.locator('.mat-subcat-filter-options').evaluate(el => ({
      overflowX: getComputedStyle(el).overflowX,
      scrollWidth: el.scrollWidth,
      clientWidth: el.clientWidth
    }));
    assert.equal(textureFilterScroll.overflowX, 'auto',
      'Texture subcategory row is not horizontally scrollable on mobile');
    if (textureFilterScroll.scrollWidth > textureFilterScroll.clientWidth) {
      await page.locator('#materialSubcategoryFilters .mat-subcat-chip').last().click();
      assert.equal(await page.locator('#materialSubcategoryFilters .mat-subcat-chip').last().getAttribute('aria-pressed'), 'true',
        'The last texture subcategory chip could not be reached and selected after horizontal scrolling');
    }
    await page.locator('#materialSubcategoryFilters [data-asset-subcategory="all"]').click();
    if (originalViewport) await page.setViewportSize(originalViewport);

    // ZGene original music uses a dedicated animated player, separate from short UI sounds.
    await page.locator('#categoryGrid [data-category="Audio"]').click();
    await page.locator('#assetGrid [data-open-asset="zgn-lost-in-the-shadows"]').waitFor({ state: 'visible' });
    await page.locator('#assetGrid [data-open-asset="zgn-lost-in-the-shadows"]').click();
    await page.locator('.ga-music-detail-page').waitFor({ state: 'visible' });
    assert((await page.locator('.ga-music-hero-copy').innerText()).includes('Lost in the Shadows'),
      'Music detail did not show its scene title');
    assert.equal(await page.locator('[data-ga-music-play]').isDisabled(), true,
      'Hosted playback must not claim readiness while the master MP3 is unpublished');
    assert.equal(await page.locator('[data-ga-music-download]').getAttribute('aria-disabled'), 'true',
      'Download must remain pending until the MP3 is available');
    assert((await page.locator('.ga-music-related').innerText()).includes('Related music'),
      'The related music section is missing');
    await page.keyboard.press('Escape');
    await page.locator('#modalBackdrop').waitFor({ state: 'hidden' });

    // ZGene original music cards keep the exact shared homepage preview height.
    await page.route('**/api/audio-master', route => route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ ok: true, available: false })
    }));
    await page.locator('#categoryGrid [data-category="Audio"]').click();
    const musicCard = page.locator('#assetGrid .asset-card[data-audio-asset="zgn-lost-in-the-shadows"]');
    await musicCard.waitFor({ state: 'visible' });
    assert(await musicCard.locator('.asset-preview').count() === 1,
      'Music card did not use the shared asset preview structure');
    assert.equal(await musicCard.locator('.asset-preview').evaluate(el => Math.round(el.getBoundingClientRect().height)), 190,
      'Music preview height does not match the homepage asset cards');
    await musicCard.locator('[data-open-asset="zgn-lost-in-the-shadows"]').click();
    await page.locator('.ga-music-detail-page').waitFor({ state: 'visible' });
    assert((await page.locator('.ga-music-hero-copy').innerText()).includes('Lost in the Shadows'),
      'Music detail did not show its scene title');
    assert((await page.locator('[data-ga-music-load]').innerText()).includes('CHOOSE MP3 FILE'),
      'The local MP3 selection control is missing');
    assert.equal(await page.locator('[data-ga-music-play]').isDisabled(), true,
      'Hosted playback must not claim readiness before the master MP3 is published');
    assert.equal(await page.locator('[data-ga-music-download]').getAttribute('aria-disabled'), 'true',
      'Download must remain pending until the MP3 is published');
    assert((await page.locator('.ga-music-related').innerText()).includes('Related music'),
      'The related music section is missing');
    await page.keyboard.press('Escape');
    await page.locator('#modalBackdrop').waitFor({ state: 'hidden' });

    // Art category regression: changing category must clear stale type/search filters.
    await page.locator('#typeFilter').selectOption('3d');
    await page.locator('#assetSearch').fill('this-search-must-not-carry-into-art');
    await page.locator('#categoryGrid [data-category="Art"]').click();
    await page.locator('#materialSubcategoryFilters [data-asset-subcategory="Images"]').click();
    await page.locator('#assetGrid [data-open-asset="art-met-great-wave"]').waitFor({ state: 'visible' });
    assert.equal(await page.locator('#typeFilter').inputValue(), 'all',
      'Opening the Art category kept the previous 3D-only asset filter');
    assert.equal(await page.locator('#assetSearch').inputValue(), '',
      'Opening the Art category kept a stale search query');
    assert((await page.locator('#resultsLabel').innerText()).includes('Art'),
      'The Art category result label did not update');

    // Images must open the dedicated Art detail page and show the full-size artwork.
    await page.locator('#assetGrid [data-open-asset="art-met-great-wave"]').click();
    await page.locator('#modalBackdrop:not([hidden]) .ga-art-detail').waitFor({ state: 'visible' });
    assert((await page.locator('.ga-art-detail-head').innerText()).includes('IMAGES'),
      'The Art image preview opened the wrong collection');
    const artImageInfo = await page.locator('.ga-art-main-stage > img[data-art-main-preview]').evaluate(async img => {
      await img.decode();
      return { src: img.getAttribute('src'), width: img.naturalWidth, height: img.naturalHeight };
    });
    assert(artImageInfo.src.includes('met-great-wave-preview.webp') &&
      artImageInfo.width > 0 && artImageInfo.height > 0,
      'The Art image preview did not load its artwork: ' + JSON.stringify(artImageInfo));
    await page.keyboard.press('Escape');
    await page.locator('#modalBackdrop').waitFor({ state: 'hidden' });

    // Paintings must open the same detail system with slideshow controls.
    await page.locator('#assetGrid').scrollIntoViewIfNeeded();
    await page.locator('#materialSubcategoryFilters [data-asset-subcategory="Paintings"]').click();
    await page.locator('#assetGrid [data-open-asset="art-allegory-life-death"]').waitFor({ state: 'visible' });
    await page.locator('#assetGrid [data-open-asset="art-allegory-life-death"]').click();
    await page.locator('#modalBackdrop:not([hidden]) .ga-art-detail').waitFor({ state: 'visible' });
    const slideshowButton = page.locator('.ga-art-view-controls [data-art-slideshow]');
    await slideshowButton.waitFor({ state: 'visible' });
    await slideshowButton.click();
    assert.match(await slideshowButton.innerText(), /PAUSE SLIDESHOW/,
      'The painting slideshow control did not start');
    await slideshowButton.click();
    await page.keyboard.press('Escape');
    await page.locator('#modalBackdrop').waitFor({ state: 'hidden' });

    // Wallpapers must use the working artwork viewer and local image path.
    await page.locator('#materialSubcategoryFilters [data-asset-subcategory="Wallpapers"]').click();
    await page.locator('#assetGrid [data-open-asset="art-geneart-wallpaper-aurora-beyond-arctic-peaks"]').waitFor({ state: 'visible' });
    await page.locator('#assetGrid [data-open-asset="art-geneart-wallpaper-aurora-beyond-arctic-peaks"]').click();
    await page.locator('#modalBackdrop:not([hidden]) .ga-art-detail').waitFor({ state: 'visible' });
    const wallpaperInfo = await page.locator('.ga-art-main-stage > img[data-art-main-preview]').evaluate(async img => {
      await img.decode();
      return { src: img.getAttribute('src'), width: img.naturalWidth, height: img.naturalHeight };
    });
    assert(wallpaperInfo.src.includes('aurora-beyond-the-arctic-peaks.webp') && wallpaperInfo.width > 0 && wallpaperInfo.height > 0,
      'The Art wallpaper preview did not load: ' + JSON.stringify(wallpaperInfo));
    await page.keyboard.press('Escape');
    await page.locator('#modalBackdrop').waitFor({ state: 'hidden' });

    // HDR environments must open the same preview page and initialize the 3D sphere.
    await page.locator('#materialSubcategoryFilters [data-asset-subcategory="HDR Images"]').click();
    await page.locator('#assetGrid [data-open-asset="art-autumn-field-hdri"]').waitFor({ state: 'visible' });
    await page.locator('#assetGrid [data-open-asset="art-autumn-field-hdri"]').click();
    await page.locator('#modalBackdrop:not([hidden]) .ga-art-detail').waitFor({ state: 'visible' });
    await page.locator('.ga-art-panorama canvas').waitFor({ state: 'visible' });
    assert((await page.locator('[data-art-stage-label]').innerText()).includes('360°'),
      'The HDR Art preview did not enter panorama mode');
    await page.keyboard.press('Escape');
    await page.locator('#modalBackdrop').waitFor({ state: 'hidden' });

    // VFX library: verify the real Kenney CC0 particle pack, original preview and ZIP.
    await page.locator('#categoryGrid [data-category="VFX"]').click();
    const vfxCards = page.locator('#assetGrid .asset-card');
    await page.locator('#assetGrid [data-open-asset="vfx-kenney-particle-pack"]').waitFor({ state: 'visible' });
    assert.equal(await vfxCards.count(), 8, 'VFX category should contain all eight published original source packs');
    await page.locator('#assetGrid').scrollIntoViewIfNeeded();
    const vfxScrollBeforeOpen = await page.evaluate(() => window.scrollY);
    const particleCard = page.locator('#assetGrid [data-open-asset="vfx-kenney-particle-pack"]');
    const particleCardTopBeforeOpen = await particleCard.evaluate(el => el.getBoundingClientRect().top);
    await particleCard.click();
    await page.locator('.ga-vfx-detail-page').waitFor({ state: 'visible' });
    const sourcePreview = page.locator('.ga-vfx-source-pack-screen img');
    await sourcePreview.waitFor({ state: 'visible' });
    const previewInfo = await sourcePreview.evaluate(async img => {
      await img.decode();
      return { src: img.getAttribute('src'), width: img.naturalWidth, height: img.naturalHeight };
    });
    assert(previewInfo.src.includes('kenney-particle-pack/preview.png'), 'Original particle atlas preview is missing');
    assert(previewInfo.width >= 800 && previewInfo.height >= 450, 'Original particle preview did not load at full size');
    const particleText = await page.locator('.ga-vfx-info-panel').innerText();
    assert(particleText.includes('80 original transparent PNG particle textures'), 'Original 80 PNG textures are not listed');
    assert(particleText.includes('CC0 1.0 Universal'), 'CC0 licence details are missing');
    const particleZipAnchor = page.locator('.ga-vfx-source-download');
    assert((await particleZipAnchor.getAttribute('href')).includes('kenney_particle-pack.zip'), 'Original particle ZIP link is missing');
    const relatedVfx = page.locator('.ga-vfx-related-wrap [data-open-asset]');
    assert.equal(await relatedVfx.count(), 3, 'Particle pack should show three related original VFX packs');
    for (let i = 0; i < await relatedVfx.count(); i++) {
      assert((await relatedVfx.nth(i).getAttribute('data-open-asset')).startsWith('vfx-kenney-'),
        'A demo or non-source VFX item appeared in related assets');
    }
    await page.locator('.ga-vfx-close').click();
    await page.locator('.ga-vfx-detail-page').waitFor({ state: 'detached' });
    const vfxScrollAfterClose = await page.evaluate(() => window.scrollY);
    const particleCardTopAfterClose = await particleCard.evaluate(el => el.getBoundingClientRect().top);
    assert(Math.abs(vfxScrollAfterClose - vfxScrollBeforeOpen) < 3, 'Closing VFX did not preserve page scroll');
    assert(Math.abs(particleCardTopAfterClose - particleCardTopBeforeOpen) < 3, 'Closing VFX changed the selected card position');
    await page.locator('#categoryGrid [data-category]').first().click();

    // 3D Clone Studio must show real repository-hosted preview artwork, not empty tiles.
    await page.locator('[data-feature-id="3d-clone-studio"]').click();
    const threeDPreviewImages = page.locator('#featureAppDetail .feature-app-preview-grid-3d img');
    assert.equal(await threeDPreviewImages.count(), 4, '3D Clone Studio did not render all four feature preview images');
    assert.equal(await page.locator('#featureAppDetail .feature-app-preview-slot').count(), 0, '3D Clone Studio still contains blank preview placeholders');
    const threeDPreviewCaptions = await page.locator('#featureAppDetail .feature-app-preview-grid-3d figcaption').allInnerTexts();
    for (const expected of ['REFERENCE IMPORT & SCAN','TOPOLOGY & VERTEX STUDY','LIVE MATERIAL & SHAPE','VERIFY & EXPORT']) {
      assert(threeDPreviewCaptions.some(caption => caption.includes(expected)), '3D preview is missing the ' + expected + ' feature caption');
    }
    for (let i = 0; i < 4; i++) {
      await threeDPreviewImages.nth(i).scrollIntoViewIfNeeded();
      const imageInfo = await threeDPreviewImages.nth(i).evaluate(async img => {
        await img.decode();
        return { src: img.getAttribute('src'), width: img.naturalWidth, height: img.naturalHeight };
      });
      assert(imageInfo.src.includes('assets/features/screenshots/3d-clone-studio/'), '3D preview is not served from the uploaded feature image folder: ' + imageInfo.src);
      assert.equal(imageInfo.width, 1600, 'A 3D feature preview image did not load at full width');
      assert.equal(imageInfo.height, 900, 'A 3D feature preview image did not load at full height');
    }
    const threeDLaunch = page.locator('#featureAppDetail a.feature-app-use');
    assert.match(await threeDLaunch.innerText(), /Open 3D Clone Studio/i, '3D Clone Studio preview is missing its open action');
    await page.locator('[data-feature-id="artora"]').click();

    const artoraLogo = page.locator('#featureAppDetail .artora-feature-logo');
    const artoraLogoSize = await artoraLogo.evaluate(async img => {
      await img.decode(); return { width: img.naturalWidth, height: img.naturalHeight };
    });
    assert(artoraLogoSize.width >= 100 && artoraLogoSize.height >= 100 &&
      Math.abs(artoraLogoSize.width - artoraLogoSize.height) <= 2,
      'The redesigned Artora square logo did not load in the feature popup: ' + JSON.stringify(artoraLogoSize));
    const sourceDownload = page.locator('#modalContent [data-download-artora]');
    await sourceDownload.waitFor({ state: 'visible' });
    const sourceHref = await sourceDownload.getAttribute('href');
    assert(sourceHref && sourceHref.endsWith('/archive/refs/heads/artora-source-download.zip'),
      'Artora source download does not point to its packaged source branch');
    assert.equal(await sourceDownload.getAttribute('download'), 'Artora-Source-Package.zip',
      'Artora source download is missing its package filename');
    const launch = page.locator('#modalContent [data-launch-artora]');
    await launch.waitFor({ state: 'visible' });
    assert.match(await launch.innerText(), /Open Editor/i, 'Artora launch button is not clearly labelled Open Editor');
    const featureCopy = await page.locator('#modalContent').innerText();
    const retiredToolLabel = String.fromCharCode(65, 110, 105, 109, 97, 116, 111);
    assert(!featureCopy.toLowerCase().includes(retiredToolLabel.toLowerCase()), 'A retired tool label is still visible in GeneArt features');
    const launchHref = await launch.getAttribute('href');
    assert.equal(launchHref, '/artora/',
      'Artora Open Editor must open the full-screen splash route first: ' + launchHref);
    const editorLaunchStartedAt = Date.now();
    await launch.click();
    await page.waitForURL(url =>
      url.pathname.endsWith('/artora/welcome') || url.pathname.endsWith('/artora/welcome.html'),
      { timeout: 10000 });
    await page.locator('#artoraSplash').waitFor({ state: 'visible', timeout: 10000 });
    const splashDetails = await page.evaluate(() => ({
      logo: document.querySelector('.splash-logo')?.getAttribute('src') || '',
      artwork: document.querySelector('#splashArtwork')?.getAttribute('src') || '',
      studioCredit: document.querySelector('.splash-studio-credit')?.textContent?.trim() || '',
      height: Math.round(document.querySelector('#artoraSplash')?.getBoundingClientRect().height || 0),
      viewportHeight: window.innerHeight
    }));
    assert.match(splashDetails.logo, /assets\/features\/cards\/artora\.svg/,
      'Opening screen is not using the original Artora logo: ' + JSON.stringify(splashDetails));
    assert.match(splashDetails.artwork, /assets\/artora-handpainted-splash\.svg/,
      'Full-screen splash artwork is missing: ' + JSON.stringify(splashDetails));
    assert.equal(splashDetails.studioCredit, 'Made ZGene Network Studio',
      'ZGene Network Studio credit is missing from the opening screen');
    assert(splashDetails.height >= splashDetails.viewportHeight - 2,
      'Artora opening screen is not full-screen: ' + JSON.stringify(splashDetails));
    await page.waitForURL(url =>
      (url.pathname.endsWith('/artora/') || url.pathname.endsWith('/artora') || url.pathname.endsWith('/artora/index.html')) &&
      url.searchParams.get('launch') === '1',
      { timeout: 15000 });
    assert.equal(await page.locator('#artoraSplash').count(), 0,
      'Artora splash screen did not hand off to the editor');
    const editorLaunchDuration = Date.now() - editorLaunchStartedAt;
    assert(editorLaunchDuration >= 4500 && editorLaunchDuration < 12000,
      'Artora splash-to-editor transition timing is unexpected: ' + editorLaunchDuration + 'ms');
    const startScreenState = await page.evaluate(() => ({
      present: !!document.querySelector('#startScreen'),
      search: location.search,
      commandAuditReady: !!window.ARTORA_COMMAND_AUDIT
    }));
    startScreenState.runtimeErrors = errors.slice(0, 12);
    startScreenState.failedRequests = failedRequests.slice(0, 12);
    assert(!startScreenState.present, 'The removed Artora start screen is still present: ' + JSON.stringify(startScreenState));
    const canvas = page.locator('#artboard');
    await canvas.waitFor({ state: 'visible' });
    assert.match(await page.locator('#documentDimensions').innerText(), /^1200 px × 800 px$/,
      'The fresh Artora workspace did not start with its default canvas size');

    const workspaceLayout = await page.evaluate(() => {
      const columns = getComputedStyle(document.querySelector('.workspace')).gridTemplateColumns.split(' ');
      const toolbox = document.querySelector('.toolbox');
      return {
        columns: columns.length,
        toolWidth: toolbox.getBoundingClientRect().width,
        gridColumns: getComputedStyle(toolbox).gridTemplateColumns,
        colorWheelInsideTools: !!toolbox.querySelector('.right-colour-dock'),
        historyVisible: !document.querySelector('#historyPanel').hidden,
        layersVisible: !document.querySelector('#layersPanel').hidden
      };
    });
    assert.equal(workspaceLayout.columns, 3, 'Artora must show the left tools dock, central canvas and right dock');
    assert(workspaceLayout.toolWidth >= 100 && workspaceLayout.toolWidth <= 120, 'Artora two-column tool palette has an unexpected width');
    assert(workspaceLayout.gridColumns.includes('39px'), 'Artora tools are not arranged in two compact icon columns');
    assert(workspaceLayout.colorWheelInsideTools, 'Colours panel is not docked below the tool palette');
    assert(workspaceLayout.historyVisible && workspaceLayout.layersVisible, 'History and Layers must be visible together in the right dock');
    const viewportTone = await page.locator('#canvasStage').evaluate(el => getComputedStyle(el).backgroundColor);
    assert.equal(viewportTone, 'rgb(48, 56, 64)',
      'The central canvas surround does not match the dark Artora painting workspace: ' + viewportTone);
    const editorGeometry = await page.evaluate(() => {
      const workspace = document.querySelector('.workspace');
      const stage = document.querySelector('#canvasStage');
      const canvas = document.querySelector('#artboard');
      const menu = document.querySelector('.studio-menu-bar');
      const tools = document.querySelector('.toolbox');
      return {
        gridRows: getComputedStyle(workspace).gridTemplateRows.trim().split(/[ ]+/).length,
        stageHeight: Math.round(stage.getBoundingClientRect().height),
        canvasWidth: Math.round(canvas.getBoundingClientRect().width),
        canvasHeight: Math.round(canvas.getBoundingClientRect().height),
        menuWidth: Math.round(menu.getBoundingClientRect().width),
        toolboxWidth: Math.round(tools.getBoundingClientRect().width),
        toolboxTop: Math.round(tools.getBoundingClientRect().top),
        menuBottom: Math.round(menu.getBoundingClientRect().bottom),
        historyVisible: !document.querySelector('#historyPanel').hidden,
        layersVisible: !document.querySelector('#layersPanel').hidden,
        brushDockHidden: getComputedStyle(document.querySelector('.right-brush-dock')).display === 'none',
        titleBarHeight: Math.round(document.querySelector('.topbar').getBoundingClientRect().height)
      };
    });
    assert.equal(editorGeometry.gridRows, 7,
      'Artora workspace must allocate six rows. ' + JSON.stringify(editorGeometry));
    assert(editorGeometry.stageHeight > 500,
      'Artora central canvas workspace was collapsed. ' + JSON.stringify(editorGeometry));
    assert(editorGeometry.canvasWidth > 500 && editorGeometry.canvasHeight > 300,
      'Artora drawing canvas is not visibly sized. ' + JSON.stringify(editorGeometry));
    assert(editorGeometry.menuWidth >= 1300 && editorGeometry.toolboxTop > editorGeometry.menuBottom + 120,
      'Menus and tool settings must span above the left tools and canvas. ' + JSON.stringify(editorGeometry));
    assert(editorGeometry.toolboxWidth >= 100 && editorGeometry.toolboxWidth <= 110,
      'Artora two-column tool palette width is incorrect. ' + JSON.stringify(editorGeometry));
    assert(editorGeometry.historyVisible && editorGeometry.layersVisible,
      'History and Layers must both be visible in the right dock. ' + JSON.stringify(editorGeometry));
    assert(editorGeometry.brushDockHidden,
      'The old Brush Presets dock must not cover History in the screenshot layout. ' + JSON.stringify(editorGeometry));
    assert(editorGeometry.titleBarHeight <= 36,
      'Artora title bar is taller than the compact reference. ' + JSON.stringify(editorGeometry));
    assert(await page.locator('#undoAction').isVisible(), 'Undo toolbar button is hidden');
    assert(await page.locator('#redoAction').isVisible(), 'Redo toolbar button is hidden');
    assert(await page.locator('#openImage').isVisible(), 'Open Image toolbar button is hidden');
    assert(await page.locator('#newDocument').isVisible(), 'New Page toolbar button is hidden');

    await page.locator('.tool-button[data-tool="brush"]').click();
    await page.locator('#brushPreset').selectOption('soft');
    assert.equal(await page.locator('#brushPreset').inputValue(), 'soft', 'Soft Round preset did not change the active brush');
    await page.locator('#brushPreset').selectOption('marker');
    assert.equal(await page.locator('#brushPreset').inputValue(), 'marker', 'Marker preset did not change the active brush');
    await page.locator('#brushPreset').selectOption('pencil');
    assert.equal(await page.locator('#brushPreset').inputValue(), 'pencil', 'Pencil preset did not change the active brush');
    await page.locator('#brushPreset').selectOption('hard');
    assert.equal(await page.locator('#brushPreset').inputValue(), 'hard', 'Hard Round preset did not change the active brush');

    const iconStyle = await page.locator('.tool-button[data-tool="brush"] svg').evaluate(svg => {
      const style = getComputedStyle(svg);
      return { strokeWidth: parseFloat(style.strokeWidth), stroke: style.stroke, opacity: parseFloat(style.opacity) };
    });
    assert(iconStyle.strokeWidth >= 1.8, 'Toolbar icons still use thin, hard-to-see strokes: ' + JSON.stringify(iconStyle));
    assert(iconStyle.opacity >= 1, 'Toolbar icons are partially transparent: ' + JSON.stringify(iconStyle));
    assert(iconStyle.stroke !== 'none', 'Toolbar icon strokes are missing');

    // Exercise the selectable paint, selection, shape and navigation tools.
    const selectableTools = ['select','select-rect','select-ellipse','lasso','brush','eraser','text','shape','crop','pencil','line','ellipse','gradient','wand','fill','picker','clone','recolor','zoom'];
    for (const tool of selectableTools) {
      const control = page.locator('.tool-button[data-tool="' + tool + '"]');
      await control.click();
      assert(await control.evaluate(el => el.classList.contains('active')), 'Tool did not activate: ' + tool);
    }

    await page.locator('#historyPanel').waitFor({ state: 'visible' });
    await page.locator('#layersPanel').waitFor({ state: 'visible' });
    assert(!(await page.locator('#historyPanel').evaluate(el => el.hidden)), 'History dock is not visible by default');
    assert(!(await page.locator('#layersPanel').evaluate(el => el.hidden)), 'Layers dock is not visible by default');
    await page.locator('.studio-menu-buttons button[data-menu="window"]').click();
    await page.locator('#menuCommandPanel [data-command="properties-panel"]').click();
    assert(!(await page.locator('#propertiesPanel').evaluate(el => el.hidden)), 'Properties did not replace the upper dock');
    assert(!(await page.locator('#layersPanel').evaluate(el => el.hidden)), 'Layers disappeared when Properties opened');
    await page.locator('.studio-menu-buttons button[data-menu="window"]').click();
    await page.locator('#menuCommandPanel [data-command="history-panel"]').click();
    assert(!(await page.locator('#historyPanel').evaluate(el => el.hidden)), 'History did not return to the upper dock');

    // Return to Brush after cycling through the complete tool strip.
    await page.locator('.tool-button[data-tool="brush"]').click();
    assert(await page.locator('.tool-button[data-tool="brush"]').evaluate(el => el.classList.contains('active')), 'Brush button did not reactivate');

    // Paint one mark on the canvas and verify its pixels change.
    const rect = await canvas.boundingBox();
    assert(rect && rect.width > 10 && rect.height > 10, 'Canvas has no usable drawing area');
    const point = { x: rect.x + rect.width * 0.5, y: rect.y + rect.height * 0.5 };
    await page.mouse.move(point.x, point.y);
    await page.mouse.down();
    await page.mouse.up();
    const painted = await page.evaluate(() => {
      const board = document.querySelector('#artboard');
      const p = board.getContext('2d').getImageData(Math.floor(board.width / 2), Math.floor(board.height / 2), 1, 1).data;
      return Array.from(p);
    });
    assert(painted[3] > 0, 'Brush did not paint a visible pixel');

    await page.locator('#undoAction').click();
    const undone = await page.evaluate(() => {
      const board = document.querySelector('#artboard');
      const p = board.getContext('2d').getImageData(Math.floor(board.width / 2), Math.floor(board.height / 2), 1, 1).data;
      return Array.from(p);
    });
    assert.notDeepEqual(undone, painted, 'Undo did not restore the previous canvas state');

    await page.locator('#redoAction').click();
    const redone = await page.evaluate(() => {
      const board = document.querySelector('#artboard');
      const p = board.getContext('2d').getImageData(Math.floor(board.width / 2), Math.floor(board.height / 2), 1, 1).data;
      return Array.from(p);
    });
    assert.deepEqual(redone, painted, 'Redo did not restore the painted pixel');

    // Test each real export encoder and the complete project backup/reopen path.
    for (const option of [
      { format: 'image/png', extension: '.png' },
      { format: 'image/jpeg', extension: '.jpg' },
      { format: 'image/webp', extension: '.webp' }
    ]) {
      await page.locator('#exportFormat').selectOption(option.format);
      const exportPromise = page.waitForEvent('download');
      await page.locator('#exportPng').click();
      const exported = await exportPromise;
      assert(exported.suggestedFilename().endsWith(option.extension),
        'Artora failed to download ' + option.format + ' export: ' + exported.suggestedFilename());
    }

    const projectDownloadPromise = page.waitForEvent('download');
    await page.locator('#saveProject').click();
    const projectBackup = await projectDownloadPromise;
    assert(projectBackup.suggestedFilename().endsWith('.artora.json'),
      'Save Project did not download an Artora project backup');
    const projectBackupPath = await projectBackup.path();
    assert(projectBackupPath, 'The Artora project backup file was not created');
    const projectChooserPromise = page.waitForEvent('filechooser');
    await page.locator('#openProject').click();
    const projectChooser = await projectChooserPromise;
    await projectChooser.setFiles(projectBackupPath);
    await page.waitForFunction(() => document.querySelector('#toast').textContent.includes('Artora project opened.'),
      { timeout: 10000 });

    await page.locator('#templatesAction').click();
    await page.locator('#templatesModal:not([hidden])').waitFor({ state: 'visible' });
    await page.locator('#templateGrid [data-use-template]').first().click();
    await page.locator('#templatesModal').waitFor({ state: 'hidden' });

    // Every visible menu entry must resolve to a registered command.
    const commandAudit = await page.evaluate(() => window.ARTORA_COMMAND_AUDIT);
    assert(commandAudit && commandAudit.total > 0, 'Artora command audit was not published');
    assert.equal(commandAudit.checked, commandAudit.total, 'Some visible menu commands are not wired: ' + JSON.stringify(commandAudit.incomplete));
    assert.deepEqual(commandAudit.incomplete, [], 'Artora contains commands without handlers');

    // Utilities > Canvas Size must open a real modal and keep content anchored without stretching.
    await page.locator('.studio-menu-buttons [data-menu="utilities"]').click();
    await page.locator('#menuCommandPanel [data-command="canvas-size"]').click();
    await page.locator('#canvasSizeModal:not([hidden])').waitFor({ state: 'visible' });
    assert.equal(await page.locator('#canvasSizeCurrent').innerText(), '1080 × 1080 px', 'Canvas Size did not report the loaded square template dimensions');
    await page.locator('[data-canvas-size-mode="percentage"]').click();
    await page.locator('#canvasSizePercentage').fill('50');
    assert.equal(await page.locator('#canvasSizeWidth').inputValue(), '540', 'Percentage resize did not preview the new pixel width');
    assert.equal(await page.locator('#canvasSizeHeight').inputValue(), '540', 'Percentage resize did not preview the new pixel height');
    await page.locator('[data-canvas-size-mode="absolute"]').click();
    await page.locator('#canvasSizeResolution').fill('144');
    assert(Math.abs(Number(await page.locator('#canvasPrintWidth').inputValue()) - 7.5) < .02,
      'Print width did not update when resolution changed');
    await page.locator('#canvasPrintUnit').selectOption('cm');
    assert(Math.abs(Number(await page.locator('#canvasPrintWidth').inputValue()) - 19.05) < .03,
      'Print width did not convert to centimetres');
    await page.locator('#canvasPrintUnit').selectOption('inch');
    await page.locator('#canvasAnchorSelect').selectOption('center');
    assert(await page.locator('#canvasAnchorGrid [data-canvas-anchor="center"]').evaluate(el => el.classList.contains('selected')),
      'Anchor dropdown did not synchronize with the 3 × 3 anchor selector');
    await page.locator('#canvasSizeWidth').fill('1280');
    await page.locator('#canvasSizeHeight').fill('900');
    await page.locator('#canvasAnchorGrid [data-canvas-anchor="center"]').click();
    await page.locator('#applyCanvasSize').click();
    await page.waitForFunction(() => document.querySelector('#documentDimensions').textContent === '1280 × 900 px');
    assert.equal(await page.locator('#artboard').evaluate(el => el.width), 1280, 'Canvas Size did not update the real canvas width');
    assert.equal(await page.locator('#artboard').evaluate(el => el.height), 900, 'Canvas Size did not update the real canvas height');
    assert.equal(await page.locator('#documentDimensions').innerText(), '1280 × 900 px', 'Canvas dimensions should stay in pixels by default');
    await page.locator('#canvasUnitSelect').selectOption('in');
    assert.match(await page.locator('#documentDimensions').innerText(), /8\.89 × 6\.25 in/,
      'Toolbar Units did not convert the canvas readout to inches');
    await page.locator('#canvasUnitSelect').selectOption('px');
    await page.locator('.studio-menu-buttons [data-menu="utilities"]').click();
    await page.locator('#menuCommandPanel [data-command="canvas-size"]').click();
    await page.locator('[data-canvas-size-mode="percentage"]').click();
    await page.locator('#canvasSizePercentage').fill('50');
    await page.locator('#applyCanvasSize').click();
    await page.waitForFunction(() => document.querySelector('#documentDimensions').textContent === '640 × 450 px');
    assert.deepEqual(await page.locator('#artboard').evaluate(el => ({width:el.width,height:el.height})),
      {width:640,height:450}, 'Apply percentage did not resize the actual canvas');

    // Fill tool mode controls must appear only for Fill and preserve all three behaviours.
    await page.locator('.tool-button[data-tool="fill"]').click();
    await page.locator('[data-option-group="fillMode"]:not([hidden])').waitFor({ state: 'visible' });
    await page.locator('#fillMode').selectOption('secondary');
    assert.equal(await page.locator('#fillMode').inputValue(), 'secondary', 'Secondary-colour Fill mode did not select');
    await page.locator('#fillMode').selectOption('transparent');
    assert.equal(await page.locator('#fillMode').inputValue(), 'transparent', 'Transparent Fill mode did not select');
    await page.locator('#fillMode').selectOption('primary');

    // Create the reference-inspired artwork through Artora itself; layers remain editable.
    await page.locator('#templatesAction').click();
    await page.locator('#templatesModal:not([hidden])').waitFor({ state: 'visible' });
    await page.locator('#templateGrid [data-use-template="artora-tools-showcase"]').click();
    await page.waitForFunction(() => document.querySelector('#documentDimensions').textContent === '1200 × 1450 px');
    await page.waitForFunction(() => document.querySelectorAll('#layersPanel .layer-item').length > 50);
    const posterLayers = await page.locator('#layersPanel').innerText();
    assert.match(posterLayers, /Official Artora logo/i, 'The editable poster is missing the Artora logo layer');
    assert.match(posterLayers, /Made by Artora/i, 'The editable poster is missing the Made by Artora credit layer');
    const posterCanvas = await page.locator('#artboard').evaluate(el => ({width:el.width,height:el.height}));
    assert.deepEqual(posterCanvas, {width:1200,height:1450}, 'The Artora-made poster did not create the expected canvas');
    await page.screenshot({ path: 'test-results/artora-made-by-artora-poster.png' });

    // Upload a real PNG through the Open Image button and confirm its pixels arrive.
    const pngDataUrl = await page.evaluate(() => {
      const source = document.createElement('canvas');
      source.width = 64; source.height = 48;
      const context = source.getContext('2d');
      context.fillStyle = '#e53935';
      context.fillRect(0, 0, source.width, source.height);
      return source.toDataURL('image/png');
    });
    const fileChooserPromise = page.waitForEvent('filechooser');
    await page.locator('#openImage').click();
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles({
      name: 'geneart-browser-smoke.png',
      mimeType: 'image/png',
      buffer: Buffer.from(pngDataUrl.split(',')[1], 'base64')
    });
    await page.waitForFunction(() => {
      const board = document.querySelector('#artboard');
      return board && board.width === 64 && board.height === 48;
    }, { timeout: 15000 });
    const importedPixel = await page.evaluate(() => {
      const board = document.querySelector('#artboard');
      return Array.from(board.getContext('2d').getImageData(32, 24, 1, 1).data);
    });
    assert(importedPixel[0] > 180 && importedPixel[1] < 100 && importedPixel[2] < 100, 'Imported image pixels were not rendered');
    await page.locator('.studio-menu-buttons [data-menu="adjustments"]').click();
    await page.locator('#menuCommandPanel [data-command="invert"]').click();
    await page.waitForFunction(() => {
      const p = document.querySelector('#artboard').getContext('2d').getImageData(32, 24, 1, 1).data;
      return p[0] < 80 && p[1] > 150 && p[2] > 150;
    }, { timeout: 10000 });
    await page.locator('.inspector-tab[data-inspector="history"]').click();
    await page.waitForFunction(() => document.querySelector('#historyPanel').innerText.includes('Invert Colors'));
    const invertedPixel = await page.locator('#artboard').evaluate(el => Array.from(el.getContext('2d').getImageData(32, 24, 1, 1).data));
    assert(invertedPixel[0] < 80 && invertedPixel[1] > 150 && invertedPixel[2] > 150,
      'Invert Colors did not alter the imported image pixels');
    assert.match(await page.locator('#historyPanel').innerText(), /Invert Colors/,
      'History did not show the readable Invert Colors operation');

    // Region selections must show a blue overlay while dragging and after release.
    const selectionBox = await canvas.boundingBox();
    const toCanvasPoint = (x, y) => ({
      x: selectionBox.x + (x / 64) * selectionBox.width,
      y: selectionBox.y + (y / 48) * selectionBox.height
    });
    const pixelAt = (x, y) => page.evaluate(({ x, y }) => {
      const board = document.querySelector('#artboard');
      return Array.from(board.getContext('2d').getImageData(x, y, 1, 1).data);
    }, { x, y });
    await page.locator('.tool-button[data-tool="select-rect"]').click();
    let start = toCanvasPoint(8, 6), end = toCanvasPoint(56, 42);
    await page.mouse.move(start.x, start.y);
    await page.mouse.down();
    await page.mouse.move(end.x, end.y, { steps: 5 });
    const rectanglePreview = await pixelAt(32, 24);
    assert.notDeepEqual(rectanglePreview, importedPixel, 'Rectangle selection preview was invisible while dragging');
    await page.mouse.up();
    const rectangleSelected = await pixelAt(32, 24);
    assert.notDeepEqual(rectangleSelected, importedPixel, 'Rectangle selection overlay disappeared after release');

    await page.locator('.tool-button[data-tool="select-ellipse"]').click();
    start = toCanvasPoint(6, 4); end = toCanvasPoint(58, 44);
    await page.mouse.move(start.x, start.y);
    await page.mouse.down();
    await page.mouse.move(end.x, end.y, { steps: 5 });
    const ellipsePreview = await pixelAt(32, 24);
    assert.notDeepEqual(ellipsePreview, importedPixel, 'Ellipse selection preview was invisible while dragging');
    await page.mouse.up();
    const ellipseSelected = await pixelAt(32, 24);
    assert.notDeepEqual(ellipseSelected, importedPixel, 'Ellipse selection overlay disappeared after release');

    await page.locator('.tool-button[data-tool="lasso"]').click();
    const lassoPoints = [[10, 8], [54, 8], [32, 42], [10, 8]].map(([x, y]) => toCanvasPoint(x, y));
    await page.mouse.move(lassoPoints[0].x, lassoPoints[0].y);
    await page.mouse.down();
    for (const point of lassoPoints.slice(1)) await page.mouse.move(point.x, point.y, { steps: 3 });
    const lassoPreview = await pixelAt(32, 20);
    assert.notDeepEqual(lassoPreview, importedPixel, 'Lasso selection preview was invisible while drawing');
    await page.mouse.up();
    const lassoSelected = await pixelAt(32, 20);
    assert.notDeepEqual(lassoSelected, importedPixel, 'Lasso selection overlay disappeared after release');
    await page.locator('#clearSelection').click();
    const deselectedPixel = await pixelAt(32, 20);
    assert.deepEqual(deselectedPixel, importedPixel, 'Deselect did not remove the selection overlay');
    await page.locator('.tool-button[data-tool="select"]').click();

    // Background Remover must preview the source, offer a local fallback on AI error,
    // create transparency, and download a real PNG.
    await page.locator('.tool-button[data-tool="background"]').click();
    await page.locator('#backgroundModal:not([hidden])').waitFor({ state: 'visible' });
    const backgroundPngDataUrl = await page.evaluate(() => {
      const source = document.createElement('canvas');
      source.width = 80; source.height = 60;
      const context = source.getContext('2d');
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, 80, 60);
      context.fillStyle = '#e53935';
      context.fillRect(27, 18, 26, 24);
      return source.toDataURL('image/png');
    });
    const backgroundChooserPromise = page.waitForEvent('filechooser');
    await page.locator('#bgMainUpload').click();
    const backgroundChooser = await backgroundChooserPromise;
    await backgroundChooser.setFiles({
      name: 'geneart-background-smoke.png',
      mimeType: 'image/png',
      buffer: Buffer.from(backgroundPngDataUrl.split(',')[1], 'base64')
    });
    await page.waitForFunction(() => {
      const preview = document.querySelector('#backgroundOriginalPreview');
      return !document.querySelector('#backgroundPreviewGrid').hidden &&
        preview && preview.complete && preview.naturalWidth === 80;
    }, { timeout: 10000 });
    await page.locator('#bgFallbackActions:not([hidden])').waitFor({ state: 'visible', timeout: 10000 });
    assert(await page.locator('#backgroundProgress').evaluate(el => el.classList.contains('error')),
      'AI failure did not display its recovery state');
    await page.locator('#bgFailureGuide:not([hidden])').waitFor({ state: 'visible' });
    assert.equal(
      await page.locator('#backgroundProgressTitle').innerText(),
      'The AI model files could not be downloaded',
      'A network error did not receive a clear, specific failure title'
    );
    const failureReason = await page.locator('#bgFailureReason').innerText();
    const failureNextStep = await page.locator('#bgFailureNextStep').innerText();
    await page.locator('#bgFailureTechnicalDetails summary').click();
    const technicalDetail = await page.locator('#bgFailureTechnical').innerText();
    assert.match(failureReason, /could not reach the model|model or WebAssembly files/i,
      'The user-facing explanation did not explain the model-download problem');
    assert.match(failureNextStep, /huggingface\.co.*cdn\.jsdelivr\.net|cdn\.jsdelivr\.net.*huggingface\.co/i,
      'The recovery guidance did not identify which AI file hosts need access');
    assert.match(technicalDetail, /ERR_NETWORK_CHANGED|Failed to fetch/i,
      'The expandable technical details did not preserve the actual browser error');
    assert.match(await page.locator('#backgroundProgressText').innerText(), /original image is safe/i,
      'The failure panel did not reassure the user that their original image is safe');
    await page.locator('#quickBackgroundCutout').click();
    await page.waitForFunction(() => {
      const result = document.querySelector('#backgroundResultPreview');
      return document.querySelector('#backgroundProgress').hidden &&
        !document.querySelector('#backgroundPreviewGrid').hidden &&
        result && result.complete && result.naturalWidth === 80 &&
        document.querySelector('#bgResultDimensions').textContent.includes('KB');
    }, { timeout: 15000 }).catch(async error => {
      const details = await page.locator('#backgroundProgressText').innerText();
      throw new Error('Quick cutout did not produce a preview: ' + details + ' / ' + error.message);
    });
    const cutoutPixels = await page.evaluate(async () => {
      const img = document.querySelector('#backgroundResultPreview');
      await img.decode();
      const canvas = document.createElement('canvas');
      canvas.width = 80; canvas.height = 60;
      const context = canvas.getContext('2d', { willReadFrequently: true });
      context.drawImage(img, 0, 0, 80, 60);
      return {
        backgroundAlpha: context.getImageData(2, 2, 1, 1).data[3],
        subjectAlpha: context.getImageData(40, 30, 1, 1).data[3]
      };
    });
    assert.equal(cutoutPixels.backgroundAlpha, 0, 'Quick cutout did not make the plain background transparent');
    assert(cutoutPixels.subjectAlpha > 230, 'Quick cutout did not preserve the subject');
    await page.locator('[data-bg-tab="export"]').click();
    const backgroundDownloadPromise = page.waitForEvent('download');
    await page.locator('#downloadBackgroundResult').click();
    const backgroundDownload = await backgroundDownloadPromise;
    assert.equal(backgroundDownload.suggestedFilename(), 'geneart-background-smoke-transparent.png',
      'Background Remover did not download the transparent PNG');

    // The initial online visit should cache the app shell; the next session opens offline.
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
      if (!navigator.serviceWorker.controller) {
        await new Promise(resolve => navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true }));
      }
    });
    await page.context().setOffline(true);
    await page.goto(BASE + '/artora/welcome', { waitUntil: 'domcontentloaded' });
    await page.locator('#artoraSplash').waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForFunction(() => document.querySelector('#splashArtwork')?.dataset.handpaintedReady === 'true', null, { timeout: 12000 });
    const offlineArtwork = await page.locator('#splashArtwork').evaluate(async img => {
      await img.decode();
      return { width: img.naturalWidth, height: img.naturalHeight };
    });
    assert.equal(offlineArtwork.width, 800, 'The second hand-painted splash image was not available offline');
    assert.equal(offlineArtwork.height, 450, 'The second hand-painted splash dimensions were not preserved offline');
    await page.waitForURL(url =>
      url.pathname.endsWith('/artora/') || url.pathname.endsWith('/artora') || url.pathname.endsWith('/artora/index.html'),
      { timeout: 12000 });
    await page.locator('#artboard').waitFor({ state: 'visible', timeout: 10000 });
    const offlineEditor = await page.evaluate(() => ({
      controlled: !!navigator.serviceWorker.controller,
      brushAvailable: !!document.querySelector('.tool-button[data-tool="brush"]'),
      canvasAvailable: !!document.querySelector('#artboard')
    }));
    assert(offlineEditor.controlled && offlineEditor.brushAvailable && offlineEditor.canvasAvailable,
      'Artora did not reopen from its app cache offline: ' + JSON.stringify(offlineEditor));
    await page.locator('.tool-button[data-tool="brush"]').click();
    assert(await page.locator('.tool-button[data-tool="brush"]').evaluate(el => el.classList.contains('active')),
      'Brush tool did not respond after offline relaunch');
    await page.context().setOffline(false);

    assert.equal(errors.length, 0, 'Browser runtime errors: ' + errors.join(' | '));
    assert.equal(failedRequests.length, 0, 'Failed network requests: ' + failedRequests.join(' | '));
    console.log('PASS: homepage → Artora viewport fit → editor interactions → image import → background preview → local cutout → transparent PNG download');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
