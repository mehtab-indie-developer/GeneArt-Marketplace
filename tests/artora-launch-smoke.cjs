const { chromium } = require('playwright');
const assert = require('node:assert/strict');

const BASE = 'http://127.0.0.1:8787';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const failedRequests = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
    await page.route('**/artora-ai.js*', route => route.fulfill({
      status: 200,
      contentType: 'text/javascript',
      body: "window.ArtoraAIError=null;window.ArtoraAI={async removeBackground(){throw new Error('AI model intentionally disabled in launch smoke test');}};"
    }));
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('requestfailed', request => {
      failedRequests.push(request.url() + ' :: ' + (request.failure()?.errorText || 'failed'));
    });

    const home = await page.goto(BASE + '/', { waitUntil: 'domcontentloaded', timeout: 30000 });
    assert(home && home.ok(), 'GeneArt homepage did not return HTTP success');
    await page.locator('#featuresButton').waitFor({ state: 'visible', timeout: 15000 });
    await page.locator('#featuresButton').click();
    await page.locator('#modalBackdrop:not([hidden])').waitFor({ state: 'visible', timeout: 10000 });
    await page.locator('[data-feature-id="artora"]').click();

    const launch = page.locator('#modalContent [data-launch-artora]');
    await launch.waitFor({ state: 'visible', timeout: 10000 });
    const launchHref = await launch.getAttribute('href');
    assert(launchHref && /artora\/welcome(?:\.html)?$/.test(launchHref),
      'GeneArt Open Editor points to the wrong Artora startup route: ' + launchHref);

    const startedAt = Date.now();
    await launch.click();
    await page.waitForURL(url =>
      /\/artora\/welcome(?:\.html)?$/.test(url.pathname),
      { timeout: 15000 });
    await page.locator('#artoraSplash').waitFor({ state: 'visible', timeout: 10000 });
    assert.equal(await page.locator('#loadingCountdown').innerText(), '5',
      'Artora splash did not begin at five seconds');

    const splashImage = await page.locator('#splashArtwork').evaluate(async img => {
      await img.decode();
      return { src: img.currentSrc, width: img.naturalWidth, height: img.naturalHeight };
    });
    assert(splashImage.width > 100 && splashImage.height > 100,
      'Artora splash artwork failed to load: ' + JSON.stringify(splashImage));

    await page.waitForURL(url =>
      url.pathname === '/artora/' || url.pathname === '/artora' || url.pathname === '/artora/index.html',
      { timeout: 12000 });
    await page.locator('#artboard').waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForFunction(() => {
      const start = document.querySelector('#startScreen');
      return !!start && start.hidden;
    }, { timeout: 10000 });

    const state = await page.evaluate(() => {
      const stage = document.querySelector('#canvasStage');
      const canvas = document.querySelector('#artboard');
      const start = document.querySelector('#startScreen');
      const workspace = document.querySelector('.workspace');
      return {
        path: location.pathname,
        query: location.search,
        splashPresent: !!document.querySelector('#artoraSplash'),
        startHidden: !!start?.hidden,
        canvasVisible: !!canvas && canvas.getBoundingClientRect().width > 100 && canvas.getBoundingClientRect().height > 100,
        canvasPixels: { width: canvas?.width, height: canvas?.height },
        stageHeight: Math.round(stage?.getBoundingClientRect().height || 0),
        workspaceHeight: Math.round(workspace?.getBoundingClientRect().height || 0),
        brushPresent: !!document.querySelector('.tool-button[data-tool="brush"]'),
        undoPresent: !!document.querySelector('#undoAction'),
        cssLoaded: Array.from(document.styleSheets).some(sheet => sheet.href && sheet.href.includes('artora.css'))
      };
    });

    const total = Date.now() - startedAt;
    assert(state.path.startsWith('/artora'), 'Editor URL is not under /artora: ' + JSON.stringify(state));
    assert(state.startHidden, 'Artora start screen remained over the editor: ' + JSON.stringify(state));
    assert(state.canvasVisible, 'Artora canvas is missing or collapsed: ' + JSON.stringify(state));
    assert(state.stageHeight > 300, 'Artora canvas stage is too short: ' + JSON.stringify(state));
    assert(state.brushPresent && state.undoPresent, 'Artora core toolbar controls are missing: ' + JSON.stringify(state));
    assert(state.cssLoaded, 'Artora stylesheet was not loaded');
    assert(total >= 4500 && total < 12000, 'Artora did not switch from splash to editor after five seconds: ' + total + 'ms');
    assert.equal(errors.length, 0, 'Artora browser errors: ' + errors.join(' | '));
    assert.equal(failedRequests.length, 0, 'Artora failed requests: ' + failedRequests.join(' | '));

    await page.screenshot({ path: 'test-results/artora-launch-smoke.png', fullPage: true });
    console.log('PASS Artora launch:', JSON.stringify({ totalMs: total, splashImage, state }));
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
