const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const ROOT = path.resolve(__dirname, '..', 'GeneArt-Features-Button-Update');
const SOURCE_DIR = path.join(ROOT, 'assets', 'tools', 'geneart-downloads');
const OUTPUT_DIR = path.join(ROOT, 'assets', 'tools', 'tool-previews');

const tools = [
  { file: 'batch-image-converter.html', name: 'Batch Image Converter', output: 'batch-image-converter.png' },
  { file: 'game-resolution-calculator.html', name: 'Game Resolution Calculator', output: 'game-resolution-calculator.png' },
  { file: 'json-formatter-validator.html', name: 'JSON Formatter & Validator', output: 'json-formatter-validator.png' },
  { file: 'palette-extractor.html', name: 'Image Palette Extractor', output: 'palette-extractor.png' },
  { file: 'pbr-map-inspector.html', name: 'PBR Map Inspector', output: 'pbr-map-inspector.png' },
  { file: 'sprite-animation-preview.html', name: 'Sprite Animation Preview', output: 'sprite-animation-preview.png' },
  { file: 'sprite-sheet-slicer.html', name: 'Sprite Sheet Slicer', output: 'sprite-sheet-slicer.png' },
  { file: 'svg-cleaner.html', name: 'SVG Cleaner & Preview', output: 'svg-cleaner.png' },
  { file: 'texture-memory-estimator.html', name: 'Game Texture Memory Estimator', output: 'texture-memory-estimator.png' },
  { file: 'texture-tile-preview.html', name: 'Texture Tile Preview', output: 'texture-tile-preview.png' }
];

(async () => {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const failures = [];

  try {
    const page = await browser.newPage({
      viewport: { width: 1600, height: 1000 },
      deviceScaleFactor: 1,
      colorScheme: 'dark'
    });

    page.on('pageerror', error => failures.push(error.message));

    for (const item of tools) {
      const source = path.join(SOURCE_DIR, item.file);
      const output = path.join(OUTPUT_DIR, item.output);
      await fs.access(source);
      await page.goto(pathToFileURL(source).href, { waitUntil: 'load' });
      const heading = page.locator('h1').first();
      await heading.waitFor({ state: 'visible', timeout: 15000 });
      const actualHeading = (await heading.innerText()).replace(/\\s+/g, ' ').trim();
      assert(
        actualHeading.toLowerCase().includes(item.name.toLowerCase()),
        item.file + ': expected heading "' + item.name + '", got "' + actualHeading + '"'
      );
      await page.waitForFunction(() => document.readyState === 'complete');
      await page.screenshot({ path: output, type: 'png', fullPage: false });
      const stat = await fs.stat(output);
      assert(stat.size > 10000, item.file + ': preview capture is unexpectedly small (' + stat.size + ' bytes)');
      console.log('Captured authentic tool interface: ' + item.name + ' (' + stat.size + ' bytes)');
    }

    assert.deepEqual(failures, [], 'Tool preview pages raised runtime errors: ' + failures.join(' | '));
    console.log('PASS: all 10 published GeneArt HTML tools rendered and produced original interface screenshots.');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
