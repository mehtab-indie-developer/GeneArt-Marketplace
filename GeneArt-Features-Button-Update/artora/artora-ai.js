let pipeline, env;
try {
  ({ pipeline, env } = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1'));
} catch (error) {
  window.dispatchEvent(new CustomEvent('artora-ai-error', { detail: { message: 'The AI library could not be loaded. Check your internet connection and refresh the editor.' } }));
  throw error;
}

env.allowLocalModels = false;
env.useBrowserCache = true;
if (env.backends && env.backends.onnx && env.backends.onnx.wasm) {
  env.backends.onnx.wasm.numThreads = Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1));
}

let removerPromise = null;

async function getRemover(onProgress) {
  if (!removerPromise) {
    removerPromise = pipeline('background-removal', 'Xenova/modnet', {
      dtype: 'q8',
      progress_callback: (event) => {
        if (!onProgress || !event) return;
        if (event.status === 'progress') {
          const total = Number(event.total) || 0;
          const loaded = Number(event.loaded) || 0;
          const pct = total > 0 ? Math.round(loaded / total * 100) : null;
          onProgress(pct == null ? 'Downloading AI model…' : 'Downloading AI model… ' + pct + '%');
        } else if (event.status === 'done') {
          onProgress('AI model ready. Preparing the cut-out…');
        } else if (event.status === 'initiate') {
          onProgress('Loading AI model…');
        }
      }
    }).catch((error) => {
      removerPromise = null;
      throw error;
    });
  }
  return removerPromise;
}

async function removeBackground(file, onProgress) {
  if (!(file instanceof Blob)) throw new TypeError('Please choose an image file.');
  const model = await getRemover(onProgress);
  const sourceUrl = URL.createObjectURL(file);
  try {
    if (onProgress) onProgress('Analysing the subject and separating the background…');
    const result = await model(sourceUrl);
    if (!result || !result[0]) throw new Error('The AI model did not return an image.');
    const cutout = result[0];
    let blob;
    if (typeof cutout.toBlob === 'function') {
      blob = await cutout.toBlob();
    } else if (typeof cutout.toCanvas === 'function') {
      const outputCanvas = cutout.toCanvas();
      blob = await new Promise((resolve, reject) => outputCanvas.toBlob((value) => value ? resolve(value) : reject(new Error('Could not create transparent PNG.')), 'image/png'));
    } else {
      throw new Error('The AI result could not be converted into a PNG.');
    }
    if (!blob || blob.size < 100) throw new Error('The AI returned an empty image.');
    if (onProgress) onProgress('Transparent image ready.');
    return blob.type === 'image/png' ? blob : new Blob([blob], { type: 'image/png' });
  } finally {
    URL.revokeObjectURL(sourceUrl);
  }
}

window.ArtoraAI = {
  model: 'Xenova/modnet (Apache-2.0, portrait matting)',
  removeBackground,
  preload: (onProgress) => getRemover(onProgress)
};
window.dispatchEvent(new CustomEvent('artora-ai-ready'));
