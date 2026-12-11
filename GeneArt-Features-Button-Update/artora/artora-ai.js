let pipeline, env;
try {
  ({ pipeline, env } = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1'));
} catch (error) {
  window.ArtoraAIError = 'The AI library could not be downloaded. Check your internet connection or browser content blocker, then refresh Artora.';
  window.dispatchEvent(new CustomEvent('artora-ai-error', { detail: { message: window.ArtoraAIError } }));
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

let generalModelPromise = null;
let portraitModelPromise = null;

function report(onProgress, message) {
  if (typeof onProgress === 'function') onProgress(message);
}

async function loadGeneralModel(onProgress) {
  if (!generalModelPromise) {
    generalModelPromise = pipeline('image-segmentation', 'Ko033/isnet-general-use-onnx', {
      dtype: 'q8',
      progress_callback: (event) => {
        if (!event) return;
        if (event.status === 'progress') {
          const total = Number(event.total) || 0;
          const loaded = Number(event.loaded) || 0;
          const percent = total > 0 ? Math.round(loaded / total * 100) : null;
          report(onProgress, percent == null ? 'Downloading general image AI model…' : 'Downloading general image AI model… ' + percent + '%');
        } else if (event.status === 'done') {
          report(onProgress, 'General AI model ready. Preparing the subject mask…');
        } else if (event.status === 'initiate') {
          report(onProgress, 'Loading general image AI model…');
        }
      }
    }).catch((error) => {
      generalModelPromise = null;
      throw error;
    });
  }
  return generalModelPromise;
}

async function loadPortraitFallback(onProgress) {
  if (!portraitModelPromise) {
    portraitModelPromise = pipeline('background-removal', 'Xenova/modnet', {
      dtype: 'q8',
      revision: '7e0f55f28727b43369531f75e0539ecc4912af82',
      progress_callback: (event) => {
        if (!event) return;
        if (event.status === 'progress') {
          const total = Number(event.total) || 0;
          const loaded = Number(event.loaded) || 0;
          const percent = total > 0 ? Math.round(loaded / total * 100) : null;
          report(onProgress, percent == null ? 'Downloading lightweight background model…' : 'Downloading background model… ' + percent + '%');
        } else if (event.status === 'initiate') {
          report(onProgress, 'Loading lightweight background model…');
        }
      }
    }).catch((error) => {
      portraitModelPromise = null;
      throw error;
    });
  }
  return portraitModelPromise;
}

async function loadGeneralModel(onProgress) {
  if (!generalModelPromise) {
    generalModelPromise = pipeline('image-segmentation', 'Ko033/isnet-general-use-onnx', {
      dtype: 'q8',
      revision: '5349b61',
      progress_callback: (event) => {
        if (!event) return;
        if (event.status === 'progress') {
          const total = Number(event.total) || 0;
          const loaded = Number(event.loaded) || 0;
          const percent = total > 0 ? Math.round(loaded / total * 100) : null;
          report(onProgress, percent == null ? 'Downloading general-object model…' : 'Downloading general-object model… ' + percent + '%');
        } else if (event.status === 'done') {
          report(onProgress, 'General-object model ready.');
        } else if (event.status === 'initiate') {
          report(onProgress, 'Loading general-object model…');
        }
      }
    }).catch((error) => {
      generalModelPromise = null;
      throw error;
    });
  }
  return generalModelPromise;
}

function imageFromUrl(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('The uploaded image could not be decoded.'));
    image.src = url;
  });
}

function rawMaskValue(mask, pixelIndex) {
  const channels = Math.max(1, Number(mask.channels) || 1);
  const offset = pixelIndex * channels;
  const data = mask.data;
  if (!data || offset + channels > data.length) return 0;
  if (channels === 1) return Number(data[offset]) || 0;
  return ((Number(data[offset]) || 0) + (Number(data[offset + 1]) || 0) + (Number(data[offset + 2]) || 0)) / 3;
}

async function maskToTransparentPng(file, mask) {
  if (!mask || !mask.data || !Number(mask.width) || !Number(mask.height)) {
    throw new Error('The general AI model returned no usable subject mask.');
  }

  const sourceUrl = URL.createObjectURL(file);
  try {
    const image = await imageFromUrl(sourceUrl);
    const width = image.naturalWidth;
    const height = image.naturalHeight;
    const totalPixels = width * height;

    if (!width || !height) throw new Error('The uploaded image has invalid dimensions.');
    if (totalPixels > 12000000) {
      throw new Error('This image is too large for local processing. Resize it to 12 megapixels or less and try again.');
    }

    const channels = Math.max(1, Number(mask.channels) || 1);
    const maskPixels = Number(mask.width) * Number(mask.height);
    if (mask.data.length < maskPixels * channels) {
      throw new Error('The AI mask is incomplete. Please retry with this image.');
    }

    let min = Infinity;
    let max = -Infinity;
    for (let i = 0; i < maskPixels; i++) {
      const value = rawMaskValue(mask, i);
      if (Number.isFinite(value)) {
        if (value < min) min = value;
        if (value > max) max = value;
      }
    }
    if (!Number.isFinite(min) || !Number.isFinite(max) || max - min < 0.000001) {
      throw new Error('The AI could not distinguish the main subject. Try another image with a clearer subject.');
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('Your browser could not create an image-processing canvas.');

    context.drawImage(image, 0, 0, width, height);
    const imageData = context.getImageData(0, 0, width, height);
    const pixels = imageData.data;

    for (let y = 0; y < height; y++) {
      const maskY = Math.min(mask.height - 1, Math.floor(y * mask.height / height));
      for (let x = 0; x < width; x++) {
        const maskX = Math.min(mask.width - 1, Math.floor(x * mask.width / width));
        const value = rawMaskValue(mask, maskY * mask.width + maskX);
        const alpha = Math.max(0, Math.min(1, (value - min) / (max - min)));
        const pixelOffset = (y * width + x) * 4;
        pixels[pixelOffset + 3] = Math.round(pixels[pixelOffset + 3] * alpha);
      }
    }

    context.putImageData(imageData, 0, 0);
    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob((result) => result ? resolve(result) : reject(new Error('Could not encode the transparent PNG.')), 'image/png');
    });
    if (!blob || blob.size < 100) throw new Error('The AI returned an empty image.');
    return blob;
  } finally {
    URL.revokeObjectURL(sourceUrl);
  }
}

async function runGeneralModel(file, onProgress) {
  const model = await loadGeneralModel(onProgress);
  const inputUrl = URL.createObjectURL(file);
  try {
    report(onProgress, 'Finding the subject and separating the background…');
    // This model is published specifically for the image-segmentation pipeline.
    const output = await model(inputUrl);
    const selected = Array.isArray(output)
      ? output.find((item) => item && item.mask && item.mask.data)
      : (output && output.mask ? output : null);
    if (!selected || !selected.mask) throw new Error('The general AI model returned no segmentation mask.');
    report(onProgress, 'Building the transparent PNG…');
    return await maskToTransparentPng(file, selected.mask);
  } finally {
    URL.revokeObjectURL(inputUrl);
  }
}

async function runPortraitFallback(file, onProgress) {
  const model = await loadPortraitFallback(onProgress);
  const inputUrl = URL.createObjectURL(file);
  try {
    report(onProgress, 'Trying the portrait-matting fallback…');
    // The official background-removal pipeline returns an RGBA RawImage.
    const output = await model(inputUrl);
    const rawImage = Array.isArray(output) ? output[0] : output;
    if (!rawImage || typeof rawImage.toBlob !== 'function') {
      throw new Error('The portrait fallback did not return an exportable image.');
    }
    const blob = await rawImage.toBlob();
    if (!blob || blob.size < 100) throw new Error('The portrait fallback returned an empty image.');
    return blob.type === 'image/png' ? blob : new Blob([blob], { type: 'image/png' });
  } finally {
    URL.revokeObjectURL(inputUrl);
  }
}

async function removeBackground(file, onProgress) {
  if (!(file instanceof Blob) || !file.type.startsWith('image/')) {
    throw new TypeError('Please choose a valid image file.');
  }

  let lightModelError = null;
  try {
    const result = await runPortraitFallback(file, onProgress);
    window.ArtoraAI.lastModel = 'MODNet lightweight';
    return result;
  } catch (error) {
    lightModelError = error;
    report(onProgress, 'The lightweight model could not load. Trying the general-object AI model…');
  }

  try {
    const result = await runGeneralModel(file, onProgress);
    window.ArtoraAI.lastModel = 'ISNet general-use';
    return result;
  } catch (generalError) {
    const first = lightModelError && lightModelError.message ? lightModelError.message : 'Lightweight model failed.';
    const second = generalError && generalError.message ? generalError.message : 'General-object model failed.';
    throw new Error('Lightweight model: ' + first + ' | General model: ' + second);
  }
}

window.ArtoraAIError = null;
window.ArtoraAI = {
  model: 'MODNet lightweight first, ISNet general-object fallback (Apache-2.0)',
  lastModel: null,
  removeBackground,
  preload: (onProgress) => loadGeneralModel(onProgress)
};
window.dispatchEvent(new CustomEvent('artora-ai-ready'));
