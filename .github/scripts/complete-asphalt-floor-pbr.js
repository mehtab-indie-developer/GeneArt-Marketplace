'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const sharp = require(path.join(process.env.RUNNER_TEMP, 'geneart-asphalt-tools', 'node_modules', 'sharp'));

const ROOT = 'GeneArt-Features-Button-Update';
const ASSET_DIR = path.join(ROOT, 'assets', 'asphalt_floor');
const APP_PATH = path.join(ROOT, 'app.js');
const HTML_PATH = path.join(ROOT, 'index.html');
const API = 'https://api.polyhaven.com';
const SOURCE_URL = 'https://polyhaven.com/a/asphalt_floor';
const MAX_ZIP_BYTES = 24 * 1024 * 1024;
const HEADERS = { 'User-Agent': 'GeneArtMarketplace/1.0 (Powered by Poly Haven)' };

const MAPS = [
  { key: 'base', aliases: ['diffuse', 'diff'], suffix: 'diff' },
  { key: 'normal', aliases: ['nor_gl', 'normal_gl', 'normal'], suffix: 'nor_gl' },
  { key: 'roughness', aliases: ['rough', 'roughness'], suffix: 'rough' },
  { key: 'arm', aliases: ['arm'], suffix: 'arm' },
  { key: 'ao', aliases: ['ao', 'ambient_occlusion'], suffix: 'ao' },
  { key: 'height', aliases: ['displacement', 'disp', 'height'], suffix: 'disp' }
];

async function getJson(url) {
  const response = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error('Poly Haven API HTTP ' + response.status + ': ' + url);
  return response.json();
}

function findSourceFile(fileInfo, aliases, resolution) {
  const mapKey = Object.keys(fileInfo || {}).find(key => aliases.includes(key.toLowerCase()));
  if (!mapKey) return null;
  const byResolution = fileInfo[mapKey] || {};
  const resolutionKey = Object.keys(byResolution).find(key => key.toLowerCase() === resolution);
  if (!resolutionKey) return null;
  const formats = byResolution[resolutionKey] || {};
  const formatKey = Object.keys(formats).find(key => key.toLowerCase() === 'jpg') ||
    Object.keys(formats).find(key => key.toLowerCase() === 'png');
  if (!formatKey) return null;
  const item = formats[formatKey];
  const url = typeof item === 'string' ? item : item && item.url;
  if (!url) return null;
  return { url, extension: formatKey.toLowerCase() === 'jpeg' ? 'jpg' : formatKey.toLowerCase() };
}

async function getBuffer(url) {
  const response = await fetch(url, {
    headers: HEADERS, redirect: 'follow', signal: AbortSignal.timeout(60000)
  });
  if (!response.ok) throw new Error('Poly Haven map download HTTP ' + response.status + ': ' + url);
  const buffer = Buffer.from(await response.arrayBuffer());
  if (buffer.length < 1000) throw new Error('Downloaded map is unexpectedly small: ' + url);
  return buffer;
}

async function main() {
  fs.mkdirSync(ASSET_DIR, { recursive: true });

  const fileInfo = await getJson(API + '/files/asphalt_floor');
  const meta = await getJson(API + '/info/asphalt_floor');

  const downloaded = {};
  for (const resolution of ['1k', '2k']) {
    downloaded[resolution] = {};
    for (const map of MAPS) {
      const source = findSourceFile(fileInfo, map.aliases, resolution);
      if (!source) throw new Error('Official Asphalt Floor source missing ' + map.key + ' at ' + resolution);
      downloaded[resolution][map.key] = {
        ...source,
        buffer: await getBuffer(source.url)
      };
    }
  }

  // Add only the two missing standalone map previews; preserve existing files.
  const newPreviewMaps = [
    { key: 'normal', suffix: 'nor_gl' },
    { key: 'roughness', suffix: 'rough' }
  ];
  for (const map of newPreviewMaps) {
    const destination = path.join(ASSET_DIR, 'asphalt_floor_' + map.suffix + '_1k.webp');
    await sharp(downloaded['1k'][map.key].buffer)
      .resize(1024, 1024, { fit: 'inside', withoutEnlargement: true })
      .webp({ lossless: true, effort: 6 })
      .toFile(destination);
  }

  // Replace the old incomplete Drive downloads with complete local 1K/2K PBR ZIPs.
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'geneart-asphalt-floor-'));
  const authors = Object.keys(meta.authors || {});
  const author = authors.length ? authors.join(' & ') : 'eye-candy.xyz';
  try {
    for (const resolution of ['1k', '2k']) {
      const tempDir = path.join(tempRoot, resolution);
      fs.mkdirSync(tempDir, { recursive: true });
      const mapPaths = [];

      for (const map of MAPS) {
        const item = downloaded[resolution][map.key];
        const filename = 'asphalt_floor_' + map.suffix + '_' + resolution + '.' + item.extension;
        const fullPath = path.join(tempDir, filename);
        fs.writeFileSync(fullPath, item.buffer);
        mapPaths.push(fullPath);
      }

      const readmePath = path.join(tempDir, 'README.txt');
      fs.writeFileSync(readmePath, [
        'GeneArt Marketplace — Asphalt Floor',
        'Source: ' + SOURCE_URL,
        'Creator: ' + author,
        'License: CC0 1.0 Universal',
        'Resolution: ' + resolution.toUpperCase(),
        'Maps: Base Color (Diffuse), Normal (OpenGL), Roughness, ARM, Ambient Occlusion, Displacement.',
        'ARM is an additional packed AO/Roughness/Metallic map. A separate Roughness map is included too.',
        'Powered by Poly Haven: https://polyhaven.com/'
      ].join('\n') + '\n');

      const zipPath = path.join(ASSET_DIR, 'asphalt_floor_' + resolution + '.zip');
      if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
      execFileSync('zip', ['-q', '-j', zipPath, ...mapPaths, readmePath], { stdio: 'pipe' });
      const size = fs.statSync(zipPath).size;
      if (size > MAX_ZIP_BYTES) {
        throw new Error(resolution.toUpperCase() + ' ZIP is over the 24 MiB static asset limit: ' + size);
      }
      console.log(resolution.toUpperCase() + ' complete PBR ZIP: ' + size + ' bytes');
    }
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }

  fs.writeFileSync(path.join(ASSET_DIR, 'SOURCE.txt'), [
    'Asphalt Floor',
    'Source: ' + SOURCE_URL,
    'Creator: ' + author,
    'License: CC0 1.0 Universal',
    'Includes Base Color, OpenGL Normal, standalone Roughness, packed ARM, AO and Displacement maps.',
    'GeneArt includes complete local 1K and 2K PBR ZIP downloads.'
  ].join('\n') + '\n');

  let app = fs.readFileSync(APP_PATH, 'utf8');
  const oldEntryPattern = /^  \{id:'asphalt-floor'.*$/m;
  const oldEntries = app.match(oldEntryPattern);
  if (!oldEntries || oldEntries.length !== 1) {
    throw new Error('Expected exactly one Asphalt Floor catalogue entry; found ' + (oldEntries ? oldEntries.length : 0));
  }

  const entry = "  {id:'asphalt-floor',name:'Asphalt Floor',category:'Textures & Materials',type:'3d',price:'Free',image:'assets/asphalt_floor/asphalt_floor_diff_1k.webp',materialMaps:{base:'assets/asphalt_floor/asphalt_floor_diff_1k.webp',normal:'assets/asphalt_floor/asphalt_floor_nor_gl_1k.webp',roughness:'assets/asphalt_floor/asphalt_floor_rough_1k.webp',metallic:'assets/asphalt_floor/asphalt_floor_arm_1k.webp',ao:'assets/asphalt_floor/asphalt_floor_ao_1k.webp',height:'assets/asphalt_floor/asphalt_floor_disp_1k.webp'},description:'Free CC0 Asphalt Floor PBR material from Poly Haven. Includes separate Base Color, OpenGL Normal and Roughness maps, plus packed ARM, Ambient Occlusion and Displacement maps.',format:'WebP preview maps · JPG / PNG PBR ZIP',fileSize:'Complete local 1K and 2K PBR packages',compatibility:'Blender · Unreal Engine · Unity · Three.js',platforms:[{name:'Blender',icon:'B'},{name:'Unreal Engine',icon:'U'},{name:'Unity',icon:'◈'}],license:'CC0 1.0 Universal · Poly Haven',creatorName:'eye-candy.xyz · Poly Haven',creatorUrl:'https://polyhaven.com/a/asphalt_floor',resolutions:[{label:'1K',size:'1024 × 1024 · complete PBR maps',kind:'file',url:'assets/asphalt_floor/asphalt_floor_1k.zip'},{label:'2K',size:'2048 × 2048 · complete PBR maps',kind:'file',url:'assets/asphalt_floor/asphalt_floor_2k.zip'}],subcategories:['Asphalt'],tags:['asphalt','floor','surface','PBR','CC0','Poly Haven'],featured:true,date:'2026-12-16',downloads:[]},";
  app = app.replace(oldEntryPattern, entry);

  // Enable real Normal-map display for this asset in the Material Lab.
  const oldSelected = "if(realMaps&&kind==='roughness')selectedTexture=await loadRealMap('roughness');";
  const newSelected = "if(realMaps&&kind==='normal')selectedTexture=await loadRealMap('normal');\n    else if(realMaps&&kind==='roughness')selectedTexture=await loadRealMap('roughness');";
  if (!app.includes(oldSelected)) throw new Error('Could not locate Material Lab map selection code.');
  app = app.replace(oldSelected, newSelected);

  const oldAssignment = "if(realMaps&&kind==='roughness'){material.roughnessMap=selectedTexture;material.roughness=.85;}";
  const newAssignment = "if(realMaps&&kind==='normal'){material.normalMap=selectedTexture;}\n    else if(realMaps&&kind==='roughness'){material.roughnessMap=selectedTexture;material.roughness=.85;}";
  if (!app.includes(oldAssignment)) throw new Error('Could not locate Material Lab map assignment code.');
  app = app.replace(oldAssignment, newAssignment);

  const oldApplyAll = "if(realMaps){clearMaterialMaps();material.map=await loadRealMap('base');material.roughnessMap=realMaps.roughness?await loadRealMap('roughness'):null;";
  const newApplyAll = "if(realMaps){clearMaterialMaps();material.map=await loadRealMap('base');material.normalMap=realMaps.normal?await loadRealMap('normal'):null;material.roughnessMap=realMaps.roughness?await loadRealMap('roughness'):null;";
  if (!app.includes(oldApplyAll)) throw new Error('Could not locate Material Lab Apply All code.');
  app = app.replace(oldApplyAll, newApplyAll);
  fs.writeFileSync(APP_PATH, app);

  let html = fs.readFileSync(HTML_PATH, 'utf8');
  const version = 'geneart-asphalt-floor-pbr-20261216-01';
  const versioned = html.replace(/(src=["'](?:\.\/)?app\.js)\?[^"']+/, (match, prefix) => prefix + '?' + version);
  if (versioned !== html) {
    html = versioned;
  } else {
    const plain = html.replace(/(src=["'](?:\.\/)?app\.js)(["'])/, (match, prefix, quote) => prefix + '?' + version + quote);
    if (plain === html) throw new Error('Could not locate the app.js script tag for cache refresh.');
    html = plain;
  }
  fs.writeFileSync(HTML_PATH, html);

  console.log('Asphalt Floor repaired with separate Base, Normal and Roughness maps plus complete 1K/2K PBR packages.');
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
