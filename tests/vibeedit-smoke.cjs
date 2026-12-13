const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const BASE = 'http://127.0.0.1:8787';
const APP = BASE + '/vibeedit/';
const SVG = (fill) => Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="100" viewBox="0 0 160 100"><rect width="160" height="100" rx="12" fill="' + fill + '"/><circle cx="80" cy="50" r="24" fill="#ffffff" fill-opacity=".65"/></svg>');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
    page.on('pageerror', error => errors.push(error.message));

    const response = await page.goto(APP, { waitUntil: 'networkidle', timeout: 60000 });
    assert(response && response.ok(), 'VibeEdit route did not load');
    assert.equal(await page.title(), 'VibeEdit Beta Version Studio', 'Beta branding is missing from the editor title');

    // The supplied editor reference must be the first splash image.
    const splash = page.locator('#referenceSplash');
    await splash.waitFor({ state: 'visible' });
    const splashImage = await splash.locator('img').evaluate(async img => {
      await img.decode();
      return { src: img.getAttribute('src'), width: img.naturalWidth, height: img.naturalHeight };
    });
    assert.equal(splashImage.src, 'vibeedit-reference-splash.webp', 'Reference screenshot is not used on the launch screen');
    assert(splashImage.width >= 400 && splashImage.height >= 220, 'Reference screenshot did not decode at a usable size: ' + JSON.stringify(splashImage));

    // Splash -> existing intro -> editor.
    await page.locator('#launchFromSplash').click();
    await page.locator('#referenceSplash').waitFor({ state: 'hidden' });
    await page.locator('#startScreen').waitFor({ state: 'visible' });
    await page.locator('#startImportButton').click();
    await page.locator('#editorApp').waitFor({ state: 'visible' });

    // Import two images and verify the between-image transition insertion point.
    await page.locator('#mediaInput').setInputFiles([
      { name: 'vibeedit-test-blue.svg', mimeType: 'image/svg+xml', buffer: SVG('#315eea') },
      { name: 'vibeedit-test-pink.svg', mimeType: 'image/svg+xml', buffer: SVG('#d94c9a') }
    ]);
    await page.waitForFunction(() =>
      document.querySelectorAll('[data-track-lane="overlay"] .timeline-clip').length >= 2,
      { timeout: 20000 }
    );
    const plus = page.locator('[data-track-lane="overlay"] .timeline-transition-add');
    assert.equal(await plus.count(), 1, 'Two imported images must have one transition + button');
    await plus.first().click();
    const crossfade = page.locator('#toolShelf [data-transition-preset="crossfade"]');
    await crossfade.waitFor({ state: 'visible' });
    await crossfade.click();
    await page.waitForFunction(() =>
      document.querySelector('[data-track-lane="overlay"] .timeline-clip[data-has-transition="true"]')
    );
    assert.equal(await page.locator('[data-track-lane="overlay"] .timeline-transition-add.has-transition').count(), 1,
      'Applied transition is not reflected on the timeline marker');

    // All eight adjustment sliders must be present and live.
    const adjustmentKeys = ['exposure', 'contrast', 'saturation', 'warmth', 'fade', 'vignette', 'shadows', 'highlights'];
    assert.equal(await page.locator('#editorBottomDock [data-bottom-adjust]').count(), 8,
      'Bottom adjustment dock must expose all eight adjustment controls');
    const exposure = page.locator('#editorBottomDock [data-bottom-adjust="exposure"]');
    await exposure.evaluate(input => {
      input.value = '1';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    assert.equal(await exposure.locator('xpath=..').locator('output').innerText(), '1',
      'Exposure slider did not update its live output');

    // FT1–FT69 shelf.
    await page.locator('[data-rail-tool="filter"]').click();
    assert.equal(await page.locator('#toolShelf [data-filter-preset]').count(), 69,
      'Filter workspace must show all 69 FT presets');

    // 63 editable particle presets and particle inspector controls.
    await page.locator('[data-rail-tool="particles"]').click();
    await page.locator('#toolShelf #particleLibrary').waitFor({ state: 'visible' });
    assert.equal(await page.locator('#toolShelf [data-particle-preset]').count(), 63,
      'Particle shelf must expose all 63 free presets');
    await page.locator('#toolShelf [data-particle-category="Nature"]').click();
    assert(await page.locator('#toolShelf [data-particle-preset="snow"]').isVisible(),
      'Particle category filter did not show Nature particles');
    await page.locator('#toolShelf [data-particle-preset="snow"]').click();
    await page.waitForFunction(() => document.querySelectorAll('[data-track-lane="particle"] .timeline-clip').length === 1);
    assert(await page.locator('#inspectorContent').getByText('Particle count').isVisible(),
      'Selecting a particle layer did not open its adjustment controls');

    // Creator stickers, categories and user-imported sticker image.
    await page.locator('[data-rail-tool="stickers"]').click();
    await page.locator('#toolShelf .sticker-total').waitFor({ state: 'visible' });
    const stickerTotal = await page.locator('#toolShelf .sticker-total').innerText();
    assert.match(stickerTotal, /256/, 'Creator sticker library must contain 250+ stickers');
    await page.locator('#toolShelf [data-sticker-category="Subscriber Milestones"]').click();
    assert.equal(await page.locator('#toolShelf [data-sticker]').count(), 18,
      'Subscriber milestone sticker category did not load');
    await page.locator('#toolShelf [data-import-stickers]').click();
    await page.locator('#toolShelf #stickerInput').setInputFiles({
      name: 'my-imported-sticker.svg', mimeType: 'image/svg+xml', buffer: SVG('#10a37f')
    });
    await page.waitForFunction(() => document.querySelectorAll('[data-track-lane="overlay"] .timeline-clip').length >= 3,
      { timeout: 20000 });

    // Text animation choices and advanced text effect options.
    await page.locator('[data-rail-tool="text"]').click();
    await page.locator('#inspectorContent [data-animation-preset="squash"]').waitFor({ state: 'visible' });
    assert.equal(await page.locator('#inspectorContent [data-animation-preset]').count(), 24,
      'Text inspector must expose 24 working animation choices');
    await page.locator('#inspectorContent [data-animation-preset="squash"]').click();
    assert(await page.locator('#inspectorContent [data-animation-preset="squash"]').evaluate(el => el.classList.contains('active')),
      'Squash text animation did not become active');
    await page.locator('#inspectorContent [data-text-panel="style"]').click();
    const effectValues = await page.locator('#inspectorContent select[data-prop="textEffect"] option').evaluateAll(options => options.map(o => o.value));
    for (const effect of ['neon', 'retro', 'metallic', '3d']) {
      assert(effectValues.includes(effect), 'Text effect option is missing: ' + effect);
    }
    const textureValues = await page.locator('#inspectorContent select[data-prop="texture"] option').evaluateAll(options => options.map(o => o.value));
    assert(textureValues.includes('holographic'), 'Holographic text texture is missing');

    // Capture an artifact from the actual browser-rendered editor.
    fs.mkdirSync('test-results', { recursive: true });
    await page.screenshot({ path: 'test-results/vibeedit-smoke.png', fullPage: false });
    assert.deepEqual(errors, [], 'VibeEdit raised browser page errors: ' + errors.join(' | '));
    console.log('PASS: VibeEdit splash image → intro → editor → two-image transitions → 8 adjustments → FT1–FT69 → 63 particle presets → 256 stickers/import → 24 text animations/effects');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
