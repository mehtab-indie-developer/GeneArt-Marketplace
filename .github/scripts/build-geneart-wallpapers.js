// GeneArt workflow source: builds actual hosted wallpaper images and validates each WebP output.
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const sharp = require(path.join(process.env.RUNNER_TEMP, 'geneart-wallpaper-tools', 'node_modules', 'sharp'));

const root = 'GeneArt-Features-Button-Update';
const artDir = path.join(root, 'assets', 'arts');
const outDir = path.join(root, 'assets', 'wallpapers');
const appPath = path.join(root, 'app.js');
const headers = {
  'User-Agent': 'GeneArt Marketplace Wallpaper Importer/1.0',
  'Accept': 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8'
};

const targets = [
  {id:'art-gothic-space-garden',slug:'gothic-space-garden',category:'Images',local:'Gothic Space Garden Conservatory.webp',creator:'ZGene Network Studio',source:'GeneArt original artwork',license:'ZGene Network Studio — usage terms to be published'},
  {id:'art-haunted-memories-amid-ruins',slug:'haunted-memories-amid-ruins',category:'Images',local:'Haunted Memories Amid Ruins.webp',creator:'ZGene Network Studio',source:'GeneArt original artwork',license:'ZGene Network Studio — usage terms to be published'},
  {id:'art-ethereal-blue-moon-serenade',slug:'ethereal-blue-moon-serenade',category:'Images',local:'Ethereal Blue Moon Serenade.webp',creator:'ZGene Network Studio',source:'GeneArt original artwork',license:'ZGene Network Studio — usage terms to be published'},
  {id:'art-stormbound-gaze-at-sunset',slug:'stormbound-gaze-at-sunset',category:'Images',local:'Stormbound Gaze at Sunset.webp',creator:'ZGene Network Studio',source:'GeneArt original artwork',license:'ZGene Network Studio — usage terms to be published'},
  {id:'art-bloodstained-warrior-at-sunset',slug:'bloodstained-warrior-at-sunset',category:'Images',local:'Bloodstained Warrior at Sunset.webp',creator:'ZGene Network Studio',source:'GeneArt original artwork',license:'ZGene Network Studio — usage terms to be published'},
  {id:'art-allegory-life-death',slug:'allegory-life-death',category:'Paintings',local:'Allegory of Life and Death.webp',creator:'ZGene Network Studio',source:'GeneArt original artwork',license:'ZGene Network Studio — usage terms to be published'},

  {id:'art-met-great-wave',slug:'met-great-wave',category:'Images',local:'met-great-wave.jpg',creator:'Katsushika Hokusai',source:'https://www.metmuseum.org/art/collection/search/45434',license:'CC0 1.0 Public Domain · The Metropolitan Museum of Art Open Access'},
  {id:'art-met-van-gogh-self-portrait',slug:'met-van-gogh-self-portrait',category:'Images',local:'met-van-gogh-self-portrait.jpg',creator:'Vincent van Gogh',source:'https://www.metmuseum.org/art/collection/search/436532',license:'CC0 1.0 Public Domain · The Metropolitan Museum of Art Open Access'},
  {id:'art-met-wheat-field-cypresses',slug:'met-wheat-field-with-cypresses',category:'Paintings',local:'met-wheat-field-with-cypresses.jpg',creator:'Vincent van Gogh',source:'https://www.metmuseum.org/art/collection/search/436535',license:'CC0 1.0 Public Domain · The Metropolitan Museum of Art Open Access'},
  {id:'art-met-harvesters',slug:'met-the-harvesters',category:'Paintings',local:'met-the-harvesters.jpg',creator:'Pieter Bruegel the Elder',source:'https://www.metmuseum.org/art/collection/search/435809',license:'CC0 1.0 Public Domain · The Metropolitan Museum of Art Open Access'},

  {id:'art-unsplash-desert-dune',slug:'unsplash-desert-dune',category:'Images',url:'https://images.unsplash.com/photo-1685625764210-1a1e764768f6?fit=max&fm=jpg&w=3840&q=90',creator:'Liu Guangxi · Unsplash',source:'https://unsplash.com/pt-br/fotografias/uma-grande-duna-de-areia-no-meio-de-um-deserto-OSfQ7JI1Ppc',license:'Unsplash License — free use under Unsplash terms'},
  {id:'art-unsplash-tokyo-night',slug:'unsplash-tokyo-night',category:'Images',url:'https://images.unsplash.com/photo-1575669103814-1df2dab97b79?fit=max&fm=jpg&w=3840&q=90',creator:'Elton Sa · Unsplash',source:'https://unsplash.com/photos/photography-of-high-rise-buildings-during-nighttime-tawcVvhXDjE',license:'Unsplash License — free use under Unsplash terms'},
  {id:'art-unsplash-modern-facade',slug:'unsplash-modern-facade',category:'Images',url:'https://images.unsplash.com/photo-1589129501980-a75325145256?fit=max&fm=jpg&w=3840&q=90',creator:'Arno Senoner · Unsplash',source:'https://unsplash.com/photos/modern-building-facade-with-curved-balconies-and-windows-CfjrI8mpefk',license:'Unsplash License — free use under Unsplash terms'},

  {id:'art-met-card-players',slug:'met-card-players',category:'Paintings',metObjectId:435868,url:'https://images.metmuseum.org/CRDImages/ep/web-large/DP231550.jpg',creator:'Paul Cézanne · The Metropolitan Museum of Art',source:'https://www.metmuseum.org/art/collection/search/435868',license:'CC0 1.0 Universal — The Metropolitan Museum of Art Open Access'},
  {id:'art-met-dance-class',slug:'met-dance-class',category:'Paintings',metObjectId:438817,url:'https://images.metmuseum.org/CRDImages/ep/web-large/DP-20101-001.jpg',creator:'Edgar Degas · The Metropolitan Museum of Art',source:'https://www.metmuseum.org/art/collection/search/438817',license:'CC0 1.0 Universal — The Metropolitan Museum of Art Open Access'},
  {id:'art-met-gulf-stream',slug:'met-gulf-stream',category:'Paintings',metObjectId:11122,url:'https://images.metmuseum.org/CRDImages/ad/web-large/DP-20821-001.jpg',creator:'Winslow Homer · The Metropolitan Museum of Art',source:'https://www.metmuseum.org/art/collection/search/11122',license:'CC0 1.0 Universal — The Metropolitan Museum of Art Open Access'},
  {id:'art-met-dead-christ-with-angels',slug:'met-dead-christ-with-angels',category:'Paintings',metObjectId:436950,url:'https://images.metmuseum.org/CRDImages/ep/web-large/DP-17679-001.jpg',creator:'Édouard Manet · The Metropolitan Museum of Art',source:'https://www.metmuseum.org/art/collection/search/436950',license:'CC0 1.0 Universal — The Metropolitan Museum of Art Open Access'},
  {id:'art-met-mont-sainte-victoire',slug:'met-mont-sainte-victoire',category:'Paintings',metObjectId:435877,url:'https://images.metmuseum.org/CRDImages/ep/web-large/DP-20099-001.jpg',creator:'Paul Cézanne · The Metropolitan Museum of Art',source:'https://www.metmuseum.org/art/collection/search/435877',license:'CC0 1.0 Universal — The Metropolitan Museum of Art Open Access'},
  {id:'art-met-madame-georges-charpentier',slug:'met-madame-georges-charpentier',category:'Paintings',metObjectId:438815,url:'https://images.metmuseum.org/CRDImages/ep/web-large/DP-35674-001.jpg',creator:'Auguste Renoir · The Metropolitan Museum of Art',source:'https://www.metmuseum.org/art/collection/search/438815',license:'CC0 1.0 Universal — The Metropolitan Museum of Art Open Access'},
  {id:'art-met-cypresses',slug:'met-cypresses',category:'Paintings',metObjectId:437980,url:'https://images.metmuseum.org/CRDImages/ep/web-large/DP130999.jpg',creator:'Vincent van Gogh · The Metropolitan Museum of Art',source:'https://www.metmuseum.org/art/collection/search/437980',license:'CC0 1.0 Universal — The Metropolitan Museum of Art Open Access'}
];

function locateObject(source, id) {
  const markers = ["id: '" + id + "'", 'id: "' + id + '"', '"id": "' + id + '"'];
  let at = -1;
  for (const marker of markers) {
    at = source.indexOf(marker);
    if (at >= 0) break;
  }
  if (at < 0) throw new Error('Missing art asset in app.js: ' + id);
  const start = source.lastIndexOf('{', at);
  let depth = 0, quote = null, escaped = false, lineComment = false, blockComment = false;
  for (let i = start; i < source.length; i++) {
    const c = source[i], next = source[i + 1];
    if (lineComment) { if (c === '\n') lineComment = false; continue; }
    if (blockComment) { if (c === '*' && next === '/') { blockComment = false; i++; } continue; }
    if (quote) {
      if (escaped) { escaped = false; continue; }
      if (c === '\\') { escaped = true; continue; }
      if (c === quote) quote = null;
      continue;
    }
    if (c === '/' && next === '/') { lineComment = true; i++; continue; }
    if (c === '/' && next === '*') { blockComment = true; i++; continue; }
    if (c === "'" || c === '"') { quote = c; continue; }
    if (c === '{') depth++;
    if (c === '}' && --depth === 0) return { start, end: i + 1 };
  }
  throw new Error('Unclosed asset object: ' + id);
}

function setProperty(block, key, value) {
  const keyName = '(?:' + key + '|' + '"' + key + '"' + '|' + "'" + key + "'" + ')';
  const pattern = new RegExp('^(\\s*)' + keyName + '\\s*:\\s*[^\\n]*$', 'm');
  const serialized = JSON.stringify(value);
  if (pattern.test(block)) return block.replace(pattern, '$1' + key + ': ' + serialized + ',');
  const imageLine = /^(\s*)(?:image|"image"|'image')\s*:\s*[^\n]*$/m;
  if (!imageLine.test(block)) throw new Error('Cannot insert ' + key + ' into art asset.');
  return block.replace(imageLine, function(line, indent) {
    return line + '\n' + indent + key + ': ' + serialized + ',';
  });
}

async function readSource(item) {
  if (item.local) {
    const file = path.join(artDir, item.local);
    if (!fs.existsSync(file)) throw new Error('Missing existing artwork: ' + file);
    return fs.readFileSync(file);
  }
  if (item.metObjectId) {
    const apiUrl = 'https://collectionapi.metmuseum.org/public/collection/v1/objects/' + item.metObjectId;
    const apiResponse = await fetch(apiUrl, { headers });
    if (!apiResponse.ok) throw new Error('Met API request failed (' + apiResponse.status + '): ' + apiUrl);
    const museumRecord = await apiResponse.json();
    if (museumRecord.isPublicDomain !== true || !museumRecord.primaryImage) {
      throw new Error('Met public-domain / original-image validation failed for object ' + item.metObjectId);
    }
    item.url = museumRecord.primaryImage;
  }
  const response = await fetch(item.url, { headers, redirect: 'follow' });
  if (!response.ok) throw new Error('Source download failed (' + response.status + '): ' + item.url);
  const buffer = Buffer.from(await response.arrayBuffer());
  if (buffer.length < 12000) throw new Error('Source image is too small: ' + item.url);
  return buffer;
}

function mb(bytes) { return (bytes / 1048576).toFixed(2) + ' MB'; }
function kb(bytes) { return Math.round(bytes / 1024) + ' KB'; }

async function main() {
  const images = targets.filter(item => item.category === 'Images').length;
  const paintings = targets.filter(item => item.category === 'Paintings').length;
  if (targets.length !== 20 || images !== 10 || paintings !== 10) {
    throw new Error('Catalogue must contain 10 Images and 10 Paintings.');
  }

  fs.mkdirSync(outDir, { recursive: true });
  let app = fs.readFileSync(appPath, 'utf8');
  const catalogue = [];

  for (const item of targets) {
    const original = await readSource(item);
    const sourceMeta = await sharp(original).metadata();
    if (!sourceMeta.format || !sourceMeta.width || !sourceMeta.height ||
        sourceMeta.width < 320 || sourceMeta.height < 320) {
      throw new Error('Invalid source image for ' + item.id + ': ' + JSON.stringify(sourceMeta));
    }

    const fullPath = path.join(outDir, item.slug + '.webp');
    const previewPath = path.join(outDir, item.slug + '-preview.webp');
    const fullInfo = await sharp(original).rotate()
      .resize({ width: 3840, height: 3840, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 91, effort: 6, smartSubsample: true })
      .toFile(fullPath);
    const previewInfo = await sharp(original).rotate()
      .resize({ width: 1440, height: 1440, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 76, effort: 6, smartSubsample: true })
      .toFile(previewPath);

    const bytes = fs.readFileSync(fullPath);
    if (bytes.subarray(0, 4).toString('ascii') !== 'RIFF' ||
        bytes.subarray(8, 12).toString('ascii') !== 'WEBP') {
      throw new Error('WebP output verification failed: ' + fullPath);
    }

    const previewUrl = 'assets/wallpapers/' + item.slug + '-preview.webp';
    const fullUrl = 'assets/wallpapers/' + item.slug + '.webp';
    const resolution = fullInfo.width + ' × ' + fullInfo.height;
    const sizeText = 'Full WebP ' + mb(fullInfo.size) + ' · Preview ' + kb(previewInfo.size);
    const useText = 'Desktop · tablet · mobile wallpaper';

    const object = locateObject(app, item.id);
    let block = app.slice(object.start, object.end);
    block = setProperty(block, 'image', previewUrl);
    block = setProperty(block, 'wallpaperSource', fullUrl);
    block = setProperty(block, 'imageWidth', fullInfo.width);
    block = setProperty(block, 'imageHeight', fullInfo.height);
    block = setProperty(block, 'wallpaper', true);
    block = setProperty(block, 'wallpaperFormats', ['PNG', 'JPG', 'WebP']);
    block = setProperty(block, 'wallpaperUse', useText);
    block = setProperty(block, 'wallpaperSourceUrl', item.source);
    block = setProperty(block, 'wallpaperOrientation', fullInfo.width > fullInfo.height ? 'Landscape' : (fullInfo.height > fullInfo.width ? 'Portrait' : 'Square'));
    block = setProperty(block, 'format', 'Wallpaper · full-resolution WebP · PNG / JPG / WebP downloads');
    block = setProperty(block, 'fileSize', sizeText);
    app = app.slice(0, object.start) + block + app.slice(object.end);

    catalogue.push({
      id: item.id,
      category: item.category,
      creator: item.creator,
      source: item.source,
      license: item.license,
      width: fullInfo.width,
      height: fullInfo.height,
      orientation: fullInfo.width > fullInfo.height ? 'Landscape' : (fullInfo.height > fullInfo.width ? 'Portrait' : 'Square'),
      wallpaperWebP: fullUrl,
      previewWebP: previewUrl,
      wallpaperBytes: fullInfo.size,
      previewBytes: previewInfo.size,
      downloadFormats: ['PNG', 'JPG', 'WebP'],
      note: 'PNG and JPG are generated in-browser from this full-resolution local WebP master to avoid storing duplicate binaries.'
    });

    console.log(item.id + ' | ' + resolution + ' | ' + mb(fullInfo.size) + ' full WebP | ' + kb(previewInfo.size) + ' preview');
  }

  fs.writeFileSync(appPath, app);
  fs.writeFileSync(path.join(outDir, 'wallpaper-catalogue.json'), JSON.stringify(catalogue, null, 2) + '\n');

  const oldDownload = "'<div class=\"ga-art-download-title\">DOWNLOAD THIS ARTWORK</div><div class=\"ga-art-download-grid\"><button type=\"button\" class=\"ga-art-download-png\" data-art-download=\"png\">↓ DOWNLOAD PNG</button><button type=\"button\" class=\"ga-art-convert-button\" data-art-convert>CONVERT OTHER FORMATS ↗</button></div><p class=\"ga-art-download-note\">Download a PNG directly, or open this artwork in ConvertHub with the file already loaded to choose JPG, WebP and other supported formats.</p>'";
  const newDownload = "(asset.wallpaperSource?'<div class=\"ga-art-download-title\">DOWNLOAD FULL-RES WALLPAPER</div><div class=\"ga-art-download-grid\"><button type=\"button\" class=\"ga-art-download-png\" data-art-download=\"png\">↓ PNG</button><button type=\"button\" class=\"ga-art-download-png\" data-art-download=\"jpg\">↓ JPG</button><button type=\"button\" class=\"ga-art-download-png\" data-art-download=\"webp\">↓ WEBP</button></div><p class=\"ga-art-download-note\">Full-resolution wallpaper. PNG for lossless quality, JPG for broad compatibility, or WebP for a smaller file. Suitable for desktop, tablet and mobile backgrounds.</p>':'<div class=\"ga-art-download-title\">DOWNLOAD THIS ARTWORK</div><div class=\"ga-art-download-grid\"><button type=\"button\" class=\"ga-art-download-png\" data-art-download=\"png\">↓ DOWNLOAD PNG</button><button type=\"button\" class=\"ga-art-convert-button\" data-art-convert>CONVERT OTHER FORMATS ↗</button></div><p class=\"ga-art-download-note\">Download a PNG directly, or open this artwork in ConvertHub with the file already loaded to choose JPG, WebP and other supported formats.</p>')";
  if (!app.includes(oldDownload)) throw new Error('Cannot locate current artwork download buttons.');
  app = app.replace(oldDownload, newDownload);

  const oldSpecs = "'<div><small>LICENSE</small><strong data-art-license>'+escapeHTML(asset.license||'GeneArt Network Studio')+'</strong></div></div>'+";
  const newSpecs = "'<div><small>FILE SIZE</small><strong data-art-file-size>'+escapeHTML(asset.fileSize||'Not supplied')+'</strong></div><div><small>USAGE</small><strong data-art-wallpaper-use>'+escapeHTML(asset.wallpaperUse||'Artwork preview')+'</strong></div><div><small>LICENSE</small><strong data-art-license>'+escapeHTML(asset.license||'GeneArt Network Studio')+'</strong></div></div>'+";
  if (!app.includes(oldSpecs)) throw new Error('Cannot locate art licensing details.');
  app = app.replace(oldSpecs, newSpecs);

  const oldFormat = "format.textContent=current.hdrDownloads?'WebP 360° panorama · original 1K / 2K HDR ZIP':'WebP · PNG export · ConvertHub';";
  const newFormat = "format.textContent=current.hdrDownloads?'WebP 360° panorama · original 1K / 2K HDR ZIP':(current.wallpaperSource?'Full-resolution wallpaper · PNG / JPG / WebP':'WebP · PNG export · ConvertHub');";
  if (!app.includes(oldFormat)) throw new Error('Cannot locate art format label.');
  app = app.replace(oldFormat, newFormat);

  const oldLicense = "if(license)license.textContent=current.license||'GeneArt Network Studio';";
  const newLicense = "if(license)license.textContent=current.license||'GeneArt Network Studio';const fileSize=root.querySelector('[data-art-file-size]');if(fileSize)fileSize.textContent=current.fileSize||'Not supplied';const wallpaperUse=root.querySelector('[data-art-wallpaper-use]');if(wallpaperUse)wallpaperUse.textContent=current.wallpaperUse||'Artwork preview';";
  if (!app.includes(oldLicense)) throw new Error('Cannot locate art detail metadata update.');
  app = app.replace(oldLicense, newLicense);

  const oldImageLoader = "const img=new Image();img.crossOrigin='anonymous';img.src=current.panoramaImage||current.image;await img.decode();";
  const newImageLoader = "const img=new Image();img.crossOrigin='anonymous';img.src=geneArtResolveAssetUrl(current.wallpaperSource||current.panoramaImage||current.image);await img.decode();";
  if (!app.includes(oldImageLoader)) throw new Error('Cannot locate artwork download image loader.');
  app = app.replace(oldImageLoader, newImageLoader);

  fs.writeFileSync(appPath, app);

  const indexPath = path.join(root, 'index.html');
  let html = fs.readFileSync(indexPath, 'utf8');
  const version = 'app.js?geneart-wallpapers-webp-fullres-20261213-01';
  html = html.replace(/app\.js\?[^"'\s]+/, version);
  if (!html.includes(version)) throw new Error('Could not change the app.js cache URL.');
  fs.writeFileSync(indexPath, html);

  console.log('Published 20 real images: 10 Images + 10 Paintings, each with a local preview and full-size WebP master.');
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
