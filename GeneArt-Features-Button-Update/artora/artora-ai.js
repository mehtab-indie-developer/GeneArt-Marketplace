let pipeline, env;
try {
  ({ pipeline, env } = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1'));
} catch (error) {
  window.dispatchEvent(new CustomEvent('artora-ai-error', {
    detail: { message: 'The AI library could not be loaded. Check your internet connection and refresh the editor.' }
  }));
  throw error;
}

env.allowLocalModels = false;
env.useBrowserCache = true;
if (env.backends && env.backends.onnx && env.backends.onnx.wasm) {
  const sharedMemoryAvailable = !!window.crossOriginIsolated && typeof SharedArrayBuffer !== 'undefined';
  env.backends.onnx.wasm.numThreads = sharedMemoryAvailable
    ? Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1))
    : 1;
}

let removerPromise = null;

async function getRemover(onProgress) {
  if (!removerPromise) {
    removerPromise = pipeline('image-segmentation', 'Ko033/isnet-general-use-onnx', {
      dtype: 'q8',
      progress_callback: (event) => {
        if (!onProgress || !event) return;
        if (event.status === 'progress') {
          const total = Number(event.total) || 0;
          const loaded = Number(event.loaded) || 0;
          const pct = total > 0 ? Math.round(loaded / total * 100) : null;
          onProgress(pct == null ? 'Downloading general image AI model…' : 'Downloading AI model… ' + pct + '%');
        } else if (event.status === 'done') {
          onProgress('AI model ready. Preparing the subject mask…');
        } else if (event.status === 'initiate') {
          onProgress('Loading general image AI model…');
        }
      }
    }).catch((error) => {
      removerPromise = null;
      throw error;
    });
  }
  return removerPromise;
}

function loadImageFromUrl(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('The uploaded image could not be decoded.'));
    image.src = url;
  });
}

function maskChannelValue(mask, pixelIndex) {
  const channels = Number(mask.channels) || 1;
  const offset = pixelIndex * channels;
  const data = mask.data;
  if (!data || offset >= data.length) return 0;
  if (channels === 1) return Number(data[offset]) || 0;
  const r = Number(data[offset]) || 0;
  const g = Number(data[offset + 1]) || r;
  const b = Number(data[offset + 2]) || r;
  return (r + g + b) / 3;
}

async function createTransparentCutout(file, mask) {
  if (!mask || !mask.data || !mask.width || !mask.height) {
    throw new Error('The AI model did not return a usable subject mask.');
  }

  const inputUrl = URL.createObjectURL(file);
  try {
    const image = await loadImageFromUrl(inputUrl);
    const width = image.naturalWidth;
    const height = image.naturalHeight;
    const totalPixels = width * height;
    if (!width || !height) throw new Error('The uploaded image has invalid dimensions.');
    if (totalPixels > 20000000) {
      throw new Error('This image is too large for local processing. Resize it to 20 megapixels or less and try again.');
    }

    let min = 255;
    let max = 0;
    const maskPixels = Number(mask.width) * Number(mask.height);
    for (let i = 0; i < maskPixels; i++) {
      const value = maskChannelValue(mask, i);
      if (value < min) min = value;
      if (value > max) max = value;
    }
    if (max - min < 0.000001) throw new Error('The model could not distinguish the subject from its background.');

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    context.drawImage(image, 0, 0, width, height);
    const imageData = context.getImageData(0, 0, width, height);
    const pixels = imageData.data;

    for (let y = 0; y < height; y++) {
      const maskY = Math.min(mask.height - 1, Math.floor(y * mask.height / height));
      for (let x = 0; x < width; x++) {
        const maskX = Math.min(mask.width - 1, Math.floor(x * mask.width / width));
        const maskValue = maskChannelValue(mask, maskY * mask.width + maskX);
        const normalized = Math.max(0, Math.min(1, (maskValue - min) / (max - min)));
        const imageOffset = (y * width + x) * 4;
        pixels[imageOffset + 3] = Math.round(pixels[imageOffset + 3] * normalized);
      }
    }

    context.putImageData(imageData, 0, 0);
    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob((value) => value ? resolve(value) : reject(new Error('Could not create a transparent PNG.')), 'image/png');
    });
    if (!blob || blob.size < 100) throw new Error('The AI returned an empty cut-out.');
    return blob;
  } finally {
    URL.revokeObjectURL(inputUrl);
  }
}

async function removeBackground(file, onProgress) {
  if (!(file instanceof Blob)) throw new TypeError('Please choose an image file.');
  const segmenter = await getRemover(onProgress);
  const inputUrl = URL.createObjectURL(file);
  try {
    if (onProgress) onProgress('Analysing the image and separating the subject…');
    const output = await segmenter(inputUrl);
    const selected = Array.isArray(output) ? output.find((item) => item && item.mask) : null;
    if (!selected || !selected.mask) {
      throw new Error('The AI did not return a usable segmentation mask for this image.');
    }
    if (onProgress) onProgress('Converting the AI mask into a transparent PNG…');
    const blob = await createTransparentCutout(file, selected.mask);
    if (onProgress) onProgress('Transparent image ready.');
    return blob;
  } finally {
    URL.revokeObjectURL(inputUrl);
  }
}

window.ArtoraAI = {
  model: 'Ko033/isnet-general-use-onnx (Apache-2.0, quantized general-use segmentation)',
  removeBackground,
  preload: (onProgress) => getRemover(onProgress)
};
window.dispatchEvent(new CustomEvent('artora-ai-ready'));
