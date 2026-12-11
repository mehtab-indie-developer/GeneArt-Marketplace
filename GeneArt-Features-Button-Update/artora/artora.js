const toolButtons = [...document.querySelectorAll('[data-tool]')];
const notice = document.getElementById('previewNotice');
const zoomValue = document.getElementById('zoomValue');
const artboard = document.getElementById('artboard');
const uiElements = document.getElementById('uiElements');
const youtubeOverlay = document.getElementById('youtubeOverlay');
const templateOverlay = document.getElementById('templateOverlay');
const templateGrid = document.getElementById('templateGrid');
const templateSearch = document.getElementById('templateSearch');
const layerList = document.querySelector('.layers-panel .layer-list');
const signatureOverlay = document.getElementById('signatureOverlay');
const tickOverlay = document.getElementById('tickOverlay');
let zoom = 68;
let noticeTimer;
let activeTemplateFilter = 'All';
let activeMode = 'photo';
let selectedComponent = null;
let componentCounter = 0;
let signatureDrawing = false;
let signatureHasInk = false;
const insertedComponents = [];

const templates = [
  {id:'social-post',name:'Social Post',category:'Social',mode:'photo',size:'1080 × 1080 px',width:1080,height:1080,description:'Square post / brand quote',src:'templates/social-post.svg'},
  {id:'youtube-thumbnail',name:'Creator Thumbnail',category:'YouTube',mode:'youtube',size:'1280 × 720 px',width:1280,height:720,description:'General YouTube thumbnail layout',src:'templates/youtube-thumbnail.svg',headline:'NEXT LEVEL',subtitle:'THE ULTIMATE GUIDE'},
  {id:'youtube-gaming',name:'Gaming Thumbnail',category:'YouTube',mode:'youtube',size:'1280 × 720 px',width:1280,height:720,description:'High-energy gaming video cover',src:'templates/youtube-gaming.svg',headline:'INSANE CLUTCH!',subtitle:'ONE MATCH CHANGED EVERYTHING'},
  {id:'youtube-tutorial',name:'Tutorial Thumbnail',category:'YouTube',mode:'youtube',size:'1280 × 720 px',width:1280,height:720,description:'Clean step-by-step tutorial cover',src:'templates/youtube-tutorial.svg',headline:'LEARN THIS NOW',subtitle:'A SIMPLE STEP-BY-STEP GUIDE'},
  {id:'youtube-reaction',name:'Reaction Thumbnail',category:'YouTube',mode:'youtube',size:'1280 × 720 px',width:1280,height:720,description:'Bright expressive reaction layout',src:'templates/youtube-reaction.svg',headline:'I CAN’T BELIEVE IT!',subtitle:'WAIT UNTIL THE END'},
  {id:'youtube-tech-review',name:'Tech Review Thumbnail',category:'YouTube',mode:'youtube',size:'1280 × 720 px',width:1280,height:720,description:'Dark premium tech review cover',src:'templates/youtube-tech-review.svg',headline:'WORTH THE HYPE?',subtitle:'HONEST REVIEW'},
  {id:'youtube-vlog',name:'Vlog Thumbnail',category:'YouTube',mode:'youtube',size:'1280 × 720 px',width:1280,height:720,description:'Travel and lifestyle video cover',src:'templates/youtube-vlog.svg',headline:'BEST DAY EVER',subtitle:'COME WITH ME'},
  {id:'youtube-howto',name:'How-to Thumbnail',category:'YouTube',mode:'youtube',size:'1280 × 720 px',width:1280,height:720,description:'Alternate creator tutorial cover',src:'templates/youtube-tutorial.svg',headline:'HOW TO DO IT',subtitle:'QUICK TIPS THAT WORK'},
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

const ticks = [
  {id:'blue',name:'Blue Tick',description:'Classic blue creator mark',base:'#1976ed',accent:'#fff',symbol:'✓',shape:'circle'},
  {id:'cco',name:'CCO Tick',description:'CCO creator community mark',base:'#214f78',accent:'#eaf7ff',symbol:'CCO',shape:'shield'},
  {id:'gold',name:'Golden Tick',description:'Gold premium creator mark',base:'#d8a52c',accent:'#3b2b0b',symbol:'✓',shape:'seal'},
  {id:'creator',name:'Creator Tick',description:'Creative profile badge',base:'#7959d8',accent:'#fff',symbol:'✦',shape:'circle'},
  {id:'official',name:'Official Tick',description:'Official-style design badge',base:'#2879a6',accent:'#fff',symbol:'✓',shape:'shield'},
  {id:'partner',name:'Partner Tick',description:'Partner artwork badge',base:'#269b8e',accent:'#fff',symbol:'◆',shape:'hex'},
  {id:'premium',name:'Premium Tick',description:'Premium gold badge',base:'#bd8c35',accent:'#231b0b',symbol:'★',shape:'seal'},
  {id:'staff',name:'Staff Tick',description:'Team / staff design badge',base:'#d86f38',accent:'#fff',symbol:'✓',shape:'circle'},
  {id:'artist',name:'Artist Tick',description:'Artist portfolio badge',base:'#d45b92',accent:'#fff',symbol:'✦',shape:'diamond'},
  {id:'verified',name:'Verified Tick',description:'Generic check design',base:'#2b91ca',accent:'#fff',symbol:'✓',shape:'circle'}
];

function showNotice(message) {
  notice.textContent = message;
  notice.classList.add('show');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => notice.classList.remove('show'), 2700);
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
  else if (panelName === 'YouTube') renderYouTubePanel();
  else layerList.innerHTML = '<div class="empty-panel-state">' + panelName + ' panel<br><small>Additional panel controls will be developed with the editor engine.</small></div>';
}
function setMode(mode, notify = true) {
  activeMode = ['ui','youtube'].includes(mode) ? mode : 'photo';
  if (activeMode === 'youtube' && artboard.dataset.activeTemplateMode !== 'youtube') {
    const defaultThumbnail = templates.find(item => item.id === 'youtube-gaming');
    if (defaultThumbnail) {
      artboard.querySelector(':scope > img').src = defaultThumbnail.src;
      artboard.style.aspectRatio = '16 / 9';
      artboard.dataset.activeTemplateMode = 'youtube';
      artboard.querySelector('.artboard-tag').textContent = 'YOUTUBE GAMING · 1280 × 720';
      document.getElementById('youtubeHeadline').textContent = defaultThumbnail.headline;
      document.getElementById('youtubeSubtitle').textContent = defaultThumbnail.subtitle;
      const title = document.querySelector('.doc-tab span:nth-child(2)');
      if (title) title.textContent = 'YouTube Gaming Thumbnail';
      document.querySelector('.canvas-breadcrumb strong').textContent = 'YouTube Gaming Thumbnail';
      document.querySelector('.doc-tab-info').textContent = '1280 × 720 px · RGB / 8';
      document.querySelector('.canvas-status span:first-child').textContent = '100% · 1280 × 720 px · RGB / 8-bit';
      document.querySelector('.canvas-status span:last-child').textContent = 'ARTORA / YOUTUBE THUMBNAIL STUDIO';
    }
  }
  document.querySelectorAll('[data-mode-button]').forEach(button => button.classList.toggle('active', button.dataset.modeButton === activeMode));
  artboard.classList.toggle('ui-mode', activeMode === 'ui');
  artboard.classList.toggle('youtube-mode', activeMode === 'youtube');
  youtubeOverlay.hidden = activeMode !== 'youtube';
  const label = document.querySelector('.context-tool strong');
  if (label) label.textContent = activeMode === 'ui' ? 'UI Select / Move' : activeMode === 'youtube' ? 'Thumbnail Select / Move' : 'Move Tool';
  const sync = document.querySelector('.sync-state');
  if (sync) sync.innerHTML = '<i></i> ' + (activeMode === 'ui' ? 'UI Design workspace' : activeMode === 'youtube' ? 'YouTube Thumbnail Studio' : 'Image editing workspace');
  activateDockTab(activeMode === 'ui' ? 'Components' : activeMode === 'youtube' ? 'YouTube' : 'Layers');
  if (notify) showNotice(activeMode === 'ui' ? 'UI Design mode · choose a UI template or add a component.' : activeMode === 'youtube' ? 'YouTube Studio · 1280 × 720 thumbnail workspace.' : 'Image mode · choose a creative template or prepare your image.');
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
  const base = ['<div class="layer-row"><span class="eye">◉</span><span class="layer-thumb thumb-type">T</span><div><strong>Template artwork</strong><small>Background / SVG</small></div><span class="lock">▢</span></div>'];
  const added = insertedComponents.map(item => `
    <div class="layer-row ${selectedComponent === item.element ? 'selected' : ''}" data-component-layer="${item.element.dataset.componentId}">
      <span class="eye" data-toggle-visible="${item.element.dataset.componentId}" title="Toggle visibility">${item.element.hidden ? '○' : '◉'}</span>
      <span class="layer-thumb thumb-type">${item.label.slice(0,1)}</span>
      <div><strong>${item.label}</strong><small>${item.kind}</small></div>
      <span class="lock">◇</span>
    </div>`).reverse();
  layerList.innerHTML = base.concat(added).join('') || '<div class="empty-panel-state">No layers yet.</div>';
}
function selectComponent(element) {
  selectedComponent = element;
  uiElements.querySelectorAll('.ui-element').forEach(item => item.classList.toggle('selected', item === element));
  renderLayers();
}
function bindElementDrag(element) {
  const handle = element.querySelector('.ui-drag-handle');
  if (!handle) return;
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
      const left = Math.max(0, Math.min(90, startLeft + (moveEvent.clientX - startX) * dxPct));
      const top = Math.max(0, Math.min(94, startTop + (moveEvent.clientY - startY) * dyPct));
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
function addDesignElement(label, content, kind = 'UI component', extraClass = '') {
  componentCounter += 1;
  const element = document.createElement('div');
  element.className = 'ui-element ' + extraClass;
  element.dataset.componentId = 'design-' + componentCounter;
  element.dataset.componentType = kind.toLowerCase().replace(/\s+/g,'-');
  element.style.left = (12 + ((componentCounter - 1) % 4) * 20) + '%';
  element.style.top = (18 + (Math.floor((componentCounter - 1) / 4) % 4) * 18) + '%';
  element.innerHTML = '<span class="ui-drag-handle" title="Drag to move">' + escapeHtml(label.toUpperCase()) + ' · DRAG</span>' + content;
  uiElements.appendChild(element);
  insertedComponents.push({element,label,kind});
  bindElementDrag(element);
  selectComponent(element);
  showNotice(label + ' added to the canvas · drag the blue handle to move it.');
  return element;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function clearComponents() {
  uiElements.innerHTML = '';
  insertedComponents.length = 0;
  selectedComponent = null;
  componentCounter = 0;
  renderLayers();
}
function addComponent(type) {
  const definition = components.find(item => item.id === type);
  if (!definition) return;
  addDesignElement(definition.name, componentMarkup(type), 'UI component');
}
function renderYouTubePanel() {
  layerList.innerHTML = `
   <div class="youtube-studio-panel">
    <p>THUMBNAIL WORKSPACE / 1280 × 720 PX</p>
    <label>Thumbnail headline<input id="ytHeadlineInput" type="text" maxlength="54" value="${escapeHtml(document.getElementById('youtubeHeadline').textContent)}"></label>
    <label>Supporting line<input id="ytSubtitleInput" type="text" maxlength="80" value="${escapeHtml(document.getElementById('youtubeSubtitle').textContent)}"></label>
    <div class="youtube-setting-row">
     <label>Text colour<input id="ytTextColor" type="color" value="#ffffff"></label>
     <label>Title size<input id="ytTextSize" type="range" min="25" max="100" value="68"></label>
    </div>
    <label class="youtube-check"><input id="ytShowSafeArea" type="checkbox"> Show safe-area guide</label>
    <button class="youtube-action" id="ytAddTitle" type="button">＋ Add editable title layer</button>
    <button class="youtube-action" id="ytAddCallout" type="button">＋ Add callout badge</button>
    <p>Tip: keep important words near the middle so they remain clear on smaller screens.</p>
   </div>`;
  const headline = document.getElementById('ytHeadlineInput');
  const subtitle = document.getElementById('ytSubtitleInput');
  const color = document.getElementById('ytTextColor');
  const size = document.getElementById('ytTextSize');
  const safe = document.getElementById('ytShowSafeArea');
  headline.addEventListener('input', () => document.getElementById('youtubeHeadline').textContent = headline.value.toUpperCase());
  subtitle.addEventListener('input', () => document.getElementById('youtubeSubtitle').textContent = subtitle.value.toUpperCase());
  color.addEventListener('input', () => document.getElementById('youtubeHeadline').style.color = color.value);
  size.addEventListener('input', () => document.getElementById('youtubeHeadline').style.fontSize = size.value + 'px');
  safe.addEventListener('change', () => youtubeOverlay.classList.toggle('show-safe',safe.checked));
  document.getElementById('ytAddTitle').addEventListener('click', () => addDesignElement('YouTube title','<div class="ui-element-content yt-custom-title" contenteditable="true" spellcheck="false">YOUR TITLE</div>','YouTube text layer','youtube-custom-element'));
  document.getElementById('ytAddCallout').addEventListener('click', () => addDesignElement('YouTube callout','<div class="ui-element-content yt-custom-callout" contenteditable="true" spellcheck="false">NEW</div>','YouTube callout','youtube-custom-element'));
}
function selectComponentInCanvas(element) {
  selectedComponent = element;
  uiElements.querySelectorAll('.ui-element').forEach(item => item.classList.toggle('selected', item === element));
  renderLayers();
}
function xmlEscape(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[char]));
}
function tickSvg(tick, customLabel = '') {
  const label = customLabel || tick.symbol;
  const base = tick.base;
  const accent = tick.accent;
  let shape = '';
  if (tick.shape === 'shield') shape = '<path d="M60 8 105 24v34q0 42-45 59Q15 100 15 58V24Z" fill="' + base + '" stroke="' + accent + '" stroke-width="4"/>';
  else if (tick.shape === 'seal') shape = '<path d="M60 5 72 14 88 9 96 24 112 31 108 48 116 60 108 73 112 89 96 96 88 112 72 106 60 117 48 106 32 112 24 96 8 89 12 73 4 60 12 48 8 31 24 24 32 9 48 14Z" fill="' + base + '" stroke="' + accent + '" stroke-width="3"/>';
  else if (tick.shape === 'hex') shape = '<path d="M34 7h52l27 53-27 53H34L7 60Z" fill="' + base + '" stroke="' + accent + '" stroke-width="4"/>';
  else if (tick.shape === 'diamond') shape = '<path d="M60 5 115 60 60 115 5 60Z" fill="' + base + '" stroke="' + accent + '" stroke-width="4"/>';
  else shape = '<circle cx="60" cy="60" r="52" fill="' + base + '" stroke="' + accent + '" stroke-width="4"/>';
  const isCco = tick.id === 'cco' || customLabel;
  const symbol = isCco ? '<text x="60" y="68" font-family="Arial" font-size="' + (label.length > 7 ? 20 : 28) + '" font-weight="bold" text-anchor="middle" fill="' + accent + '">' + xmlEscape(label) + '</text>' :
    '<path d="m34 62 17 17 37-42" fill="none" stroke="' + accent + '" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' + shape + symbol + '</svg>';
}
function svgData(svg) {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
function renderTickLibrary() {
  const grid = document.getElementById('tickGrid');
  grid.innerHTML = ticks.map(tick => `
    <button class="tick-card" type="button" data-add-tick="${tick.id}">
      ${tickSvg(tick)}
      <span><strong>${tick.name}</strong><small>${tick.description}</small></span>
    </button>`).join('');
}
function addTick(tick, customLabel = '') {
  const badgeSvg = tickSvg(tick, customLabel);
  const label = customLabel ? customLabel + ' Tick' : tick.name;
  const content = '<img class="stamp-image" alt="" src="' + svgData(badgeSvg) + '"><span class="stamp-caption">' + escapeHtml(label) + '</span>';
  addDesignElement(label,content,'Decorative badge','tick-stamp');
  closeTickLibrary();
}
function openOverlay(overlay) {
  overlay.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeOverlay(overlay) {
  overlay.hidden = true;
  if (templateOverlay.hidden && signatureOverlay.hidden && tickOverlay.hidden) document.body.style.overflow = '';
}
function openTemplateLibrary() {
  templateOverlay.hidden = false;
  templateSearch.value = '';
  activeTemplateFilter = activeMode === 'ui' ? 'UI / UX' : activeMode === 'youtube' ? 'YouTube' : 'All';
  document.querySelectorAll('[data-template-filter]').forEach(button => button.classList.toggle('active',button.dataset.templateFilter === activeTemplateFilter));
  renderTemplates();
  document.body.style.overflow = 'hidden';
  document.getElementById('closeTemplates').focus();
}
function closeTemplateLibrary() {
  templateOverlay.hidden = true;
  if (signatureOverlay.hidden && tickOverlay.hidden) document.body.style.overflow = '';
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
  const image = artboard.querySelector(':scope > img');
  image.src = item.src;
  image.alt = item.name + ' template preview';
  artboard.style.aspectRatio = item.width + ' / ' + item.height;
  artboard.dataset.activeTemplateMode = item.mode;
  artboard.classList.toggle('ui-mode', item.mode === 'ui');
  artboard.classList.toggle('youtube-mode', item.mode === 'youtube');
  artboard.querySelector('.artboard-tag').textContent = item.name.toUpperCase() + ' · FREE TEMPLATE';
  document.getElementById('youtubeHeadline').textContent = item.headline || 'YOUR VIDEO TITLE';
  document.getElementById('youtubeSubtitle').textContent = item.subtitle || 'THE STORY STARTS HERE';
  document.getElementById('youtubeHeadline').style.color = '#ffffff';
  document.getElementById('youtubeHeadline').style.fontSize = '';
  const docTitle = document.querySelector('.doc-tab span:nth-child(2)');
  if (docTitle) docTitle.textContent = item.name;
  document.querySelector('.canvas-breadcrumb strong').textContent = item.name;
  document.querySelector('.doc-tab-info').textContent = item.size + ' · RGB / 8';
  document.querySelector('.canvas-status span:first-child').textContent = '100% · ' + item.size + ' · RGB / 8-bit';
  document.querySelector('.canvas-status span:last-child').textContent = item.mode === 'ui' ? 'ARTORA / UI DESIGN TEMPLATE' : item.mode === 'youtube' ? 'ARTORA / YOUTUBE THUMBNAIL STUDIO' : 'ARTORA / IMAGE TEMPLATE PREVIEW';
  clearComponents();
  setMode(item.mode,false);
  closeTemplateLibrary();
  zoom = 68;
  updateZoom();
  showNotice(item.name + ' loaded on canvas.');
}

/* Signature Studio */
const signatureCanvas = document.getElementById('signatureCanvas');
const signatureContext = signatureCanvas.getContext('2d');
function signaturePoint(event) {
  const rect = signatureCanvas.getBoundingClientRect();
  return {x:(event.clientX-rect.left)*(signatureCanvas.width/rect.width),y:(event.clientY-rect.top)*(signatureCanvas.height/rect.height)};
}
signatureCanvas.addEventListener('pointerdown', event => {
  event.preventDefault();
  signatureDrawing = true;
  signatureHasInk = true;
  signatureCanvas.setPointerCapture(event.pointerId);
  const p = signaturePoint(event);
  signatureContext.beginPath();
  signatureContext.moveTo(p.x,p.y);
  signatureContext.lineCap = 'round';
  signatureContext.lineJoin = 'round';
  signatureContext.strokeStyle = document.getElementById('signatureColor').value;
  signatureContext.fillStyle = signatureContext.strokeStyle;
  signatureContext.lineWidth = Number(document.getElementById('signatureWidth').value) * (signatureCanvas.width/signatureCanvas.clientWidth);
  signatureContext.beginPath();
  signatureContext.arc(p.x,p.y,signatureContext.lineWidth/2,0,Math.PI*2);
  signatureContext.fill();
  signatureContext.beginPath();
  signatureContext.moveTo(p.x,p.y);
});
signatureCanvas.addEventListener('pointermove', event => {
  if (!signatureDrawing) return;
  const p = signaturePoint(event);
  signatureContext.lineTo(p.x,p.y);
  signatureContext.stroke();
});
function endSignatureStroke() { signatureDrawing = false; }
signatureCanvas.addEventListener('pointerup',endSignatureStroke);
signatureCanvas.addEventListener('pointercancel',endSignatureStroke);
document.getElementById('signatureColor').addEventListener('change', () => {});
document.getElementById('signatureWidth').addEventListener('change', () => {});
document.getElementById('clearSignature').addEventListener('click', () => {
  signatureContext.clearRect(0,0,signatureCanvas.width,signatureCanvas.height);
  signatureHasInk = false;
});
document.getElementById('downloadSignature').addEventListener('click', () => {
  if (!signatureHasInk) { showNotice('Draw your signature before downloading.'); return; }
  const link = document.createElement('a');
  link.href = signatureCanvas.toDataURL('image/png');
  link.download = 'artora-signature.png';
  link.click();
});
function openSignatureStudio() {
  signatureOverlay.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeSignatureStudio() {
  signatureOverlay.hidden = true;
  if (templateOverlay.hidden && tickOverlay.hidden) document.body.style.overflow = '';
}
document.querySelectorAll('[data-signature-tab]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-signature-tab]').forEach(item => item.classList.toggle('active',item === button));
  document.getElementById('signatureDrawPanel').hidden = button.dataset.signatureTab !== 'draw';
  document.getElementById('signatureTypePanel').hidden = button.dataset.signatureTab !== 'type';
}));
const signatureText = document.getElementById('signatureText');
const signatureFont = document.getElementById('signatureFont');
const typedPreview = document.getElementById('typedSignaturePreview');
function updateTypedSignature() {
  typedPreview.textContent = signatureText.value || 'Your signature';
  typedPreview.className = 'typed-signature-preview ' + (signatureFont.value === 'cursive' ? '' : signatureFont.value);
}
signatureText.addEventListener('input',updateTypedSignature);
signatureFont.addEventListener('change',updateTypedSignature);
document.getElementById('insertDrawnSignature').addEventListener('click', () => {
  if (!signatureHasInk) { showNotice('Draw your signature in the pad first.'); return; }
  const image = signatureCanvas.toDataURL('image/png');
  addDesignElement('Drawn signature','<img class="stamp-image" alt="Drawn signature" src="' + image + '">','Signature','signature-object');
  closeSignatureStudio();
});
document.getElementById('insertTypedSignature').addEventListener('click', () => {
  const text = signatureText.value.trim();
  if (!text) { showNotice('Type a name or signature first.'); return; }
  const font = signatureFont.value;
  addDesignElement('Typed signature','<span class="typed-signature ' + font + '" contenteditable="true" spellcheck="false">' + escapeHtml(text) + '</span>','Signature','signature-object');
  closeSignatureStudio();
});
document.getElementById('openSignature').addEventListener('click',openSignatureStudio);
document.getElementById('closeSignature').addEventListener('click',closeSignatureStudio);
signatureOverlay.addEventListener('click',event => {if(event.target===signatureOverlay)closeSignatureStudio();});

/* Tick Library */
function openTickLibrary() {
  renderTickLibrary();
  openOverlay(tickOverlay);
  document.getElementById('closeTickLibrary').focus();
}
function closeTickLibrary() { closeOverlay(tickOverlay); }
document.getElementById('openTickLibrary').addEventListener('click',openTickLibrary);
document.getElementById('closeTickLibrary').addEventListener('click',closeTickLibrary);
tickOverlay.addEventListener('click',event => {if(event.target===tickOverlay)closeTickLibrary();});
document.getElementById('tickGrid').addEventListener('click',event => {
  const button=event.target.closest('[data-add-tick]');
  if(!button)return;
  const tick=ticks.find(item=>item.id===button.dataset.addTick);
  if(tick)addTick(tick);
});
document.getElementById('addCustomTick').addEventListener('click',() => {
  const label=document.getElementById('customTickText').value.trim().toUpperCase();
  if(!label){showNotice('Enter a short custom badge label first.');return;}
  addTick({id:'custom',name:label,base:'#426e9d',accent:'#fff',symbol:label,shape:'shield'},label);
});

toolButtons.forEach(button => button.addEventListener('click', () => {
  toolButtons.forEach(item => item.classList.toggle('active', item === button));
  const name = button.dataset.tool;
  const label = document.querySelector('.context-tool strong');
  if (label) label.textContent = name + ' Tool';
  showNotice(name + ' selected · the full image editing engine will be connected next.');
}));

document.querySelectorAll('.dock-tab').forEach(button => button.addEventListener('click', () => {
  if (button.dataset.panel === 'YouTube') setMode('youtube');
  else activateDockTab(button.dataset.panel);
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
    if (record) selectComponentInCanvas(record.element);
  }
});
document.querySelectorAll('[data-mode-button]').forEach(button => button.addEventListener('click', () => setMode(button.dataset.modeButton)));
document.getElementById('zoomOut').addEventListener('click', () => { zoom = Math.max(25, zoom - 5); updateZoom(); });
document.getElementById('zoomIn').addEventListener('click', () => { zoom = Math.min(150, zoom + 5); updateZoom(); });
document.getElementById('fitCanvas').addEventListener('click', () => { zoom = 68; updateZoom(); showNotice('Canvas fit to workspace.'); });

document.getElementById('openTemplates').addEventListener('click',openTemplateLibrary);
document.getElementById('canvasTemplates').addEventListener('click',openTemplateLibrary);
document.getElementById('closeTemplates').addEventListener('click',closeTemplateLibrary);
templateOverlay.addEventListener('click',event => {if(event.target===templateOverlay)closeTemplateLibrary();});
templateGrid.addEventListener('click',event => {
  const button=event.target.closest('[data-use-template]');
  if(button)applyTemplate(button.dataset.useTemplate);
});
templateSearch.addEventListener('input',renderTemplates);
document.querySelectorAll('[data-template-filter]').forEach(button => button.addEventListener('click',() => {
  activeTemplateFilter=button.dataset.templateFilter;
  document.querySelectorAll('[data-template-filter]').forEach(item=>item.classList.toggle('active',item===button));
  renderTemplates();
}));
document.addEventListener('keydown',event => {
  if(event.key==='Escape'){
    if(!templateOverlay.hidden)closeTemplateLibrary();
    if(!signatureOverlay.hidden)closeSignatureStudio();
    if(!tickOverlay.hidden)closeTickLibrary();
  }
});
document.querySelectorAll('.main-menus button,.top-actions button:not(#openTemplates):not(#openSignature):not(#openTickLibrary):not([data-mode-button]),.new-tab,.canvas-controls button:not(#zoomOut):not(#zoomIn):not(#fitCanvas):not(#canvasTemplates),.layer-actions button,.layer-footer button,.panel-heading button').forEach(button => {
  button.addEventListener('click', () => showNotice('Workspace layout preview · this command will be wired to the editor engine next.'));
});

uiElements.addEventListener('click',event => {
  const element=event.target.closest('.ui-element');
  if(element)selectComponentInCanvas(element);
});
uiElements.addEventListener('dblclick',event => {
  const editable=event.target.closest('[contenteditable="true"]');
  if(editable){editable.focus();showNotice('Text is editable · click outside when finished.');}
});
setMode('photo',false);
renderLayers();
