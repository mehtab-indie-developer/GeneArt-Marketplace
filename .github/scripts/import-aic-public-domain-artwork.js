'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

const APP_ROOT = path.join(process.cwd(), 'GeneArt-Features-Button-Update');
const WALLPAPER_DIR = path.join(APP_ROOT, 'assets', 'wallpapers');
const APP_FILE = path.join(APP_ROOT, 'app.js');
const INDEX_FILE = path.join(APP_ROOT, 'index.html');
const API = 'https://api.artic.edu/api/v1';
const TARGET_PAINTINGS = 12;
const TARGET_SCENES = 8;
const FIELDS = ['id','title','image_id','artist_title','artist_display','date_display','medium_display','classification_title','department_title','is_public_domain','web_url','thumbnail'].join(',');
const PAINT_QUERIES = ['landscape painting','seascape painting','still life painting','flower painting','cityscape painting','harbor painting','village painting','harvest painting','garden painting','portrait painting','river painting','mountain painting','animal painting','farm painting','waterfall painting','coast painting'];
const SCENE_QUERIES = ['street scene','market scene','fishing scene','harbor scene','city street','people working','farm workers','boats on river','village life','travel scene','photograph street','photograph market','photograph harbor','photograph landscape','daily life photograph','architecture photograph'];
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const stripHtml = value => String(value || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const slugify = value => String(value || 'artwork').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 44) || 'artwork';
const mb = bytes => (bytes / (1024 * 1024)).toFixed(2) + ' MB';

async function fetchJson(url, label) {
  let lastError;
  for (let attempt = 0; attempt < 6; attempt += 1) {
    try {
      const response = await fetch(url, { headers: { 'User-Agent': 'GeneArt-Marketplace/1.0 (public-domain artwork importer)', 'Accept': 'application/json' } });
      if (response.ok) return await response.json();
      const body = await response.text();
      lastError = new Error(label + ' returned HTTP ' + response.status + ': ' + body.slice(0, 220));
      if (![408,429,500,502,503,504].includes(response.status)) break;
    } catch (error) { lastError = error; }
    await delay(700 * (attempt + 1));
  }
  throw lastError || new Error('Failed to fetch ' + label);
}

async function search(query) {
  const params = new URLSearchParams();
  params.set('q', query);
  params.set('query[term][is_public_domain]', 'true');
  params.set('limit', '100');
  params.set('fields', FIELDS);
  const payload = await fetchJson(API + '/artworks/search?' + params.toString(), 'AIC search "' + query + '"');
  return Array.isArray(payload.data) ? payload.data : [];
}

function isPhoto(item) {
  const text = [item.medium_display,item.classification_title,item.department_title].join(' ').toLowerCase();
  return /photograph|photography|gelatin silver|albumen|platinum print|collodion|chromogenic|cyanotype|silver print/.test(text);
}
function isPainting(item) {
  const text = [item.medium_display,item.classification_title,item.department_title].join(' ').toLowerCase();
  if (isPhoto(item)) return false;
  return /oil|watercolou?r|tempera|gouache|acrylic|pastel|canvas|painting|painted|egg tempera/.test(text);
}
function isScenario(item) {
  const text = [item.title,item.medium_display,item.classification_title,item.department_title].join(' ').toLowerCase();
  return /street|market|harbor|harbour|fishing|boat|ship|farm|harvest|village|city|river|mountain|waterfall|forest|garden|workers|people|daily life|coast|bridge|rail|train|landscape|seascape/.test(text);
}
function uniqueById(items) {
  const seen = new Set();
  return items.filter(item => {
    if (!item || !item.id || !item.image_id || item.is_public_domain !== true || seen.has(item.id)) return false;
    seen.add(item.id);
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
        const item = buckets[i][indices[i]++];
        if (already.has(item.id) || !predicate(item)) continue;
        already.add(item.id);
        result.push(item);
        advanced = true;
        break;
      }
    }
  }
  return result;
}
async function collectBuckets(queries, type) {
  const buckets = [];
  for (const query of queries) {
    try {
      const items = await search(query);
      buckets.push(uniqueById(items));
      console.log(type + ' search "' + query + '": ' + items.length + ' returned');
    } catch (error) {
      console.warn(type + ' search failed for "' + query + '": ' + error.message);
      buckets.push([]);
    }
  }
  return buckets;
}

async function downloadArtwork(item, kind, usedNames) {
  const artist = stripHtml(item.artist_title || item.artist_display || 'Unknown historical artist');
  const title = stripHtml(item.title || 'Untitled artwork');
  const baseName = 'aic-openaccess-' + item.id + '-' + slugify(title);
  if (usedNames.has(baseName)) return null;
  usedNames.add(baseName);
  const sourceUrl = item.web_url || ('https://www.artic.edu/artworks/' + item.id);
  const imageUrl = 'https://www.artic.edu/iiif/2/' + encodeURIComponent(item.image_id) + '/full/1200,/0/default.jpg';
  const response = await fetch(imageUrl, { headers: { 'User-Agent': 'GeneArt-Marketplace/1.0 (public-domain artwork importer)', 'Accept': 'image/jpeg,image/*;q=0.9' } });
  if (!response.ok) throw new Error('Image download HTTP ' + response.status + ' for AIC object ' + item.id);
  const input = Buffer.from(await response.arrayBuffer());
  if (input.length < 12000) throw new Error('Image payload too small for AIC object ' + item.id);
  const metadata = await sharp(input).metadata();
  if (!metadata.width || !metadata.height || metadata.width < 500 || metadata.height < 400) throw new Error('Image dimensions too small for AIC object ' + item.id);
  const full = await sharp(input).rotate().resize({ width: 1500, height: 1500, fit: 'inside', withoutEnlargement: true }).webp({ quality: 90, effort: 6 }).toBuffer();
  const preview = await sharp(input).rotate().resize({ width: 720, height: 720, fit: 'inside', withoutEnlargement: true }).webp({ quality: 84, effort: 6 }).toBuffer();
  const fullName = baseName + '.webp';
  const previewName = baseName + '-preview.webp';
  await fs.writeFile(path.join(WALLPAPER_DIR, fullName), full);
  await fs.writeFile(path.join(WALLPAPER_DIR, previewName), preview);
  const medium = stripHtml(item.medium_display || (kind === 'photograph' ? 'Photograph' : 'Painting'));
  const date = stripHtml(item.date_display || 'Date not listed');
  const category = kind === 'photograph' ? 'Images' : 'Paintings';
  const description = kind === 'photograph'
    ? 'A real historical photograph depicting ' + title + '. Photographer: ' + artist + '. ' + date + '. Public-domain source image from the Art Institute of Chicago Open Access collection.'
    : 'An authentic, human-created museum painting: ' + title + ' by ' + artist + '. ' + date + '. ' + medium + '. Public-domain source image from the Art Institute of Chicago Open Access collection.';
  const catalogItem = {
    id: 'art-aic-' + item.id,
    name: title,
    category: 'Art',
    type: 'art',
    price: 'Free',
    subcategories: [category],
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
    format: 'Public-domain ' + (kind === 'photograph' ? 'photograph' : 'museum painting') + ' · Full-resolution WebP',
    fileSize: 'Full WebP ' + mb(full.length) + ' · Preview ' + mb(preview.length),
    compatibility: 'Windows · macOS · Web',
    platforms: [],
    license: 'CC0 1.0 · Art Institute of Chicago Open Access',
    creatorName: artist,
    creatorUrl: sourceUrl,
    tags: kind === 'photograph'
      ? ['historical photograph','scenario','documentary','public domain',slugify(title)]
      : ['painting','human-made artwork','museum collection','public domain',slugify(title)],
    featured: false,
    date: '2026-12-15',
    downloads: []
  };
  const sourceNote = [
    'GeneArt public-domain art import',
    'Title: ' + title,
    'Artist / photographer: ' + artist,
    'Date: ' + date,
    'Medium: ' + medium,
    'Collection: Art Institute of Chicago',
    'Object page: ' + sourceUrl,
    'Image URL: ' + imageUrl,
    'License: CC0 1.0. This image was selected only because the API marks is_public_domain=true.',
    'Image files stored locally in this GeneArt repository as optimized WebP.'
  ].join('\n') + '\n';
  await fs.writeFile(path.join(WALLPAPER_DIR, baseName + '-SOURCE.txt'), sourceNote, 'utf8');
  return { item: catalogItem, baseName, fullBytes: full.length, previewBytes: preview.length, kind, id: item.id, title };
}

async function main() {
  await fs.mkdir(WALLPAPER_DIR, { recursive: true });
  let app = await fs.readFile(APP_FILE, 'utf8');
  const existingIds = new Set([...app.matchAll(/["']?id["']?\s*:\s*["']art-aic-(\d+)["']/g)].map(match => Number(match[1])));
  const paintBuckets = await collectBuckets(PAINT_QUERIES, 'painting');
  const sceneBuckets = await collectBuckets(SCENE_QUERIES, 'scene');
  const seen = new Set(existingIds);
  const paintCandidates = roundRobinBuckets(paintBuckets, isPainting, seen);
  const sceneCandidates = roundRobinBuckets(sceneBuckets, isPhoto, seen);
  const sceneFallbacks = roundRobinBuckets(sceneBuckets.concat(paintBuckets), item => isScenario(item) && !isPhoto(item), seen);
  const paintQueue = paintCandidates.concat(sceneFallbacks.filter(isPainting));
  const sceneQueue = sceneCandidates.concat(sceneFallbacks.filter(item => !isPainting(item))).concat(paintCandidates.filter(item => isScenario(item) && !isPhoto(item)));
  const imported = [];
  const usedNames = new Set();
  let paintCount = 0;
  let photoCount = 0;
  let attempts = 0;

  const queues = [
    { kind: 'painting', items: paintQueue, target: TARGET_PAINTINGS },
    { kind: 'scene', items: sceneQueue, target: TARGET_SCENES }
  ];
  for (const queue of queues) {
    let count = 0;
    for (const item of queue.items) {
      if (count >= queue.target || attempts >= 180) break;
      if (existingIds.has(item.id)) continue;
      attempts += 1;
      try {
        const kind = queue.kind === 'painting' ? 'painting' : (isPhoto(item) ? 'photograph' : 'painting');
        const downloaded = await downloadArtwork(item, kind, usedNames);
        if (!downloaded) continue;
        if (queue.kind === 'scene' && kind !== 'photograph') {
          downloaded.item.subcategories = ['Images'];
          downloaded.item.tags = [...downloaded.item.tags, 'scenario scene'];
          downloaded.item.description = 'A real, human-created scene artwork depicting ' + downloaded.title + '. Public-domain work from the Art Institute of Chicago Open Access collection.';
          downloaded.item.format = 'Public-domain scenario artwork · Full-resolution WebP';
        }
        imported.push(downloaded);
        count += 1;
        if (kind === 'painting') paintCount += 1;
        else photoCount += 1;
        console.log('Imported ' + kind + ' ' + downloaded.id + ': ' + downloaded.title);
      } catch (error) {
        console.warn('Skipping AIC object ' + item.id + ': ' + error.message);
      }
      await delay(1000);
    }
    if (count < queue.target) {
      throw new Error('Only imported ' + count + ' of ' + queue.target + ' requested ' + queue.kind + ' assets. Refine candidate queries and rerun.');
    }
  }
  if (imported.length !== TARGET_PAINTINGS + TARGET_SCENES) throw new Error('Expected 20 assets, imported ' + imported.length);
  const anchorIndex = app.indexOf('id: "art-gothic-space-garden"');
  if (anchorIndex === -1) throw new Error('Could not find the Art catalogue insertion anchor.');
  const insertAt = app.lastIndexOf('  {', anchorIndex);
  const catalogText = imported.map(entry => '  ' + JSON.stringify(entry.item, null, 2).replace(/\n/g, '\n  ')).join(',\n') + ',\n';
  app = app.slice(0, insertAt) + catalogText + app.slice(insertAt);
  await fs.writeFile(APP_FILE, app, 'utf8');
  let html = await fs.readFile(INDEX_FILE, 'utf8');
  if (!/app\.js\?[^"']+/.test(html)) throw new Error('Could not locate app.js cache key in index.html.');
  html = html.replace(/app\.js\?[^"']+/, 'app.js?geneart-public-domain-art-20261215-01');
  await fs.writeFile(INDEX_FILE, html, 'utf8');
  console.log('Imported ' + imported.length + ' CC0 public-domain museum images.');
  console.log('Painting records: ' + paintCount + '; real historical photographs: ' + photoCount + '.');
  console.log('IDs: ' + imported.map(entry => entry.id).join(', '));
}
main().catch(error => { console.error(error.stack || error.message || error); process.exitCode = 1; });
