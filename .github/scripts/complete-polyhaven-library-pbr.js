'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const sharp = require(path.join(process.env.RUNNER_TEMP, 'polyhaven-pbr-tools', 'node_modules', 'sharp'));

const ROOT = 'GeneArt-Features-Button-Update';
const MATERIAL_ROOT = path.join(ROOT, 'assets', 'materials');
const LIBRARY_FILES = ['texture-library.js', 'texture-library-batch-02.js'];
const MANIFEST_PATH = path.join(ROOT, 'polyhaven-pbr-catalogue.js');
const API = 'https://api.polyhaven.com';
const HEADERS = { 'User-Agent': 'GeneArtMarketplace/1.0 (Poly Haven CC0 PBR catalogue)' };

function loadConfiguredMaterials() {
  const configured = [];
  for (const filename of LIBRARY_FILES) {
    const source = fs.readFileSync(path.join(ROOT, filename), 'utf8');
    const sandbox = {
      ASSETS: [],
      window: { GENEART_POLYHAVEN_PBR: {} },
      document: { addEventListener: function () {} },
      renderCategories: function () {},
      renderAssets: function () {},
      console: { info: function () {}, warn: function () {}, error: function () {} }
    };
    vm.runInNewContext(source, sandbox, { timeout: 10000, filename: filename });
    configured.push.apply(configured, sandbox.ASSETS.filter(item => item && item.polyhavenId));
  }
  const ids = configured.map(item => item.polyhavenId);
  if (configured.length !== 80 || new Set(ids).size !== 80) {
    throw new Error('Expected 80 unique catalogue-only Poly Haven materials; found ' +
      configured.length + ' entries and ' + new Set(ids).size + ' unique IDs.');
  }
  return configured;
}

async function fetchWithRetry(url, asJson) {
  let lastError;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const response = await fetch(url, {
        headers: HEADERS,
        redirect: 'follow',
        signal: AbortSignal.timeout(60000)
      });
      if (!response.ok) throw new Error('HTTP ' + response.status + ' for ' + url);
      return asJson ? await response.json() : Buffer.from(await response.arrayBuffer());
    } catch (error) {
      lastError = error;
      if (attempt < 4) await new Promise(resolve => setTimeout(resolve, attempt * 1200));
    }
  }
  throw lastError;
}

function findMap(fileInfo, aliases, resolution) {
  const mapKey = Object.keys(fileInfo || {}).find(key => aliases.includes(key.toLowerCase()));
  if (!mapKey) return null;
  const resolutions = fileInfo[mapKey] || {};
  const resolutionKey = Object.keys(resolutions).find(key => key.toLowerCase() === resolution);
  if (!resolutionKey) return null;
  const formats = resolutions[resolutionKey] || {};
  const formatKey =
    Object.keys(formats).find(key => key.toLowerCase() === 'png') ||
    Object.keys(formats).find(key => key.toLowerCase() === 'jpg') ||
    Object.keys(formats).find(key => key.toLowerCase() === 'jpeg') ||
    Object.keys(formats).find(key => key.toLowerCase() === 'webp');
  if (!formatKey) return null;
  const item = formats[formatKey];
  const url = typeof item === 'string' ? item : item && item.url;
  if (!url) return null;
  const extension = formatKey.toLowerCase() === 'jpeg' ? 'jpg' : formatKey.toLowerCase();
  return { url: url, extension: extension };
}

function sourceFilename(url, fallback) {
  try {
    const name = new URL(url).pathname.split('/').pop();
    return name || fallback;
  } catch (_) {
    return fallback;
  }
}

async function writePreview(buffer, destination, kind) {
  let pipeline = sharp(buffer).resize(1024, 1024, {
    fit: 'inside',
    withoutEnlargement: true
  });
  pipeline = kind === 'base'
    ? pipeline.webp({ quality: 88, effort: 6 })
    : pipeline.webp({ lossless: true, effort: 6 });
  await pipeline.toFile(destination);
}

async function writeRoughness(sourceBuffer, destination, resolution, directRoughness) {
  let pipeline = sharp(sourceBuffer);
  if (!directRoughness) pipeline = pipeline.extractChannel('green');
  pipeline = pipeline.resize(
    resolution === '1k' ? 1024 : 2048,
    resolution === '1k' ? 1024 : 2048,
    { fit: 'inside', withoutEnlargement: true }
  );
  await pipeline.webp({ lossless: true, effort: 6 }).toFile(destination);
}

async function importMaterial(material) {
  const id = material.polyhavenId;
  const folderName = 'polyhaven-library-' + id;
  const folder = path.join(MATERIAL_ROOT, folderName);
  fs.mkdirSync(folder, { recursive: true });

  const fileInfo = await fetchWithRetry(API + '/files/' + encodeURIComponent(id), true);
  const maps = {};
  for (const resolution of ['1k', '2k']) {
    const base = findMap(fileInfo, ['diffuse', 'diff'], resolution);
    const normal = findMap(fileInfo, ['nor_gl', 'normal_gl', 'normal'], resolution);
    const arm = findMap(fileInfo, ['arm'], resolution);
    const roughness = findMap(fileInfo, ['roughness', 'rough'], resolution);
    const ao = findMap(fileInfo, ['ao', 'ambient_occlusion'], resolution);
    const height = findMap(fileInfo, ['disp', 'displacement', 'height'], resolution);
    const metallic = findMap(fileInfo, ['metallic', 'metalness'], resolution);

    if (!base || !normal || (!roughness && !arm)) {
      throw new Error(id + ' is missing required ' + resolution.toUpperCase() +
        ' Base, Normal or Roughness/ARM source maps.');
    }

    const keys = { base: base, normal: normal, arm: arm, roughness: roughness, ao: ao, height: height, metallic: metallic };
    const downloads = {};
    const jobs = Object.entries(keys).filter(entry => entry[1]).map(async entry => {
      downloads[entry[0]] = {
        url: entry[1].url,
        extension: entry[1].extension,
        buffer: await fetchWithRetry(entry[1].url, false)
      };
    });
    await Promise.all(jobs);

    const roughPath = path.join(folder, 'roughness_' + resolution + '.webp');
    await writeRoughness(
      downloads.roughness ? downloads.roughness.buffer : downloads.arm.buffer,
      roughPath,
      resolution,
      Boolean(downloads.roughness)
    );

    if (resolution === '1k') {
      await writePreview(downloads.base.buffer, path.join(folder, 'base.webp'), 'base');
      await writePreview(downloads.normal.buffer, path.join(folder, 'normal.webp'), 'normal');
    }

    const links = [];
    const addLink = (label, url, filename) => {
      if (!url) return;
      links.push({ label: label, url: url, filename: filename || sourceFilename(url, id + '_' + resolution) });
    };

    addLink('Base Color', downloads.base.url, sourceFilename(downloads.base.url, id + '_diff_' + resolution));
    addLink('Normal', downloads.normal.url, sourceFilename(downloads.normal.url, id + '_nor_gl_' + resolution));
    addLink('Roughness', 'assets/materials/' + folderName + '/roughness_' + resolution + '.webp',
      id + '_roughness_' + resolution + '.webp');

    if (downloads.metallic) {
      addLink('Metallic', downloads.metallic.url, sourceFilename(downloads.metallic.url, id + '_metallic_' + resolution));
    }
    if (downloads.ao) {
      addLink('Ambient Occlusion', downloads.ao.url, sourceFilename(downloads.ao.url, id + '_ao_' + resolution));
    }
    if (downloads.arm) {
      addLink('Packed ARM (AO / Roughness / Metallic)', downloads.arm.url,
        sourceFilename(downloads.arm.url, id + '_arm_' + resolution));
    }
    if (downloads.height) {
      addLink('Height / Displacement', downloads.height.url,
        sourceFilename(downloads.height.url, id + '_disp_' + resolution));
    }

    maps[resolution] = links;
  }

  fs.writeFileSync(path.join(folder, 'SOURCE.txt'), [
    material.name,
    'Source: https://polyhaven.com/a/' + id,
    'License: CC0 1.0 Universal',
    'Local previews: Base Color, OpenGL Normal and standalone Roughness.',
    'Roughness is extracted from the ARM green channel when a standalone source map is not provided.',
    '1K and 2K direct downloads are listed per map in GeneArt.'
  ].join('\n') + '\n');

  return {
    materialMaps: {
      base: 'assets/materials/' + folderName + '/base.webp',
      normal: 'assets/materials/' + folderName + '/normal.webp',
      roughness: 'assets/materials/' + folderName + '/roughness_1k.webp'
    },
    mapDownloads: { oneK: maps['1k'], twoK: maps['2k'] }
  };
}

async function mapWithLimit(items, limit, handler) {
  const results = new Array(items.length);
  let nextIndex = 0;
  const workers = Array.from({ length: limit }, async () => {
    while (true) {
      const index = nextIndex++;
      if (index >= items.length) return;
      results[index] = await handler(items[index]);
    }
  });
  await Promise.all(workers);
  return results;
}

function patchLibrary(filename) {
  const fullPath = path.join(ROOT, filename);
  let source = fs.readFileSync(fullPath, 'utf8');
  const oldSourceLine = "    const source = 'https://polyhaven.com/a/' + material.id;";
  if (!source.includes(oldSourceLine)) throw new Error('Could not find source URL builder in ' + filename);
  source = source.replace(oldSourceLine, oldSourceLine +
    "\n    const pbr = window.GENEART_POLYHAVEN_PBR && window.GENEART_POLYHAVEN_PBR[material.id];");

  const replacements = [
    ["      materialMaps: { base: preview },", "      materialMaps: pbr ? pbr.materialMaps : { base: preview },"],
    ["      polyhavenType: 'texture',", "      polyhavenType: pbr ? 'pbr' : 'texture',"],
    ["      polyhavenPage: source,", "      polyhavenPage: source,\n      mapDownloads: pbr ? pbr.mapDownloads : null,"]
  ];
  for (const pair of replacements) {
    if (!source.includes(pair[0])) throw new Error('Could not patch ' + filename + ': missing ' + pair[0]);
    source = source.replace(pair[0], pair[1]);
  }

  if (filename === 'texture-library.js') {
    const oldDescription = "      description: material.name + ' is a CC0 surface texture from Poly Haven. Download the diffuse JPG directly in 1K or 2K. Open the source page for the complete PBR texture maps and other available formats.',";
    const newDescription = "      description: pbr ? material.name + ' is a CC0 PBR material from Poly Haven. Inspect separate Base Color, Normal and Roughness maps in the GeneArt Material Lab, with individual 1K and 2K PBR downloads.' : material.name + ' is a CC0 surface texture from Poly Haven. Download the diffuse JPG directly in 1K or 2K. Open the source page for the complete PBR texture maps and other available formats.',";
    if (!source.includes(oldDescription)) throw new Error('Could not update description in ' + filename);
    source = source.replace(oldDescription, newDescription);
    source = source.replace(
      "      format: 'JPG diffuse · direct 1K / 2K downloads',",
      "      format: pbr ? 'WebP PBR previews · individual 1K / 2K map downloads' : 'JPG diffuse · direct 1K / 2K downloads',"
    );
    source = source.replace(
      "      fileSize: '1K and 2K diffuse JPG files · complete PBR set on Poly Haven',",
      "      fileSize: pbr ? 'Base Color, Normal, Roughness and other available PBR maps in 1K / 2K' : '1K and 2K diffuse JPG files · complete PBR set on Poly Haven',"
    );
  } else {
    const oldDescription = "      description: material.description +\n        ' The catalogue preview is delivered as a lightweight WebP thumbnail. Download the diffuse JPG directly in 1K or 2K; visit Poly Haven for the complete PBR maps, alternate formats and material information.',";
    const newDescription = "      description: pbr ? material.description + ' Inspect separate Base Color, Normal and Roughness maps in the GeneArt Material Lab, with individual 1K and 2K PBR downloads.' : material.description +\n        ' The catalogue preview is delivered as a lightweight WebP thumbnail. Download the diffuse JPG directly in 1K or 2K; visit Poly Haven for the complete PBR maps, alternate formats and material information.',";
    if (!source.includes(oldDescription)) throw new Error('Could not update description in ' + filename);
    source = source.replace(oldDescription, newDescription);
    source = source.replace(
      "      format: 'WebP preview · JPG diffuse · direct 1K / 2K downloads',",
      "      format: pbr ? 'WebP PBR previews · individual 1K / 2K map downloads' : 'WebP preview · JPG diffuse · direct 1K / 2K downloads',"
    );
    source = source.replace(
      "      fileSize: '640 × 640 WebP preview · 1K and 2K diffuse JPG · full PBR set on source page',",
      "      fileSize: pbr ? 'Base Color, Normal, Roughness and other available PBR maps in 1K / 2K' : '640 × 640 WebP preview · 1K and 2K diffuse JPG · full PBR set on source page',"
    );
  }

  fs.writeFileSync(fullPath, source);
}

async function main() {
  fs.mkdirSync(MATERIAL_ROOT, { recursive: true });
  const materials = loadConfiguredMaterials();
  const manifest = {};
  const failures = [];

  console.log('Preparing complete PBR map previews and download links for ' + materials.length + ' existing Poly Haven catalogue entries.');

  await mapWithLimit(materials, 4, async material => {
    try {
      manifest[material.polyhavenId] = await importMaterial(material);
      console.log('Completed PBR maps: ' + material.polyhavenId);
    } catch (error) {
      failures.push({ id: material.polyhavenId, error: error && error.message ? error.message : String(error) });
      console.error('PBR import failed for ' + material.polyhavenId + ': ' + (error && error.message ? error.message : error));
    }
  });

  if (failures.length) {
    throw new Error('PBR maps were not complete for ' + failures.length + ' of ' + materials.length +
      ' materials: ' + JSON.stringify(failures));
  }
  if (Object.keys(manifest).length !== 80) throw new Error('Expected 80 completed PBR manifests.');

  const manifestSource = '/* Generated by .github/scripts/complete-polyhaven-library-pbr.js. */\n' +
    'window.GENEART_POLYHAVEN_PBR = ' + JSON.stringify(manifest, null, 2) + ';\n';
  fs.writeFileSync(MANIFEST_PATH, manifestSource);

  for (const filename of LIBRARY_FILES) patchLibrary(filename);

  const appPath = path.join(ROOT, 'app.js');
  let app = fs.readFileSync(appPath, 'utf8');
  const oldSelect = "if(realMaps&&kind==='roughness')selectedTexture=await loadRealMap('roughness');";
  const newSelect = "if(realMaps&&kind==='normal')selectedTexture=await loadRealMap('normal');\n    else if(realMaps&&kind==='roughness')selectedTexture=await loadRealMap('roughness');";
  if (!app.includes(oldSelect)) throw new Error('Could not locate Material Lab Normal-map loading point.');
  app = app.replace(oldSelect, newSelect);

  const oldNormalAssignment = "if(realMaps&&kind==='roughness'){material.roughnessMap=selectedTexture;material.roughness=.85;}";
  const newNormalAssignment = "if(realMaps&&kind==='normal'){material.normalMap=selectedTexture;}\n    else if(realMaps&&kind==='roughness'){material.roughnessMap=selectedTexture;material.roughness=.85;}";
  if (!app.includes(oldNormalAssignment)) throw new Error('Could not locate Material Lab Normal-map assignment.');
  app = app.replace(oldNormalAssignment, newNormalAssignment);

  const oldApplyAll = "if(realMaps){clearMaterialMaps();material.map=await loadRealMap('base');material.roughnessMap=realMaps.roughness?await loadRealMap('roughness'):null;";
  const newApplyAll = "if(realMaps){clearMaterialMaps();material.map=await loadRealMap('base');material.normalMap=realMaps.normal?await loadRealMap('normal'):null;material.roughnessMap=realMaps.roughness?await loadRealMap('roughness'):null;";
  if (!app.includes(oldApplyAll)) throw new Error('Could not locate Material Lab Apply All map handling.');
  app = app.replace(oldApplyAll, newApplyAll);

  const relatedMarker = '  const relatedMarkup = related.length ? related.map(item=>' + String.fromCharCode(96);
  const markerIndex = app.indexOf(relatedMarker);
  if (markerIndex < 0) throw new Error('Could not locate Material Lab related-materials markup.');
  const insertPoint = app.indexOf('\n  openModal(', markerIndex);
  if (insertPoint < 0) throw new Error('Could not locate Material Lab modal template insertion point.');

  const downloadHelper = [
    "  const renderPbrMapLinks = items => (items || []).map(item => {",
    "    const url = safeDownloadURL(item.url);",
    "    if (!url) return '';",
    "    return '<a class=\"mat-open-download mat-download-map-link\" href=\"' + escapeHTML(url) +",
    "      '\" download=\"' + escapeHTML(item.filename || '') + '\" title=\"' + escapeHTML(item.label || 'Download PBR map') +",
    "      '\">' + escapeHTML(item.label || 'Download map') + '</a>';",
    "  }).join('');",
    "  const pbrDownloadMarkup = asset.mapDownloads && asset.mapDownloads.oneK && asset.mapDownloads.twoK",
    "    ? '<div class=\"mat-download-actions mat-download-column mat-pbr-downloads\">' +",
    "      '<div class=\"mat-download-2k-label\">1K PBR MAPS · 1024 × 1024</div>' +",
    "      '<div class=\"mat-download-2k-grid\">' + renderPbrMapLinks(asset.mapDownloads.oneK) + '</div>' +",
    "      '<div class=\"mat-download-2k-label\">2K PBR MAPS · 2048 × 2048</div>' +",
    "      '<div class=\"mat-download-2k-grid\">' + renderPbrMapLinks(asset.mapDownloads.twoK) + '</div>' +",
    "      '</div>'",
    "    : '';",
    "  const standardDownloadMarkup = '<div class=\"mat-download-actions mat-download-column\"><div class=\"mat-download-inline mat-download-primary-row\"><select data-material-resolution aria-label=\"Select texture resolution\"><option value=\"\">Select resolution</option>' +",
    "      (asset.resolutions || []).map(item => '<option value=\"' + escapeHTML(item.label) + '\" ' + (item.url ? '' : 'disabled') + '>' +",
    "        escapeHTML(item.label) + ' · ' + (item.url ? (item.kind === 'folder' ? 'Drive folder' : item.kind === 'file' ? 'JPG map' : 'ZIP ready') : 'Not uploaded yet') + '</option>').join('') +",
    "      '</select><button class=\"mat-open-download\" type=\"button\" data-download-material>' +",
    "      ((asset.resolutions || []).some(item => item.kind === 'folder') ? '↗ OPEN DRIVE FOLDER' : asset.polyhavenType === 'texture' ? '↓ DOWNLOAD 1K JPG MAP' : '↓ DOWNLOAD 1K ZIP') +",
    "      '</button></div>' +",
    "      (asset.mapDownloads2k && asset.mapDownloads2k.length ? '<div class=\"mat-download-2k-label\">2K TEXTURE MAPS · DOWNLOAD INDIVIDUALLY</div><div class=\"mat-download-2k-grid\">' +",
    "        asset.mapDownloads2k.map(item => '<a class=\"mat-open-download mat-download-map-link\" href=\"' + escapeHTML(safeDownloadURL(item.url)) + '\" download=\"' + escapeHTML(item.filename) + '\">' + escapeHTML(item.label) + '</a>').join('') + '</div>' : '') +",
    "      '</div>';",
    "  const materialDownloadMarkup = pbrDownloadMarkup || standardDownloadMarkup;"
  ].join('\n');

  app = app.slice(0, insertPoint) + '\n' + downloadHelper + app.slice(insertPoint);

  const sectionStart = '      <section class=\"mat-download-row\">';
  const sectionEnd = '      <section class=\"mat-related-section\">';
  const downloadStart = app.indexOf(sectionStart);
  const downloadEnd = app.indexOf(sectionEnd, downloadStart);
  if (downloadStart < 0 || downloadEnd < 0) throw new Error('Could not locate Material Lab download section.');

  const titleExpression = '$' + '{asset.mapDownloads ? "Download PBR texture maps" : "Download this material"}';
  const descriptionExpression = '$' + '{asset.mapDownloads ? "Download Base Color, Normal and standalone Roughness maps, plus other available PBR maps, in either resolution." : asset.polyhavenType==="texture" ? "Download the 1K or 2K diffuse map. Open the Poly Haven source for the complete PBR map set." : asset.mapDownloads2k&&asset.mapDownloads2k.length ? "Choose the 1K package or download individual 2K maps. Preview images are optimized WebP." : "Choose an available resolution and download the original package."}';
  const replacementSection =
    '      <section class="mat-download-row"><div><span class="mat-section-label">GET THIS ASSET</span><strong>' +
    titleExpression + '</strong><small>' + descriptionExpression +
    '</small></div>' + '$' + '{materialDownloadMarkup}</section>\n';

  app = app.slice(0, downloadStart) + replacementSection + app.slice(downloadEnd);
  fs.writeFileSync(appPath, app);

  const indexPath = path.join(ROOT, 'index.html');
  let html = fs.readFileSync(indexPath, 'utf8');
  const libraryAnchor = '  <script src=\"texture-library.js?';
  if (!html.includes(libraryAnchor)) throw new Error('Could not locate texture-library.js tag in index.html.');
  html = html.replace(libraryAnchor,
    '  <script src=\"polyhaven-pbr-catalogue.js?geneart-pbr-library-80-20261216-01\" defer></script>\n' + libraryAnchor);
  html = html.replace(/(src=[\"'](?:\\.\\/)?app\\.js)\\?[^\"']+/, '$1?geneart-pbr-library-80-20261216-01');
  html = html.replace(/(src=[\"'](?:\\.\\/)?texture-library\\.js)\\?[^\"']+/, '$1?geneart-pbr-library-80-20261216-01');
  html = html.replace(/(src=[\"'](?:\\.\\/)?texture-library-batch-02\\.js)\\?[^\"']+/, '$1?geneart-pbr-library-80-20261216-01');
  fs.writeFileSync(indexPath, html);

  console.log('Finished: all 80 existing catalogue entries now have separate Base Color, Normal and Roughness previews plus 1K/2K PBR map downloads.');
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});