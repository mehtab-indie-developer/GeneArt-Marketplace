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
    await page.waitForFunction(() => document.querySelectorAll('#assetGrid .asset-card').length === 4, null, { timeout: 10000 });
    assert.equal(await cards.count(), 4, 'The VFX category should contain four showcase assets.');
    await page.locator('#assetGrid').scrollIntoViewIfNeeded();
    const homeScrollBeforeOpen = await page.evaluate(() => window.scrollY);
    const particleCard = page.locator('#assetGrid [data-open-asset="vfx-particles"]');
    const particleCardTopBeforeOpen = await particleCard.evaluate(el => el.getBoundingClientRect().top);
    assert(homeScrollBeforeOpen > 0, 'The scroll regression test must open the VFX viewer from a non-zero homepage position.');

    await particleCard.click();
    await page.locator('.ga-vfx-detail-page').waitFor({ state: 'visible' });
    const canvas = page.locator('[data-vfx-canvas]');
    await canvas.waitFor({ state: 'visible' });
    await page.waitForFunction(() => {
      const c = document.querySelector('[data-vfx-canvas]');
      return c && c.width > 200 && c.height > 200;
    }, null, { timeout: 10000 });
    await page.waitForTimeout(250);
    const rendered = await canvas.evaluate(c => {
      const ctx = c.getContext('2d');
      const sample = ctx.getImageData(0, 0, c.width, c.height).data;
      const unique = new Set();
      for (let i = 0; i < sample.length; i += 64) {
        unique.add(sample[i] + ',' + sample[i + 1] + ',' + sample[i + 2]);
        if (unique.size > 120) break;
      }
      return { width: c.width, height: c.height, uniqueSamples: unique.size };
    });
    assert(rendered.width > 200 && rendered.height > 200, 'VFX viewport canvas has no usable dimensions.');
    assert(rendered.uniqueSamples > 20, 'VFX viewport is blank instead of rendering animated effect pixels.');

    await page.locator('[data-vfx-action="download"]').waitFor({ state: 'visible' });
    const pngDownloadPromise = page.waitForEvent('download');
    await page.locator('[data-vfx-action="download"]').click();
    const pngDownload = await pngDownloadPromise;
    assert.match(pngDownload.suggestedFilename(), /-preview\.png$/i, 'VFX preview download did not produce a PNG file.');

    await page.locator('[data-vfx-environment]').selectOption('storm');
    assert.equal(await page.locator('[data-vfx-stage]').getAttribute('data-environment'), 'storm',
      'Environment switch did not update the viewport.');
    await page.locator('[data-vfx-lighting]').selectOption('reactor');
    assert.equal(await page.locator('[data-vfx-stage]').getAttribute('data-lighting'), 'reactor',
      'Lighting switch did not update the viewport.');
    await page.locator('[data-vfx-energy]').fill('92');
    assert.equal(await page.locator('[data-vfx-energy-value]').innerText(), '92%', 'Energy slider did not update.');
    await page.locator('[data-vfx-lightning]').fill('100');
    assert.equal(await page.locator('[data-vfx-lightning-value]').innerText(), '100%', 'Lightning slider did not update.');
    await page.locator('[data-vfx-speed]').fill('140');
    assert.equal(await page.locator('[data-vfx-speed-value]').innerText(), '140%', 'Simulation speed slider did not update.');

    const play = page.locator('[data-vfx-action="play"]');
    await play.click();
    assert.equal(await play.getAttribute('aria-pressed'), 'false', 'Pause control did not pause the simulation.');
    await play.click();
    assert.equal(await play.getAttribute('aria-pressed'), 'true', 'Play control did not resume the simulation.');
    await page.locator('[data-vfx-action="burst"]').click();
    await page.locator('[data-vfx-action="restart"]').click();

    const relatedWrap = page.locator('.ga-vfx-related-wrap');
    await relatedWrap.scrollIntoViewIfNeeded();
    assert(await relatedWrap.isVisible(), 'The related-assets section is not visible below the VFX detail.');
    const relatedSection = relatedWrap.locator('.ga-related-section');
    assert(await relatedSection.isVisible(), 'The shared marketplace related-assets component is missing.');
    assert.equal(await relatedSection.locator('h3').innerText(), 'Similar VFX References',
      'The standard related VFX heading is missing.');
    const related = relatedSection.locator('.ga-related-card[data-open-asset]');
    assert.equal(await related.count(), 3, 'The VFX detail must show the other three VFX assets.');
    for (let i = 0; i < await related.count(); i++) {
      const id = await related.nth(i).getAttribute('data-open-asset');
      assert(id && id.startsWith('vfx-') && id !== 'vfx-particles',
        'Related list contains a wrong category or the current VFX asset: ' + id);
    }

    await page.locator('[data-vfx-copy-creator]').click();
    await page.waitForFunction(async () => (await navigator.clipboard.readText()) === 'ZGene Network Studio',
      null, { timeout: 5000 });

    await page.locator('.ga-vfx-close').click();
    await page.locator('.ga-vfx-detail-page').waitFor({ state: 'detached' });
    await page.waitForTimeout(80);
    const homeScrollAfterClose = await page.evaluate(() => window.scrollY);
    const particleCardTopAfterClose = await particleCard.evaluate(el => el.getBoundingClientRect().top);
    assert(Math.abs(homeScrollAfterClose - homeScrollBeforeOpen) < 3,
      'Returning home did not preserve the previous homepage scroll position.');
    assert(Math.abs(particleCardTopAfterClose - particleCardTopBeforeOpen) < 3,
      'Returning home did not preserve the clicked VFX card position in the viewport.');

    for (const [assetId, environment] of [
      ['vfx-arcstorm-lightning', 'frozen'],
      ['vfx-nebula-portal', 'desert'],
      ['vfx-emberfall-cascade', 'storm']
    ]) {
      await page.locator('#assetGrid [data-open-asset="' + assetId + '"]').click();
      await page.locator('.ga-vfx-detail-page').waitFor({ state: 'visible' });
      if (environment) {
        await page.locator('[data-vfx-environment]').selectOption(environment);
        assert.equal(await page.locator('[data-vfx-stage]').getAttribute('data-environment'), environment,
          'VFX listing did not initialize its own viewport controls: ' + assetId);
      }
      const sharedRelated = page.locator('.ga-vfx-related-wrap .ga-related-section');
      await sharedRelated.scrollIntoViewIfNeeded();
      assert(await sharedRelated.isVisible(), 'Shared related-assets section is missing from ' + assetId);
      const relatedCards = sharedRelated.locator('.ga-related-card[data-open-asset]');
      assert.equal(await relatedCards.count(), 3, 'Expected three related VFX cards for ' + assetId);
      for (let i = 0; i < await relatedCards.count(); i++) {
        const relatedId = await relatedCards.nth(i).getAttribute('data-open-asset');
        assert(relatedId.startsWith('vfx-') && relatedId !== assetId,
          'Related VFX list contains a wrong category or the current asset: ' + relatedId);
      }
      await page.locator('.ga-vfx-close').click();
      await page.locator('.ga-vfx-detail-page').waitFor({ state: 'detached' });
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('#assetGrid [data-open-asset="vfx-nebula-portal"]').click();
    await page.locator('.ga-vfx-detail-page').waitFor({ state: 'visible' });
    const mobile = await page.locator('.ga-vfx-hero-grid').evaluate(el => getComputedStyle(el).gridTemplateColumns);
    assert(mobile.split(' ').length === 1 || mobile.includes('minmax(0px, 1fr)'),
      'The mobile VFX layout did not collapse to one column: ' + mobile);

    assert.equal(errors.length, 0, 'VFX page runtime errors: ' + errors.join(' | '));
    await page.screenshot({ path: 'test-results/vfx-browser-preview.png', fullPage: true });
    console.log('PASS VFX demo: four listings, rendered canvas, environment/lighting controls, animation, creator copy, VFX-only related assets, and mobile layout.');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
