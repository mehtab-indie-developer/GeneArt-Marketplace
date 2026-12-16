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
  const marker = '  {\\n    "id": "' + id + '",';
  const start = source.indexOf(marker);
  assert(start >= 0, 'Missing tool entry: ' + id);
  let depth = 0, quoted = false, escaped = false, end = -1;
  for (let i = start; i < source.length; i++) {
    const ch = source[i];
    if (quoted) {
      if (escaped) escaped = false;
      else if (ch === '\\\\') escaped = true;
      else if (ch === '"') quoted = false;
      continue;
    }
    if (ch === '"') quoted = true;
    else if (ch === '{') depth++;
    else if (ch === '}' && --depth === 0) { end = i + 1; break; }
  }
  assert(end > 0, 'Unclosed tool entry: ' + id);
  return JSON.parse(source.slice(start, end));
}
assert.equal((source.match(/"category": "Tools",\\s*"type": "tool"/g) || []).length, 44, 'Expected 44 Tools listings');
for (const id of ids) {
  const tool = readEntry(id);
  assert(Array.isArray(tool.subcategories) && tool.subcategories.length, 'Bad subcategories: ' + id);
  assert(Array.isArray(tool.tags) && tool.tags.length, 'Bad search tags: ' + id);
  assert(typeof tool.featured === 'boolean', 'Featured must be boolean: ' + id);
  assert(tool.image.startsWith('data:image/svg+xml;charset=UTF-8,'), 'Missing preview cover: ' + id);
  assert(tool.format && tool.fileSize && tool.price, 'Missing package metadata: ' + id);
  assert(Array.isArray(tool.downloads) && tool.downloads.length, 'Missing downloads: ' + id);
  for (const download of tool.downloads) {
    assert(download.label && !/^https?:\\/\\//.test(download.label), 'Download label must be text: ' + id);
    assert(/^https:\\/\\//.test(download.url), 'Download link must be HTTPS: ' + id);
  }
}
execFileSync(process.execPath, ['--check', appPath], { stdio: 'pipe' });
console.log('Validated 44 tool listings, subcategory filters, search tags, featured flags, preview covers, package metadata and labelled HTTPS links.');
