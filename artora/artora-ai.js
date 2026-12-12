// Artora local background-removal engine.
// MODNet is tried first because its pinned q8 model is much smaller.
// ISNet is the general-object fallback for non-portrait subjects.
let pipeline, env;
try {
  ({ pipeline, env } = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1'));
} catch (error) {
  const technical = error && error.message ? error.message : String(error || 'The browser returned no error details.');
  window.ArtoraAIError = 'Could not load the AI runtime from jsDelivr. Check your internet connection, ad blocker, or firewall. Technical detail: ' + technical;
  window.ArtoraAIErrorDetails = technical;
  window.dispatchEvent(new CustomEvent('artora-ai-error', { detail: { message: window.ArtoraAIError, technical: technical } }));
  // The editor listens for this event and offers a local quick-cutout fallback.
  // Do not rethrow: an unhandled module rejection would break otherwise usable editor tools.
}

if (!pipeline || !env) {
  // The import failure event has already been sent. Keep the editor running;
  // the Background Remover offers its local cutout fallback.
} else {
env.allowLocalModels = false;
env.useBrowserCache = true;
if (env.backends && env.backends.onnx && env.backends.onnx.wasm) {
  // Match the ONNX Runtime Web build pinned by Transformers.js 3.8.1.
  env.backends.onnx.wasm.wasmPaths =
    'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0-dev.20250409-89f8206ba4/dist/';
  const threaded = !!window.crossOriginIsolated && typeof SharedArrayBuffer !== 'undefined';
  env.backends.onnx.wasm.numThreads = threaded
    ? Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1))
    : 1;
}

const MODEL_REVISIONS = {
  modnet: '7e0f55f28727b43369531f75e0539ecc4912af82',
  isnet: '5349b61'
};
let modnetTaskPromise = null;
let isnetTaskPromise = null;

function progress(onProgress, message) {
  if (typeof onProgress === 'function') onProgress(message);
}
function progressEvent(onProgress, label) {
  return (event) => {
    if (!event) return;
    if (event.status === 'progress') {
      const total = Number(event.total) || 0;
      const loaded = Number(event.loaded) || 0;
      const percent = total > 0 ? Math.min(100, Math.round(loaded / total * 100)) : null;
      progress(onProgress, percent == null ? label : label + ' ' + percent + '%');
    } else if (event.status === 'initiate') {
      progress(onProgress, 'Connecting to ' + label.replace(/…$/, '') + '…');
    }
  };
}

async function loadModnet(onProgress) {
  if (!modnetTaskPromise) {
    modnetTaskPromise = pipeline('background-removal', 'Xenova/modnet', {
      dtype: 'q8',
      revision: MODEL_REVISIONS.modnet,
      progress_callback: progressEvent(onProgress, 'Downloading compact AI model…')
    }).catch((error) => {
      modnetTaskPromise = null;
      throw error;
    });
  }
  return modnetTaskPromise;
}

async function loadIsnet(onProgress) {
  if (!isnetTaskPromise) {
    isnetTaskPromise = pipeline('image-segmentation', 'Ko033/isnet-general-use-onnx', {
      dtype: 'q8',
      revision: MODEL_REVISIONS.isnet,
      progress_callback: progressEvent(onProgress, 'Downloading general-object model…')
    }).catch((error) => {
      isnetTaskPromise = null;
      throw error;
    });
  }
  return isnetTaskPromise;
}

function objectUrl(file) {
  return URL.createObjectURL(file);
}
function loadImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('The uploaded image could not be decoded.'));
    image.src = url;
  });
}
async function runModnet(file, onProgress) {
  const remover = await loadModnet(onProgress);
  const url = objectUrl(file);
  try {
    progress(onProgress, 'Removing the background…');
    const output = await remover(url);
    const image = Array.isArray(output) ? output[0] : output;
    if (!image) throw new Error('MODNet returned no image.');
    if (typeof image.toBlob === 'function') {
      const blob = await image.toBlob();
      if (blob && blob.size > 100) return blob.type === 'image/png' ? blob : new Blob([blob], { type: 'image/png' });
    }
    if (typeof image.toCanvas === 'function') {
      const canvas = image.toCanvas();
      const blob = await new Promise((resolve, reject) => canvas.toBlob(
        (value) => value ? resolve(value) : reject(new Error('Could not encode the transparent image.')),
        'image/png'
      ));
      if (blob && blob.size > 100) return blob;
    }
    throw new Error('MODNet did not return an exportable transparent PNG.');
  } finally {
    URL.revokeObjectURL(url);
  }
}

function maskValue(mask, pixel) {
  const channels = Math.max(1, Number(mask.channels) || 1);
  const offset = pixel * channels;
  if (!mask.data || offset >= mask.data.length) return 0;
  if (channels === 1) return Number(mask.data[offset]) || 0;
  return ((Number(mask.data[offset]) || 0) +
    (Number(mask.data[offset + 1]) || 0) +
    (Number(mask.data[offset + 2]) || 0)) / 3;
}

async function maskToPng(file, mask) {
  if (!mask || !mask.data || !mask.width || !mask.height) {
    throw new Error('ISNet returned no usable subject mask.');
  }
  const url = objectUrl(file);
  try {
    const image = await loadImage(url);
    const width = image.naturalWidth;
    const height = image.naturalHeight;
    if (width * height > 12000000) {
      throw new Error('For local background removal, resize the image to 12 megapixels or less.');
    }
    const channels = Math.max(1, Number(mask.channels) || 1);
    const count = Number(mask.width) * Number(mask.height);
    if (mask.data.length < count * channels) throw new Error('ISNet returned an incomplete mask.');

    let min = Infinity, max = -Infinity;
    for (let i = 0; i < count; i++) {
      const value = maskValue(mask, i);
      if (Number.isFinite(value)) { min = Math.min(min, value); max = Math.max(max, value); }
    }
    if (!Number.isFinite(min) || !Number.isFinite(max) || max - min < 0.000001) {
      throw new Error('ISNet could not find a clear foreground subject in this image.');
    }

    const canvas = document.createElement('canvas');
    canvas.width = width; canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('Your browser could not create an image-processing canvas.');
    ctx.drawImage(image, 0, 0);
    const data = ctx.getImageData(0, 0, width, height);
    for (let y = 0; y < height; y++) {
      const my = Math.min(mask.height - 1, Math.floor(y * mask.height / height));
      for (let x = 0; x < width; x++) {
        const mx = Math.min(mask.width - 1, Math.floor(x * mask.width / width));
        const alpha = Math.max(0, Math.min(1, (maskValue(mask, my * mask.width + mx) - min) / (max - min)));
        const offset = (y * width + x) * 4;
        data.data[offset + 3] = Math.round(data.data[offset + 3] * alpha);
      }
    }
    ctx.putImageData(data, 0, 0);
    return await new Promise((resolve, reject) => canvas.toBlob(
      (blob) => blob && blob.size > 100 ? resolve(blob) : reject(new Error('Could not encode transparent PNG output.')),
      'image/png'
    ));
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function runIsnet(file, onProgress) {
  const segment = await loadIsnet(onProgress);
  const url = objectUrl(file);
  try {
    progress(onProgress, 'Detecting people, products and other objects…');
    const output = await segment(url);
    const selected = Array.isArray(output)
      ? output.find((item) => item && item.mask && item.mask.data)
      : (output && output.mask ? output : null);
    if (!selected || !selected.mask) throw new Error('ISNet did not return a valid object mask.');
    progress(onProgress, 'Creating transparent PNG…');
    return await maskToPng(file, selected.mask);
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function removeBackground(file, onProgress) {
  if (!(file instanceof Blob) || !file.type || !file.type.startsWith('image/')) {
    throw new TypeError('Please choose a valid image file.');
  }
  if (file.size > 20 * 1024 * 1024) {
    throw new Error('Please choose an image smaller than 20 MB.');
  }
  let modnetError;
  try {
    const result = await runModnet(file, onProgress);
    window.ArtoraAI.lastModel = 'MODNet';
    return result;
  } catch (error) {
    modnetError = error;
    progress(onProgress, 'The compact model could not process this image. Trying general-object AI…');
  }
  try {
    const result = await runIsnet(file, onProgress);
    window.ArtoraAI.lastModel = 'ISNet';
    return result;
  } catch (error) {
    const first = modnetError && modnetError.message ? modnetError.message : 'MODNet failed.';
    const second = error && error.message ? error.message : 'ISNet failed.';
    throw new Error('Compact model: ' + first + ' | General-object model: ' + second);
  }
}

window.ArtoraAIError = null;
window.ArtoraAI = {
  model: 'MODNet q8 first, ISNet general-object fallback (Apache-2.0)',
  lastModel: null,
  removeBackground,
  preload: (onProgress) => loadModnet(onProgress)
};
window.dispatchEvent(new CustomEvent('artora-ai-ready'));
}
