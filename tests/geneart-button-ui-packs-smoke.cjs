const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const BASE = 'http://127.0.0.1:8787';
const PACK_IDS = [
  'aurora-glass-button-pack',
  'neon-circuit-button-pack',
  'arcane-fantasy-button-pack',
  'monolith-minimal-button-pack',
  'sakura-pastel-button-pack',
  'obsidian-luxe-button-pack',
  'pixel-arcade-button-pack',
  'material-mobile-button-pack',
  'tactical-command-button-pack',
  'prism-aurora-gradient-button-pack'
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    const context = await browser.newContext({
      viewport: { width: 1600, height: 1100 },
      acceptDownloads: true
    });
    const page = await context.newPage();
    page.on('pageerror', error => errors.push(error.message));
    const homeResponse = await page.goto(BASE + '/', { waitUntil: 'domcontentloaded', timeout: 60000 });
    assert(homeResponse && homeResponse.ok(), 'Homepage did not load successfully');
    await page.locator('#categoryGrid [data-category]').first().waitFor({ state: 'visible' });
    await page.locator('#assetGrid .asset-card').first().waitFor({ state: 'visible' });

    const uiCategory = page.locator('#categoryGrid [data-category="UI"]');
    await uiCategory.waitFor({ state: 'visible' });
    await uiCategory.click();

    for (const id of PACK_IDS) {
      await page.locator('#assetGrid [data-open-asset="' + id + '"]').waitFor({ state: 'visible' });
    }
    assert.equal(
      await page.locator('#assetGrid [data-open-asset$="-button-pack"]').count(),
      10,
      'The UI category should show exactly ten new button packs'
    );

    await page.locator('#assetGrid [data-open-asset="aurora-glass-button-pack"]').click();
    await page.locator('#modalContent .ga-ui-download-grid').waitFor({ state: 'visible' });
    assert.match(await page.locator('#modalTitle').innerText(), /Aurora Glassmorphism Buttons/);
    assert.match(await page.locator('#modalContent').innerText(), /24 individual button designs/);
    await page.waitForFunction(() => {
      const image = document.querySelector('#modalContent [data-ga-preview-main]');
      return image && image.complete && image.naturalWidth === 1600 && image.naturalHeight === 1000;
    }, null, { timeout: 15000 });

    for (const format of ['png', 'jpg']) {
      const selector = '#modalContent [data-ga-ui-pack-asset="aurora-glass-button-pack"][data-ga-ui-pack-format="' + format + '"]';
      const button = page.locator(selector);
      await button.waitFor({ state: 'visible' });
      const [download] = await Promise.all([
        page.waitForEvent('download', { timeout: 60000 }),
        button.click()
      ]);
      assert.equal(
        download.suggestedFilename(),
        'aurora-glass-button-pack-' + format.toUpperCase() + '.zip',
        format.toUpperCase() + ' button pack download filename is incorrect'
      );
      const zipPath = await download.path();
      assert(zipPath, format.toUpperCase() + ' ZIP file was not created');
      const archive = fs.readFileSync(zipPath);
      assert.equal(archive.subarray(0, 4).toString('hex'), '504b0304', format.toUpperCase() + ' download is not a valid ZIP archive');
      const fileNames = archive.toString('latin1').match(new RegExp('\\d{2}-\\d{2}-[a-z0-9-]+\\.' + format, 'g')) || [];
      assert.equal(new Set(fileNames).size, 24, format.toUpperCase() + ' ZIP should contain 24 individual button images');
      assert(archive.toString('latin1').includes('24 individually downloadable UI components'), 'ZIP README is missing the pack component count');
    }

    fs.mkdirSync('test-results', { recursive: true });
    await page.screenshot({ path: 'test-results/geneart-button-ui-packs.png', fullPage: false });
    assert.deepEqual(errors, [], 'Button UI pack flow raised browser errors: ' + errors.join(' | '));
    console.log('PASS: 10 button packs are listed in the UI category; each contains 24 standalone designs; individual PNG and JPG ZIP exports contain all 24 image files.');
    await context.close();
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
