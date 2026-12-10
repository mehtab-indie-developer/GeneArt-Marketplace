const $ = (selector) => document.querySelector(selector);
const fileInput = $('#fileInput');
const dropzone = $('#dropzone');
const removeButton = $('#removeButton');
const cancelButton = $('#cancelButton');
const downloadButton = $('#downloadButton');
const originalImage = $('#originalImage');
const resultImage = $('#resultImage');
const errorBox = $('#errorBox');
let selectedFile = null;
let originalUrl = null;
let resultUrl = null;
let resultBlob = null;
let abortController = null;
let bgModulePromise = null;

function formatBytes(bytes) {
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}
function releaseUrl(url) { if (url) URL.revokeObjectURL(url); }
function setError(message) { errorBox.textContent = message; errorBox.hidden = !message; }
function setProgress(percent, message) {
  $('#progressWrap').hidden = false;
  $('#progressBar').style.width = Math.max(0, Math.min(100, percent)) + '%';
  $('#progressValue').textContent = Math.round(percent) + '%';
  $('#progressMessage').textContent = message;
}
function resetResult() {
  releaseUrl(resultUrl); resultUrl = null; resultBlob = null;
  resultImage.hidden = true; resultImage.removeAttribute('src');
  $('#resultStage .empty-state').hidden = false;
  downloadButton.disabled = true;
  $('#resultMeta').textContent = 'PNG WITH TRANSPARENCY · READY WHEN YOU ARE';
  $('#previewStatus').textContent = selectedFile ? 'IMAGE LOADED' : 'WAITING FOR IMAGE';
}
function setFile(file) {
  if (!file) return;
  const allowed = ['image/png','image/jpeg','image/webp'];
  if (!allowed.includes(file.type)) { setError('Please choose a PNG, JPG or WebP image.'); return; }
  if (file.size > 60 * 1024 * 1024) { setError('This image is larger than 60 MB. Choose a smaller image.'); return; }
  selectedFile = file; setError(''); resetResult();
  releaseUrl(originalUrl); originalUrl = URL.createObjectURL(file);
  originalImage.src = originalUrl; originalImage.hidden = false;
  $('#originalStage .empty-state').hidden = true;
  $('#fileInfo').hidden = false;
  $('#fileName').textContent = file.name;
  $('#fileMeta').textContent = formatBytes(file.size) + ' · ' + (file.type.split('/')[1] || 'IMAGE').toUpperCase();
  $('#removeButton').disabled = false;
  $('#previewStatus').textContent = 'IMAGE LOADED';
  $('#resultMeta').textContent = 'READY TO PROCESS · CHOOSE A MODE';
}
function clearFile() {
  if (abortController) abortController.abort();
  selectedFile = null; fileInput.value = '';
  releaseUrl(originalUrl); originalUrl = null;
  originalImage.hidden = true; originalImage.removeAttribute('src');
  $('#originalStage .empty-state').hidden = false;
  $('#fileInfo').hidden = true; removeButton.disabled = true;
  $('#progressWrap').hidden = true; cancelButton.hidden = true;
  setError(''); resetResult();
}
fileInput.addEventListener('change', event => setFile(event.target.files?.[0]));
$('#clearButton').addEventListener('click', clearFile);
['dragenter','dragover'].forEach(type => dropzone.addEventListener(type, event => { event.preventDefault(); dropzone.classList.add('drag'); }));
['dragleave','drop'].forEach(type => dropzone.addEventListener(type, event => { event.preventDefault(); dropzone.classList.remove('drag'); }));
dropzone.addEventListener('drop', event => setFile(event.dataTransfer?.files?.[0]));
window.addEventListener('beforeunload', () => { releaseUrl(originalUrl); releaseUrl(resultUrl); });

async function loadEngine() {
  if (!bgModulePromise) {
    bgModulePromise = import('https://esm.sh/@bg0/browser@0.1.2?bundle')
      .catch(error => { bgModulePromise = null; throw error; });
  }
  return bgModulePromise;
}

removeButton.addEventListener('click', async () => {
  if (!selectedFile || abortController) return;
  const fileAtStart = selectedFile;
  abortController = new AbortController();
  const signal = abortController.signal;
  removeButton.disabled = true;
  cancelButton.hidden = false;
  $('#progressWrap').hidden = false;
  $('#previewStatus').textContent = 'PROCESSING';
  setError('');
  setProgress(1, 'Starting local background-removal engine…');
  try {
    const { removeBackground } = await loadEngine();
    if (signal.aborted) throw new DOMException('Cancelled','AbortError');
    const quality = document.querySelector('input[name="quality"]:checked')?.value || 'fast';
    const result = await removeBackground(fileAtStart, {
      model: 'lite',
      quality,
      signal,
      onProgress: progress => {
        const stageText = progress.message || progress.stage || 'Processing…';
        setProgress(progress.progress * 100, stageText);
      }
    });
    if (signal.aborted) throw new DOMException('Cancelled','AbortError');
    resultBlob = result.blob;
    releaseUrl(resultUrl); resultUrl = URL.createObjectURL(resultBlob);
    resultImage.src = resultUrl; resultImage.hidden = false;
    $('#resultStage .empty-state').hidden = true;
    downloadButton.disabled = false;
    $('#previewStatus').textContent = 'CUTOUT COMPLETE';
    $('#resultMeta').textContent = result.width + ' × ' + result.height + ' PX · PNG / TRANSPARENT · ' + (result.durationMs / 1000).toFixed(1) + ' SEC';
    setProgress(100, 'Background removed successfully.');
  } catch (error) {
    if (error?.name === 'AbortError' || signal.aborted) {
      $('#previewStatus').textContent = 'CANCELLED';
      setProgress(0, 'Processing cancelled.');
    } else {
      console.error('[Background Remover]', error);
      const message = error?.message || 'The background could not be removed.';
      setError(message + ' Check your internet connection for the first model download, then try again.');
      $('#previewStatus').textContent = 'PROCESSING ERROR';
    }
  } finally {
    abortController = null;
    cancelButton.hidden = true;
    removeButton.disabled = !selectedFile;
  }
});
cancelButton.addEventListener('click', () => abortController?.abort());
downloadButton.addEventListener('click', () => {
  if (!resultBlob || !resultUrl) return;
  const base = (selectedFile?.name || 'geneart-cutout').replace(/\.[^.]+$/, '').replace(/[^a-z0-9_-]+/gi, '-');
  const link = document.createElement('a');
  link.href = resultUrl; link.download = base + '-background-removed.png';
  document.body.appendChild(link); link.click(); link.remove();
});
