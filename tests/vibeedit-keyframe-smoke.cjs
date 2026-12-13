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

    // Current VibeEdit opens through its 10-second branded loader directly into the editor.
    await page.locator('#editorApp').waitFor({ state: 'visible', timeout: 15000 });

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
    const graphLaunch = page.locator('#inspectorContent [data-graph-editor-toggle]');
    assert.equal(await graphLaunch.isDisabled(), true,
      'Graph Editor should explain that two keyframes are required before opening');
    assert.match(await graphLaunch.innerText(), /Add 2 keyframes/,
      'Graph Editor entry button should explain how to enable it');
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

    // Motion Path: show the route and drag an actual keyframe point in the preview.
    const motionPathLaunch=page.locator('#inspectorContent [data-motion-path-toggle]');
    assert.equal(await motionPathLaunch.isEnabled(),true,
      'Motion Path should enable after two keyframes exist');
    const motionPath=page.locator('#motionPathOverlay');
    assert.equal(await motionPath.isVisible(),false,
      'Motion Path overlay should stay hidden until the user opens it');
    await motionPathLaunch.click();
    await motionPath.waitFor({state:'visible'});
    assert.equal(await motionPath.locator('[data-motion-point]').count(),2,
      'Motion Path should show one draggable point per keyframe');
    const secondPathPoint=motionPath.locator('[data-motion-point]').nth(1);
    const beforePathX=Number(await secondPathPoint.getAttribute('cx'));
    const pathPointBox=await secondPathPoint.boundingBox();
    await page.mouse.move(pathPointBox.x+pathPointBox.width/2,pathPointBox.y+pathPointBox.height/2);
    await page.mouse.down();
    await page.mouse.move(pathPointBox.x+pathPointBox.width/2+18,pathPointBox.y+pathPointBox.height/2+10,{steps:5});
    await page.mouse.up();
    const afterPathPoint=motionPath.locator('[data-motion-point]').nth(1);
    const afterPathX=Number(await afterPathPoint.getAttribute('cx'));
    assert.notEqual(afterPathX,beforePathX,
      'Dragging the Motion Path point did not reposition its keyframe');
    assert.match(await motionPath.locator('[data-motion-path-line]').getAttribute('d'),/L/,
      'Motion Path should connect the keyframe points with a visible route');
    await page.locator('#inspectorContent .keyframe-chip').nth(1).click();
    const restoredPathX=Number(await page.locator('#inspectorContent input[data-prop="positionX"]').inputValue());
    assert(Math.abs(restoredPathX-afterPathX)<1.2,
      'Dragging the Motion Path did not update the saved Position X value');
    await motionPathLaunch.click();
    assert.equal(await motionPath.isVisible(),false,
      'Motion Path should hide when its launch button is clicked again');

    // The Graph Editor must be easy to find, then expand only after the user opens it.
    assert.equal(await graphLaunch.isEnabled(), true, 'Graph Editor launch button did not enable after the second keyframe');
    assert.equal(await page.locator('#inspectorContent [data-keyframe-graph]').isVisible(), false,
      'Graph Editor should remain collapsed until the launch button is clicked');
    await graphLaunch.click();
    await page.locator('#inspectorContent [data-keyframe-graph]').waitFor({ state: 'visible' });
    assert.equal(await graphLaunch.getAttribute('aria-expanded'), 'true',
      'Graph Editor launch button did not expose its expanded state');
    assert.match(await graphLaunch.innerText(), /Hide Graph Editor/,
      'Graph Editor button should clearly offer a way to close the panel');
    await graphLaunch.click();
    assert.equal(await page.locator('#inspectorContent [data-keyframe-graph]').isVisible(), false,
      'Graph Editor close button did not collapse the curve panel');
    await graphLaunch.click();
    await page.locator('#inspectorContent [data-keyframe-graph]').waitFor({ state: 'visible' });

    // Midpoint scrubbing should show an interpolated scale value in Properties.
    await page.locator('#timelineScroll').click({ position: { x: 82, y: 10 } });
    const midpoint = Number(await page.locator('#inspectorContent input[data-prop="scale"]').inputValue());
    assert(Math.abs(midpoint - 1.7) < 0.08,
      'Scale should interpolate between keyframes; expected about 1.7, got ' + midpoint);

    // Previous/next and keyframe chips should navigate the playhead.
    await page.locator('#inspectorContent [data-keyframe-action="next"]').click();
    assert.equal(Number(await page.locator('#inspectorContent input[data-prop="scale"]').inputValue()), 2.2,
      'Next keyframe navigation did not restore its scale value');
    await page.locator('#inspectorContent [data-keyframe-action="previous"]').click();
    assert.equal(Number(await page.locator('#inspectorContent input[data-prop="scale"]').inputValue()), 1.2,
      'Previous keyframe navigation did not restore its scale value');

    // Graph Editor: preset easing, custom Bezier points and the live SVG curve.
    const easing = page.locator('#inspectorContent [data-graph-easing]');
    await easing.waitFor({ state: 'visible' });
    await easing.selectOption('ease-in');
    assert.equal(await easing.inputValue(), 'ease-in', 'Ease In was not selected');
    await page.locator('#timelineScroll').click({ position: { x: 82, y: 10 } });
    const easedScale = Number(await page.locator('#inspectorContent input[data-prop="scale"]').inputValue());
    assert(easedScale < midpoint - 0.1,
      'Ease In should interpolate more slowly at the start; linear=' + midpoint + ', eased=' + easedScale);
    await page.locator('#inspectorContent [data-keyframe-action="previous"]').click();
    await page.locator('#inspectorContent [data-graph-easing]').selectOption('custom');
    await setRange('#inspectorContent [data-bezier-prop="x1"]', 0.38);
    await setRange('#inspectorContent [data-bezier-prop="y1"]', 0.18);
    await setRange('#inspectorContent [data-bezier-prop="x2"]', 0.72);
    await setRange('#inspectorContent [data-bezier-prop="y2"]', 0.96);
    assert.equal(await page.locator('#inspectorContent [data-graph-easing]').inputValue(), 'custom',
      'Editing Bezier handles did not set Custom Bezier interpolation');
    assert.equal(Number(await page.locator('#inspectorContent [data-bezier-prop="x1"]').inputValue()), 0.38,
      'P1 X control did not update');
    assert.equal(Number(await page.locator('#inspectorContent [data-bezier-prop="x2"]').inputValue()), 0.72,
      'P2 X control did not update');
    const curvePath = await page.locator('#inspectorContent [data-bezier-curve]').getAttribute('d');
    assert.match(curvePath, /C[\d.]+ [\d.]+ [\d.]+ [\d.]+ 220 20/,
      'The Graph Editor did not draw its editable Bezier curve');

    // Drag the first graph handle and verify its coordinate controls respond.
    const handle = page.locator('#inspectorContent [data-bezier-handle="p1"]');
    await handle.scrollIntoViewIfNeeded();
    const handleBox = await handle.boundingBox();
    const originalP1X = Number(await page.locator('#inspectorContent [data-bezier-prop="x1"]').inputValue());
    await page.mouse.move(handleBox.x + handleBox.width / 2, handleBox.y + handleBox.height / 2);
    await page.mouse.down();
    await page.mouse.move(handleBox.x + handleBox.width / 2 + 8, handleBox.y + handleBox.height / 2 - 6);
    await page.mouse.up();
    assert.equal(await page.locator('#inspectorContent [data-graph-easing]').inputValue(), 'custom',
      'Dragging graph handles should keep Custom Bezier selected');
    const movedP1X = Number(await page.locator('#inspectorContent [data-bezier-prop="x1"]').inputValue());
    assert.notEqual(movedP1X, originalP1X, 'Dragging the SVG handle did not change the P1 X control');

    // Save, reopen, and verify keyframes and custom curve controls survive project persistence.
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
    assert.equal(await page.locator('#inspectorContent [data-graph-easing]').inputValue(), 'custom',
      'Project reopen did not restore custom Bezier interpolation');
    assert.equal(Number(await page.locator('#inspectorContent [data-bezier-prop="x1"]').inputValue()) > 0, true,
      'Project reopen did not restore Bezier handle data');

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
