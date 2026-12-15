const { chromium } = require('playwright');
const assert = require('node:assert/strict');

const BASE = 'http://127.0.0.1:8788';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 960 } });
    await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE });
    const page = await context.newPage();
    page.on('pageerror', error => errors.push(error.message));

    const response = await page.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 60000 });
    assert(response && response.ok(), 'GeneArt homepage did not load.');

    await page.locator('#categoryGrid [data-category="VFX"]').click();
    const cards = page.locator('#assetGrid .asset-card');
    await page.waitForFunction(() => document.querySelectorAll('#assetGrid .asset-card').length === 8, null, { timeout: 10000 });
    assert.equal(await cards.count(), 8, 'VFX must show all eight published source packs.');
    const expectedIds = ['vfx-kenney-particle-pack','vfx-kenney-smoke-particles','vfx-kenney-light-masks','vfx-kenney-splat-pack','vfx-oga-particle-lights','vfx-oga-thick-fog','vfx-oga-flare-effect','vfx-oga-explosion'];
    for (const id of expectedIds) {
      assert.equal(await page.locator('#assetGrid [data-open-asset="' + id + '"]').count(), 1, 'Missing VFX source pack: ' + id);
    }

    await page.locator('#assetGrid').scrollIntoViewIfNeeded();
    const homeScrollBeforeOpen = await page.evaluate(() => window.scrollY);
    const particleCard = page.locator('#assetGrid [data-open-asset="vfx-kenney-particle-pack"]');
    const particleCardTopBeforeOpen = await particleCard.evaluate(el => el.getBoundingClientRect().top);
    await particleCard.click();
    await page.locator('.ga-vfx-detail-page').waitFor({ state: 'visible' });

    const preview = page.locator('.ga-vfx-source-pack-screen img');
    await preview.waitFor({ state: 'visible' });
    const imageInfo = await preview.evaluate(async img => {
      await img.decode();
      return { src: img.getAttribute('src'), width: img.naturalWidth, height: img.naturalHeight };
    });
    assert(imageInfo.src.includes('kenney-particle-pack/preview.png'), 'Particle preview is not the original Kenney atlas.');
    assert(imageInfo.width >= 800 && imageInfo.height >= 450, 'The source atlas preview failed to load.');

    const detailText = await page.locator('.ga-vfx-info-panel').innerText();
    assert(detailText.includes('80 original transparent PNG particle textures'), 'Particle count is missing.');
    assert(detailText.includes('512 × 512'), 'Texture dimensions are missing.');
    assert(detailText.includes('CC0 1.0 Universal'), 'CC0 licence is missing.');
    assert(detailText.includes('No prebuilt Niagara system is included'), 'Engine project limitation is not disclosed.');

    const download = page.locator('.ga-vfx-source-download');
    assert((await download.getAttribute('href')).includes('kenney_particle-pack.zip'), 'Original ZIP link is missing.');
    const downloadPromise = page.waitForEvent('download');
    await download.click();
    const downloadedFile = await downloadPromise;
    assert.equal(downloadedFile.suggestedFilename(), 'kenney-particle-pack-cc0.zip', 'ZIP filename is incorrect.');

    await page.locator('[data-vfx-copy-creator]').click();
    await page.waitForFunction(async () => (await navigator.clipboard.readText()) === 'Kenney Vleugels (Kenney.nl)', null, { timeout: 5000 });

    const relatedWrap = page.locator('.ga-vfx-related-wrap');
    await relatedWrap.scrollIntoViewIfNeeded();
    const related = relatedWrap.locator('.ga-related-section .ga-related-card[data-open-asset]');
    assert.equal(await related.count(), 3, 'Expected three related original VFX packs.');
    for (let i = 0; i < await related.count(); i++) {
      const id = await related.nth(i).getAttribute('data-open-asset');
      assert(id.startsWith('vfx-kenney-') && id !== 'vfx-kenney-particle-pack', 'A non-source VFX item appeared.');
    }

    await page.locator('.ga-vfx-close').click();
    await page.locator('.ga-vfx-detail-page').waitFor({ state: 'detached' });
    await page.waitForTimeout(80);
    const homeScrollAfterClose = await page.evaluate(() => window.scrollY);
    const particleCardTopAfterClose = await particleCard.evaluate(el => el.getBoundingClientRect().top);
    assert(Math.abs(homeScrollAfterClose - homeScrollBeforeOpen) < 3, 'VFX close did not preserve page scroll.');
    assert(Math.abs(particleCardTopAfterClose - particleCardTopBeforeOpen) < 3, 'VFX close moved selected card.');

    for (const id of expectedIds.slice(1)) {
      await page.locator('#assetGrid [data-open-asset="' + id + '"]').click();
      await page.locator('.ga-vfx-detail-page').waitFor({ state: 'visible' });
      assert(await page.locator('.ga-vfx-source-pack-screen img').isVisible(), 'Preview missing for ' + id);
      assert(await page.locator('.ga-vfx-source-download').isVisible(), 'ZIP link missing for ' + id);
      await page.locator('.ga-vfx-close').click();
      await page.locator('.ga-vfx-detail-page').waitFor({ state: 'detached' });
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('#assetGrid [data-open-asset="vfx-kenney-particle-pack"]').click();
    await page.locator('.ga-vfx-detail-page').waitFor({ state: 'visible' });
    const mobile = await page.locator('.ga-vfx-hero-grid').evaluate(el => getComputedStyle(el).gridTemplateColumns);
    assert(mobile.split(' ').length === 1 || mobile.includes('minmax(0px, 1fr)'), 'VFX source-pack page did not collapse to one column.');

    assert.equal(errors.length, 0, 'VFX runtime errors: ' + errors.join(' | '));
    await page.screenshot({ path: 'test-results/vfx-browser-preview.png', fullPage: true });
    console.log('PASS VFX asset library: four source packs, atlas preview, CC0 details, ZIP download, related packs and mobile layout.');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
