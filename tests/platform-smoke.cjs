const { chromium } = require('playwright');
const assert = require('node:assert/strict');

const BASE = 'http://127.0.0.1:8787';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const failedRequests = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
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
    const launch = page.locator('#modalContent [data-launch-artora]');
    await launch.waitFor({ state: 'visible' });
    await launch.click();
    await page.waitForURL(url => /\/artora\/(?:index\.html)?\/?$/.test(url.pathname), { timeout: 15000 });

    await page.locator('#startScreen').waitFor({ state: 'visible' });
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
    await page.locator('#templateGrid [data-use-template]').first().click();
    await page.locator('#templatesModal').waitFor({ state: 'hidden' });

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

    assert.equal(errors.length, 0, 'Browser runtime errors: ' + errors.join(' | '));
    assert.equal(failedRequests.length, 0, 'Failed network requests: ' + failedRequests.join(' | '));
    console.log('PASS: homepage → feature popup → Artora → page creation → tool/panel switching → paint → undo/redo → templates');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
