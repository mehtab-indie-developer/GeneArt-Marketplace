const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
fs.mkdirSync('test-results', { recursive: true });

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
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => {
      if (message.type() === 'error') errors.push('console: ' + message.text());
    });
    page.on('requestfailed', request => failedRequests.push(request.url() + ' :: ' + (request.failure()?.errorText || 'failed')));

    const homeResponse = await page.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 60000 });
    assert(homeResponse && homeResponse.ok(), 'Homepage did not load successfully');
    await page.locator('#featuresButton').waitFor({ state: 'visible' });

    // Homepage overlay, category browsing and live search must respond.
    await page.locator('#aboutButton').click();
    await page.locator('#aboutOverlay').waitFor({ state: 'visible' });
    await page.locator('#aboutClose').click();
    await page.locator('#aboutOverlay').waitFor({ state: 'hidden' });
    await page.locator('#categoryGrid [data-category]').first().click();
    const initialAssetCards = await page.locator('#assetGrid .asset-card').count();
    assert(initialAssetCards > 0, 'Category browsing did not show any asset cards');
    await page.locator('#assetSearch').fill('no-such-geneart-asset-991');
    await page.locator('#emptyState').waitFor({ state: 'visible' });
    assert.equal(await page.locator('#assetGrid .asset-card').count(), 0, 'Search did not filter out non-matching cards');
    await page.locator('#assetSearch').fill('');
    await page.waitForFunction(() => document.querySelectorAll('#assetGrid .asset-card').length > 0);

    await page.locator('#featuresButton').click();
    await page.locator('#modalBackdrop:not([hidden])').waitFor({ state: 'visible' });
    const previewImages = page.locator('#featureAppDetail .artora-visual-gallery img');
    assert.equal(await previewImages.count(), 10, 'Artora feature popup did not render all ten real preview screenshots');
    for (let i = 0; i < 10; i++) {
      await previewImages.nth(i).scrollIntoViewIfNeeded();
      const imageInfo = await previewImages.nth(i).evaluate(async img => {
        await img.decode();
        return { src: img.getAttribute('src'), width: img.naturalWidth, height: img.naturalHeight };
      });
      assert.match(imageInfo.src, /assets\/features\/screenshots\/real\/artora-.*\.png$/,
        'Artora preview is not using a real captured screenshot: ' + imageInfo.src);
      assert.equal(imageInfo.width, 1440, 'A real Artora preview screenshot did not load at full width');
      assert.equal(imageInfo.height, 960, 'A real Artora preview screenshot did not load at full height');
    }
    const artoraLogo = page.locator('#featureAppDetail .artora-feature-logo');
    const artoraLogoSize = await artoraLogo.evaluate(async img => {
      await img.decode();
      return { width: img.naturalWidth, height: img.naturalHeight };
    });
    assert(artoraLogoSize.width >= 100 && artoraLogoSize.height >= 100 &&
      Math.abs(artoraLogoSize.width - artoraLogoSize.height) <= 2,
      'The redesigned Artora square logo did not load in the feature popup: ' + JSON.stringify(artoraLogoSize));
    const launch = page.locator('#modalContent [data-launch-artora]');
    await launch.waitFor({ state: 'visible' });
    const featureCopy = await page.locator('#modalContent').innerText();
    const retiredToolLabel = String.fromCharCode(65, 110, 105, 109, 97, 116, 111);
    assert(!featureCopy.toLowerCase().includes(retiredToolLabel.toLowerCase()), 'A retired tool label is still visible in GeneArt features');
    await launch.click();
    await page.waitForURL(url => /\/artora\/(?:index\.html)?\/?$/.test(url.pathname), { timeout: 15000 });

    await page.locator('#startScreen').waitFor({ state: 'visible' });
    const launchLayout = await page.evaluate(() => {
      const screen = document.querySelector('#startScreen').getBoundingClientRect();
      const stage = document.querySelector('#canvasStage').getBoundingClientRect();
      return {
        left: screen.left - stage.left,
        top: screen.top - stage.top,
        right: stage.right - screen.right,
        bottom: stage.bottom - screen.bottom,
        clientHeight: document.querySelector('#startScreen').clientHeight,
        scrollHeight: document.querySelector('#startScreen').scrollHeight
      };
    });
    assert(launchLayout.left >= -1 && launchLayout.top >= -1 && launchLayout.right >= -1 && launchLayout.bottom >= -1,
      'Artora start screen does not fit the available canvas viewport');
    assert(launchLayout.scrollHeight <= launchLayout.clientHeight + 2,
      'Artora desktop start screen should fit without internal vertical scrolling');
    const iconStyle = await page.locator('.tool-button[data-tool="brush"] svg').evaluate(svg => {
      const style = getComputedStyle(svg);
      return { strokeWidth: parseFloat(style.strokeWidth), stroke: style.stroke, opacity: parseFloat(style.opacity) };
    });
    assert(iconStyle.strokeWidth >= 2.1, 'Toolbar icons still use thin, hard-to-see strokes: ' + JSON.stringify(iconStyle));
    assert(iconStyle.opacity >= 1, 'Toolbar icons are partially transparent: ' + JSON.stringify(iconStyle));
    assert(iconStyle.stroke !== 'none', 'Toolbar icon strokes are missing');
    await page.locator('#startNewPage').click();
    await page.locator('#startScreen').waitFor({ state: 'hidden' });
    const canvas = page.locator('#artboard');
    await canvas.waitFor({ state: 'visible' });

    // Exercise the selectable paint, selection, shape and navigation tools.
    const selectableTools = ['select','select-rect','select-ellipse','lasso','brush','eraser','text','shape','crop','pencil','line','ellipse','gradient','wand','fill','picker','clone','recolor','zoom'];
    for (const tool of selectableTools) {
      const control = page.locator('.tool-button[data-tool="' + tool + '"]');
      await control.click();
      assert(await control.evaluate(el => el.classList.contains('active')), 'Tool did not activate: ' + tool);
    }

    await page.locator('.inspector-tab[data-inspector="history"]').click();
    assert(!(await page.locator('#historyPanel').evaluate(el => el.hidden)), 'History tab did not open its panel');
    await page.locator('.inspector-tab[data-inspector="layers"]').click();
    assert(!(await page.locator('#layersPanel').evaluate(el => el.hidden)), 'Layers tab did not open its panel');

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

    await page.locator('#templatesAction').click();
    await page.locator('#templatesModal:not([hidden])').waitFor({ state: 'visible' });
    await page.screenshot({ path: 'test-results/artora-template-library.png' });
    await page.locator('#templateFilters [data-filter="UI"]').click();
    await page.screenshot({ path: 'test-results/artora-ui-template-library.png' });
    await page.locator('#templateFilters [data-filter="YouTube"]').click();
    await page.screenshot({ path: 'test-results/artora-youtube-template-library.png' });
    await page.locator('#templateFilters [data-filter="All"]').click();
    await page.locator('#templateGrid [data-use-template]').first().click();
    await page.locator('#templatesModal').waitFor({ state: 'hidden' });
    await page.screenshot({ path: 'test-results/artora-template-on-canvas.png' });

    await page.locator('#signatureAction').click();
    await page.locator('#signatureModal:not([hidden])').waitFor({ state: 'visible' });
    await page.screenshot({ path: 'test-results/artora-signature-studio.png' });
    await page.locator('[data-close-modal="signatureModal"]').click();
    await page.locator('#signatureModal').waitFor({ state: 'hidden' });

    await page.locator('#ticksAction').click();
    await page.locator('#ticksModal:not([hidden])').waitFor({ state: 'visible' });
    await page.screenshot({ path: 'test-results/artora-tick-library.png' });
    await page.locator('[data-close-modal="ticksModal"]').click();
    await page.locator('#ticksModal').waitFor({ state: 'hidden' });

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

    // Capture actual mode workspaces from the running editor, not static artwork.
    const editorialDataUrl = await page.evaluate(() => {
      const source = document.createElement('canvas');
      source.width = 1200; source.height = 800;
      const context = source.getContext('2d');
      const sky = context.createLinearGradient(0, 0, 0, 800);
      sky.addColorStop(0, '#eaf4f7'); sky.addColorStop(.62, '#d8e5e8'); sky.addColorStop(1, '#f3e4d0');
      context.fillStyle = sky; context.fillRect(0, 0, 1200, 800);
      context.fillStyle = '#f1c887'; context.beginPath(); context.arc(930, 205, 102, 0, Math.PI * 2); context.fill();
      context.fillStyle = '#a7c0bf'; context.beginPath(); context.moveTo(0, 565); context.bezierCurveTo(180, 340, 340, 490, 500, 410); context.bezierCurveTo(710, 300, 870, 550, 1200, 360); context.lineTo(1200, 800); context.lineTo(0, 800); context.closePath(); context.fill();
      context.fillStyle = '#678b89'; context.beginPath(); context.moveTo(0, 655); context.bezierCurveTo(240, 505, 410, 690, 620, 590); context.bezierCurveTo(850, 480, 1000, 640, 1200, 540); context.lineTo(1200, 800); context.lineTo(0, 800); context.closePath(); context.fill();
      context.fillStyle = '#294c59'; context.fillRect(72, 76, 620, 8);
      context.fillStyle = '#25485a'; context.font = '800 76px Arial'; context.fillText('CREATE WITHOUT LIMITS', 72, 196);
      context.fillStyle = '#456978'; context.font = '500 30px Arial'; context.fillText('A canvas for ideas, images and stories.', 76, 248);
      context.fillStyle = '#ffffff'; context.font = '700 20px Arial'; context.fillText('ARTORA CREATIVE STUDIO  /  01', 76, 730);
      return source.toDataURL('image/png');
    });
    const editorialChooserPromise = page.waitForEvent('filechooser');
    await page.locator('#openImage').click();
    const editorialChooser = await editorialChooserPromise;
    await editorialChooser.setFiles({
      name: 'artora-feature-preview.png',
      mimeType: 'image/png',
      buffer: Buffer.from(editorialDataUrl.split(',')[1], 'base64')
    });
    await page.waitForFunction(() => {
      const board = document.querySelector('#artboard');
      return board && board.width === 1200 && board.height === 800;
    }, { timeout: 15000 });
    await page.screenshot({ path: 'test-results/artora-image-workspace.png' });

    await page.locator('.mode-button[data-mode="ui"]').click();
    await page.waitForFunction(() => document.querySelector('#documentDimensions').textContent.includes('1440'));
    await page.screenshot({ path: 'test-results/artora-ui-design-workspace.png' });

    await page.locator('.mode-button[data-mode="youtube"]').click();
    await page.waitForFunction(() => document.querySelector('#documentDimensions').textContent.includes('1280'));
    await page.screenshot({ path: 'test-results/artora-youtube-workspace.png' });
    await page.locator('.mode-button[data-mode="image"]').click();
    await page.waitForFunction(() => document.querySelector('#documentDimensions').textContent.includes('1200'));

    // Background Remover must preview the source, offer a local fallback on AI error,
    // create transparency, and download a real PNG.
    await page.locator('.tool-button[data-tool="background"]').click();
    await page.locator('#backgroundModal:not([hidden])').waitFor({ state: 'visible' });
    const backgroundPngDataUrl = await page.evaluate(() => {
      const source = document.createElement('canvas');
      source.width = 480; source.height = 360;
      const context = source.getContext('2d');
      context.fillStyle = '#f1f4f6';
      context.fillRect(0, 0, 480, 360);
      context.fillStyle = '#25485a';
      context.fillRect(204, 54, 72, 52);
      context.fillStyle = '#d9ac59';
      context.fillRect(194, 46, 92, 18);
      context.fillStyle = '#237fa2';
      context.beginPath(); context.roundRect(168, 98, 144, 226, 34); context.fill();
      context.fillStyle = '#e9f4f5';
      context.beginPath(); context.roundRect(184, 160, 112, 100, 16); context.fill();
      context.fillStyle = '#25485a';
      context.font = '700 25px Arial'; context.textAlign = 'center';
      context.fillText('ARTORA', 240, 207);
      context.fillStyle = '#5ba2b5';
      context.fillRect(205, 224, 70, 8);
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
        preview && preview.complete && preview.naturalWidth === 480;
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
        result && result.complete && result.naturalWidth === 480 &&
        document.querySelector('#bgResultDimensions').textContent.includes('KB');
    }, { timeout: 15000 }).catch(async error => {
      const details = await page.locator('#backgroundProgressText').innerText();
      throw new Error('Quick cutout did not produce a preview: ' + details + ' / ' + error.message);
    });
    const cutoutPixels = await page.evaluate(async () => {
      const img = document.querySelector('#backgroundResultPreview');
      await img.decode();
      const canvas = document.createElement('canvas');
      canvas.width = 480; canvas.height = 360;
      const context = canvas.getContext('2d', { willReadFrequently: true });
      context.drawImage(img, 0, 0, 480, 360);
      return {
        backgroundAlpha: context.getImageData(2, 2, 1, 1).data[3],
        subjectAlpha: context.getImageData(240, 180, 1, 1).data[3]
      };
    });
    assert.equal(cutoutPixels.backgroundAlpha, 0, 'Quick cutout did not make the plain background transparent');
    assert(cutoutPixels.subjectAlpha > 230, 'Quick cutout did not preserve the subject');
    await page.screenshot({ path: 'test-results/artora-background-remover.png' });
    await page.locator('[data-bg-tab="export"]').click();
    const backgroundDownloadPromise = page.waitForEvent('download');
    await page.locator('#downloadBackgroundResult').click();
    const backgroundDownload = await backgroundDownloadPromise;
    assert.equal(backgroundDownload.suggestedFilename(), 'geneart-background-smoke-transparent.png',
      'Background Remover did not download the transparent PNG');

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
