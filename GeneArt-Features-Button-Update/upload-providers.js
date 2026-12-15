(() => {
  'use strict';

  const API_ENDPOINT = '/api/preview-upload';
  const MAX_IMAGES = 5;
  const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
  const MAX_TOTAL_BYTES = 32 * 1024 * 1024;

  const PROVIDERS = [
    {id:'google-drive',name:'Google Drive',icon:'▲',color:'#4285f4',hint:'Anyone with the link must have viewer access.',help:'Google Drive file links are prepared as download URLs. The file must be shared with anyone who has the link.',hosts:['drive.google.com','drive.usercontent.google.com','docs.google.com']},
    {id:'mega',name:'MEGA',icon:'M',color:'#e53935',hint:'MEGA share link; visitors may open MEGA to download.',help:'MEGA links are preserved because their encryption key is part of the share link. This is not labelled as a raw direct-download URL.',hosts:['mega.nz','mega.co.nz']},
    {id:'dropbox',name:'Dropbox',icon:'◆',color:'#1687f8',hint:'Paste a Dropbox shared file link.',help:'Dropbox links are switched to download mode (dl=1). Check the file sharing settings.',hosts:['dropbox.com','dropboxusercontent.com']},
    {id:'onedrive',name:'OneDrive',icon:'☁',color:'#2384df',hint:'Paste a OneDrive or SharePoint link.',help:'GeneArt adds download=1 where supported. OneDrive/SharePoint sharing permissions still apply.',hosts:['1drv.ms','onedrive.live.com','sharepoint.com']},
    {id:'mediafire',name:'MediaFire',icon:'✣',color:'#f05a43',hint:'Paste a MediaFire file share link.',help:'MediaFire creates its final download URL on its share page, so GeneArt preserves the share link.',hosts:['mediafire.com']},
    {id:'box',name:'Box',icon:'▣',color:'#1678d3',hint:'Paste a Box shared file link.',help:'GeneArt adds download=1 where supported. Box account and shared-link settings may limit direct downloads.',hosts:['box.com','boxusercontent.com']},
    {id:'pcloud',name:'pCloud',icon:'p',color:'#48a0d9',hint:'Paste a pCloud public share link.',help:'pCloud share links are preserved for pCloud to resolve. Enable public download access.',hosts:['pcloud.link','my.pcloud.com','pcloud.com']},
    {id:'github',name:'GitHub Releases',icon:'⌘',color:'#e8e0f7',hint:'Paste a GitHub Release asset URL.',help:'Public GitHub Release asset URLs are used as direct downloads.',hosts:['github.com']},
    {id:'direct',name:'Direct URL',icon:'↗',color:'#a88be4',hint:'Paste a direct HTTPS download URL.',help:'GeneArt keeps this HTTPS URL as provided. Check that it points to a downloadable file.',hosts:[]}
  ];

  const form = document.getElementById('gaCreatorUploadForm');
  const coverInput = document.getElementById('gaCoverImage');
  const galleryInput = document.getElementById('gaPreviewImages');
  const gallery = document.getElementById('gaPreviewImageGrid');
  const galleryCount = document.getElementById('gaPreviewImageCount');
  const mount = document.getElementById('gaStorageProviderMount');
  const status = document.getElementById('gaUploadStatus');

  if (!form || !coverInput || !galleryInput || !gallery || !mount || !status) return;

  let mainCover = null;
  let additionalImages = [];
  let chosenProvider = '';
  let downloadLinks = [];
  const objectUrls = new Set();

  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const sizeText = bytes => bytes < 1024 ? bytes + ' B' : (bytes / 1024 / 1024).toFixed(2) + ' MB';

  function setStatus(title, message, success = false) {
    status.replaceChildren(make('strong','',title),make('span','',message));
    status.classList.toggle('is-success',success);
    status.classList.toggle('is-error',!success);
  }

  function validImage(file) {
    const ext = String(file.name || '').split('.').pop().toLowerCase();
    const map = {webp:'image/webp',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg'};
    return Boolean(map[ext] && (!file.type || file.type === map[ext]));
  }

  function clearObjectUrls() {
    objectUrls.forEach(url => URL.revokeObjectURL(url));
    objectUrls.clear();
  }

  function renderGallery() {
    clearObjectUrls();
    gallery.replaceChildren();
    const all = [...(mainCover ? [mainCover] : []), ...additionalImages];
    const total = all.reduce((sum,file) => sum + file.size,0);
    galleryCount.textContent = all.length + ' / ' + MAX_IMAGES + ' preview images · ' + sizeText(total);
    if (!additionalImages.length) {
      gallery.appendChild(make('div','ga-upload-empty-files','Additional previews will appear here.'));
      return;
    }
    additionalImages.forEach((file,index) => {
      const card = make('article','ga-preview-image-card');
      const url = URL.createObjectURL(file);
      objectUrls.add(url);
      const image = document.createElement('img');
      image.src = url;
      image.alt = 'Additional preview ' + (index + 2);
      const caption = make('div','ga-preview-image-caption');
      caption.append(make('strong','', 'PREVIEW ' + (index + 2)), make('small','',file.name + ' · ' + sizeText(file.size)));
      const remove = make('button','ga-preview-image-remove','×');
      remove.type = 'button';
      remove.dataset.removePreview = String(index);
      remove.setAttribute('aria-label','Remove ' + file.name);
      card.append(image,caption,remove);
      gallery.appendChild(card);
    });
  }

  // Capture the cover before the legacy category script clears the file input value.
  coverInput.addEventListener('change',() => {
    const file = coverInput.files && coverInput.files[0];
    if (!file) return;
    if (!validImage(file) || file.size > MAX_IMAGE_BYTES) {
      mainCover = null;
      renderGallery();
      setStatus('Invalid cover image','Use a WEBP, PNG or JPG image no larger than 8 MB.',false);
      return;
    }
    mainCover = file;
    renderGallery();
  },true);

  galleryInput.addEventListener('change',() => {
    let warning = '';
    for (const file of Array.from(galleryInput.files || [])) {
      if (!validImage(file)) { warning = 'Only WEBP, PNG and JPG images are accepted.'; continue; }
      if (file.size > MAX_IMAGE_BYTES) { warning = 'Each preview image must be 8 MB or smaller.'; continue; }
      if (additionalImages.some(item => item.name === file.name && item.size === file.size && item.lastModified === file.lastModified)) continue;
      if (additionalImages.length >= MAX_IMAGES - 1) { warning = 'A maximum of 5 preview images is allowed, including the main cover.'; break; }
      const total = [...(mainCover ? [mainCover] : []),...additionalImages].reduce((sum,item) => sum + item.size,0);
      if (total + file.size > MAX_TOTAL_BYTES) { warning = 'All preview images together must be 32 MB or smaller.'; continue; }
      additionalImages.push(file);
    }
    galleryInput.value = '';
    renderGallery();
    if (warning) setStatus('Some images were not added',warning,false);
  });

  gallery.addEventListener('click',event => {
    const button = event.target.closest('[data-remove-preview]');
    if (!button) return;
    const index = Number(button.dataset.removePreview);
    if (Number.isInteger(index) && index >= 0 && index < additionalImages.length) {
      additionalImages.splice(index,1);
      renderGallery();
    }
  });

  function getProvider(id) { return PROVIDERS.find(provider => provider.id === id) || null; }

  function resolveLink(id, raw) {
    const provider = getProvider(id);
    if (!provider) throw new Error('Choose a storage provider first.');
    let url;
    try { url = new URL(String(raw || '').trim()); }
    catch (_) { throw new Error('Paste a valid HTTPS share link.'); }
    if (url.protocol !== 'https:') throw new Error('Only secure HTTPS links are accepted.');
    const hostname = url.hostname.toLowerCase();
    if (id !== 'direct' && !provider.hosts.some(host => hostname === host || hostname.endsWith('.' + host))) {
      throw new Error('This link does not match ' + provider.name + '. Select the correct provider or Direct URL.');
    }

    let downloadUrl = url.toString();
    let method = 'Share link preserved';
    if (id === 'google-drive') {
      const fileId = url.pathname.match(/\/file\/d\/([^/]+)/)?.[1] || url.searchParams.get('id');
      if (!fileId || !/^[a-zA-Z0-9_-]{10,}$/.test(fileId)) throw new Error('Could not find a Google Drive file ID. Paste a file share link, not a folder link.');
      downloadUrl = 'https://drive.google.com/uc?export=download&id=' + encodeURIComponent(fileId);
      method = 'Google Drive download URL prepared';
    } else if (id === 'dropbox') {
      url.searchParams.delete('raw');
      url.searchParams.set('dl','1');
      downloadUrl = url.toString();
      method = 'Dropbox download mode enabled';
    } else if (id === 'onedrive') {
      url.searchParams.set('download','1');
      downloadUrl = url.toString();
      method = 'OneDrive download parameter added (where supported)';
    } else if (id === 'box') {
      url.searchParams.set('download','1');
      downloadUrl = url.toString();
      method = 'Box download parameter added (where supported)';
    } else if (id === 'github') {
      if (!url.pathname.includes('/releases/download/')) throw new Error('Use a public GitHub Releases asset URL containing /releases/download/.');
      method = 'GitHub Release asset URL validated';
    } else if (id === 'direct') {
      method = 'Direct HTTPS URL validated';
    }
    return {id,name:provider.name,icon:provider.icon,color:provider.color,sourceUrl:url.toString(),downloadUrl,method,help:provider.help};
  }

  function renderLinks() {
    const list = mount.querySelector('#gaStorageLinksList');
    list.replaceChildren();
    if (!downloadLinks.length) {
      list.appendChild(make('div','ga-upload-empty-files','No downloadable links added yet. Add at least one link.'));
      return;
    }
    downloadLinks.forEach((item,index) => {
      const card = make('article','ga-storage-link-card');
      const icon = make('span','ga-provider-icon',item.icon);
      icon.style.setProperty('--provider-color',item.color);
      const copy = make('div','ga-storage-link-card-copy');
      copy.append(make('strong','',item.name + ' · ' + item.method),make('a','',item.downloadUrl));
      copy.lastChild.href = item.downloadUrl;
      copy.lastChild.target = '_blank';
      copy.lastChild.rel = 'noopener noreferrer';
      const remove = make('button','ga-storage-link-remove','×');
      remove.type = 'button';
      remove.dataset.removeLink = String(index);
      remove.setAttribute('aria-label','Remove ' + item.name + ' link');
      card.append(icon,copy,remove);
      list.appendChild(card);
    });
  }

  function renderProviderUI() {
    mount.replaceChildren();
    const heading = make('div','ga-upload-panel-title');
    const step = make('span','ga-upload-panel-step','B');
    const headingText = make('div');
    headingText.append(make('strong','', 'Downloadable asset storage'),make('small','', 'Choose a provider, then paste a public share link.'));
    heading.append(step,headingText);
    mount.appendChild(heading);

    const grid = make('div','ga-storage-provider-grid');
    grid.id = 'gaStorageProviderGrid';
    grid.setAttribute('role','group');
    grid.setAttribute('aria-label','Choose a download storage provider');
    PROVIDERS.forEach(provider => {
      const button = make('button','ga-storage-provider');
      button.type = 'button';
      button.dataset.provider = provider.id;
      button.setAttribute('aria-pressed','false');
      const icon = make('span','ga-provider-icon',provider.icon);
      icon.style.setProperty('--provider-color',provider.color);
      const copy = make('span','ga-storage-provider-copy');
      copy.append(make('strong','',provider.name),make('small','',provider.hint));
      button.append(icon,copy);
      button.addEventListener('click',() => {
        chosenProvider = provider.id;
        grid.querySelectorAll('[data-provider]').forEach(item => {
          const active = item === button;
          item.classList.toggle('is-active',active);
          item.setAttribute('aria-pressed',String(active));
        });
        mount.querySelector('#gaSelectedProviderIcon').textContent = provider.icon;
        mount.querySelector('#gaSelectedProviderIcon').style.setProperty('--provider-color',provider.color);
        mount.querySelector('#gaSelectedProviderName').textContent = provider.name;
        mount.querySelector('#gaSelectedProviderHint').textContent = provider.hint;
        mount.querySelector('#gaStorageProviderHelp').textContent = provider.help;
        const entry = mount.querySelector('#gaStorageLinkEntry');
        entry.hidden = false;
        const input = mount.querySelector('#gaStorageLinkUrl');
        input.placeholder = provider.id === 'direct' ? 'https://your-domain.com/file.zip' : 'Paste your ' + provider.name + ' share link';
        input.focus();
      });
      grid.appendChild(button);
    });
    mount.appendChild(grid);

    const entry = make('div','ga-storage-link-entry');
    entry.id = 'gaStorageLinkEntry';
    entry.hidden = true;
    const selected = make('div','ga-storage-selected-provider');
    const selectedIcon = make('span','ga-provider-icon','↗');
    selectedIcon.id = 'gaSelectedProviderIcon';
    const selectedText = make('span');
    const selectedName = make('strong','', 'Choose a provider');
    selectedName.id = 'gaSelectedProviderName';
    const selectedHint = make('small','', 'Paste a public share link below.');
    selectedHint.id = 'gaSelectedProviderHint';
    selectedText.append(selectedName,selectedHint);
    selected.append(selectedIcon,selectedText);
    const label = make('label','ga-storage-link-label','Paste the file or folder share link');
    label.htmlFor = 'gaStorageLinkUrl';
    const row = make('div','ga-storage-link-input-row');
    const input = make('input');
    input.type = 'url';
    input.id = 'gaStorageLinkUrl';
    input.inputMode = 'url';
    input.maxLength = 2000;
    input.placeholder = 'https://...';
    const add = make('button','','ADD LINK ＋');
    add.type = 'button';
    add.id = 'gaAddStorageLink';
    row.append(input,add);
    const help = make('p','ga-storage-provider-help','Make sure visitors have permission to download this file.');
    help.id = 'gaStorageProviderHelp';
    entry.append(selected,label,row,help);
    mount.appendChild(entry);

    const list = make('div','ga-storage-links-list');
    list.id = 'gaStorageLinksList';
    mount.appendChild(list);
    const statusBox = make('div','ga-storage-link-status','Add one or more public download links.');
    statusBox.id = 'gaStorageLinkStatus';
    mount.appendChild(statusBox);

    add.addEventListener('click',() => {
      try {
        const link = resolveLink(chosenProvider,input.value);
        if (downloadLinks.some(item => item.downloadUrl === link.downloadUrl)) throw new Error('That link has already been added.');
        downloadLinks.push(link);
        renderLinks();
        input.value = '';
        statusBox.textContent = link.method + '. Check that sharing allows public access.';
        statusBox.classList.remove('is-error');
        statusBox.classList.add('is-success');
        setStatus('Download link added',link.method + '. Add more providers for another file or a mirror.',true);
      } catch (error) {
        statusBox.textContent = error.message || 'Could not prepare this link.';
        statusBox.classList.add('is-error');
        statusBox.classList.remove('is-success');
        setStatus('Check the download link',error.message || 'Could not prepare this link.',false);
      }
    });
    list.addEventListener('click',event => {
      const button = event.target.closest('[data-remove-link]');
      if (!button) return;
      const index = Number(button.dataset.removeLink);
      if (Number.isInteger(index) && index >= 0 && index < downloadLinks.length) {
        downloadLinks.splice(index,1);
        renderLinks();
      }
    });
    input.addEventListener('keydown',event => {
      if (event.key === 'Enter') { event.preventDefault(); add.click(); }
    });
    renderLinks();
  }

  function checkCategoryCheckboxGroups() {
    for (const group of form.querySelectorAll('#gaCategoryFields [data-min-selected]')) {
      const min = Number(group.dataset.minSelected || 0);
      const selected = group.querySelectorAll('input[type="checkbox"]:checked').length;
      if (selected < min) {
        group.scrollIntoView({behavior:'smooth',block:'center'});
        setStatus('Complete the category options','Choose at least ' + min + ' option(s) for ' + group.querySelector('legend').textContent + '.',false);
        return false;
      }
    }
    return true;
  }

  async function uploadPreviewImages(data) {
    const payload = new FormData();
    payload.append('category',String(data.get('category') || 'Other'));
    payload.append('assetName',String(data.get('assetName') || 'GeneArt asset'));
    payload.append('files',mainCover,mainCover.name);
    additionalImages.forEach(file => payload.append('files',file,file.name));
    const response = await fetch(API_ENDPOINT,{method:'POST',body:payload,credentials:'same-origin'});
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.ok) {
      const error = new Error(result.error || 'GeneArt could not store the preview images.');
      error.code = result.code;
      throw error;
    }
    return Array.isArray(result.files) ? result.files : [];
  }


  function fieldValue(data,name) {
    const values = data.getAll(name).map(value => String(value).trim()).filter(Boolean);
    return values.length > 1 ? values : (values[0] || '');
  }

  async function publishVrmListing(data,previews) {
    const fields = {};
    const publicFieldNames = [
      'creatorName','creatorLink','shortDescription','fullDescription','license','tags',
      'avatarType','vrmVersion','modelVersion','polygonCount','textureResolution',
      'humanoidRig','expressions','eyeTracking','lipSync','springBones',
      'commercialUse','modification','redistribution','testedApps'
    ];
    publicFieldNames.forEach(name => {
      const value = fieldValue(data,name);
      if (value !== '') fields[name] = value;
    });
    const payload = {
      category: 'VRoid / VRM',
      name: String(data.get('assetName') || 'VRM Avatar').trim(),
      description: String(data.get('fullDescription') || data.get('shortDescription') || '').trim(),
      fields,
      previewImages: previews.map(item => item.url).filter(Boolean),
      downloadLinks: downloadLinks.map(item => ({
        name: item.name,
        downloadUrl: item.downloadUrl,
        method: item.method
      }))
    };
    const response = await fetch('/api/vrm-listings',{
      method:'POST',
      headers:{'Content-Type':'application/json',Accept:'application/json'},
      credentials:'same-origin',
      body:JSON.stringify(payload)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.ok) {
      const error = new Error(result.error || 'GeneArt could not publish the VRM listing.');
      error.code = result.code;
      throw error;
    }
    return result;
  }

  function downloadDetails(data,previews,published = false) {
    const rows = [];
    for (const [key,value] of data.entries()) {
      if (value instanceof File || ['files','rightsConfirmed','safetyConfirmed','reviewConfirmed'].includes(key)) continue;
      if (String(value).trim()) rows.push(key + ': ' + String(value).trim());
    }
    const lines = [
      'GENEART CREATOR ASSET SUBMISSION',
      published ? 'Review status: Published to the GeneArt VRM library' : 'Review status: Pending manual GeneArt review',
      published ? 'The VRM listing is live in the GeneArt catalogue.' : 'Publication is not automatic.',
      '',
      'CREATOR / LISTING / CATEGORY DETAILS',
      ...rows,
      '',
      'PREVIEW IMAGE URLS (STORED IN GENEART GITHUB)',
      ...previews.map((item,index) => (index + 1) + '. ' + item.name + ' — ' + item.url),
      '',
      'DOWNLOAD LINKS',
      ...downloadLinks.map((item,index) => (index + 1) + '. ' + item.name + ' — ' + item.downloadUrl + ' — ' + item.method),
      '',
      'CREATOR DECLARATIONS',
      'Rights confirmed: ' + (data.get('rightsConfirmed') ? 'Yes' : 'No'),
      'File safety confirmed: ' + (data.get('safetyConfirmed') ? 'Yes' : 'No'),
      'Manual review acknowledged: ' + (data.get('reviewConfirmed') ? 'Yes' : 'No'),
      '',
      'Original downloadable files remain on the selected providers.',
      'GeneArt must review and approve this listing before publication.',
      'Prepared: ' + new Date().toISOString()
    ];
    const blob = new Blob([lines.join('\n') + '\n'],{type:'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = String(data.get('assetName') || 'GeneArt_Asset').replace(/[^a-z0-9_-]+/gi,'_') + '_GeneArt_SubmissionDetails.txt';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url),2000);
  }

  // Document capture intercepts the form before the older submit handler opens MEGA.
  document.addEventListener('submit',async event => {
    if (event.target !== form) return;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();

    const data = new FormData(form);
    const category = String(data.get('category') || '');
    if (!category) { setStatus('Choose a category first','Select one of the ten category buttons at the top.',false); return; }
    if (!form.reportValidity() || !checkCategoryCheckboxGroups()) return;
    if (!mainCover) { setStatus('Add a cover image','Choose one main WEBP, PNG or JPG cover image.',false); document.querySelector('.ga-upload-cover-picker').scrollIntoView({behavior:'smooth',block:'center'}); return; }
    if (!downloadLinks.length) { setStatus('Add a download link','Choose a provider and add at least one public download link.',false); mount.scrollIntoView({behavior:'smooth',block:'center'}); return; }

    const images = [mainCover,...additionalImages];
    if (images.length > MAX_IMAGES || images.some(file => file.size > MAX_IMAGE_BYTES) || images.reduce((sum,file) => sum + file.size,0) > MAX_TOTAL_BYTES) {
      setStatus('Preview image limits exceeded','Use up to 5 images total, no more than 8 MB each and 32 MB combined.',false);
      return;
    }

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.classList.add('is-busy');
    try {
      setStatus('Uploading previews to GeneArt','The main cover and gallery images are being saved into the GeneArt GitHub assets folder. Keep this page open.',false);
      const uploaded = await uploadPreviewImages(data);
      if (uploaded.length !== images.length) throw new Error('GitHub did not confirm every preview image.');
      let published = false;
      if (category === 'VRoid / VRM') {
        setStatus('Publishing your VRM listing','Your preview images and Google Drive download link are being connected to the VRM catalogue.',false);
        await publishVrmListing(data,uploaded);
        published = true;
      }
      downloadDetails(data,uploaded,published);
      if (published) {
        setStatus('VRM listing published successfully','Your preview card and image detail page are now available in Explore → VRoid / VRM. The submission details TXT has also been downloaded.',true);
      } else {
        setStatus('Preview images uploaded — details prepared','Your preview images are stored in GeneArt. A submission details TXT has been downloaded; send it to the GeneArt review team. Downloadable files remain on the chosen provider.',true);
      }
    } catch (error) {
      const message = error.code === 'preview-upload-not-configured'
        ? 'Secure preview storage is not configured yet. Add a GitHub fine-grained token as the GENEART_GITHUB_TOKEN Worker secret before creators can upload previews.'
        : (error.message || 'Preview upload failed.');
      setStatus('Could not complete preview upload',message,false);
    } finally {
      button.disabled = false;
      button.classList.remove('is-busy');
    }
  },true);

  window.addEventListener('pagehide',clearObjectUrls,{once:true});
  renderProviderUI();
  renderGallery();
})();