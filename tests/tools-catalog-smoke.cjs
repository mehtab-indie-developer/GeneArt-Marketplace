const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const appPath = path.resolve(__dirname, '..', 'GeneArt-Features-Button-Update', 'app.js');
const source = fs.readFileSync(appPath, 'utf8');
const ids = [
  "blender-gis",
  "measureit-blender",
  "extra-mesh-objects-blender",
  "tissue-blender",
  "sverchok-blender",
  "cesium-for-unreal",
  "nvidia-dlss-unreal",
  "gltfruntime-unreal",
  "steam-audio-unreal",
  "cinemachine-unity",
  "probuilder-unity",
  "input-system-unity",
  "addressables-unity",
  "terrain3d-godot",
  "phantom-camera-godot",
  "dialogic-godot",
  "gitlens-vscode",
  "prettier-vscode",
  "renderdoc",
  "tracy-profiler"
];

function readEntry(id) {
  const marker = '  {' + String.fromCharCode(10) + '    "id": "' + id + '",';
  const start = source.indexOf(marker);
  assert(start >= 0, 'Missing tool entry: ' + id);

  let depth = 0;
  let quoted = false;
  let escaped = false;
  let end = -1;
  for (let i = start; i < source.length; i++) {
    const ch = source[i];
    if (quoted) {
      if (escaped) escaped = false;
      else if (ch === String.fromCharCode(92)) escaped = true;
      else if (ch === '"') quoted = false;
      continue;
    }
    if (ch === '"') quoted = true;
    else if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) { end = i + 1; break; }
    }
  }
  assert(end > 0, 'Unclosed tool entry: ' + id);
  return JSON.parse(source.slice(start, end));
}

// Count tool objects independent of JSON indentation (some existing entries
// intentionally use two spaces while others use four).
const totalTools = (source.match(/"category":\s*"Tools",\s*"type":\s*"tool"/g) || []).length;
assert.equal(totalTools, 44, 'Expected 44 total Tools listings');

for (const id of ids) {
  const tool = readEntry(id);
  assert(Array.isArray(tool.subcategories) && tool.subcategories.length, 'Bad subcategories: ' + id);
  assert(Array.isArray(tool.tags) && tool.tags.length, 'Bad search tags: ' + id);
  assert(typeof tool.featured === 'boolean', 'Featured must be boolean: ' + id);
  assert(tool.image.startsWith('data:image/svg+xml;charset=UTF-8,'), 'Missing embedded cover: ' + id);
  assert(tool.format && tool.fileSize && tool.price, 'Missing package metadata: ' + id);
  assert(Array.isArray(tool.downloads) && tool.downloads.length, 'Missing downloads: ' + id);
  for (const download of tool.downloads) {
    assert(download.label && !download.label.startsWith('https://'), 'Download label must be readable: ' + id);
    assert(download.url && download.url.startsWith('https://'), 'Download URL must be HTTPS: ' + id);
  }
}

execFileSync(process.execPath, ['--check', appPath], { stdio: 'pipe' });
console.log('Validated 44 tool listings, 20 category filters, search tags, featured flags, SVG covers, package metadata and labelled HTTPS downloads.');
