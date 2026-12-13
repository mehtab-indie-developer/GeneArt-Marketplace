// Generate installable GeneArt PWA icons from the existing studio logo.
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const sharp = require(path.join(
  process.env.RUNNER_TEMP,
  'geneart-pwa-tools',
  'node_modules',
  'sharp'
));

const root = 'GeneArt-Features-Button-Update';
const source = path.join(root, 'assets', 'branding', 'geneart-logo.webp');
const output = path.join(root, 'assets', 'pwa');
const background = { r: 10, g: 10, b: 18, alpha: 1 };

async function main() {
  if (!fs.existsSync(source)) {
    throw new Error('GeneArt source logo was not found: ' + source);
  }

  fs.mkdirSync(output, { recursive: true });

  await sharp(source)
    .resize(192, 192, { fit: 'contain', background })
    .png({ compressionLevel: 9 })
    .toFile(path.join(output, 'icon-192.png'));

  await sharp(source)
    .resize(512, 512, { fit: 'contain', background })
    .png({ compressionLevel: 9 })
    .toFile(path.join(output, 'icon-512.png'));

  // Keep the complete logo inside the central 80% safe area for adaptive masks.
  await sharp(source)
    .resize(410, 410, { fit: 'contain', background })
    .extend({
      top: 51,
      bottom: 51,
      left: 51,
      right: 51,
      background
    })
    .png({ compressionLevel: 9 })
    .toFile(path.join(output, 'maskable-512.png'));

  await sharp(source)
    .resize(180, 180, { fit: 'contain', background })
    .png({ compressionLevel: 9 })
    .toFile(path.join(output, 'apple-touch-icon.png'));

  // Multi-resolution Windows ICO for browser chrome and manual taskbar shortcuts.
  const icoSizes = [16, 32, 48, 64, 128, 256];
  const icoImages = await Promise.all(icoSizes.map(size =>
    sharp(source)
      .resize(size, size, { fit: 'contain', background })
      .png({ compressionLevel: 9 })
      .toBuffer()
  ));

  const icoHeader = Buffer.alloc(6);
  icoHeader.writeUInt16LE(0, 0);
  icoHeader.writeUInt16LE(1, 2);
  icoHeader.writeUInt16LE(icoImages.length, 4);

  let icoOffset = 6 + icoImages.length * 16;
  const icoEntries = icoImages.map((image, index) => {
    const size = icoSizes[index];
    const entry = Buffer.alloc(16);
    entry[0] = size === 256 ? 0 : size;
    entry[1] = size === 256 ? 0 : size;
    entry[2] = 0;
    entry[3] = 0;
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(image.length, 8);
    entry.writeUInt32LE(icoOffset, 12);
    icoOffset += image.length;
    return entry;
  });

  const icoFile = Buffer.concat([icoHeader, ...icoEntries, ...icoImages]);
  const icoPath = path.join(output, 'geneart-taskbar-20261214.ico');
  fs.writeFileSync(icoPath, icoFile);

  const icoCheck = fs.readFileSync(icoPath);
  if (icoCheck.readUInt16LE(0) !== 0 || icoCheck.readUInt16LE(2) !== 1 ||
      icoCheck.readUInt16LE(4) !== icoSizes.length) {
    throw new Error('Invalid GeneArt multi-resolution Windows icon.');
  }
  console.log('geneart-taskbar-20261214.ico: ' + icoSizes.join(', ') + ' px');
  
  // Browser favicon and legacy Windows Start-menu tile sizes.
  for (const size of [16, 32, 48]) {
    await sharp(source)
      .resize(size, size, { fit: 'contain', background })
      .png({ compressionLevel: 9 })
      .toFile(path.join(output, 'geneart-favicon-' + size + '-20261214.png'));
  }

  await sharp(source)
    .resize(150, 150, { fit: 'contain', background })
    .png({ compressionLevel: 9 })
    .toFile(path.join(output, 'geneart-tile-150-20261214.png'));

  // Publish a uniquely named icon set so installed browsers do not reuse an older taskbar icon cache.
  await sharp(source)
    .resize(192, 192, { fit: 'contain', background })
    .png({ compressionLevel: 9 })
    .toFile(path.join(output, 'geneart-icon-192-20261214.png'));

  await sharp(source)
    .resize(512, 512, { fit: 'contain', background })
    .png({ compressionLevel: 9 })
    .toFile(path.join(output, 'geneart-icon-512-20261214.png'));

  await sharp(source)
    .resize(410, 410, { fit: 'contain', background })
    .extend({ top: 51, bottom: 51, left: 51, right: 51, background })
    .png({ compressionLevel: 9 })
    .toFile(path.join(output, 'geneart-maskable-512-20261214.png'));

  await sharp(source)
    .resize(180, 180, { fit: 'contain', background })
    .png({ compressionLevel: 9 })
    .toFile(path.join(output, 'geneart-apple-touch-icon-20261214.png'));

  for (const name of ['icon-192.png', 'icon-512.png', 'maskable-512.png', 'apple-touch-icon.png', 'geneart-icon-192-20261214.png', 'geneart-icon-512-20261214.png', 'geneart-maskable-512-20261214.png', 'geneart-apple-touch-icon-20261214.png', 'geneart-favicon-16-20261214.png', 'geneart-favicon-32-20261214.png', 'geneart-favicon-48-20261214.png', 'geneart-tile-150-20261214.png']) {
    const file = path.join(output, name);
    const metadata = await sharp(file).metadata();
    if (metadata.format !== 'png' || metadata.width !== metadata.height) {
      throw new Error('Invalid generated PWA icon: ' + name);
    }
    console.log(name + ': ' + metadata.width + 'x' + metadata.height);
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
