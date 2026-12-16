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
assert.equal((source.match(/"category": "Tools",\s*"type": "tool"/g) || []).length, 44, 'Expected 44 total Tools listings');
for (const id of ids) {
  const start = source.indexOf('"id": "' + id + '"');
  assert(start >= 0, 'Missing tool entry: ' + id);
  const excerpt = source.slice(start, start + 2200);
  assert(excerpt.includes('data:image/svg+xml;charset=UTF-8,'), 'Missing embedded cover image: ' + id);
  assert(excerpt.includes('"url": "https://'), 'Missing official download/installation link: ' + id);
}
assert(source.includes("startsWith('data:image/svg+xml')"), 'Inline cover fallback handler is missing');
execFileSync(process.execPath, ['--check', appPath], { stdio: 'pipe' });
console.log('Validated 44 tool listings, 20 embedded SVG covers, official links and app.js syntax.');
