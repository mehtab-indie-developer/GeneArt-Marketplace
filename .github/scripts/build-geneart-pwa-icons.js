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
