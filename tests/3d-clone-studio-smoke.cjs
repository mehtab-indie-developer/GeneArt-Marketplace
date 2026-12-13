const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const URL = 'http://127.0.0.1:8787/3d-clone-studio/?test=1';
const OBJ = [
  'o GeneArtSmokeCube',
  'v -1 -1 -1','v 1 -1 -1','v 1 1 -1','v -1 1 -1',
  'v -1 -1 1','v 1 -1 1','v 1 1 1','v -1 1 1',
  'f 1 2 3 4','f 5 8 7 6','f 1 5 6 2','f 2 6 7 3',
  'f 3 7 8 4','f 5 1 4 8',''
].join('\n');

const TEST_TEXTURE_PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADUlEQVR4nGP4z8AAAAMBAQDJ/pLvAAAAAElFTkSuQmCC', 'base64');

const GLTF_TRIANGLE = {
  asset: { version: '2.0' },
  scene: 0,
  scenes: [{ nodes: [0] }],
  nodes: [{ mesh: 0 }],
  meshes: [{ primitives: [{ attributes: { POSITION: 0 }, indices: 1 }] }],
  buffers: [{ uri: 'scene.bin', byteLength: 42 }],
  bufferViews: [
    { buffer: 0, byteOffset: 0, byteLength: 36, target: 34962 },
    { buffer: 0, byteOffset: 36, byteLength: 6, target: 34963 }
  ],
  accessors: [
    { bufferView: 0, componentType: 5126, count: 3, type: 'VEC3', min: [0, 0, 0], max: [1, 1, 0] },
    { bufferView: 1, componentType: 5123, count: 3, type: 'SCALAR', min: [0], max: [2] }
  ]
};
const GLTF_BIN = (() => {
  const buffer = Buffer.alloc(42);
  [[0,0,0],[1,0,0],[0,1,0]].forEach((v, i) => v.forEach((n, axis) => buffer.writeFloatLE(n, i * 12 + axis * 4)));
  [0,1,2].forEach((n, i) => buffer.writeUInt16LE(n, 36 + i * 2));
  return buffer;
})();

(async () => {
  fs.mkdirSync('test-results', { recursive: true });
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox','--enable-webgl','--use-gl=swiftshader','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
  });
  const pageErrors = [];
  const consoleErrors = [];
  const failedRequests = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 960 }, acceptDownloads: true });
    page.on('pageerror', error => pageErrors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
    page.on('requestfailed', request => failedRequests.push(request.url() + ' :: ' + (request.failure()?.errorText || 'request failed')));
    const response = await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
    assert(response && response.ok(), '3D Clone Studio page did not load');
    await page.waitForFunction(() => window.__GENEART_STUDIO_READY__ === true, null, { timeout: 30000 }).catch(error => {
      throw new Error('3D Studio module did not initialise: ' + error.message + '\\nPage errors: ' + pageErrors.join(' | ') + '\\nConsole errors: ' + consoleErrors.join(' | ') + '\\nFailed requests: ' + failedRequests.join(' | '));
    });
    await page.locator('#refView canvas').waitFor({ state: 'visible' });
    await page.locator('#cloneView canvas').waitFor({ state: 'visible' });
    assert.equal(await page.locator('#studioHome').isVisible(), true, 'Studio did not open by default');
    assert.equal(await page.locator('.rightbar').isVisible(), true, 'Live inspector is hidden on initial Studio view');
    assert.equal(await page.locator('.studio-nav').isVisible(), true, 'Top workspace navigation is missing');
    assert.equal(await page.locator('aside[class="sidebar"]').count(), 0, 'Old left sidebar should not be present');
    assert.equal(await page.locator('#generateBtn').isDisabled(), true, 'Exact clone should stay disabled until a reference is imported');
    assert.equal(await page.locator('#variationBtn').isDisabled(), true, 'Variation should stay disabled until a reference is imported');
    assert.equal(await page.locator('#baseColor').isDisabled(), true, 'Material editing should stay disabled until a clone exists');
    const desktopLayout = await page.evaluate(() => ({ inspector: getComputedStyle(document.querySelector('.rightbar')).position, viewportHeight: document.querySelector('#refView').getBoundingClientRect().height, inspectorLeft: document.querySelector('.rightbar').getBoundingClientRect().left, inspectorRight: document.querySelector('.rightbar').getBoundingClientRect().right, cloneRight: document.querySelector('#cloneView').getBoundingClientRect().right, windowWidth: window.innerWidth }));
    assert.equal(desktopLayout.inspector, 'fixed', 'Desktop inspector is not pinned beside the 3D viewport');
    assert(desktopLayout.viewportHeight >= 450, '3D viewport did not grow to the requested size');
    assert(desktopLayout.inspectorLeft >= desktopLayout.cloneRight - 40 && desktopLayout.inspectorRight > desktopLayout.windowWidth - 4, 'Inspector is not alongside the 3D viewport: ' + JSON.stringify(desktopLayout));
    assert.equal(await page.locator('.bottomgrid .panel').count(), 1, 'Duplicate material sliders still appear below the viewer');

    await page.locator('#lightPreset').selectOption('dramatic');
    await page.locator('#lightIntensity').evaluate(el => { el.value = '140'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    let lighting = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.lighting);
    assert.equal(lighting.preset, 'dramatic', 'Lighting preset did not change');
    assert.equal(lighting.intensity, 140, 'Lighting intensity control did not change');
    assert(lighting.exposure > 1.05, 'Lighting intensity did not change viewport exposure');
    await page.locator('#resetLighting').click();
    lighting = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.lighting);
    assert.equal(lighting.preset, 'studio', 'Reset lighting did not restore the studio preset');

    // Four selectable interface themes and help actions.
    for (const theme of ['dark', 'light', 'skyblue', 'yellow']) {
      await page.locator('[data-theme-choice="' + theme + '"]').click();
      assert.equal(await page.locator('html').getAttribute('data-theme'), theme, 'Theme selection failed: ' + theme);
      assert.equal(await page.locator('[data-theme-choice="' + theme + '"]').getAttribute('aria-pressed'), 'true', 'Active theme indicator is missing: ' + theme);
    }
    await page.locator('[data-theme-choice="dark"]').click();
    await page.locator('#helpBtn').click();
    assert.equal(await page.locator('[data-extra-page="guide"]').isVisible(), true, 'Help button did not open the visual guide');

    // Every workspace route in the new top navigation.
    for (const route of ['library','texture','exports','guide','project','studio']) {
      await page.locator('.studio-nav .nav[data-page="' + route + '"]').click();
      const visiblePage = route === 'studio'
        ? await page.locator('#studioHome').isVisible()
        : await page.locator('[data-extra-page="' + route + '"]').isVisible();
      assert.equal(visiblePage, true, 'Top navigation failed: ' + route);
      if (['library', 'guide', 'project'].includes(route)) {
        const navBottom = await page.locator('.studio-nav').evaluate(el => el.getBoundingClientRect().bottom);
        const headingTop = await page.locator('[data-extra-page="' + route + '"] .extra-heading').evaluate(el => el.getBoundingClientRect().top);
        const flowDebug = await page.evaluate(() => {
          const get = selector => {
            const el = document.querySelector(selector);
            if (!el) return null;
            const rect = el.getBoundingClientRect();
            const css = getComputedStyle(el);
            return { top: rect.top, bottom: rect.bottom, height: rect.height, display: css.display, position: css.position, minHeight: css.minHeight, marginTop: css.marginTop, paddingTop: css.paddingTop, hidden: el.hidden };
          };
          return { scrollY: window.scrollY, nav: get('.studio-nav'), layout: get('.layout'), workspace: get('main.workspace'), home: get('#studioHome'), page: get('[data-extra-page="' + document.querySelector('.studio-nav .nav.active')?.dataset.page + '"]'), heading: get('[data-extra-page="' + document.querySelector('.studio-nav .nav.active')?.dataset.page + '"] .extra-heading') };
        });
        console.log('SECONDARY PAGE FLOW ' + route + ' ' + JSON.stringify(flowDebug));
        assert(headingTop >= navBottom && headingTop - navBottom <= 22, 'Excess blank space above ' + route + ' page: ' + (headingTop - navBottom) + 'px');
      }
    }
    assert.equal(await page.locator('.studio-nav .nav[data-page="guide"]').isVisible(), true, 'Top navigation does not contain the Visual Guide route');
    await page.locator('.studio-nav .nav[data-page="guide"]').click();
    await page.locator('[data-extra-page="guide"] [data-page="studio"]').click();
    assert.equal(await page.locator('#studioHome').isVisible(), true, 'Guide page Open studio button did not navigate back');

    // Save a project name.
    await page.locator('.studio-nav [data-page="project"]').click();
    await page.locator('#projectName').fill('Browser Smoke Project');
    await page.locator('#saveProjectBtn').click();
    assert.equal(await page.locator('#projectNavName').innerText(), 'Browser Smoke Project', 'Project name was not saved');
    await page.locator('[data-extra-page="project"] [data-page="studio"]').click();
    assert.equal(await page.locator('#studioHome').isVisible(), true, 'Project page Back to studio button did not navigate back');

    // Reference / clone / compare viewport tabs.
    await page.locator('[data-tab="reference"]').click();
    assert.equal(await page.locator('#cloneView').isVisible(), false, 'Reference focus did not isolate reference');
    await page.locator('[data-tab="clone"]').click();
    assert.equal(await page.locator('#refView').isVisible(), false, 'Clone focus did not isolate clone');
    await page.locator('[data-tab="compare"]').click();
    assert.equal(await page.locator('#refView').isVisible(), true, 'Compare mode did not restore reference');
    assert.equal(await page.locator('#cloneView').isVisible(), true, 'Compare mode did not restore clone');

    // Browse button opens the native picker and imports a real OBJ mesh.
    const chooserPromise = page.waitForEvent('filechooser');
    await page.locator('#uploadBtn').click();
    const chooser = await chooserPromise;
    await chooser.setFiles({ name: 'geneart-smoke-cube.obj', mimeType: 'text/plain', buffer: Buffer.from(OBJ) });
    await page.waitForFunction(() => window.__GENEART_STUDIO_TEST__?.hasReference === true, null, { timeout: 15000 });
    assert((await page.locator('#refInfo').innerText()).includes('geneart-smoke-cube.obj'), 'Reference import did not update the UI');
    assert((await page.locator('#importStatus').innerText()).includes('vertex records'), 'Model import did not report completed mesh analysis');
    let bounds = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.referenceBounds);
    assert.equal(bounds.upAxis, 'y', 'OBJ auto orientation should default to Y-up');
    assert.equal(bounds.grounded, true, 'Imported model was not placed on the ground grid');
    assert(Math.abs(bounds.min[1]) < 0.001, 'Imported model is floating above or below the ground plane: ' + JSON.stringify(bounds.min));
    assert.equal(await page.locator('#applyModelOrientationBtn').isEnabled(), true, 'Orientation controls did not unlock after import');
    await page.locator('#modelUpAxis').selectOption('z');
    await page.locator('#applyModelOrientationBtn').click();
    await page.waitForFunction(() => window.__GENEART_STUDIO_TEST__?.referenceBounds?.upAxis === 'z', null, { timeout: 15000 });
    bounds = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.referenceBounds);
    assert.equal(bounds.grounded, true, 'Z-up model was not placed on the ground plane');
    assert(Math.abs(bounds.min[1]) < 0.001, 'Z-up model is not resting on the grid');
    await page.locator('#modelUpAxis').selectOption('auto');
    await page.locator('#applyModelOrientationBtn').click();
    await page.waitForFunction(() => window.__GENEART_STUDIO_TEST__?.referenceBounds?.upAxis === 'y', null, { timeout: 15000 });
    assert.equal(await page.locator('#generateBtn').isEnabled(), true, 'Exact clone did not unlock after a reference was imported');
    assert.equal(await page.locator('#variationBtn').isEnabled(), true, 'Variation did not unlock after a reference was imported');
    await page.locator('#analyzeBtn').click();
    const topology = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.topology);
    assert.equal(topology.meshCount, 1, 'Topology study did not count the imported mesh');
    assert.equal(topology.uniquePoints, 8, 'Topology study did not weld the cube seam vertices into 8 point locations');
    assert.equal(topology.triangles, 12, 'Topology study did not count the cube triangle faces');
    assert.equal(topology.edges, 18, 'Topology study did not count the cube edges and triangulation diagonals');
    assert.equal(topology.boundaryEdges, 0, 'Closed cube was incorrectly reported with open edges');
    assert.equal(topology.nonManifoldEdges, 0, 'Closed cube was incorrectly reported with non-manifold edges');
    const vertexMapPromise = page.waitForEvent('download');
    await page.locator('#exportVertexMapBtn').click();
    const vertexMap = await vertexMapPromise;
    assert.equal(vertexMap.suggestedFilename(), 'geneart-vertex-map.csv', 'Vertex coordinate map did not download');
    const csvStream = await vertexMap.createReadStream();
    let csv = '';
    for await (const chunk of csvStream) csv += chunk.toString();
    assert(csv.startsWith('mesh_index,mesh_name,vertex_index,local_x,local_y,local_z,world_x,world_y,world_z'), 'Vertex map CSV header is incorrect');
    assert(csv.trim().split(/\r?\n/).length >= 9, 'Vertex map CSV did not include the source vertex coordinates');

    // Model library content and import shortcut.
    await page.locator('.studio-nav [data-page="library"]').click();
    assert((await page.locator('#librarySource').innerText()).includes('geneart-smoke-cube.obj'), 'Library did not list the imported file');
    assert.equal(await page.locator('#librarySourceState').innerText(), 'Reference ready', 'Library reference state is wrong');
    await page.locator('#libraryImportBtn').waitFor({ state: 'visible' });

    // Generate and verify the second viewport is populated.
    await page.locator('.studio-nav [data-page="studio"]').click();
    await page.locator('#generateBtn').click();
    assert.equal(await page.locator('#scanHud').isVisible(), true, 'Reference scan HUD did not appear during exact cloning');
    assert.equal(await page.locator('#generateBtn').isDisabled(), true, 'Exact-clone action was not locked during scanning');
    await page.waitForTimeout(1100);
    const scanDuring = await page.evaluate(() => ({ active: window.__GENEART_STUDIO_TEST__.scanActive, progress: window.__GENEART_STUDIO_TEST__.scanProgress, beamVisible: window.__GENEART_STUDIO_TEST__.scanBeamVisible, ringVisible: window.__GENEART_STUDIO_TEST__.scanRingVisible, gyroRingCount: window.__GENEART_STUDIO_TEST__.scanGyroRingCount, viewportScannerActive: document.querySelector('#refView').classList.contains('is-scanning'), orbitAnimation: getComputedStyle(document.querySelector('#refView .orbit-a')).animationName, particleCount: window.__GENEART_STUDIO_TEST__.scanParticleCount, particlePlacement: window.__GENEART_STUDIO_TEST__.scanParticlePlacement, outerShellRadius: window.__GENEART_STUDIO_TEST__.scanOuterShellRadius, modelBoundingRadius: window.__GENEART_STUDIO_TEST__.scanModelBoundingRadius, hudVisible: window.__GENEART_STUDIO_TEST__.scanHudVisible, labVisible: !document.querySelector('#scanLabOverlay').hidden, vertexTelemetry: document.querySelector('#scanVertexCount').textContent, faceTelemetry: document.querySelector('#scanFaceCount').textContent, meshTelemetry: document.querySelector('#scanMeshCount').textContent }));
    await page.screenshot({ path: 'test-results/3d-clone-studio-scan.png' });
    assert.equal(scanDuring.beamVisible, true, 'A visible 3D scan beam was not created');
    assert(scanDuring.ringVisible, 'The animated LIDAR scan ring did not appear');
    assert(scanDuring.particleCount >= 1000, 'The outer-shell scan particle cloud was not generated');
    assert.equal(scanDuring.particlePlacement, 'outer-shell-only', 'Scan particles must orbit outside the model, never on its surface');
    assert(scanDuring.outerShellRadius * 0.96 > scanDuring.modelBoundingRadius, 'Scan particle shell overlaps the model bounding sphere');
    assert.equal(scanDuring.gyroRingCount, 3, 'The 3D scan gyroscope did not create its three rotating arcs');
    assert.equal(scanDuring.viewportScannerActive, true, 'The viewport did not switch into its active scanning state');
    assert.equal(scanDuring.orbitAnimation, 'viewportOrbit', 'The sci-fi viewport rotation animation is missing');
    assert.equal(scanDuring.hudVisible, true, 'Scan progress HUD was not visible');
    assert.equal(scanDuring.labVisible, true, 'Cinematic floating scan-lab interface was not visible');
    assert.notEqual(scanDuring.meshTelemetry, '0', 'Live mesh-cluster telemetry did not update');
    assert.notEqual(scanDuring.vertexTelemetry, '0', 'Live vertex telemetry did not update');
    assert.notEqual(scanDuring.faceTelemetry, '0', 'Live triangle telemetry did not update');
    assert.equal(scanDuring.active, true, 'Reference scan animation did not enter its active state');
    assert(scanDuring.progress > 0 && scanDuring.progress < 1, 'Reference scan progress did not animate while cloning');
    await page.waitForFunction(() => window.__GENEART_STUDIO_TEST__?.hasClone === true, null, { timeout: 15000 });
    const scanComplete = await page.evaluate(() => ({ active: window.__GENEART_STUDIO_TEST__.scanActive, progress: window.__GENEART_STUDIO_TEST__.scanProgress, beamVisible: window.__GENEART_STUDIO_TEST__.scanBeamVisible, ringVisible: window.__GENEART_STUDIO_TEST__.scanRingVisible, gyroRingCount: window.__GENEART_STUDIO_TEST__.scanGyroRingCount, viewportScannerActive: document.querySelector('#refView').classList.contains('is-scanning'), particleCount: window.__GENEART_STUDIO_TEST__.scanParticleCount, hudVisible: window.__GENEART_STUDIO_TEST__.scanHudVisible, labVisible: !document.querySelector('#scanLabOverlay').hidden }));
    assert.equal(scanComplete.active, false, 'Scan state remained active after cloning');
    assert.equal(scanComplete.progress, 1, 'Reference scan did not finish at 100 percent');
    assert.equal(scanComplete.beamVisible, false, 'Scan beam remained after scanning');
    assert.equal(scanComplete.ringVisible, false, 'Temporary LIDAR scan ring was not cleaned up');
    assert.equal(scanComplete.gyroRingCount, 0, 'Temporary LIDAR gyroscope was not cleaned up');
    assert.equal(scanComplete.viewportScannerActive, false, 'Viewport scanner active state was not cleared after cloning');
    assert.equal(scanComplete.particleCount, 0, 'Temporary surface particles were not cleaned up');
    assert.equal(scanComplete.hudVisible, false, 'Scan HUD did not clear after clone completion');
    assert.equal(scanComplete.labVisible, false, 'Floating scan-lab interface did not clear after clone completion');
    assert.equal(await page.locator('#generateBtn').isDisabled(), false, 'Exact-clone action did not unlock after scanning');
    assert.equal(await page.evaluate(() => window.__GENEART_STUDIO_TEST__.cloneMode), 'exact', 'Primary clone action did not create exact-copy mode');
    assert.equal(await page.evaluate(() => window.__GENEART_STUDIO_TEST__.independentGeometry), true, 'Clone geometry was not deeply copied from the source');
    assert.equal(await page.evaluate(() => window.__GENEART_STUDIO_TEST__.exactMatch), true, 'Exact clone failed its vertex, index, attribute and transform comparison');
    assert((await page.locator('#cloneInfo').innerText()).includes('exact match'), 'Exact clone did not update the UI status');
    assert.equal(await page.locator('#baseColor').isEnabled(), true, 'Material inspector stayed locked after exact cloning');
    assert((await page.locator('#inspectorStatus').innerText()).includes('Live editing'), 'Inspector did not report live editing state');
    assert.equal(await page.locator('.rightbar').isVisible(), true, 'Inspector disappeared when the model was ready');
    await page.locator('#showVertices').check();
    await page.locator('#showWireframe').check();
    let overlays = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.overlayCounts);
    assert(overlays.points > 0 && overlays.lines > 0, 'Vertex and wireframe inspection overlays did not appear');
    await page.locator('#showVertices').uncheck();
    await page.locator('#showWireframe').uncheck();
    await page.locator('#verifyBtn').click();
    assert((await page.locator('#topologyStatus').innerText()).includes('Exact clone verified'), 'Explicit clone verification failed');
    assert.equal(await page.locator('#exportBtn').isEnabled(), true, 'Inspector export did not unlock');
    assert.equal(await page.locator('#exportTop').isEnabled(), true, 'Top export did not unlock');
    const normalizedScale = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.scale);
    assert(normalizedScale.every(value => value > 1), 'Generated model lost its fitted source scale');

    // Texture Studio imports onto the selected clone material and exposes a real UV layout editor.
    await page.locator('.studio-nav .nav[data-page="texture"]').click();
    const textureCard = page.locator('#textureAssetGrid .texture-asset-card').first();
    const textureChooserPromise = page.waitForEvent('filechooser');
    await textureCard.locator('[data-texture-action="import"]').click();
    const textureChooser = await textureChooserPromise;
    await textureChooser.setFiles({ name: 'geneart-uv-test.png', mimeType: 'image/png', buffer: TEST_TEXTURE_PNG });
    await page.waitForFunction(() => {
      const state = window.__GENEART_STUDIO_TEST__?.selectedTextureUVState;
      return state?.texture === true && state?.hasUV === true;
    }, null, { timeout: 15000 });
    assert.equal(await page.evaluate(() => window.__GENEART_STUDIO_TEST__.selectedTextureUVState.autoUV), true, 'Texture import did not create UVs for the OBJ mesh that had no UV attribute');
    assert.equal(await page.locator('.texture-asset-editor').isVisible(), true, 'Texture import did not open its UV editor');
    assert.equal(await page.locator('.texture-uv-canvas').isVisible(), true, 'UV layout canvas was not displayed');
    assert((await page.locator('.texture-uv-preview-note').innerText()).includes('Auto box-projected UVs'), 'UV preview did not identify generated UV layout');
    await page.locator('[data-edit-prop="repeatU"]').evaluate(el => { el.value = '2'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    await page.locator('[data-edit-prop="repeatV"]').evaluate(el => { el.value = '1.5'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    await page.locator('[data-edit-prop="offsetU"]').evaluate(el => { el.value = '0.35'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    await page.locator('[data-edit-prop="rotation"]').evaluate(el => { el.value = '90'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    await page.locator('[data-edit-prop="flipV"]').check();
    let uvState = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.selectedTextureUVState);
    assert(Math.abs(uvState.repeat[0] - 2) < 0.001 && Math.abs(uvState.repeat[1] + 1.5) < 0.001, 'UV scale or vertical flip did not update the live texture');
    assert(Math.abs(uvState.offset[0] - 0.35) < 0.001, 'UV offset did not update the live texture');
    assert(Math.abs(uvState.rotation - Math.PI / 2) < 0.02, 'UV rotation did not update the live texture');
    await page.locator('[data-texture-action="apply-edit"]').click();
    assert.equal(await page.evaluate(() => window.__GENEART_STUDIO_TEST__.exactMatch), true, 'Auto-generated UVs should not invalidate exact vertex/index clone verification');
    await page.locator('[data-texture-action="fit-uv"]').click();
    uvState = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.selectedTextureUVState);
    assert(Math.abs(uvState.repeat[0] - 1) < 0.001 && Math.abs(uvState.repeat[1] - 1) < 0.001, 'Fit 0-1 did not reset texture scale');
    assert(Math.abs(uvState.offset[0]) < 0.001 && Math.abs(uvState.rotation) < 0.001, 'Fit 0-1 did not reset texture offset and rotation');
    await page.locator('[data-texture-action="stretch-uv"]').click();
    uvState = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.selectedTextureUVState);
    assert(uvState.repeat[0] > 0 && uvState.repeat[1] > 0, 'Stretch to UVs did not set a valid texture scale');
    await page.locator('.studio-nav .nav[data-page="studio"]').click();

    // Variation controls, material presets and inspector sliders.
    await page.locator('#strength').evaluate(el => { el.value = '30'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    assert.equal(await page.locator('#strengthOut').innerText(), '30%', 'Variation strength did not respond');
    await page.locator('#detail').evaluate(el => { el.value = '68'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    assert.equal(await page.locator('#detailOut').innerText(), '68%', 'Detail preservation did not respond');
    await page.locator('#baseColor').evaluate(el => { el.value = '#dd5533'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    await page.locator('#preset').selectOption('metal');
    let material = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.material);
    assert.equal(material.color, 'dd5533', 'Base color was not applied to the clone');
    assert.equal(material.metalness, 0.85, 'Metal preset did not apply');
    await page.locator('#preset').selectOption('rubber');
    material = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.material);
    assert.equal(material.roughness, 0.92, 'Rubber preset did not apply');
    assert.equal(material.metalness, 0.02, 'Rubber preset metalness did not apply');
    await page.locator('#preset').selectOption('plastic');
    material = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.material);
    assert.equal(material.roughness, 0.18, 'Plastic preset did not apply');
    await page.locator('#preset').selectOption('standard');
    await page.locator('#roughSide').evaluate(el => { el.value = '42'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    assert.equal(await page.locator('#roughValue').innerText(), '0.42', 'Visible inspector roughness control did not update');
    await page.locator('#roughSide').evaluate(el => { el.value = '31'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    await page.locator('#metalSide').evaluate(el => { el.value = '47'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    material = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.material);
    assert(Math.abs(material.roughness - 0.31) < 0.001, 'Roughness slider did not update material');
    assert(Math.abs(material.metalness - 0.47) < 0.001, 'Metalness slider did not update material');

    // Material swatches remain editable in the standard Studio inspector.
    for (const color of ['#56d9cf','#927be8','#d3a75f','#df6470']) {
      await page.locator('.rightbar [data-studio-color="' + color + '"]').click();
      material = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.material);
      assert.equal(material.color, color.slice(1), 'Texture color swatch failed: ' + color);
    }

    // Texture Studio is a dedicated two-panel workspace: clone only on the left, large maps on the right.
    await page.locator('.studio-nav [data-page="texture"]').click();
    assert.equal(await page.locator('#refView').isVisible(), false, 'Texture Studio should hide the reference model');
    assert.equal(await page.locator('#cloneView').isVisible(), true, 'Texture Studio should show the clone model');
    assert.equal(await page.locator('#cloneView').evaluate(el => el.parentElement.id), 'textureCloneViewport', 'Clone viewport was not moved into the left Texture Studio panel');
    assert.equal(await page.locator('.rightbar').isVisible(), false, 'Texture Studio should hide the normal Studio inspector');
    assert.equal(await page.locator('#studioHome').isVisible(), false, 'Texture Studio should hide the standard Studio page');
    assert.equal(await page.locator('#textureAssetGrid').isVisible(), true, 'Texture gallery is not visible');
    const textureSpacing = await page.evaluate(() => {
      const topbar = document.querySelector('.topbar').getBoundingClientRect();
      const nav = document.querySelector('.studio-nav').getBoundingClientRect();
      const section = document.querySelector('[data-extra-page="texture"]');
      const heading = section.querySelector('.extra-heading').getBoundingClientRect();
      return {
        headerHeight: topbar.height, navHeight: nav.height,
        contentGap: heading.top - nav.bottom,
        sectionPosition: getComputedStyle(section).position,
        sectionTop: section.getBoundingClientRect().top,
        homeDisplay: getComputedStyle(document.querySelector('#studioHome')).display
      };
    });
    assert(textureSpacing.headerHeight <= 56, 'Header still reserves excess vertical space: ' + JSON.stringify(textureSpacing));
    assert(textureSpacing.navHeight <= 45, 'Section navigation is too tall: ' + JSON.stringify(textureSpacing));
    assert.equal(textureSpacing.sectionPosition, 'fixed', 'Texture Studio is not isolated from the hidden Studio page: ' + JSON.stringify(textureSpacing));
    assert(textureSpacing.sectionTop >= 96 && textureSpacing.sectionTop <= 98, 'Texture Studio panel is not pinned directly below the header and navigation: ' + JSON.stringify(textureSpacing));
    assert.equal(textureSpacing.homeDisplay, 'none', 'The normal Studio page is still occupying layout space: ' + JSON.stringify(textureSpacing));
    assert(textureSpacing.contentGap >= 0 && textureSpacing.contentGap <= 12, 'Excess gap remains above the Texture Studio content: ' + JSON.stringify(textureSpacing));
    const testTexture = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/t9sAAAAASUVORK5CYII=', 'base64');
    await page.locator('#textureImageFile').setInputFiles({ name: 'geneart-smoke-texture.png', mimeType: 'image/png', buffer: testTexture });
    await page.waitForFunction(() => window.__GENEART_STUDIO_TEST__?.textureMapCount === 1, null, { timeout: 10000 });
    material = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.material);
    assert.equal(material.hasMap, true, 'Uploaded base-colour image was not applied to the selected clone material');
    assert.equal(await page.locator('#textureAssetGrid .texture-asset-card').count(), 1, 'Texture gallery did not show the imported image map');
    assert.equal(await page.locator('#textureAssetGrid .texture-asset-preview img').isVisible(), true, 'Large actual texture image preview is not visible');
    assert.equal(await page.locator('#textureAssetGrid [data-texture-action="import"]').count(), 1, 'Texture card is missing Import');
    assert.equal(await page.locator('#textureAssetGrid [data-texture-action="delete"]').count(), 1, 'Texture card is missing Delete');
    assert.equal(await page.locator('#textureAssetGrid [data-texture-action="hub"]').count(), 1, 'Texture card is missing ConvertHub');
    assert.equal(await page.locator('#textureAssetGrid [data-texture-action="uv"]').count(), 1, 'Texture card is missing UV Adjust');
    assert.equal(await page.locator('#textureAssetGrid [data-texture-action="edit"]').count(), 1, 'Texture card is missing Edit in Artora');

    // Edit in Artora opens the selected bitmap as an image page in the connected editor.
    const artoraPopupPromise = page.waitForEvent('popup');
    await page.locator('#textureAssetGrid [data-texture-action="edit"]').click();
    const artoraPopup = await artoraPopupPromise;
    await artoraPopup.waitForURL(url => url.pathname.startsWith('/artora/') && url.searchParams.has('textureSource') && url.searchParams.has('textureReturnToken'), { timeout: 15000 });
    assert(artoraPopup.url().includes('textureSource=blob%3A'), 'Artora did not receive the actual material texture bitmap');
    await artoraPopup.waitForFunction(() => document.querySelector('#documentDimensions')?.textContent === '1 × 1 px', null, { timeout: 15000 });
    assert.equal(await artoraPopup.locator('#sendTextureBack').isVisible(), true, 'Artora did not show its Apply to 3D Studio return action');
    await artoraPopup.locator('#sendTextureBack').click();
    await page.waitForFunction(() => window.__GENEART_STUDIO_TEST__?.texture?.name === 'geneart-smoke-texture-artora-edited.png', null, { timeout: 15000 });
    let textureState = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.texture);
    assert.equal(textureState.hasMap, true, 'Artora-edited bitmap was not returned to the clone material');
    await artoraPopup.close();

    // UV editing remains available separately from professional bitmap editing in Artora.
    await page.locator('#textureAssetGrid [data-texture-action="uv"]').click();
    assert.equal(await page.locator('#textureAssetGrid .texture-asset-editor').isVisible(), true, 'UV Adjust panel did not expand');
    await page.locator('#textureAssetGrid [data-edit-prop="repeatU"]').evaluate(el => { el.value = '3'; });
    await page.locator('#textureAssetGrid [data-edit-prop="rotation"]').selectOption('90');
    await page.locator('#textureAssetGrid [data-texture-action="apply-edit"]').click();
    textureState = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.texture);
    assert.equal(textureState.repeat, 3, 'Texture UV Adjust did not apply UV repeat to the selected map');

    // ConvertHub opens its image converter with the selected material map supplied as the source image.
    const converterPopupPromise = page.waitForEvent('popup');
    await page.locator('#textureAssetGrid [data-texture-action="hub"]').click();
    const converterPopup = await converterPopupPromise;
    await converterPopup.waitForURL(url => url.pathname.startsWith('/converthub/tools/image') && url.searchParams.has('source'), { timeout: 15000 });
    assert(converterPopup.url().includes('source=blob%3A'), 'ConvertHub did not receive the selected texture bitmap');
    await converterPopup.waitForFunction(() => document.querySelector('#fileSummary')?.textContent.includes('geneart-smoke-texture-artora-edited.png'), null, { timeout: 15000 });
    await converterPopup.close();

    // Delete removes the map from the clone. The empty channel remains importable.
    await page.locator('#textureAssetGrid [data-texture-action="delete"]').click();
    await page.waitForFunction(() => window.__GENEART_STUDIO_TEST__?.textureMapCount === 0, null, { timeout: 10000 });
    assert.equal(await page.locator('#textureAssetGrid [data-texture-action="delete"]').isDisabled(), true, 'Delete remained enabled for an empty texture slot');

    // The Import action below that exact channel replaces it with a new image.
    await page.locator('#textureAssetGrid [data-texture-action="import"]').click();
    await page.locator('#textureImageFile').setInputFiles({ name: 'geneart-smoke-texture-reimport.png', mimeType: 'image/png', buffer: testTexture });
    await page.waitForFunction(() => window.__GENEART_STUDIO_TEST__?.textureMapCount === 1, null, { timeout: 10000 });
    await page.locator('#textureRepeat').evaluate(el => { el.value = '2.5'; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); });
    textureState = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.texture);
    assert.equal(textureState.repeat, 2.5, 'UV texture tiling did not update the imported image map');
    await page.locator('[data-extra-page="texture"] [data-page="studio"]').click();
    assert.equal(await page.locator('#studioHome').isVisible(), true, 'Back to Studio did not restore the normal viewport workspace');
    assert.equal(await page.locator('#cloneView').evaluate(el => el.parentElement.id), 'viewGrid', 'Clone viewport was not restored to the Studio compare stage');

    // Shape sliders and apply action, including preserve-proportions toggle.
    await page.locator('#width').evaluate(el => { el.value = '120'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    await page.locator('#height').evaluate(el => { el.value = '90'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    await page.locator('#depth').evaluate(el => { el.value = '110'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    let liveScale = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.scale);
    assert(Math.abs(liveScale[0] / liveScale[1] - (120 / 90)) < 0.01, 'Shape sliders do not update the clone live');
    await page.locator('#applyShape').click();
    let scale = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.scale);
    assert(Math.abs(scale[0] / scale[1] - (120 / 90)) < 0.01, 'Shape width/height values were not applied');
    await page.locator('#proportions').check();
    await page.locator('#applyShape').click();
    scale = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.scale);
    assert(Math.abs(scale[0] - scale[1]) < 0.001 && Math.abs(scale[1] - scale[2]) < 0.001, 'Preserve proportions did not use uniform scale');

    // Visual guide includes the attribution licence and a generated credit notice.
    await page.locator('.studio-nav [data-page="guide"]').click();
    assert.equal(await page.locator('#cloneLicenseTitle').isVisible(), true, 'Visual Guide is missing the Clone Attribution License');
    assert.equal(await page.locator('#licenseModelName').inputValue(), 'geneart-smoke-cube', 'License model name did not default to the imported asset name');
    await page.locator('#licenseModelName').fill('GeneArt Smoke Cube');
    await page.locator('#licenseOriginalCreator').fill('Original Model Author');
    const fixedCreditField = page.locator('#licenseCloneCreditName');
    assert.equal(await fixedCreditField.isReadonly(), true, 'The fixed ZGene Network Studio credit must not be editable');
    assert.equal(await fixedCreditField.inputValue(), '3D Clone / by ZGene Network Studio', 'The fixed creator credit has the wrong wording');
    await fixedCreditField.evaluate(el => { el.value = 'User altered credit'; });
    await page.locator('#copyLicenseCredit').click();
    assert.equal(await fixedCreditField.inputValue(), '3D Clone / by ZGene Network Studio', 'The fixed creator credit was not restored before preview/export');
    await page.locator('#licenseSourceReference').fill('https://example.com/original-model');
    const creditPreview = await page.locator('#licenseCreditPreview').innerText();
    assert(creditPreview.includes('GeneArt Smoke Cube') && creditPreview.includes('Original Model Author') && creditPreview.includes('3D Clone / by ZGene Network Studio'), 'Required attribution line did not use the permanent studio credit');
    const licenseDownloadPromise = page.waitForEvent('download');
    await page.locator('#downloadCloneLicense').click();
    const licenseDownload = await licenseDownloadPromise;
    assert.equal(licenseDownload.suggestedFilename(), 'geneart-smoke-cube.LICENSE-GCAL-1.0.txt', 'Attribution licence download filename is wrong');
    fs.mkdirSync('test-results', { recursive: true });
    const licensePath = 'test-results/geneart-smoke-cube.LICENSE-GCAL-1.0.txt';
    await licenseDownload.saveAs(licensePath);
    const licenseText = fs.readFileSync(licensePath, 'utf8');
    assert(licenseText.toUpperCase().includes('GENEART CLONE ATTRIBUTION LICENSE 1.0') && licenseText.includes('REQUIRED CREDIT'), 'Downloaded licence is missing its terms or required credit section');
    assert(licenseText.includes('Original Model Author') && licenseText.includes('GeneArt Smoke Cube') && licenseText.includes('3D Clone / by ZGene Network Studio'), 'Downloaded licence did not preserve source/model details and the permanent studio credit');
    await page.locator('[data-extra-page="guide"] [data-page="studio"]').click();
    // Reset view button and all three export download routes.
    await page.locator('#resetBtn').click();
    assert((await page.locator('#toast').innerText()).includes('Views reset'), 'Reset view button did not respond');
    await page.locator('#exportFormat').selectOption('glb');
    let downloadPromise = page.waitForEvent('download');
    await page.locator('#exportTop').click();
    let download = await downloadPromise;
    assert.equal(download.suggestedFilename(), 'geneart-smoke-cube-exact-clone.glb', 'Top export did not use the model name for exact-clone GLB');
    fs.mkdirSync('test-results', { recursive: true });
    const glbPath = 'test-results/geneart-smoke-cube-exact-clone.glb';
    await download.saveAs(glbPath);
    const glbBytes = fs.readFileSync(glbPath);
    assert.equal(glbBytes.readUInt32LE(0), 0x46546c67, 'Export is not a valid GLB container');
    const glbJsonLength = glbBytes.readUInt32LE(12);
    const glbJson = JSON.parse(glbBytes.toString('utf8', 20, 20 + glbJsonLength).trim());
    const glbMetadata = JSON.stringify(glbJson);
    assert(glbMetadata.includes('GeneArt Clone Attribution License 1.0') && glbMetadata.includes('GeneArt Smoke Cube'), 'GLB did not embed the custom attribution licence metadata');
    assert(glbMetadata.includes('Original Model Author') && glbMetadata.includes('3D Clone / by ZGene Network Studio'), 'GLB did not embed the permanent source and clone credits');

    await page.locator('.studio-nav [data-page="exports"]').click();
    await page.locator('#queueFormat').selectOption('obj');
    downloadPromise = page.waitForEvent('download');
    await page.locator('#queueExportBtn').click();
    download = await downloadPromise;
    assert.equal(download.suggestedFilename(), 'geneart-smoke-cube-exact-clone.obj', 'Export queue did not use the model name for exact-clone OBJ');
    const objPath = 'test-results/geneart-smoke-cube-exact-clone.obj';
    await download.saveAs(objPath);
    const objText = fs.readFileSync(objPath, 'utf8');
    assert(objText.includes('GeneArt Clone Attribution License 1.0') && objText.includes('REQUIRED CREDIT:'), 'OBJ did not include attribution comments');
    assert(objText.includes('GeneArt Smoke Cube') && objText.includes('Original Model Author') && objText.includes('3D Clone / by ZGene Network Studio'), 'OBJ comments did not include model/source details and the permanent studio credit');

    await page.locator('[data-extra-page="exports"] [data-page="studio"]').click();
    assert.equal(await page.locator('#studioHome').isVisible(), true, 'Export queue Back to studio button did not navigate back');
    await page.locator('#exportFormat').selectOption('stl');
    downloadPromise = page.waitForEvent('download');
    await page.locator('#exportBtn').click();
    download = await downloadPromise;
    assert.equal(download.suggestedFilename(), 'geneart-smoke-cube-exact-clone.stl', 'Inspector export did not download exact-clone STL');

    // The separate procedural action intentionally changes vertex positions.
    await page.locator('#variationBtn').click();
    await page.waitForFunction(() => window.__GENEART_STUDIO_TEST__?.cloneMode === 'variation', null, { timeout: 10000 });
    assert.equal(await page.evaluate(() => window.__GENEART_STUDIO_TEST__.exactMatch), false, 'Procedural variation unexpectedly remained an exact vertex-for-vertex copy');

    // Re-importing a reference must remove the previous clone cleanly.
    await page.locator('.studio-nav [data-page="library"]').click();
    const chooser2Promise = page.waitForEvent('filechooser');
    await page.locator('#libraryImportBtn').click();
    const chooser2 = await chooser2Promise;
    await chooser2.setFiles({ name: 'geneart-second-reference.obj', mimeType: 'text/plain', buffer: Buffer.from(OBJ) });
    await page.waitForFunction(() => window.__GENEART_STUDIO_TEST__?.hasReference === true && window.__GENEART_STUDIO_TEST__?.hasClone === false, null, { timeout: 15000 });
    assert.equal(await page.locator('#exportBtn').isEnabled(), false, 'Re-import did not clear the previous generated variation');

    // Selecting a .gltf without its scene.bin now offers an on-page recovery action.
    const gltfText = Buffer.from(JSON.stringify(GLTF_TRIANGLE));
    await page.locator('#modelFile').setInputFiles({ name: 'linked-scene.gltf', mimeType: 'model/gltf+json', buffer: gltfText });
    await page.waitForFunction(() => document.querySelector('#gltfCompanionPrompt')?.hidden === false, null, { timeout: 10000 });
    assert((await page.locator('#gltfCompanionMessage').innerText()).includes('scene.bin'), 'Missing scene.bin recovery message was not shown');
    assert((await page.locator('#refInfo').innerText()).includes('geneart-second-reference.obj'), 'A missing glTF companion file replaced the previous reference');

    // Prompt for the missing scene.bin, then retry the same glTF automatically.
    assert.equal(await page.locator('#modelFile').getAttribute('multiple'), '', 'Model picker does not allow multiple companion files');
    assert.equal(await page.locator('#modelFolder').getAttribute('webkitdirectory'), '', 'Folder import picker is missing');
    await page.locator('#selectGltfCompanions').click();
    await page.locator('#gltfCompanionPicker').setInputFiles({ name: 'scene.bin', mimeType: 'application/octet-stream', buffer: GLTF_BIN });
    await page.waitForFunction(() => document.querySelector('#refInfo')?.textContent.includes('linked-scene.gltf') && window.__GENEART_STUDIO_TEST__?.topology?.vertices === 3, null, { timeout: 15000 });
    assert.equal(await page.locator('#gltfCompanionPrompt').isHidden(), true, 'Successful glTF import did not dismiss the missing-file prompt');
    const linkedTopology = await page.evaluate(() => window.__GENEART_STUDIO_TEST__.topology);
    assert.equal(linkedTopology.meshCount, 1, 'glTF with companion scene.bin did not create a mesh');
    assert.equal(linkedTopology.vertices, 3, 'glTF scene.bin vertex data was not read');
    assert.equal(linkedTopology.triangles, 1, 'glTF scene.bin triangle indices were not read');

    // Responsive check and screenshots for this CI run.
    await page.locator('.studio-nav [data-page="studio"]').click();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('#generateBtn').waitFor({ state: 'visible' });
    assert.equal(await page.locator('.studio-nav').isVisible(), true, 'Mobile workspace navigation is hidden');
    assert.equal(await page.locator('.studio-nav .nav[data-page="library"]').isVisible(), true, 'Mobile library navigation is not visible');
    const mobileColumns = await page.locator('#viewGrid').evaluate(el => getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length);
    assert.equal(mobileColumns, 1, 'Mobile compare view should stack the two 3D viewports');
    await page.screenshot({ path: 'test-results/3d-clone-studio-mobile.png', fullPage: true });
    await page.setViewportSize({ width: 1440, height: 960 });
    await page.screenshot({ path: 'test-results/3d-clone-studio-desktop.png', fullPage: true });

    assert.equal(pageErrors.length, 0, 'Browser runtime errors: ' + pageErrors.join(' | '));
    console.log('PASS: 3D Studio navigation, model ground placement/up-axis controls, volumetric LIDAR particle scan, topology, exact clone, lighting presets, dedicated Texture Studio clone preview, per-map Import/Delete/ConvertHub/Edit actions, UV controls, live material/shape controls, GLB/OBJ/STL exports and responsive layout.');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});