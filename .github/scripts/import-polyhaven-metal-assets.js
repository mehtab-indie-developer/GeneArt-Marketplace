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
const TARGET_NEW_ASSETS = 20;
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

function catalogueEntry(meta, assetId, slug, folderName, mapPaths, zip1, zip2) {
  const authors = Object.keys(meta.authors || {});
  const creator = authors.length ? authors.join(' & ') : 'Poly Haven contributors';
  const categoryPath = String(meta.category || 'Metal').split('/');
  const leaf = categoryPath[categoryPath.length - 1] || 'Metal';
  const subcategories = Array.from(new Set([leaf, 'Metal']));
  const sourceUrl = 'https://polyhaven.com/a/' + assetId;
  const tags = (Array.isArray(meta.tags) ? meta.tags : []).slice(0, 12);
  const mapLines = Object.keys(mapPaths).map(key => key.toUpperCase()).join(', ');
  return {
    id: 'polyhaven-metal-' + slug,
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
    description: (meta.description || 'A physically based metal material from Poly Haven.') +
      ' The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.',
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
        label: '1K',
        size: '1024 × 1024 PBR maps · ' + (zip1.bytes / 1048576).toFixed(1) + ' MB ZIP',
        kind: 'file',
        url: 'assets/materials/' + folderName + '/' + assetId + '_1k.zip'
      },
      {
        label: '2K',
        size: '2048 × 2048 PBR maps · ' + (zip2.bytes / 1048576).toFixed(1) + ' MB ZIP',
        kind: 'file',
        url: 'assets/materials/' + folderName + '/' + assetId + '_2k.zip'
      }
    ],
    subcategories,
    tags: Array.from(new Set(tags.concat(['Metal', 'PBR', 'CC0', 'Poly Haven']))),
    featured: false,
    date: '2026-12-14',
    downloads: []
  };
}

async function importOne(assetId, meta, fileInfo, tempRoot) {
  const slug = cleanSlug(assetId);
  const folderName = 'polyhaven-metal-' + slug;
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

  const existingCount = (app.match(/["']?id["']?\s*:\s*["']polyhaven-metal-(?!plate["'])/g) || []).length;
  const remaining = Math.max(0, TARGET_NEW_ASSETS - existingCount);
  if (remaining === 0) {
    console.log('The 20 additional Poly Haven metal assets are already in the catalogue. No duplicate entries added.');
    return;
  }

  const endpoint = API + '/assets?category=metal&type=textures';
  const listed = await getJson(endpoint);
  const candidates = Object.entries(listed)
    .filter(([id, meta]) =>
      id !== 'metal_plate' &&
      !app.includes('"id": "polyhaven-metal-' + cleanSlug(id) + '"') &&
      !app.includes("id: 'polyhaven-metal-" + cleanSlug(id) + "'") &&
      meta && meta.type === 1 && meta.thumbnail_url &&
      String(meta.category || '').toLowerCase().startsWith('metal/')
    )
    .sort((a, b) => Number(b[1].download_count || 0) - Number(a[1].download_count || 0));

  console.log('Poly Haven metal assets returned by API:', candidates.length);
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'geneart-metal-'));
  const newEntries = [];
  const skipped = [];

  try {
    for (const [assetId, meta] of candidates) {
      if (newEntries.length >= remaining) break;
      try {
        const fileInfo = await getJson(API + '/files/' + assetId);
        const result = await importOne(assetId, meta, fileInfo, tempRoot);
        newEntries.push(result.entry);
        console.log(
          'Imported ' + result.entry.name +
          ' (' + result.entry.subcategories.join(' / ') + ')' +
          ' · ' + result.bytes + ' package bytes'
        );
      } catch (error) {
        skipped.push({ id: assetId, reason: error.message });
        console.log('Skipped ' + assetId + ': ' + error.message);
      }
    }
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }

  if (newEntries.length !== remaining) {
    throw new Error(
      'Only ' + newEntries.length + ' of ' + remaining +
      ' required metal materials passed the 1K/2K download and size checks. ' +
      'Skipped: ' + JSON.stringify(skipped.slice(0, 15))
    );
  }

  const anchor = "  {id:'clean-asphalt'";
  if (!app.includes(anchor)) throw new Error('Could not locate texture catalogue insertion point.');
  const serialized = newEntries.map(entry => '  ' + JSON.stringify(entry, null, 2) + ',').join('\n');
  app = app.replace(anchor, serialized + '\n' + anchor);
  fs.writeFileSync(appPath, app);

  let html = fs.readFileSync(indexPath, 'utf8');
  html = html.replace(/app\.js\?[^"'\s]+/, 'app.js?geneart-polyhaven-metal-library-20261214-01');
  fs.writeFileSync(indexPath, html);

  console.log('Successfully added ' + newEntries.length + ' new Metal assets.');
  console.log('Each entry has local WebP preview/maps plus local 1K and 2K ZIP downloads.');
  console.log('Skipped candidates:', skipped.length);
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
