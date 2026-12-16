const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const appPath = path.resolve(__dirname, '..', 'GeneArt-Features-Button-Update', 'app.js');
const source = fs.readFileSync(appPath, 'utf8');
const ids = [
  "bool-tool-blender",
  "looptools-blender",
  "f2-blender",
  "texel-density-checker-blender",
  "ucupaint-blender",
  "bonsai-bim-blender",
  "node-wrangler-blender",
  "material-maker",
  "godot-engine",
  "vulkan-sdk-lunarg",
  "openxr-sdk",
  "opencolorio-sdk",
  "unity-engine",
  "unreal-engine",
  "o3de-engine",
  "defold-engine",
  "stride-engine",
  "cocos-creator",
  "roblox-studio",
  "visual-studio-code",
  "visual-studio-community",
  "android-studio",
  "github-desktop",
  "xcode-ide",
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
  const marker = new RegExp('^[\\t ]*\\{[\\t ]*\\r?\\n[\\t ]*"id": "' + id + '",', 'm');
  const match = source.match(marker);
  assert(match, 'Missing tool entry: ' + id);
  const start = source.indexOf('{', match.index);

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
  const image = String(tool.image || '').trim();
  assert(image, 'Missing original image: ' + id);
  assert(['logo', 'cover'].includes(tool.toolImageMode), 'Card image must use a real logo or original project cover: ' + id);
  assert(!/geneart-created cover artwork|geneart-designed|illustrative cover art/i.test(String(tool.previewNote || '') + ' ' + String(tool.previewHeading || '')), 'Synthetic/stale cover metadata remains: ' + id);
  if (image.startsWith('assets/')) {
    const localPath = path.resolve(path.dirname(appPath), image.split('?')[0]);
    assert(fs.existsSync(localPath), 'Missing local logo/cover file: ' + id + ' -> ' + localPath);
  } else {
    const parsed = new URL(image);
    assert.equal(parsed.protocol, 'https:', 'Tool image must use HTTPS: ' + id);
  }
  assert(tool.format && tool.fileSize && tool.price, 'Missing package metadata: ' + id);
  assert(Array.isArray(tool.downloads) && tool.downloads.length, 'Missing downloads: ' + id);
  for (const download of tool.downloads) {
    assert(download.label && !download.label.startsWith('https://'), 'Download label must be readable: ' + id);
    assert(download.url && download.url.startsWith('https://'), 'Download URL must be HTTPS: ' + id);
  }
}

execFileSync(process.execPath, ['--check', appPath], { stdio: 'pipe' });
console.log('Validated all 44 tool listings, original logo/cover paths, card modes, preview notes, package metadata and HTTPS downloads.');
