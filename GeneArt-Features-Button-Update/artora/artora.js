const toolButtons = [...document.querySelectorAll('[data-tool]')];
const notice = document.getElementById('previewNotice');
const zoomValue = document.getElementById('zoomValue');
const artboard = document.getElementById('artboard');
const uiElements = document.getElementById('uiElements');
const templateOverlay = document.getElementById('templateOverlay');
const templateGrid = document.getElementById('templateGrid');
const templateSearch = document.getElementById('templateSearch');
const layerList = document.querySelector('.layers-panel .layer-list');
let zoom = 68;
let noticeTimer;
let activeTemplateFilter = 'All';
let activeMode = 'photo';
let selectedComponent = null;
let componentCounter = 0;
const insertedComponents = [];

const templates = [
  {id:'social-post',name:'Social Post',category:'Social',mode:'photo',size:'1080 × 1080 px',width:1080,height:1080,description:'Square post / brand quote',src:'templates/social-post.svg'},
  {id:'youtube-thumbnail',name:'YouTube Thumbnail',category:'Video',mode:'photo',size:'1280 × 720 px',width:1280,height:720,description:'Video cover / creator content',src:'templates/youtube-thumbnail.svg'},
  {id:'poster-a4',name:'Editorial Poster',category:'Print',mode:'photo',size:'900 × 1273 px',width:900,height:1273,description:'A4-inspired / event poster',src:'templates/poster-a4.svg'},
  {id:'story-vertical',name:'Story / Reel',category:'Social',mode:'photo',size:'720 × 1280 px',width:720,height:1280,description:'Vertical story / mobile content',src:'templates/story-vertical.svg'},
  {id:'product-ad',name:'Product Advertisement',category:'Marketing',mode:'photo',size:'1080 × 1350 px',width:1080,height:1350,description:'Product campaign / promotion',src:'templates/product-ad.svg'},
  {id:'channel-banner',name:'Channel Banner',category:'Video',mode:'photo',size:'1280 × 720 px',width:1280,height:720,description:'Channel identity / header artwork',src:'templates/channel-banner.svg'},
  {id:'ui-dashboard',name:'Web Dashboard',category:'UI / UX',mode:'ui',size:'1440 × 900 px',width:1440,height:900,description:'Desktop admin / analytics dashboard',src:'templates/ui-dashboard.svg'},
  {id:'ui-mobile-app',name:'Mobile App Screen',category:'UI / UX',mode:'ui',size:'430 × 900 px',width:430,height:900,description:'Mobile finance / account interface',src:'templates/ui-mobile-app.svg'},
  {id:'ui-login',name:'Login Experience',category:'UI / UX',mode:'ui',size:'1440 × 900 px',width:1440,height:900,description:'Desktop authentication screen',src:'templates/ui-login.svg'},
  {id:'ui-ecommerce',name:'E-commerce Landing',category:'UI / UX',mode:'ui',size:'1440 × 900 px',width:1440,height:900,description:'Online store / product landing page',src:'templates/ui-ecommerce.svg'}
];

const components = [
  {id:'button',name:'Button',icon:'▰',description:'Primary action button'},
  {id:'heading',name:'Heading',icon:'T',description:'Editable title text'},
  {id:'card',name:'Content Card',icon:'▣',description:'Title and supporting text'},
  {id:'input',name:'Input Field',icon:'▱',description:'Form input placeholder'},
  {id:'navbar',name:'Navigation Bar',icon:'☰',description:'Top navigation strip'},
  {id:'badge',name:'Badge',icon:'◉',description:'Status or category label'},
  {id:'avatar',name:'Avatar',icon:'●',description:'Profile image placeholder'},
  {id:'divider',name:'Divider',icon:'━',description:'Section separator'},
  {id:'image',name:'Image Placeholder',icon:'▧',description:'Visual content block'},
  {id:'label',name:'Body Text',icon:'Aa',description:'Editable supporting copy'}
];

function showNotice(message) {
  notice.textContent = message;
  notice.classList.add('show');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => notice.classList.remove('show'), 2600);
}
function updateZoom() {
  zoomValue.textContent = zoom + '%';
  artboard.style.transform = 'scale(' + (zoom / 68) + ')';
}
function activateDockTab(panelName) {
  document.querySelectorAll('.dock-tab').forEach(button => button.classList.toggle('active', button.dataset.panel === panelName));
  if (!layerList) return;
  if (panelName === 'Components') renderComponentPalette();
  else if (panelName === 'Layers') renderLayers();
  else layerList.innerHTML = '<div class="empty-panel-state">' + panelName + ' panel<br><small>Additional panel controls will be developed with the editor engine.</small></div>';
}
function setMode(mode, notify = true) {
  activeMode = mode === 'ui' ? 'ui' : 'photo';
  document.querySelectorAll('[data-mode-button]').forEach(button => button.classList.toggle('active', button.dataset.modeButton === activeMode));
  artboard.classList.toggle('ui-mode', activeMode === 'ui');
  const label = document.querySelector('.context-tool strong');
  if (label) label.textContent = activeMode === 'ui' ? 'UI Select / Move' : 'Move Tool';
  const sync = document.querySelector('.sync-state');
  if (sync) sync.innerHTML = '<i></i> ' + (activeMode === 'ui' ? 'UI Design workspace' : 'Image editing workspace');
  activateDockTab(activeMode === 'ui' ? 'Components' : 'Layers');
  if (notify) showNotice(activeMode === 'ui' ? 'UI Design mode · choose a UI template or add a component.' : 'Image mode · choose a creative template or prepare your image.');
}

function renderComponentPalette() {
  layerList.innerHTML = '<div class="component-palette">' + components.map(item => `
    <button type="button" data-add-component="${item.id}">
      <span class="component-icon">${item.icon}</span>
      <strong>${item.name}</strong>
      <small>${item.description}</small>
    </button>`).join('') + '<p class="component-palette-note">Select an element to add it to the canvas. Drag its blue handle to reposition it. Double-click editable text to change the label.</p></div>';
}
function componentMarkup(type) {
  switch (type) {
    case 'button': return '<button class="ui-element-content ui-el-button" contenteditable="true" spellcheck="false">Get started</button>';
    case 'heading': return '<div class="ui-element-content ui-el-heading" contenteditable="true" spellcheck="false">Your headline</div>';
    case 'card': return '<div class="ui-element-content ui-el-card" contenteditable="true" spellcheck="false"><strong>Card title</strong><span>Add a short supporting description to explain this section.</span></div>';
    case 'input': return '<div class="ui-element-content ui-el-input" contenteditable="true" spellcheck="false">Enter your text…</div>';
    case 'navbar': return '<div class="ui-element-content ui-el-navbar" contenteditable="true" spellcheck="false">BRAND　　Home　 Features　 About</div>';
    case 'badge': return '<div class="ui-element-content ui-el-badge" contenteditable="true" spellcheck="false">NEW</div>';
    case 'avatar': return '<div class="ui-element-content ui-el-avatar" aria-label="Avatar placeholder"></div>';
    case 'divider': return '<div class="ui-element-content ui-el-divider"></div>';
    case 'image': return '<div class="ui-element-content ui-el-image">▧ Image</div>';
    default: return '<div class="ui-element-content ui-el-label" contenteditable="true" spellcheck="false">Supporting text</div>';
  }
}
function renderLayers() {
  const base = [
    '<div class="layer-row"><span class="eye">◉</span><span class="layer-thumb thumb-type">T</span><div><strong>Template artwork</strong><small>Background / SVG</small></div><span class="lock">▢</span></div>'
  ];
  const added = insertedComponents.map(item => `
    <div class="layer-row ${selectedComponent === item.element ? 'selected' : ''}" data-component-layer="${item.element.dataset.componentId}">
      <span class="eye" data-toggle-visible="${item.element.dataset.componentId}" title="Toggle visibility">${item.element.hidden ? '○' : '◉'}</span>
      <span class="layer-thumb thumb-type">${item.label.slice(0,1)}</span>
      <div><strong>${item.label}</strong><small>UI component</small></div>
      <span class="lock">◇</span>
    </div>`).reverse();
  layerList.innerHTML = base.concat(added).join('') || '<div class="empty-panel-state">No layers yet.</div>';
}
function selectComponent(element) {
  selectedComponent = element;
  uiElements.querySelectorAll('.ui-element').forEach(item => item.classList.toggle('selected', item === element));
  renderLayers();
}
function addComponent(type) {
  const definition = components.find(item => item.id === type);
  if (!definition) return;
  componentCounter += 1;
  const element = document.createElement('div');
  element.className = 'ui-element';
  element.dataset.componentId = 'ui-' + componentCounter;
  element.dataset.componentType = type;
  element.style.left = (12 + ((componentCounter - 1) % 3) * 23) + '%';
  element.style.top = (18 + (Math.floor((componentCounter - 1) / 3) % 4) * 17) + '%';
  element.innerHTML = '<span class="ui-drag-handle" title="Drag to move">' + definition.name.toUpperCase() + ' · DRAG</span>' + componentMarkup(type);
  uiElements.appendChild(element);
  const record = {element,label:definition.name};
  insertedComponents.push(record);
  selectComponent(element);
  showNotice(definition.name + ' added · drag the blue handle to position it.');
}
function clearComponents() {
  uiElements.innerHTML = '';
  insertedComponents.length = 0;
  selectedComponent = null;
  componentCounter = 0;
  renderLayers();
}
function bindElementDrag(element) {
  const handle = element.querySelector('.ui-drag-handle');
  handle.addEventListener('pointerdown', event => {
    event.preventDefault();
    event.stopPropagation();
    selectComponent(element);
    const bounds = artboard.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const startLeft = parseFloat(element.style.left) || 0;
    const startTop = parseFloat(element.style.top) || 0;
    const dxPct = 100 / bounds.width;
    const dyPct = 100 / bounds.height;
    handle.setPointerCapture(event.pointerId);
    const move = moveEvent => {
      const left = Math.max(0, Math.min(86, startLeft + (moveEvent.clientX - startX) * dxPct));
      const top = Math.max(0, Math.min(92, startTop + (moveEvent.clientY - startY) * dyPct));
      element.style.left = left + '%';
      element.style.top = top + '%';
    };
    const finish = () => {
      handle.removeEventListener('pointermove',move);
      handle.removeEventListener('pointerup',finish);
      handle.removeEventListener('pointercancel',finish);
    };
    handle.addEventListener('pointermove',move);
    handle.addEventListener('pointerup',finish);
    handle.addEventListener('pointercancel',finish);
  });
}
const originalAddComponent = addComponent;
addComponent = function(type) {
  originalAddComponent(type);
  const latest = insertedComponents[insertedComponents.length - 1];
  if (latest) bindElementDrag(latest.element);
};
uiElements.addEventListener('click', event => {
  const element = event.target.closest('.ui-element');
  if (element) selectComponent(element);
});
uiElements.addEventListener('dblclick', event => {
  const editable = event.target.closest('[contenteditable="true"]');
  if (editable) {
    editable.focus();
    showNotice('Text is editable · click outside the element when finished.');
  }
});

toolButtons.forEach(button => button.addEventListener('click', () => {
  toolButtons.forEach(item => item.classList.toggle('active', item === button));
  const name = button.dataset.tool;
  const label = document.querySelector('.context-tool strong');
  if (label) label.textContent = name + ' Tool';
  showNotice(name + ' selected · the full image editing engine will be connected next.');
}));

document.querySelectorAll('.dock-tab').forEach(button => button.addEventListener('click', () => {
  activateDockTab(button.dataset.panel);
}));
layerList.addEventListener('click', event => {
  const addButton = event.target.closest('[data-add-component]');
  if (addButton) { addComponent(addButton.dataset.addComponent); return; }
  const visibility = event.target.closest('[data-toggle-visible]');
  if (visibility) {
    const record = insertedComponents.find(item => item.element.dataset.componentId === visibility.dataset.toggleVisible);
    if (record) { record.element.hidden = !record.element.hidden; renderLayers(); }
    return;
  }
  const layer = event.target.closest('[data-component-layer]');
  if (layer) {
    const record = insertedComponents.find(item => item.element.dataset.componentId === layer.dataset.componentLayer);
    if (record) selectComponent(record.element);
  }
});
document.querySelectorAll('[data-mode-button]').forEach(button => button.addEventListener('click', () => setMode(button.dataset.modeButton)));
document.getElementById('zoomOut').addEventListener('click', () => { zoom = Math.max(25, zoom - 5); updateZoom(); });
document.getElementById('zoomIn').addEventListener('click', () => { zoom = Math.min(150, zoom + 5); updateZoom(); });
document.getElementById('fitCanvas').addEventListener('click', () => { zoom = 68; updateZoom(); showNotice('Canvas fit to workspace.'); });

function openTemplateLibrary() {
  templateOverlay.hidden = false;
  templateSearch.value = '';
  activeTemplateFilter = activeMode === 'ui' ? 'UI / UX' : 'All';
  document.querySelectorAll('[data-template-filter]').forEach(button => button.classList.toggle('active', button.dataset.templateFilter === activeTemplateFilter));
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
  artboard.classList.toggle('ui-mode', item.mode === 'ui');
  artboard.querySelector('.artboard-tag').textContent = item.name.toUpperCase() + ' · FREE TEMPLATE';
  const docTitle = document.querySelector('.doc-tab span:nth-child(2)');
  if (docTitle) docTitle.textContent = item.name;
  document.querySelector('.canvas-breadcrumb strong').textContent = item.name;
  document.querySelector('.doc-tab-info').textContent = item.size + ' · RGB / 8';
  document.querySelector('.canvas-status span:first-child').textContent = '100% · ' + item.size + ' · RGB / 8-bit';
  document.querySelector('.canvas-status span:last-child').textContent = item.mode === 'ui' ? 'ARTORA / UI DESIGN TEMPLATE' : 'ARTORA / IMAGE TEMPLATE PREVIEW';
  clearComponents();
  setMode(item.mode, false);
  closeTemplateLibrary();
  zoom = 68;
  updateZoom();
  showNotice(item.name + ' loaded on canvas.');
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
setMode('photo',false);
renderLayers();
