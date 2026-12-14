(() => {
  'use strict';

  const UPLOAD_REQUEST_URL = 'https://mega.nz/filerequest/wAN1u_n4q8k';
  const CATEGORIES = ['Textures & Materials','3D Models','Audio','VRoid / VRM','Apps & Games','Tools','Art','VFX','Animation','UI'];
  const form = document.getElementById('gaCreatorUploadForm');
  if (!form) return;

  const categorySelect = document.getElementById('gaUploadCategory');
  const fileInput = document.getElementById('gaUploadFiles');
  const dropzone = document.getElementById('gaUploadDropzone');
  const fileList = document.getElementById('gaUploadFileList');
  const fileCount = document.getElementById('gaUploadFileCount');
  const status = document.getElementById('gaUploadStatus');
  const destinationLink = document.getElementById('gaUploadDestination');

  let selectedFiles = [];
  const previewUrls = new Set();

  CATEGORIES.forEach((category) => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categorySelect.appendChild(option);
  });
  destinationLink.href = UPLOAD_REQUEST_URL;

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes < 0) return 'Unknown size';
    if (bytes < 1024) return bytes + ' B';
    const units = ['KB','MB','GB','TB'];
    let value = bytes / 1024, unit = 0;
    while (value >= 1024 && unit < units.length - 1) { value /= 1024; unit += 1; }
    return value.toFixed(value >= 10 ? 1 : 2) + ' ' + units[unit];
  }
  function fileIcon(file) {
    const extension = (file.name.split('.').pop() || '').toLowerCase();
    if (file.type.startsWith('image/')) return 'IMG';
    if (file.type.startsWith('video/')) return 'VID';
    if (file.type.startsWith('audio/')) return 'AUD';
    if (['zip','7z','rar','tar','gz'].includes(extension)) return 'ZIP';
    if (['glb','gltf','fbx','obj','blend','usd','usdz'].includes(extension)) return '3D';
    if (['pdf','txt','md','doc','docx'].includes(extension)) return 'DOC';
    return extension.slice(0,4).toUpperCase() || 'FILE';
  }
  function revokePreviews() {
    previewUrls.forEach((url) => URL.revokeObjectURL(url));
    previewUrls.clear();
  }
  function addFiles(files) {
    Array.from(files || []).forEach((file) => {
      const duplicate = selectedFiles.some((existing) =>
        existing.name === file.name && existing.size === file.size && existing.lastModified === file.lastModified
      );
      if (!duplicate) selectedFiles.push(file);
    });
    renderFiles();
  }
  function renderFiles() {
    revokePreviews();
    fileList.replaceChildren();
    if (!selectedFiles.length) {
      const empty = document.createElement('div');
      empty.className = 'ga-upload-empty-files';
      empty.textContent = 'Your selected files will appear here.';
      fileList.appendChild(empty);
      fileCount.textContent = 'No files selected';
      return;
    }
    const total = selectedFiles.reduce((sum, file) => sum + file.size, 0);
    fileCount.textContent = selectedFiles.length + ' file' + (selectedFiles.length === 1 ? '' : 's') + ' selected · ' + formatBytes(total) + ' total';
    selectedFiles.forEach((file, index) => {
      const row = document.createElement('div');
      row.className = 'ga-upload-file-row';
      const icon = document.createElement('span');
      icon.className = 'ga-upload-file-icon';
      if (file.type.startsWith('image/')) {
        const image = document.createElement('img');
        const url = URL.createObjectURL(file);
        previewUrls.add(url);
        image.src = url;
        image.alt = '';
        icon.appendChild(image);
      } else {
        icon.textContent = fileIcon(file);
      }
      const copy = document.createElement('span');
      copy.className = 'ga-upload-file-copy';
      const name = document.createElement('strong');
      name.textContent = file.name;
      const meta = document.createElement('small');
      meta.textContent = formatBytes(file.size) + (file.type ? ' · ' + file.type : ' · file type not reported');
      copy.append(name, meta);
      const remove = document.createElement('button');
      remove.className = 'ga-upload-file-remove';
      remove.type = 'button';
      remove.dataset.removeFile = String(index);
      remove.setAttribute('aria-label', 'Remove ' + file.name);
      remove.textContent = '×';
      row.append(icon, copy, remove);
      fileList.appendChild(row);
    });
  }

  fileInput.addEventListener('change', () => {
    addFiles(fileInput.files);
    fileInput.value = '';
  });
  ['dragenter','dragover'].forEach((name) => dropzone.addEventListener(name, (event) => {
    event.preventDefault();
    dropzone.classList.add('is-dragover');
  }));
  ['dragleave','drop'].forEach((name) => dropzone.addEventListener(name, (event) => {
    event.preventDefault();
    dropzone.classList.remove('is-dragover');
  }));
  dropzone.addEventListener('drop', (event) => addFiles(event.dataTransfer && event.dataTransfer.files));
  fileList.addEventListener('click', (event) => {
    const button = event.target.closest('[data-remove-file]');
    if (!button) return;
    const index = Number(button.dataset.removeFile);
    if (!Number.isInteger(index) || index < 0 || index >= selectedFiles.length) return;
    selectedFiles.splice(index, 1);
    renderFiles();
  });

  function setStatus(title, message, ready) {
    status.replaceChildren();
    const strong = document.createElement('strong');
    strong.textContent = title;
    const span = document.createElement('span');
    span.textContent = message;
    status.append(strong, span);
    status.classList.toggle('is-ready', Boolean(ready));
  }
  function buildDetails(data) {
    const fields = [
      ['Submitter name','submitterName'],['Private contact email','contactEmail'],
      ['Public creator / studio name','creatorName'],['Creator profile / website','creatorLink'],
      ['Asset title','assetName'],['Category','category'],['Short description','shortDescription'],
      ['Full description','fullDescription'],['License / usage terms','license'],['Format / file type','format'],
      ['Supported software / platform','compatibility'],['Tags / keywords','tags'],['License notes / source URL','licenseNotes']
    ];
    const lines = [
      'GENEART — CREATOR ASSET SUBMISSION',
      'Submission status: Waiting for manual GeneArt review',
      'Publication: Not automatic; GeneArt approval is required',
      'Submission fee: Free','',
      'CREATOR AND ASSET DETAILS',
      ...fields.map(([label,key]) => label + ': ' + String(data.get(key) || '').trim()),
      '','ORIGINAL FILES TO UPLOAD',
      ...selectedFiles.map((file,index) => (index+1)+'. '+file.name+' — '+formatBytes(file.size)+(file.type?' — '+file.type:'')),
      '','CREATOR DECLARATIONS',
      'Ownership / distribution permission: '+(data.get('rightsConfirmed') || 'No'),
      'File safety confirmation: '+(data.get('safetyConfirmed') || 'No'),
      'Manual review acknowledgement: '+(data.get('reviewConfirmed') || 'No'),
      '','IMPORTANT',
      'Upload every original file listed above together with this details file to the GeneArt secure file request.',
      'The files are not published automatically. Wait for GeneArt review and approval.',
      'Prepared at: '+new Date().toISOString()
    ];
    return lines.join('\n')+'\n';
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (!selectedFiles.length) {
      setStatus('Choose at least one file','Select the original asset files before preparing your submission.',false);
      dropzone.focus();
      return;
    }
    const data = new FormData(form);
    const safeName = String(data.get('assetName') || 'GeneArt_Asset').trim()
      .replace(/[^a-z0-9_-]+/gi,'_').replace(/^_+|_+$/g,'').slice(0,60) || 'GeneArt_Asset';
    const uploadWindow = window.open(UPLOAD_REQUEST_URL,'_blank');
    if (uploadWindow) uploadWindow.opener = null;

    const blob = new Blob([buildDetails(data)],{type:'text/plain;charset=utf-8'});
    const objectUrl = URL.createObjectURL(blob);
    const download = document.createElement('a');
    download.href = objectUrl;
    download.download = safeName + '_GeneArt_SubmissionDetails.txt';
    document.body.appendChild(download);
    download.click();
    download.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl),2000);

    if (uploadWindow) {
      setStatus('Details prepared — finish the secure upload',
        'Your details file has been downloaded and the secure file-request page was opened. Add every selected original file and the downloaded details file there. GeneArt has not received the submission until that upload is completed.',true);
    } else {
      setStatus('Details prepared — open the secure upload link',
        'Your details file has been downloaded. Your browser blocked the new tab, so use the secure upload link above and add every selected original file plus the details file there.',true);
    }
  });

  const closeLink = document.querySelector('.ga-upload-close');
  document.addEventListener('keydown',(event) => {
    if (event.key === 'Escape' && closeLink) window.location.href = closeLink.href;
  });
  window.addEventListener('pagehide',revokePreviews,{once:true});
  renderFiles();
})();