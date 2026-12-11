const toolButtons = [...document.querySelectorAll('[data-tool]')];
const notice = document.getElementById('previewNotice');
const zoomValue = document.getElementById('zoomValue');
const artboard = document.getElementById('artboard');
const templateOverlay = document.getElementById('templateOverlay');
const templateGrid = document.getElementById('templateGrid');
const templateSearch = document.getElementById('templateSearch');
let zoom = 68;
let noticeTimer;
let activeTemplateFilter = 'All';

const templates = [
  {id:'social-post',name:'Social Post',category:'Social',size:'1080 × 1080 px',width:1080,height:1080,description:'Square post / brand quote',src:'templates/social-post.svg'},
  {id:'youtube-thumbnail',name:'YouTube Thumbnail',category:'Video',size:'1280 × 720 px',width:1280,height:720,description:'Video cover / creator content',src:'templates/youtube-thumbnail.svg'},
  {id:'poster-a4',name:'Editorial Poster',category:'Print',size:'900 × 1273 px',width:900,height:1273,description:'A4-inspired / event poster',src:'templates/poster-a4.svg'},
  {id:'story-vertical',name:'Story / Reel',category:'Social',size:'720 × 1280 px',width:720,height:1280,description:'Vertical story / mobile content',src:'templates/story-vertical.svg'},
  {id:'product-ad',name:'Product Advertisement',category:'Marketing',size:'1080 × 1350 px',width:1080,height:1350,description:'Product campaign / promotion',src:'templates/product-ad.svg'},
  {id:'channel-banner',name:'Channel Banner',category:'Video',size:'1280 × 720 px',width:1280,height:720,description:'Channel identity / header artwork',src:'templates/channel-banner.svg'}
];

function showNotice(message) {
  notice.textContent = message;
  notice.classList.add('show');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => notice.classList.remove('show'), 2600);
}
toolButtons.forEach(button => button.addEventListener('click', () => {
  toolButtons.forEach(item => item.classList.toggle('active', item === button));
  const name = button.dataset.tool;
  document.querySelector('.context-tool strong').textContent = name + ' Tool';
  showNotice(name + ' selected · tool behavior will be connected to the canvas engine next.');
}));

document.querySelectorAll('.dock-tab').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.dock-tab').forEach(item => item.classList.toggle('active', item === button));
  const panel = document.querySelector('.layers-panel .layer-list');
  if (button.dataset.panel === 'Layers') {
    panel.innerHTML = '<div class="layer-row selected"><span class="eye">◉</span><span class="layer-thumb thumb-type">T</span><div><strong>Editorial Typography</strong><small>Text layer</small></div><span class="lock">▢</span></div><div class="layer-row"><span class="eye">◉</span><span class="layer-thumb"><img src="../assets/features/screenshots/artora-canvas.svg" alt=""></span><div><strong>Portrait Subject</strong><small>Pixel layer</small></div><span class="lock">▢</span></div><div class="layer-row"><span class="eye">◉</span><span class="layer-thumb thumb-mask">◐</span><div><strong>Subject Mask</strong><small>Layer mask</small></div><span class="lock">▢</span></div><div class="layer-row"><span class="eye">◉</span><span class="layer-thumb thumb-bg">▧</span><div><strong>Background</strong><small>Pixel layer</small></div><span class="lock">▢</span></div>';
  } else {
    panel.innerHTML = '<div class="empty-panel-state">' + button.dataset.panel + ' panel<br><small>Panel controls will be connected in the next stage.</small></div>';
  }
}));

function updateZoom() {
  zoomValue.textContent = zoom + '%';
  artboard.style.transform = 'scale(' + (zoom / 68) + ')';
}
document.getElementById('zoomOut').addEventListener('click', () => { zoom = Math.max(25, zoom - 5); updateZoom(); });
document.getElementById('zoomIn').addEventListener('click', () => { zoom = Math.min(150, zoom + 5); updateZoom(); });
document.getElementById('fitCanvas').addEventListener('click', () => { zoom = 68; updateZoom(); showNotice('Canvas fit to workspace.'); });

function openTemplateLibrary() {
  templateOverlay.hidden = false;
  templateSearch.value = '';
  activeTemplateFilter = 'All';
  document.querySelectorAll('[data-template-filter]').forEach(button => button.classList.toggle('active', button.dataset.templateFilter === 'All'));
  renderTemplates();
  document.body.style.overflow = 'hidden';
  document.getElementById('closeTemplates').focus();
}
function closeTemplateLibrary() {
  templateOverlay.hidden = true;
  document.body.style.overflow = '';
}
function renderTemplates() {
  const query = templateSearch.value.trim().toLowerCase();
  const results = templates.filter(item => {
    const categoryMatch = activeTemplateFilter === 'All' || item.category === activeTemplateFilter;
    const queryMatch = (item.name + ' ' + item.category + ' ' + item.description).toLowerCase().includes(query);
    return categoryMatch && queryMatch;
  });
  templateGrid.innerHTML = results.length ? results.map(item => `
    <article class="template-card">
      <div class="template-preview"><img src="${item.src}" alt="${item.name} original Artora template preview" loading="lazy"></div>
      <div class="template-card-meta">
        <div class="template-card-top"><h3>${item.name}</h3><span class="free-tag">FREE</span></div>
        <p>${item.size} · ${item.category}</p>
        <button class="use-template" type="button" data-use-template="${item.id}">Use template →</button>
      </div>
    </article>`).join('') : '<div class="template-empty">No templates match your search.</div>';
}
function applyTemplate(id) {
  const item = templates.find(template => template.id === id);
  if (!item) return;
  const image = artboard.querySelector('img');
  image.src = item.src;
  image.alt = item.name + ' template preview';
  artboard.style.aspectRatio = item.width + ' / ' + item.height;
  artboard.querySelector('.artboard-tag').textContent = item.name.toUpperCase() + ' · FREE TEMPLATE';
  const docTitle = document.querySelector('.doc-tab span:nth-child(2)');
  if (docTitle) docTitle.textContent = item.name;
  document.querySelector('.canvas-breadcrumb strong').textContent = item.name;
  document.querySelector('.doc-tab-info').textContent = item.size + ' · RGB / 8';
  document.querySelector('.canvas-status span:first-child').textContent = '100% · ' + item.size + ' · RGB / 8-bit';
  document.querySelector('.canvas-status span:last-child').textContent = 'ARTORA / FREE TEMPLATE PREVIEW';
  closeTemplateLibrary();
  zoom = 68;
  updateZoom();
  showNotice(item.name + ' loaded on canvas · editable layers arrive with the editing engine.');
}
document.getElementById('openTemplates').addEventListener('click', openTemplateLibrary);
document.getElementById('canvasTemplates').addEventListener('click', openTemplateLibrary);
document.getElementById('closeTemplates').addEventListener('click', closeTemplateLibrary);
templateOverlay.addEventListener('click', event => { if (event.target === templateOverlay) closeTemplateLibrary(); });
templateGrid.addEventListener('click', event => {
  const button = event.target.closest('[data-use-template]');
  if (button) applyTemplate(button.dataset.useTemplate);
});
templateSearch.addEventListener('input', renderTemplates);
document.querySelectorAll('[data-template-filter]').forEach(button => button.addEventListener('click', () => {
  activeTemplateFilter = button.dataset.templateFilter;
  document.querySelectorAll('[data-template-filter]').forEach(item => item.classList.toggle('active', item === button));
  renderTemplates();
}));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !templateOverlay.hidden) closeTemplateLibrary();
});
document.querySelectorAll('.main-menus button,.top-actions button:not(#openTemplates),.new-tab,.canvas-controls button:not(#zoomOut):not(#zoomIn):not(#fitCanvas):not(#canvasTemplates),.layer-actions button,.layer-footer button,.panel-heading button').forEach(button => {
  button.addEventListener('click', () => showNotice('Workspace layout preview · this command will be wired to the editor engine next.'));
});
