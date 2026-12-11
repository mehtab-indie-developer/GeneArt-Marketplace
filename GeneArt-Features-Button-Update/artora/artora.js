const toolButtons = [...document.querySelectorAll('[data-tool]')];
const notice = document.getElementById('previewNotice');
const zoomValue = document.getElementById('zoomValue');
const artboard = document.getElementById('artboard');
let zoom = 68;
let noticeTimer;
function showNotice(message) {
  notice.textContent = message;
  notice.classList.add('show');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => notice.classList.remove('show'), 2400);
}
toolButtons.forEach(button => button.addEventListener('click', () => {
  toolButtons.forEach(item => item.classList.toggle('active', item === button));
  const name = button.dataset.tool;
  document.querySelector('.context-tool strong').textContent = name + ' Tool';
  showNotice(name + ' tool selected · editing behavior will be connected next.');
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
document.querySelectorAll('.main-menus button,.top-actions button,.new-tab,.canvas-controls button:not(#zoomOut):not(#zoomIn):not(#fitCanvas),.layer-actions button,.layer-footer button,.panel-heading button').forEach(button => {
  button.addEventListener('click', () => showNotice('Workspace layout preview · editing commands will be added after the editor shell is approved.'));
});
