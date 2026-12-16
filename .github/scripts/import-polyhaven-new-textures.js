'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const sharp = require(path.join(
  process.env.RUNNER_TEMP,
  'geneart-metal-tools',
  'node_modules',
  'sharp'
));

const ROOT = 'GeneArt-Features-Button-Update';
const MATERIAL_ROOT = path.join(ROOT, 'assets', 'materials');
const API = 'https://api.polyhaven.com';
const TARGET_NEW_ASSETS = 70;
const MAX_STATIC_ZIP_BYTES = 24 * 1024 * 1024;
const HEADERS = { 'User-Agent': 'GeneArtMarketplace/1.0 (Powered by Poly Haven)' };
const REQUEST_TIMEOUT_MS = 30000;

async function getJson(url) {
  const response = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
  if (!response.ok) throw new Error('HTTP ' + response.status + ' for ' + url);
  return response.json();
}

async function getBuffer(url, minimumBytes = 400) {
  const response = await fetch(url, { headers: HEADERS, redirect: 'follow', signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
  if (!response.ok) throw new Error('Download failed (' + response.status + '): ' + url);
  const buffer = Buffer.from(await response.arrayBuffer());
  if (buffer.length < minimumBytes) throw new Error('Downloaded file is too small: ' + url);
  return buffer;
}

function findMapFile(fileInfo, aliases, resolution, assetId) {
  const key = Object.keys(fileInfo || {}).find(item =>
    aliases.includes(item.toLowerCase())
  );
  if (!key) return null;

  let formats = fileInfo[key];
  const qualityKey = Object.keys(formats || {}).find(item =>
    item.toLowerCase() === resolution.toLowerCase()
  );
  if (!qualityKey) return null;
  formats = formats[qualityKey];

  const formatKey =
    Object.keys(formats || {}).find(item => item.toLowerCase() === 'jpg') ||
    Object.keys(formats || {}).find(item => item.toLowerCase() === 'png');
  if (!formatKey) return null;

  const item = formats[formatKey];
  const url = typeof item === 'string' ? item : item && item.url;
  if (!url) return null;
  return { url, format: formatKey.toLowerCase(), mapKey: key };
}

const MAP_DEFINITIONS = [
  { key: 'base', aliases: ['diffuse', 'diff'], suffix: 'diff', required: true },
  { key: 'normal', aliases: ['nor_gl', 'normal_gl', 'normal'], suffix: 'nor_gl', required: true },
  { key: 'arm', aliases: ['arm'], suffix: 'arm', required: true },
  { key: 'ao', aliases: ['ao', 'ambient_occlusion'], suffix: 'ao', required: false },
  { key: 'height', aliases: ['displacement', 'disp', 'height'], suffix: 'disp', required: false }
];

function zipFiles(zipPath, files, tempDir, readmeText) {
  const readmePath = path.join(tempDir, 'README.txt');
  fs.writeFileSync(readmePath, readmeText);
  execFileSync('zip', ['-q', '-j', zipPath, ...files, readmePath], { stdio: 'pipe' });
  return fs.statSync(zipPath).size;
}

async function createResolutionZip(assetId, resolution, maps, author, sourceUrl, tempRoot) {
  const required = maps.filter(map => map.required);
  const optional = maps.filter(map => !map.required);
  const variants = [
    maps,
    [...required, ...optional.filter(map => map.key !== 'height')],
    required
  ];
  const qualities = [92, 86, 80, 74];

  for (let variantIndex = 0; variantIndex < variants.length; variantIndex++) {
    const chosen = variants[variantIndex];
    for (const quality of qualities) {
      const tempDir = fs.mkdtempSync(path.join(tempRoot, 'zip-'));
      try {
        const paths = [];
        for (const map of chosen) {
          const filename = assetId + '_' + map.suffix + '_' + resolution.toLowerCase() + '.jpg';
          const outPath = path.join(tempDir, filename);
          await sharp(map.buffer)
            .jpeg({
              quality,
              mozjpeg: true,
              chromaSubsampling: '4:4:4',
              progressive: true
            })
            .toFile(outPath);
          paths.push(outPath);
        }

        const readme = [
          'GeneArt Marketplace — ' + assetId,
          'Source: ' + sourceUrl,
          'Creator: ' + author,
          'License: CC0 1.0 Universal (public domain dedication)',
          'Resolution: ' + resolution.toUpperCase(),
          'Maps included: ' + chosen.map(map => map.suffix).join(', '),
          'JPEG quality: ' + quality,
          'Powered by Poly Haven: https://polyhaven.com/'
        ].join('\n') + '\n';

        const zipPath = path.join(tempDir, assetId + '_' + resolution.toLowerCase() + '.zip');
        const bytes = zipFiles(zipPath, paths, tempDir, readme);
        if (bytes <= MAX_STATIC_ZIP_BYTES) {
          return { path: zipPath, bytes, includedMaps: chosen.map(map => map.key), quality };
        }
      } finally {
        // A successful ZIP is copied by the caller before this temporary folder is removed.
        if (!fs.existsSync(path.join(tempDir, assetId + '_' + resolution.toLowerCase() + '.zip')) ||
            fs.statSync(path.join(tempDir, assetId + '_' + resolution.toLowerCase() + '.zip')).size > MAX_STATIC_ZIP_BYTES) {
          fs.rmSync(tempDir, { recursive: true, force: true });
        }
      }
    }
  }
  throw new Error('No ' + resolution.toUpperCase() + ' package fits Cloudflare static-file limits.');
}

function cleanSlug(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '');
}

function normalizeMaterialName(value) {
  return String(value || '').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '');
}

function collectMaterialNameKeys(source, names) {
  const pattern = /(?:["']name["']|\\bname)\\s*:\\s*["']([^"'\\r\\n]+)["']/gi;
  for (const match of source.matchAll(pattern)) {
    const key = normalizeMaterialName(match[1]);
    if (key) names.add(key);
  }
}

function getExistingMaterialNameKeys(root, appSource) {
  const names = new Set();
  collectMaterialNameKeys(appSource, names);
  for (const filename of ['texture-library.js', 'texture-library-batch-02.js']) {
    const fullPath = path.join(root, filename);
    if (fs.existsSync(fullPath)) collectMaterialNameKeys(fs.readFileSync(fullPath, 'utf8'), names);
  }
  return names;
}

function getLegacyTextureIds(root) {
  const ids = new Set();
  for (const filename of ['texture-library.js', 'texture-library-batch-02.js']) {
    const fullPath = path.join(root, filename);
    if (!fs.existsSync(fullPath)) continue;
    const source = fs.readFileSync(fullPath, 'utf8');
    for (const match of source.matchAll(/["']id["']\s*:\s*["']([^"']+)["']/gi)) {
      ids.add(cleanSlug(match[1]));
    }
  }
  return ids;
}

function removeDuplicateCatalogueEntry(source, entryId, sourceUrl) {
  const token = '"id": "' + entryId + '"';
  const idIndex = source.indexOf(token);
  if (idIndex < 0) return source;

  const objectStart = source.lastIndexOf('\n  {', idIndex);
  if (objectStart < 0) return source;

  let depth = 0;
  let inString = false;
  let escaped = false;
  let objectEnd = -1;
  for (let i = objectStart + 1; i < source.length; i++) {
    const ch = source[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') inString = true;
    else if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) {
        objectEnd = i + 1;
        break;
      }
    }
  }

  if (objectEnd < 0) return source;
  const objectText = source.slice(objectStart, objectEnd);
  if (!objectText.includes('"creatorUrl": "' + sourceUrl + '"')) return source;

  let removeEnd = objectEnd;
  if (source[removeEnd] === ',') removeEnd++;
  if (source[removeEnd] === '\n') removeEnd++;
  return source.slice(0, objectStart) + source.slice(removeEnd);
}

function catalogueEntry(meta, assetId, slug, folderName, mapPaths, zip1, zip2) {
  const authors = Object.keys(meta.authors || {});
  const creator = authors.length ? authors.join(' & ') : 'Poly Haven contributors';
  const categoryPath = String(meta.category || 'PBR Materials').split('/').map(part => part.trim()).filter(Boolean);
  const rootCategory = categoryPath[0] || 'PBR Materials';
  const leafCategory = categoryPath[categoryPath.length - 1] || rootCategory;
  const subcategories = Array.from(new Set([rootCategory, leafCategory]));
  const sourceUrl = 'https://polyhaven.com/a/' + assetId;
  const tags = (Array.isArray(meta.tags) ? meta.tags : []).slice(0, 16);
  return {
    id: 'polyhaven-new-texture-' + slug,
    name: meta.name || assetId.replace(/_/g, ' '),
    category: 'Textures & Materials',
    type: '3d',
    price: 'Free',
    image: 'assets/materials/' + folderName + '/preview.webp',
    materialMaps: {
      base: mapPaths.base,
      normal: mapPaths.normal,
      roughness: mapPaths.arm,
      metallic: mapPaths.arm,
      ...(mapPaths.ao ? { ao: mapPaths.ao } : {}),
      ...(mapPaths.height ? { height: mapPaths.height } : {})
    },
    description: (meta.description || 'A physically based surface material from Poly Haven.') +
      ' GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.',
    format: 'WebP preview maps · JPEG PBR ZIP',
    fileSize: '1K ZIP ' + (zip1.bytes / 1048576).toFixed(1) + ' MB · 2K ZIP ' + (zip2.bytes / 1048576).toFixed(1) + ' MB',
    compatibility: 'Blender · Unreal Engine · Unity · Three.js',
    platforms: [
      { name: 'Blender', icon: 'B' },
      { name: 'Unreal Engine', icon: 'U' },
      { name: 'Unity', icon: '◈' }
    ],
    license: 'CC0 1.0 Universal · Poly Haven',
    creatorName: creator + ' · Poly Haven',
    creatorUrl: sourceUrl,
    resolutions: [
      {
        label: '1K PBR ZIP',
        size: '1024 × 1024 PBR maps · ' + (zip1.bytes / 1048576).toFixed(1) + ' MB ZIP',
        kind: 'file',
        url: 'assets/materials/' + folderName + '/' + assetId + '_1k.zip'
      },
      {
        label: '2K PBR ZIP',
        size: '2048 × 2048 PBR maps · ' + (zip2.bytes / 1048576).toFixed(1) + ' MB ZIP',
        kind: 'file',
        url: 'assets/materials/' + folderName + '/' + assetId + '_2k.zip'
      }
    ],
    subcategories,
    tags: Array.from(new Set(tags.concat(subcategories, ['PBR', 'CC0', 'Poly Haven']))),
    featured: false,
    date: '2026-12-16',
    downloads: []
  };
}

async function importOne(assetId, meta, fileInfo, tempRoot) {
  const slug = cleanSlug(assetId);
  const folderName = 'polyhaven-new-texture-' + slug;
  const destination = path.join(MATERIAL_ROOT, folderName);
  const sourceUrl = 'https://polyhaven.com/a/' + assetId;
  const authors = Object.keys(meta.authors || {});
  const author = authors.length ? authors.join(' & ') : 'Poly Haven contributors';

  const mapUrls = {};
  for (const map of MAP_DEFINITIONS) {
    mapUrls[map.key] = {
      oneK: findMapFile(fileInfo, map.aliases, '1k', assetId),
      twoK: findMapFile(fileInfo, map.aliases, '2k', assetId),
      ...map
    };
  }

  for (const map of MAP_DEFINITIONS.filter(item => item.required)) {
    if (!mapUrls[map.key].oneK || !mapUrls[map.key].twoK) {
      throw new Error('Missing required 1K/2K map ' + map.key + ' for ' + assetId);
    }
  }

  const tempDir = fs.mkdtempSync(path.join(tempRoot, 'asset-'));
  try {
    const downloaded = {};
    const requiredAndAvailable = MAP_DEFINITIONS.filter(map =>
      map.required || (mapUrls[map.key].oneK && mapUrls[map.key].twoK)
    );

    for (const map of requiredAndAvailable) {
      const item = mapUrls[map.key];
      const [oneK, twoK] = await Promise.all([
        getBuffer(item.oneK.url),
        getBuffer(item.twoK.url)
      ]);
      downloaded[map.key] = { ...map, oneK, twoK };
    }

    const previewUrl = new URL(meta.thumbnail_url);
    previewUrl.searchParams.set('width', '512');
    previewUrl.searchParams.set('height', '512');
    previewUrl.searchParams.set('format', 'webp');
    const previewBuffer = await getBuffer(previewUrl.toString(), 200);
    await sharp(previewBuffer)
      .resize(512, 512, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 86, effort: 6 })
      .toFile(path.join(tempDir, 'preview.webp'));

    const mapPaths = {};
    for (const map of requiredAndAvailable) {
      const filename = map.key + '.webp';
      await sharp(downloaded[map.key].oneK)
        .resize(1024, 1024, { fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 94, effort: 6 })
        .toFile(path.join(tempDir, filename));
      mapPaths[map.key] = 'assets/materials/' + folderName + '/' + filename;
    }

    const zipMapFiles = resolution => requiredAndAvailable.map(map => ({
      key: map.key,
      suffix: map.suffix,
      required: map.required,
      buffer: downloaded[map.key][resolution]
    }));

    const zip1 = await createResolutionZip(assetId, '1k', zipMapFiles('oneK'), author, sourceUrl, tempRoot);
    const zip2 = await createResolutionZip(assetId, '2k', zipMapFiles('twoK'), author, sourceUrl, tempRoot);
    const appEntry = catalogueEntry(meta, assetId, slug, folderName, mapPaths, zip1, zip2);

    fs.copyFileSync(zip1.path, path.join(tempDir, assetId + '_1k.zip'));
    fs.copyFileSync(zip2.path, path.join(tempDir, assetId + '_2k.zip'));
    fs.writeFileSync(path.join(tempDir, 'SOURCE.txt'), [
      meta.name || assetId,
      'Source: ' + sourceUrl,
      'Creator: ' + author,
      'License: CC0 1.0 Universal (public domain dedication)',
      'Powered by Poly Haven: https://polyhaven.com/',
      'Includes local 1K and 2K PBR ZIP packages and WebP preview maps.'
    ].join('\n') + '\n');
    fs.rmSync(path.dirname(zip1.path), { recursive: true, force: true });
    fs.rmSync(path.dirname(zip2.path), { recursive: true, force: true });

    fs.rmSync(destination, { recursive: true, force: true });
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.renameSync(tempDir, destination);
    return { entry: appEntry, bytes: zip1.bytes + zip2.bytes, folder: destination };
  } catch (error) {
    fs.rmSync(tempDir, { recursive: true, force: true });
    throw error;
  }
}

async function main() {
  fs.mkdirSync(MATERIAL_ROOT, { recursive: true });
  const appPath = path.join(ROOT, 'app.js');
  const indexPath = path.join(ROOT, 'index.html');
  let app = fs.readFileSync(appPath, 'utf8');
  const legacyIds = getLegacyTextureIds(ROOT);
  const existingMaterialNameKeys = getExistingMaterialNameKeys(ROOT, app);

  // Remove any overlap imported by an earlier run before topping up the target.
  for (const legacyId of legacyIds) {
    const entryId = 'polyhaven-new-texture-' + legacyId;
    const sourceUrl = 'https://polyhaven.com/a/' + legacyId;
    if (!app.includes(entryId) || !app.includes(sourceUrl)) continue;
    const cleaned = removeDuplicateCatalogueEntry(app, entryId, sourceUrl);
    if (cleaned !== app) {
      app = cleaned;
      fs.rmSync(path.join(MATERIAL_ROOT, entryId), { recursive: true, force: true });
      console.log('Removed duplicate already listed in an earlier texture library: ' + legacyId);
    }
  }

  const existingCount = (app.match(/["']?id["']?\s*:\s*["']polyhaven-new-texture-/g) || []).length;
  const remaining = Math.max(0, TARGET_NEW_ASSETS - existingCount);
  if (remaining === 0) {
    console.log('The target of 70 new Poly Haven texture assets is already in the catalogue.');
    return;
  }

  const listed = await getJson(API + '/assets?type=textures');
  // Recursively scan material storage, including nested earlier imports.
  const existingFolders = new Set();
  const collectMaterialFolders = (directory, relative = '') => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const child = relative ? relative + '/' + entry.name : entry.name;
      existingFolders.add(child);
      collectMaterialFolders(path.join(directory, entry.name), child);
    }
  };
  collectMaterialFolders(MATERIAL_ROOT);

  // The legacy texture-library.js catalogue is loaded separately from app.js.
  const legacyLibraryPath = path.join(ROOT, 'texture-library.js');
  const legacyLibrary = fs.existsSync(legacyLibraryPath)
    ? fs.readFileSync(legacyLibraryPath, 'utf8')
    : '';

  const alreadyUsed = (assetId, meta) => {
    const slug = cleanSlug(assetId);
    const nameKey = normalizeMaterialName(meta && meta.name);
    if (nameKey && existingMaterialNameKeys.has(nameKey)) return true;
    if (legacyIds.has(slug)) return true;
    const knownIds = [
      'polyhaven-new-texture-' + slug,
      'polyhaven-metal-' + slug,
      'polyhaven-environment-' + slug,
      'polyhaven-' + slug
    ];
    if (knownIds.some(id =>
      app.includes('"id": "' + id + '"') || app.includes("id: '" + id + "'")
    )) return true;
    if (app.includes('https://polyhaven.com/a/' + assetId)) return true;
    if (legacyLibrary.includes('"id": "' + assetId + '"') || legacyLibrary.includes("'id': '" + assetId + "'")) return true;
    const folderOptions = [
      slug,
      'polyhaven-metal-' + slug,
      'polyhaven-new-texture-' + slug,
      'environment/' + slug
    ];
    return folderOptions.some(folder => existingFolders.has(folder)) ||
      Array.from(existingFolders).some(folder => folder.endsWith('/' + slug));
  };

  const candidates = Object.entries(listed)
    .filter(([assetId, meta]) => {
      const category = String(meta && meta.category || '').split('/')[0].trim().toLowerCase();
      return meta && meta.type === 1 && meta.thumbnail_url && meta.name &&
        category && category !== 'metal' && meta.prepaid !== true && !alreadyUsed(assetId, meta);
    })
    .sort((a, b) => Number(b[1].download_count || 0) - Number(a[1].download_count || 0));

  // Spread the imports across non-metal material families.
  const categoryQueues = new Map();
  for (const candidate of candidates) {
    const category = String(candidate[1].category || 'PBR Materials').split('/')[0].trim() || 'PBR Materials';
    if (!categoryQueues.has(category)) categoryQueues.set(category, []);
    categoryQueues.get(category).push(candidate);
  }
  const queues = [...categoryQueues.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([, items]) => items);
  const balancedCandidates = [];
  while (queues.some(queue => queue.length)) {
    for (const queue of queues) {
      if (queue.length) balancedCandidates.push(queue.shift());
    }
  }

  console.log('Unused non-metal Poly Haven texture candidates:', candidates.length);
  if (balancedCandidates.length < remaining) {
    throw new Error('Not enough unused non-metal textures: ' + balancedCandidates.length + ' available, ' + remaining + ' required.');
  }

  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'geneart-new-textures-'));
  const newEntries = [];
  const importedNameKeys = new Set(existingMaterialNameKeys);
  const skipped = [];
  try {
    for (const [assetId, meta] of balancedCandidates) {
      if (newEntries.length >= remaining) break;
      const nameKey = normalizeMaterialName(meta && meta.name);
      if (nameKey && importedNameKeys.has(nameKey)) {
        skipped.push({ id: assetId, reason: 'Duplicate material name: ' + meta.name });
        console.log('Skipped duplicate material name:', meta.name, '(' + assetId + ')');
        continue;
      }
      try {
        const fileInfo = await getJson(API + '/files/' + assetId);
        const result = await importOne(assetId, meta, fileInfo, tempRoot);
        newEntries.push(result.entry);
        if (nameKey) importedNameKeys.add(nameKey);
        console.log('Imported new texture: ' + result.entry.name +
          ' (' + result.entry.subcategories.join(' / ') + ') · ' +
          result.bytes + ' package bytes');
      } catch (error) {
        skipped.push({ id: assetId, reason: error && error.message ? error.message : String(error) });
        console.log('Skipped texture ' + assetId + ': ' + (error && error.message ? error.message : error));
        const slug = cleanSlug(assetId);
        fs.rmSync(path.join(MATERIAL_ROOT, 'polyhaven-new-texture-' + slug), { recursive: true, force: true });
      }
    }
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }

  if (newEntries.length !== remaining) {
    throw new Error('Only ' + newEntries.length + ' of ' + remaining +
      ' new PBR textures passed the 1K/2K, preview and file-size checks. ' +
      'Skipped: ' + JSON.stringify(skipped.slice(0, 20)));
  }

  const anchor = "  {id:'clean-asphalt'";
  if (!app.includes(anchor)) throw new Error('Could not locate the Material Lab catalogue insertion point.');
  const serialized = newEntries.map(entry => '  ' + JSON.stringify(entry, null, 2) + ',').join('\n');
  app = app.replace(anchor, serialized + '\n' + anchor);
  fs.writeFileSync(appPath, app);

  let html = fs.readFileSync(indexPath, 'utf8');
  if (!/app\.js\?[^"'\s]+/.test(html)) throw new Error('Could not find GeneArt app.js cache reference.');
  html = html.replace(/app\.js\?[^"'\s]+/, 'app.js?geneart-polyhaven-batch3-20261216-03');
  fs.writeFileSync(indexPath, html);

  console.log('Successfully imported ' + newEntries.length + ' additional Poly Haven PBR textures.');
  console.log('New texture IDs: ' + newEntries.map(entry => entry.id).join(', '));
  console.log('Skipped candidates that did not pass: ' + skipped.length);
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
