'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require(path.join(process.env.RUNNER_TEMP, 'geneart-painting-tools', 'node_modules', 'sharp'));

const featureRoot = 'GeneArt-Features-Button-Update';
const fullDir = path.join(featureRoot, 'assets', 'paintings', 'full');
const previewDir = path.join(featureRoot, 'assets', 'paintings', 'preview');
const appPath = path.join(featureRoot, 'app.js');
const beginMarker = '/* GENEART_UPLOADED_PAINTINGS_BEGIN */';
const endMarker = '/* GENEART_UPLOADED_PAINTINGS_END */';
const allowedExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp']);

function findAssetsArrayEnd(source) {
  const match = /\bconst\s+ASSETS\s*=\s*\[/.exec(source);
  if (!match) throw new Error('Could not find const ASSETS = [ in app.js.');
  const start = source.indexOf('[', match.index);
  let depth = 0;
  let state = 'code';
  let escaped = false;

  for (let index = start; index < source.length; index += 1) {
    const character = source[index];
    const next = source[index + 1] || '';

    if (state === 'line') {
      if (character === '\n') state = 'code';
      continue;
    }
    if (state === 'block') {
      if (character === '*' && next === '/') {
        state = 'code';
        index += 1;
      }
      continue;
    }
    if (state === 'single' || state === 'double' || state === 'template') {
      if (escaped) escaped = false;
      else if (character === '\\') escaped = true;
      else if ((state === 'single' && character === "'") ||
               (state === 'double' && character === '"') ||
               (state === 'template' && character.charCodeAt(0) === 96)) state = 'code';
      continue;
    }

    if (character === '/' && next === '/') {
      state = 'line';
      index += 1;
    } else if (character === '/' && next === '*') {
      state = 'block';
      index += 1;
    } else if (character === "'") state = 'single';
    else if (character === '"') state = 'double';
    else if (character.charCodeAt(0) === 96) state = 'template';
    else if (character === '[') depth += 1;
    else if (character === ']') {
      depth -= 1;
      if (depth === 0) return index;
    }
  }
  throw new Error('Could not find the end of the ASSETS array.');
}

function formatSize(bytes) {
  return bytes >= 1024 * 1024
    ? (bytes / (1024 * 1024)).toFixed(2) + ' MB'
    : Math.max(1, Math.round(bytes / 1024)) + ' KB';
}

async function main() {
  const entries = (await fs.readdir(fullDir, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && allowedExtensions.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  if (entries.length !== 97) {
    throw new Error('Expected 97 original paintings, found ' + entries.length + '. No catalogue update was made.');
  }

  await fs.mkdir(previewDir, { recursive: true });
  const records = [];

  for (let index = 0; index < entries.length; index += 1) {
    const filename = entries[index];
    const sourcePath = path.join(fullDir, filename);
    const basename = path.parse(filename).name;
    const previewName = basename + '.webp';
    const previewPath = path.join(previewDir, previewName);
    const metadata = await sharp(sourcePath).metadata();
    if (!metadata.width || !metadata.height) {
      throw new Error('Invalid image dimensions for ' + filename);
    }

    const rotated = [5, 6, 7, 8].includes(metadata.orientation);
    const sourceWidth = rotated ? metadata.height : metadata.width;
    const sourceHeight = rotated ? metadata.width : metadata.height;

    const rendered = await sharp(sourcePath)
      .rotate()
      .resize({ width: 1440, height: 1440, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 86, effort: 5 })
      .toBuffer({ resolveWithObject: true });

    await fs.writeFile(previewPath, rendered.data);
    const sourceStat = await fs.stat(sourcePath);
    const previewStat = await fs.stat(previewPath);
    const number = String(index + 1).padStart(3, '0');

    records.push({
      id: 'geneart-uploaded-painting-' + number,
      name: 'Painting ' + number,
      category: 'Art',
      type: 'art',
      price: 'Free',
      subcategories: ['Paintings'],
      artViewerMode: 'slideshow',
      image: 'assets/paintings/preview/' + previewName,
      wallpaperSource: 'assets/paintings/full/' + filename,
      wallpaper: true,
      wallpaperFormats: ['PNG', 'JPG', 'WebP'],
      imageWidth: sourceWidth,
      imageHeight: sourceHeight,
      wallpaperOrientation: sourceWidth >= sourceHeight ? 'Landscape' : 'Portrait',
      wallpaperUse: 'Desktop · tablet · mobile backgrounds',
      format: 'Full-resolution original · PNG / JPG / WebP downloads',
      fileSize: 'Original ' + formatSize(sourceStat.size) + ' · WebP preview ' + formatSize(previewStat.size),
      description: 'Artwork from the uploaded GeneArt painting collection. The WebP preview is optimized for display; the original full-resolution file is preserved for downloads.',
      compatibility: 'Desktop · tablet · mobile · web',
      platforms: [],
      license: 'User-supplied image; usage rights and attribution have not been independently verified.',
      creatorName: 'Uploaded painting collection',
      tags: ['painting', 'fine art', 'uploaded collection'],
      featured: false,
      date: '2026-12-15',
      downloads: []
    });
  }

  let source = await fs.readFile(appPath, 'utf8');
  let arrayEnd = findAssetsArrayEnd(source);
  const begin = source.indexOf(beginMarker);
  const end = source.indexOf(endMarker);

  const markerBlock = beginMarker + '\n  ...' + JSON.stringify(records, null, 2) + ',\n  ' + endMarker;

  if (begin >= 0 || end >= 0) {
    if (begin < 0 || end < begin || end > arrayEnd) {
      throw new Error('Painting catalogue markers are incomplete or outside ASSETS.');
    }
    source = source.slice(0, begin) + markerBlock + source.slice(end + endMarker.length);
  } else {
    const existingIds = new Set(
      [...source.matchAll(/\bid\s*:\s*['"]([^'"]+)['"]/g)].map((match) => match[1])
    );
    const collision = records.find((record) => existingIds.has(record.id));
    if (collision) {
      throw new Error('Catalogue ID already exists outside the managed block: ' + collision.id);
    }
    arrayEnd = findAssetsArrayEnd(source);
    const before = source.slice(0, arrayEnd);
    const separator = before.trimEnd().endsWith(',') ? '' : ',';
    source = before + separator + '\n  ' + markerBlock + '\n' + source.slice(arrayEnd);
  }

  await fs.writeFile(appPath, source);
  console.log('Generated ' + records.length + ' fitted WebP previews.');
  console.log('Added or refreshed ' + records.length + ' entries in Art > Paintings.');
  console.log('Preserved all original full-resolution image files.');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
