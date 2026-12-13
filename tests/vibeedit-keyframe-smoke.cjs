const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const BASE = 'http://127.0.0.1:8787';
const APP = BASE + '/vibeedit/';
const SVG = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200"><rect width="320" height="200" fill="#285c91"/><circle cx="160" cy="100" r="62" fill="#f6d66a"/></svg>');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
    page.on('pageerror', error => errors.push(error.message));

    const response = await page.goto(APP, { waitUntil: 'networkidle', timeout: 60000 });
    assert(response && response.ok(), 'VibeEdit route did not load');

    await page.locator('#referenceSplash').waitFor({ state: 'visible' });
    await page.locator('#launchFromSplash').click();
    await page.locator('#referenceSplash').waitFor({ state: 'hidden' });
    await page.locator('#startScreen').waitFor({ state: 'visible' });
    await page.locator('#startImportButton').click();
    await page.locator('#editorApp').waitFor({ state: 'visible' });

    // All four themes must apply and persist in the current browser.
    const themeSelect = page.locator('#themeToggleButton');
    for (const theme of ['dark', 'light', 'sky-blue', 'green-light']) {
      await themeSelect.selectOption(theme);
      await page.waitForFunction(value => document.documentElement.dataset.theme === value, theme);
      assert.equal(await page.evaluate(() => localStorage.getItem('vibeedit-theme')), theme,
        'Theme selection was not saved: ' + theme);
    }
    await themeSelect.selectOption('dark');

    // Import one clip and open its animation inspector.
    await page.locator('#mediaInput').setInputFiles({
      name: 'keyframe-test.svg', mimeType: 'image/svg+xml', buffer: SVG
    });
    const clip = page.locator('[data-track-lane="overlay"] .timeline-clip').first();
    await clip.waitFor({ state: 'visible', timeout: 20000 });
    await clip.click();
    await page.locator('#inspectorContent [data-keyframe-action="add"]').waitFor({ state: 'visible' });

    // First keyframe at the clip start; update scale on this frame.
    await page.locator('#inspectorContent [data-keyframe-action="add"]').click();
    const setRange = async (selector, value) => {
      const input = page.locator(selector);
      await input.evaluate((element, next) => {
        element.value = String(next);
        element.dispatchEvent(new Event('input', { bubbles: true }));
        element.dispatchEvent(new Event('change', { bubbles: true }));
      }, value);
    };
    await setRange('#inspectorContent input[data-prop="scale"]', 1.2);

    // Scrub to 1.5 seconds; editing scale automatically creates the next keyframe.
    await page.locator('#timelineScroll').click({ position: { x: 88, y: 10 } });
    await setRange('#inspectorContent input[data-prop="scale"]', 2.2);
    await setRange('#inspectorContent input[data-prop="positionX"]', 76);

    assert.equal(await page.locator('#inspectorContent .keyframe-chip').count(), 2,
      'Editing a keyframed property at a new time should create a second keyframe');
    assert.equal(await page.locator('[data-track-lane="overlay"] .clip-keyframe-dots i').count(), 2,
      'Keyframe diamonds should appear on the timeline clip');

    // Midpoint scrubbing should show an interpolated scale value in Properties.
    await page.locator('#timelineScroll').click({ position: { x: 82, y: 10 } });
    const midpoint = Number(await page.locator('#inspectorContent input[data-prop="scale"]').inputValue());
    assert(Math.abs(midpoint - 1.7) < 0.03,
      'Scale should interpolate between keyframes; expected about 1.7, got ' + midpoint);

    // Previous/next and keyframe chips should navigate the playhead.
    await page.locator('#inspectorContent [data-keyframe-action="next"]').click();
    assert.equal(Number(await page.locator('#inspectorContent input[data-prop="scale"]').inputValue()), 2.2,
      'Next keyframe navigation did not restore its scale value');
    await page.locator('#inspectorContent [data-keyframe-action="previous"]').click();
    assert.equal(Number(await page.locator('#inspectorContent input[data-prop="scale"]').inputValue()), 1.2,
      'Previous keyframe navigation did not restore its scale value');

    // Save, reopen, and verify the keyframes survive project persistence.
    await page.locator('#saveProjectButton').click();
    await page.getByText('Project saved on this device.').waitFor({ state: 'visible', timeout: 10000 });
    await page.locator('#openProjectButton').click();
    await page.locator('#projectModal [data-open-project]').first().click();
    await page.locator('#projectModal').waitFor({ state: 'hidden' });
    const restoredClip = page.locator('[data-track-lane="overlay"] .timeline-clip').first();
    await restoredClip.waitFor({ state: 'visible' });
    await restoredClip.click();
    assert.equal(await page.locator('#inspectorContent .keyframe-chip').count(), 2,
      'Project reopen did not restore both keyframes');

    fs.mkdirSync('test-results', { recursive: true });
    await page.screenshot({ path: 'test-results/vibeedit-keyframes.png', fullPage: false });
    assert.deepEqual(errors, [], 'VibeEdit raised browser errors: ' + errors.join(' | '));
    console.log('PASS: four themes persist; keyframes add/update, interpolate, navigate, display on timeline, and survive save/reopen.');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
