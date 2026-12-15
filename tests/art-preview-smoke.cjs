const { chromium } = require('playwright');
const assert = require('node:assert/strict');

const BASE = 'http://127.0.0.1:8787';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const pageErrors = [];
  const consoleErrors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });

    // Use a deterministic Three.js test double for the panorama viewer.
    await page.route('https://cdn.jsdelivr.net/npm/three@0.186.0/build/three.module.js', route => route.fulfill({
      status: 200,
      contentType: 'text/javascript',
      body: `
        export const SRGBColorSpace = 'srgb';
        export const LinearSRGBColorSpace = 'linear-srgb';
        export const ACESFilmicToneMapping = 1;
        export const FrontSide = 0;
        export const BackSide = 1;
        export const UVMapping = 2;
        export const MathUtils = { degToRad: value => value * Math.PI / 180 };
        export class Color { constructor(value) { this.value = value; } }
        export class Scene { constructor() { this.children = []; } add(item) { this.children.push(item); } }
        export class PerspectiveCamera {
          constructor() { this.position = { z: 3.55, set() {} }; this.fov = 42; }
          updateProjectionMatrix() {}
        }
        export class WebGLRenderer {
          constructor() { this.domElement = document.createElement('canvas'); }
          setPixelRatio() {}
          setSize(width, height) { this.domElement.width = width; this.domElement.height = height; }
          render() {}
          dispose() {}
          forceContextLoss() {}
        }
        export class TextureLoader {
          async loadAsync() { return { colorSpace: null, dispose() {} }; }
        }
        export class Group {
          constructor() { this.rotation = { x: 0, y: 0 }; this.children = []; }
          add(item) { this.children.push(item); }
          traverse(callback) { this.children.forEach(callback); }
        }
        export class SphereGeometry { dispose() {} }
        export class MeshBasicMaterial { constructor(options) { Object.assign(this, options); } dispose() {} }
        export class Mesh { constructor(geometry, material) { this.geometry = geometry; this.material = material; } }
      `
    }));

    page.on('pageerror', error => pageErrors.push(error.stack || error.message));
    page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
    const home = await page.goto(BASE + '/', { waitUntil: 'domcontentloaded', timeout: 60000 });
    assert(home && home.ok(), 'GeneArt homepage did not load');
    await page.locator('#categoryGrid [data-category="Art"]').waitFor({ state: 'visible', timeout: 20000 });

    await page.locator('#categoryGrid [data-category="Art"]').click();
    await page.locator('#materialSubcategoryFilters').waitFor({ state: 'visible' });
    assert.equal(
      await page.locator('#materialSubcategoryFilters [data-asset-subcategory="Textures"]').count(),
      0,
      'PBR textures must not appear as a subcategory of Art'
    );

    // Normal images.
    await page.locator('#materialSubcategoryFilters [data-asset-subcategory="Images"]').click();
    const imageCard = page.locator('#assetGrid [data-open-asset="art-met-great-wave"]');
    await imageCard.waitFor({ state: 'visible' });
    await imageCard.click();
    try {
      await page.locator('#modalBackdrop:not([hidden]) .ga-art-detail').waitFor({ state: 'visible', timeout: 8000 });
    } catch (error) {
      const domState = await page.evaluate(() => ({
        url: location.href,
        backdropHidden: document.querySelector('#modalBackdrop')?.hidden,
        backdropClasses: document.querySelector('#modalBackdrop')?.className,
        modalContent: document.querySelector('#modalContent')?.innerHTML?.slice(0, 1800),
        toast: document.querySelector('#toast')?.textContent,
        selectedCard: document.querySelector('#assetGrid [data-open-asset="art-met-great-wave"]')?.outerHTML?.slice(0, 800)
      }));
      throw new Error('Art image preview failed to open. ' + JSON.stringify({ cause: error.message, domState, consoleErrors, pageErrors }));
    }
    const imageInfo = await page.locator('.ga-art-main-stage img[data-art-main-preview]').evaluate(async img => {
      await img.decode();
      return { src: img.getAttribute('src'), width: img.naturalWidth, height: img.naturalHeight };
    });
    assert(imageInfo.src.includes('met-great-wave-preview.webp') && imageInfo.width > 0 && imageInfo.height > 0,
      'Art image preview failed to load: ' + JSON.stringify(imageInfo));
    await page.keyboard.press('Escape');
    await page.locator('#modalBackdrop').waitFor({ state: 'hidden' });

    // Paintings and slideshow controls.
    await page.locator('#materialSubcategoryFilters [data-asset-subcategory="Paintings"]').click();
    const paintingCard = page.locator('#assetGrid [data-open-asset="art-allegory-life-death"]');
    await paintingCard.waitFor({ state: 'visible' });
    await paintingCard.click();
    await page.locator('#modalBackdrop:not([hidden]) .ga-art-detail').waitFor({ state: 'visible' });
    const slideshow = page.locator('.ga-art-view-controls [data-art-slideshow]');
    await slideshow.waitFor({ state: 'visible' });
    await slideshow.click();
    assert.match(await slideshow.innerText(), /PAUSE SLIDESHOW/, 'Painting slideshow did not start');
    await page.keyboard.press('Escape');
    await page.locator('#modalBackdrop').waitFor({ state: 'hidden' });

    // Original GeneArt wallpapers.
    await page.locator('#materialSubcategoryFilters [data-asset-subcategory="Wallpapers"]').click();
    const wallpaperCard = page.locator('#assetGrid [data-open-asset="art-geneart-wallpaper-aurora-beyond-arctic-peaks"]');
    await wallpaperCard.waitFor({ state: 'visible' });
    await wallpaperCard.click();
    await page.locator('#modalBackdrop:not([hidden]) .ga-art-detail').waitFor({ state: 'visible' });
    const wallpaperInfo = await page.locator('.ga-art-main-stage img[data-art-main-preview]').evaluate(async img => {
      await img.decode();
      return { src: img.getAttribute('src'), width: img.naturalWidth, height: img.naturalHeight };
    });
    assert(wallpaperInfo.src.includes('aurora-beyond-the-arctic-peaks.webp') && wallpaperInfo.width > 0 && wallpaperInfo.height > 0,
      'Wallpaper preview failed to load: ' + JSON.stringify(wallpaperInfo));
    await page.keyboard.press('Escape');
    await page.locator('#modalBackdrop').waitFor({ state: 'hidden' });

    // HDR panorama / 3D sphere.
    await page.locator('#materialSubcategoryFilters [data-asset-subcategory="HDR Images"]').click();
    const hdriCard = page.locator('#assetGrid [data-open-asset="art-autumn-field-hdri"]');
    await hdriCard.waitFor({ state: 'visible' });
    await hdriCard.click();
    await page.locator('#modalBackdrop:not([hidden]) .ga-art-detail').waitFor({ state: 'visible' });
    await page.locator('.ga-art-panorama canvas').waitFor({ state: 'visible' });
    assert((await page.locator('[data-art-stage-label]').innerText()).includes('360°'),
      'HDRI preview did not initialize its panorama viewer');
    await page.keyboard.press('Escape');
    await page.locator('#modalBackdrop').waitFor({ state: 'hidden' });

    // Poly Haven's photographic environment preview.
    await page.locator('#materialSubcategoryFilters [data-asset-subcategory="Environment Images"]').click();
    const environmentCard = page.locator('#assetGrid [data-open-asset="art-polyhaven-hdri-kloofendal_overcast"]');
    await environmentCard.waitFor({ state: 'visible' });
    await environmentCard.click();
    await page.locator('#modalBackdrop:not([hidden]) .ga-art-detail').waitFor({ state: 'visible' });
    const environmentInfo = await page.locator('.ga-art-main-stage img[data-art-main-preview]').evaluate(async img => {
      await img.decode();
      return { src: img.getAttribute('src'), width: img.naturalWidth, height: img.naturalHeight };
    });
    assert(environmentInfo.width > 0 && environmentInfo.height > 0,
      'Poly Haven environment preview image failed: ' + JSON.stringify(environmentInfo));
    await page.keyboard.press('Escape');
    await page.locator('#modalBackdrop').waitFor({ state: 'hidden' });

    // All Poly Haven PBR textures must live in Textures & Materials and open
    // in Material Lab with the diffuse map and both direct download sizes.
    await page.locator('#categoryGrid [data-category="Textures & Materials"]').click();
    await page.locator('#materialSubcategoryFilters').waitFor({ state: 'visible' });
    await page.locator('#materialSubcategoryFilters [data-asset-subcategory="Textures"]').click();
    const textureIds = [
      'art-polyhaven-texture-rusty_metal_02',
      'art-polyhaven-texture-aerial_beach_01',
      'art-polyhaven-texture-marble_01',
      'art-polyhaven-texture-snow_02',
      'art-polyhaven-texture-concrete_floor_01',
      'art-polyhaven-texture-metal_plate',
      'art-polyhaven-texture-rocky_terrain_02',
      'art-polyhaven-texture-forrest_ground_01',
      'art-polyhaven-texture-metal_plate_02',
      'art-polyhaven-texture-concrete_floor_02'
    ];
    for (const id of textureIds) {
      await page.locator('#assetGrid [data-open-asset="' + id + '"]').waitFor({ state: 'visible' });
    }
    const textureCard = page.locator('#assetGrid [data-open-asset="art-polyhaven-texture-rusty_metal_02"]');
    await textureCard.click();
    await page.locator('#modalBackdrop:not([hidden]) .material-detail-page').waitFor({ state: 'visible' });
    await page.locator('.mat-map-card[data-material-map="base"] img').waitFor({ state: 'visible' });
    assert.equal(await page.locator('.mat-map-card').count(), 1,
      'Poly Haven preview should expose only the real uploaded base-colour map');
    const textureResolutionOptions = await page.locator('[data-material-resolution] option').allTextContents();
    assert(textureResolutionOptions.some(option => option.includes('1K') && option.includes('JPG map')),
      'Poly Haven 1K diffuse map download is missing');
    assert(textureResolutionOptions.some(option => option.includes('2K') && option.includes('JPG map')),
      'Poly Haven 2K diffuse map download is missing');

    assert.deepEqual(pageErrors, [], 'JavaScript errors occurred while opening Art previews and Material Lab');
    console.log('GeneArt library smoke test passed: Art excludes textures; all 10 Poly Haven PBR textures open in Material Lab with 1K / 2K downloads.');
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
})();
