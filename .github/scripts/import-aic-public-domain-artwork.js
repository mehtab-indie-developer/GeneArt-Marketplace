'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

const APP_ROOT = path.join(process.cwd(), 'GeneArt-Features-Button-Update');
const WALLPAPER_DIR = path.join(APP_ROOT, 'assets', 'wallpapers');
const APP_FILE = path.join(APP_ROOT, 'app.js');
const INDEX_FILE = path.join(APP_ROOT, 'index.html');
const API = 'https://commons.wikimedia.org/w/api.php';
const TARGET_PAINTINGS = 12;
const TARGET_SCENES = 8;
const PAINT_QUERIES = [
  'public domain oil painting landscape','oil painting seascape public domain',
  'oil painting still life flowers','public domain portrait painting',
  'landscape painting 19th century public domain','watercolor painting landscape public domain',
  'cityscape oil painting public domain','village oil painting public domain',
  'harbor oil painting public domain','horse oil painting public domain',
  'market scene painting public domain','river landscape painting public domain',
  'historic oil painting public domain','public domain watercolor painting'
];
const SCENE_QUERIES = [
  'public domain historic market photograph','historic street photograph public domain',
  'public domain harbor photograph','public domain rural life photograph',
  'public domain workers photograph','public domain river boat photograph',
  'historic village photograph public domain','historic farming photograph public domain',
  'public domain city street photograph','public domain landscape photograph',
  'public domain fishing photograph','public domain people working photograph'
];

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const stripHtml = value => String(value || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const slugify = value => String(value || 'artwork').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 44) || 'artwork';
const mb = bytes => (bytes / (1024 * 1024)).toFixed(2) + ' MB';

async function fetchJson(url, label) {
  let lastError;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'GeneArt-Marketplace/1.0 (https://github.com/mehtab-indie-developer/GeneArt-Marketplace; public-domain artwork import)',
          'Api-User-Agent': 'GeneArt-Marketplace/1.0 (contact via GitHub repository)',
          'Accept': 'application/json'
        },
        signal: AbortSignal.timeout(20000)
      });
      if (response.ok) return await response.json();
      const body = await response.text();
      lastError = new Error(label + ' HTTP ' + response.status + ': ' + body.slice(0, 200));
      if (![408, 429, 500, 502, 503, 504].includes(response.status)) break;
    } catch (error) {
      lastError = error;
    }
    await delay(800 * (attempt + 1));
  }
  throw lastError || new Error('Failed to fetch ' + label);
}

function readMeta(info, key) {
  return stripHtml(info?.extmetadata?.[key]?.value || '');
}
function licenseFor(info) {
  const shortName = readMeta(info, 'LicenseShortName');
  const usageTerms = readMeta(info, 'UsageTerms');
  const licenseUrl = readMeta(info, 'LicenseUrl');
  const combined = (shortName + ' ' + usageTerms + ' ' + licenseUrl).toLowerCase();
  const isCc0 = /cc0|creative commons zero|public domain dedication/.test(combined);
  const isPublicDomain = /public domain|public-domain/.test(combined);
  const copyrightFlag = readMeta(info, 'Copyrighted').toLowerCase();
  if (!isCc0 && !isPublicDomain) return null;
  if (copyrightFlag === 'true') return null;
  return { label: isCc0 ? 'CC0 1.0' : 'Public domain', url: licenseUrl || 'https://commons.wikimedia.org/wiki/Commons:Licensing' };
}

async function searchFiles(query) {
  const params = new URLSearchParams();
  params.set('action', 'query');
  params.set('format', 'json');
  params.set('generator', 'search');
  params.set('gsrsearch', query);
  params.set('gsrnamespace', '6');
  params.set('gsrlimit', '40');
  params.set('prop', 'imageinfo');
  params.set('iiprop', 'url|size|mime|extmetadata');
  params.set('iiurlwidth', '1400');
  params.set('iiextmetadatalanguage', 'en');
  const payload = await fetchJson(API + '?' + params.toString(), 'Commons search "' + query + '"');
  return Object.values(payload.query?.pages || {}).map(page => {
    const info = page.imageinfo?.[0];
    if (!info) return null;
    const license = licenseFor(info);
    if (!license) return null;
    if (!String(info.mime || '').startsWith('image/')) return null;
    if ((info.width || 0) < 700 || (info.height || 0) < 450) return null;
    const imageUrl = info.thumburl || info.url;
    if (!imageUrl) return null;
    return { page, info, license, imageUrl };
  }).filter(Boolean);
}

function isPhoto(candidate) {
  const info = candidate.info;
  const text = [
    candidate.page.title, readMeta(info,'ObjectName'), readMeta(info,'ImageDescription'),
    readMeta(info,'Categories'), readMeta(info,'Credit')
  ].join(' ').toLowerCase();
  return /photograph|photography|photo of|street photo|gelatin silver|albumen|platinum print|collodion|historic photo|documentary photo/.test(text);
}
function isPainting(candidate) {
  const text = [candidate.page.title, readMeta(candidate.info,'ObjectName'), readMeta(candidate.info,'ImageDescription')].join(' ').toLowerCase();
  if (isPhoto(candidate)) return false;
  return /painting|oil on|watercolou?r|tempera|gouache|canvas|fresco|portrait|landscape|still life|seascape|cityscape|harbor|village/.test(text);
}
function isScenario(candidate) {
  const text = [candidate.page.title, readMeta(candidate.info,'ObjectName'), readMeta(candidate.info,'ImageDescription')].join(' ').toLowerCase();
  return /street|market|harbor|harbour|fishing|boat|ship|farm|harvest|village|city|river|mountain|waterfall|forest|garden|workers|people|daily life|coast|bridge|rail|train|landscape|seascape/.test(text);
}
function uniqueByPage(items) {
  const seen = new Set();
  return items.filter(candidate => {
    const id = candidate.page.pageid;
    if (!id || seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}
function roundRobinBuckets(buckets, predicate, already = new Set()) {
  const result = [];
  const indices = buckets.map(() => 0);
  let advanced = true;
  while (advanced) {
    advanced = false;
    for (let i = 0; i < buckets.length; i += 1) {
      while (indices[i] < buckets[i].length) {
        const candidate = buckets[i][indices[i]++];
        const id = candidate.page.pageid;
        if (already.has(id) || !predicate(candidate)) continue;
        already.add(id);
        result.push(candidate);
        advanced = true;
        break;
      }
    }
  }
  return result;
}

async function collectBuckets(queries, kind) {
  const buckets = [];
  for (const query of queries) {
    try {
      const candidates = await searchFiles(query);
      buckets.push(uniqueByPage(candidates));
      console.log(kind + ' search "' + query + '": ' + candidates.length + ' eligible public-domain/CC0 files');
    } catch (error) {
      console.warn(kind + ' search failed for "' + query + '": ' + error.message);
      buckets.push([]);
    }
    await delay(350);
  }
  return buckets;
}

async function downloadImage(candidate) {
  const urls = [...new Set([candidate.imageUrl, candidate.info.url].filter(Boolean))];
  let lastError;
  for (const url of urls) {
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'GeneArt-Marketplace/1.0 (https://github.com/mehtab-indie-developer/GeneArt-Marketplace; public-domain image import)',
          'Referer': 'https://commons.wikimedia.org/',
          'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8'
        },
        signal: AbortSignal.timeout(30000)
      });
      if (!response.ok) {
        lastError = new Error('HTTP ' + response.status + ' from ' + new URL(url).hostname);
        continue;
      }
      const buffer = Buffer.from(await response.arrayBuffer());
      if (buffer.length < 12000) {
        lastError = new Error('Image payload is too small (' + buffer.length + ' bytes)');
        continue;
      }
      return buffer;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error('No usable image URL for ' + candidate.page.title);
}

async function importOne(candidate, kind, usedNames) {
  const info = candidate.info;
  const pageTitle = candidate.page.title.replace(/^File:/, '');
  const title = readMeta(info, 'ObjectName') || pageTitle.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
  const creator = readMeta(info, 'Artist') || readMeta(info, 'Credit') || 'Creator not identified in source metadata';
  const date = readMeta(info, 'DateTimeOriginal') || readMeta(info, 'DateTime') || 'Date not listed';
  const medium = readMeta(info, 'ImageDescription') || (kind === 'photograph' ? 'Historical photograph' : 'Painting');
  const baseName = 'commons-openaccess-' + candidate.page.pageid + '-' + slugify(title);
  if (usedNames.has(baseName)) return null;
  usedNames.add(baseName);

  const sourceUrl = info.descriptionurl || ('https://commons.wikimedia.org/wiki/' + encodeURIComponent(candidate.page.title.replace(/ /g, '_')));
  const buffer = await downloadImage(candidate);
  const metadata = await sharp(buffer).metadata();
  if (!metadata.width || !metadata.height) throw new Error('Unreadable image dimensions');
  const full = await sharp(buffer).rotate().resize({ width: 1500, height: 1500, fit: 'inside', withoutEnlargement: true }).webp({ quality: 90, effort: 6 }).toBuffer();
  const preview = await sharp(buffer).rotate().resize({ width: 720, height: 720, fit: 'inside', withoutEnlargement: true }).webp({ quality: 84, effort: 6 }).toBuffer();

  const fullName = baseName + '.webp';
  const previewName = baseName + '-preview.webp';
  await fs.writeFile(path.join(WALLPAPER_DIR, fullName), full);
  await fs.writeFile(path.join(WALLPAPER_DIR, previewName), preview);

  const subcategory = kind === 'photograph' ? 'Images' : 'Paintings';
  const creatorName = creator.length > 150 ? creator.slice(0, 150) : creator;
  const description = kind === 'photograph'
    ? 'Authentic historical scenario photograph: ' + title + '. Creator/credit: ' + creatorName + '. ' + date + '. Public-domain/CC0 file from Wikimedia Commons.'
    : 'Authentic human-created painting: ' + title + '. Artist: ' + creatorName + '. ' + date + '. Public-domain/CC0 artwork from Wikimedia Commons.';
  const item = {
    id: 'art-commons-' + candidate.page.pageid,
    name: title,
    category: 'Art',
    type: 'art',
    price: 'Free',
    subcategories: [subcategory],
    artViewerMode: 'image',
    image: 'assets/wallpapers/' + previewName,
    wallpaperOrientation: metadata.width >= metadata.height ? 'Landscape' : 'Portrait',
    wallpaperSourceUrl: sourceUrl,
    wallpaperUse: 'Desktop · tablet · mobile wallpaper',
    wallpaperFormats: ['WebP'],
    wallpaper: true,
    imageHeight: metadata.height,
    imageWidth: metadata.width,
    wallpaperSource: 'assets/wallpapers/' + fullName,
    description,
    format: (kind === 'photograph' ? 'Historical scenario photograph' : 'Public-domain painting') + ' · Full-resolution WebP',
    fileSize: 'Full WebP ' + mb(full.length) + ' · Preview ' + mb(preview.length),
    compatibility: 'Windows · macOS · Web',
    platforms: [],
    license: candidate.license.label + ' · Wikimedia Commons',
    creatorName: creatorName,
    creatorUrl: sourceUrl,
    tags: kind === 'photograph'
      ? ['historical photograph','scenario','documentary','public domain',slugify(title)]
      : ['painting','human-made artwork','museum/archive source','public domain',slugify(title)],
    featured: false,
    date: '2026-12-15',
    downloads: []
  };
  const note = [
    'GeneArt public-domain artwork import',
    'Title: ' + title,
    'Artist / photographer / credit: ' + creatorName,
    'Date: ' + date,
    'Metadata description: ' + stripHtml(medium).slice(0, 500),
    'Source page: ' + sourceUrl,
    'Image file URL: ' + (candidate.info.url || candidate.imageUrl),
    'Thumbnail URL: ' + candidate.imageUrl,
    'License name: ' + candidate.license.label,
    'License URL: ' + candidate.license.url,
    'This file was accepted only because Wikimedia Commons machine-readable metadata identified it as Public Domain or CC0; see the linked source page for full terms and attribution.'
  ].join('\n') + '\n';
  await fs.writeFile(path.join(WALLPAPER_DIR, baseName + '-SOURCE.txt'), note, 'utf8');
  return { item, id: candidate.page.pageid, title, kind, fullBytes: full.length, previewBytes: preview.length };
}

async function main() {
  await fs.mkdir(WALLPAPER_DIR, { recursive: true });
  let app = await fs.readFile(APP_FILE, 'utf8');
  const existingIds = new Set([...app.matchAll(/["']?id["']?\s*:\s*["']art-commons-(\d+)["']/g)].map(match => Number(match[1])));
  const paintBuckets = await collectBuckets(PAINT_QUERIES, 'painting');
  const sceneBuckets = await collectBuckets(SCENE_QUERIES, 'scenario');

  const seen = new Set(existingIds);
  const paintingCandidates = roundRobinBuckets(paintBuckets, candidate => !isPhoto(candidate), seen);
  const photographCandidates = roundRobinBuckets(sceneBuckets, isPhoto, seen);
  const scenePaintingCandidates = roundRobinBuckets(sceneBuckets.concat(paintBuckets), candidate => isScenario(candidate) && !isPhoto(candidate), seen);

  const paintingQueue = paintingCandidates.concat(scenePaintingCandidates.filter(isPainting));
  const sceneQueue = photographCandidates.concat(scenePaintingCandidates);
  const imported = [];
  const usedNames = new Set();
  let photoCount = 0;
  let attempts = 0;

  for (const queue of [
    { kind: 'painting', items: paintingQueue, target: TARGET_PAINTINGS },
    { kind: 'scene', items: sceneQueue, target: TARGET_SCENES }
  ]) {
    let count = 0;
    for (const candidate of queue.items) {
      if (count >= queue.target || attempts >= 180) break;
      if (existingIds.has(candidate.page.pageid)) continue;
      attempts += 1;
      try {
        const kind = queue.kind === 'painting' ? 'painting' : (isPhoto(candidate) ? 'photograph' : 'painting');
        const result = await importOne(candidate, kind, usedNames);
        if (!result) continue;
        if (queue.kind === 'scene' && kind !== 'photograph') {
          result.item.subcategories = ['Images'];
          result.item.tags = [...result.item.tags, 'scenario scene'];
          result.item.description = 'An authentic public-domain scenario painting depicting ' + result.title + '. Human-created historic artwork from Wikimedia Commons.';
          result.item.format = 'Public-domain scene painting · Full-resolution WebP';
        }
        imported.push(result);
        count += 1;
        if (kind === 'photograph') photoCount += 1;
        console.log('Imported ' + kind + ' ' + result.id + ': ' + result.title);
      } catch (error) {
        console.warn('Skipping Commons file ' + candidate.page.title + ': ' + error.message);
      }
      await delay(1000);
    }
    if (count < queue.target) throw new Error('Only imported ' + count + ' of ' + queue.target + ' requested ' + queue.kind + ' assets.');
  }

  if (imported.length !== 20) throw new Error('Expected 20 assets; imported ' + imported.length);
  const anchorIndex = app.indexOf('id: "art-gothic-space-garden"');
  if (anchorIndex === -1) throw new Error('Could not find the Art catalogue insertion anchor.');
  const insertAt = app.lastIndexOf('  {', anchorIndex);
  const entries = imported.map(entry => '  ' + JSON.stringify(entry.item, null, 2).replace(/\n/g, '\n  ')).join(',\n') + ',\n';
  app = app.slice(0, insertAt) + entries + app.slice(insertAt);
  await fs.writeFile(APP_FILE, app, 'utf8');

  let html = await fs.readFile(INDEX_FILE, 'utf8');
  if (!/app\.js\?[^"']+/.test(html)) throw new Error('Could not locate app.js cache key in index.html.');
  html = html.replace(/app\.js\?[^"']+/, 'app.js?geneart-public-domain-art-commons-20261215-02');
  await fs.writeFile(INDEX_FILE, html, 'utf8');

  console.log('Imported 20 real public-domain/CC0 artworks and scenario images.');
  console.log('Authentic historical photographs: ' + photoCount + '; remaining scene entries are real paintings.');
  console.log('IDs: ' + imported.map(entry => entry.item.id).join(', '));
}
main().catch(error => { console.error(error.stack || error.message || error); process.exitCode = 1; });
