const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const BASE = 'http://127.0.0.1:8787';
const PACK_ID = 'battle-royale-hud-ui';
const COMPONENT_COUNT = 80;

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

    await page.locator('#categoryGrid [data-category="UI"]').click();
    const uiCards = page.locator('#assetGrid [data-open-asset]');
    await uiCards.first().waitFor({ state: 'visible' });
    assert.equal(await uiCards.count(), 4, 'The UI category must contain the original master pack and three curated free source packs');
    const masterCard = page.locator('#assetGrid [data-open-asset="' + PACK_ID + '"]');
    assert.equal(await masterCard.count(), 1, 'The original master pack must remain listed exactly once');
    for (const sourcePackId of ['kenney-ui-pack-430', 'annomotion-dark-fantasy-ui-hud', 'amompharetus-classic-dark-fantasy-rpg-ui']) {
      assert.equal(await page.locator('#assetGrid [data-open-asset="' + sourcePackId + '"]').count(), 1, 'Missing curated UI source pack: ' + sourcePackId);
    }

    await masterCard.click();
    await page.locator('#modalContent .ga-ui-download-grid').waitFor({ state: 'visible' });
    assert.match(await page.locator('#modalTitle').innerText(), /Battle Royale Combat HUD UI Kit/);
    const svgOption = page.locator('#modalContent [data-ga-ui-pack-format="svg"]');
    assert.match(
      await svgOption.innerText(),
      /80 separate cut-out elements/i,
      'The SVG download option must identify all 80 individual components'
    );

    await page.waitForFunction(() => {
      const image = document.querySelector('#modalContent [data-ga-preview-main]');
      return image && image.complete && image.naturalWidth === 1600 && image.naturalHeight === 1000;
    }, null, { timeout: 20000 });

    // Open the interactive demo directly from the detail page.
    const demoButton = page.locator('#modalContent [data-ga-ui-pack-demo="' + PACK_ID + '"]');
    await demoButton.waitFor({ state: 'visible' });
    const [demoPage] = await Promise.all([
      page.waitForEvent('popup', { timeout: 15000 }),
      demoButton.click()
    ]);
    await demoPage.waitForLoadState('domcontentloaded');
    assert.match(await demoPage.locator('body').innerText(), /INTERACTIVE UI TEMPLATE/);
    await demoPage.locator('[data-screen-button="inventory"]').click();
    await demoPage.locator('[data-item="1"]').click();
    assert.equal(await demoPage.locator('#item-title').innerText(), 'Aether Relic');
    await demoPage.locator('[data-screen-button="controls"]').click();
    const toggle = demoPage.locator('[data-toggle]').first();
    await toggle.click();
    assert.equal(await toggle.getAttribute('aria-pressed'), 'false');
    await demoPage.close();

    // Verify each export is a valid ZIP with all individual files and the
    // included README plus standalone interactive demo.
    for (const format of ['svg', 'png', 'jpg']) {
      const selector = '#modalContent [data-ga-ui-pack-asset="' + PACK_ID + '"][data-ga-ui-pack-format="' + format + '"]';
      const button = page.locator(selector);
      await button.waitFor({ state: 'visible' });
      const [download] = await Promise.all([
        page.waitForEvent('download', { timeout: 180000 }),
        button.click()
      ]);
      assert.equal(
        download.suggestedFilename(),
        PACK_ID + '-' + format.toUpperCase() + '.zip',
        format.toUpperCase() + ' pack download filename is incorrect'
      );
      const zipPath = await download.path();
      assert(zipPath, format.toUpperCase() + ' ZIP file was not created');
      const archive = fs.readFileSync(zipPath);
      assert.equal(archive.subarray(0, 4).toString('hex'), '504b0304', format.toUpperCase() + ' download is not a valid ZIP archive');
      const archiveText = archive.toString('latin1');
      const fileNames = archiveText.match(new RegExp(PACK_ID + '/[a-z0-9_-]+[.]' + format, 'gi')) || [];
      assert.equal(new Set(fileNames).size, COMPONENT_COUNT, format.toUpperCase() + ' ZIP should contain 80 individual component files');
      assert(archiveText.includes('DEMO/index.html'), format.toUpperCase() + ' ZIP is missing the interactive DEMO/index.html');
      assert(archiveText.includes('80 individually downloadable UI components'), format.toUpperCase() + ' ZIP README is missing the component count');
      assert(archiveText.includes('ZGene Network Studio'), format.toUpperCase() + ' ZIP README is missing creator attribution');
    }

    fs.mkdirSync('test-results', { recursive: true });
    await page.screenshot({ path: 'test-results/geneart-ui-single-pack.png', fullPage: false });
    assert.deepEqual(errors, [], 'UI pack flow raised browser errors: ' + errors.join(' | '));
    console.log('PASS: UI category contains the original 80-piece Battle Royale HUD pack plus three curated source packs; demo interactions work; SVG, PNG and JPG ZIPs include all components, README and interactive demo.');
    await context.close();
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
