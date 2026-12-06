/* ==========================================================
   GENEART — marketplace interactions
   Edit ASSETS to add or change marketplace demo listings.
   Edit CATEGORIES to connect your own web_icon PNG files.
   ========================================================== */

const CATEGORIES = [
  { name: "Textures & Materials", image: "textures.png", mark: "TX", tint: "#e9f1ff", ink: "#5579bd" },
  { name: "3D Models", image: "3d-models.png", mark: "3D", tint: "#e8f4f1", ink: "#438a7c" },
  { name: "3D Anime Models", image: "anime.png", mark: "AN", tint: "#f5eefa", ink: "#9a68a8" },
  { name: "VRoid / VRM", image: "vrm.png", mark: "VR", tint: "#f0edff", ink: "#7366bd" },
  { name: "Apps & Games", image: "games.png", mark: "GM", tint: "#e9edfb", ink: "#5a6eae" },
  { name: "Tools", image: "tools.png", mark: "TL", tint: "#f8efe5", ink: "#a87949" },
  { name: "Art", image: "art.png", mark: "AR", tint: "#f9eaf0", ink: "#b16c8b" },
  { name: "Music", image: "music.png", mark: "MU", tint: "#e8f4f7", ink: "#4c91a0" },
  { name: "Sound", image: "sound.png", mark: "SO", tint: "#edf2e8", ink: "#759256" },
  { name: "VFX", image: "vfx.png", mark: "FX", tint: "#f3ecff", ink: "#8b69c0" },
  { name: "Animation", image: "animation.png", mark: "AM", tint: "#e9effd", ink: "#5e78bd" },
  { name: "UI", image: "ui.png", mark: "UI", tint: "#edf0f7", ink: "#65728f" }
];

// These are visibly marked sample listings. Replace them with real catalog data before launch.
const ASSETS = [
  { id: "aurora-glass", name: "Aurora Glass Material Set", category: "Textures & Materials", type: "3d", price: "Free", image: "assets/previews/aurora-materials.svg", description: "A luminous material study with layered reflections, cool gradients and a polished glass finish. Use this sample listing to test the marketplace layout.", format: "Material study · Sample", compatibility: "Demo listing — verify engine compatibility", tags: ["glass", "material", "pbr", "iridescent"], featured: true, date: "2026-11-18" },
  { id: "sentinel-guardian", name: "Sentinel Guardian — 3D Concept", category: "3D Models", type: "3d", price: "Paid", image: "assets/previews/sentinel-character.svg", description: "A futuristic guardian concept for testing a character asset page, format metadata. No downloadable model is included in this sample.", format: "3D concept · Sample", compatibility: "Not specified", tags: ["character", "sci-fi", "robot", "3d"], featured: true, date: "2026-11-22" },
  { id: "celestial-avatar", name: "Celestial Avatar Concept", category: "3D Anime Models", type: "3d", price: "Free", image: "assets/previews/celestial-avatar.svg", description: "An anime-inspired avatar concept for previewing character listings. Add actual model files, rig details and usage permissions before publishing.", format: "Avatar concept · Sample", compatibility: "Not specified", tags: ["anime", "avatar", "character"], featured: true, date: "2026-11-20" },
  { id: "orbit-game-kit", name: "Orbit Game Interface Kit", category: "UI", type: "tool", price: "Paid", image: "assets/previews/pulse-ui.svg", description: "A clean futuristic interface concept with dashboard panels, status indicators and modular HUD elements.", format: "UI concept · Sample", compatibility: "Not specified", tags: ["ui", "hud", "interface", "game"], featured: true, date: "2026-11-16" },
  { id: "nebula-artwork", name: "Nebula — Abstract Artwork", category: "Art", type: "art", price: "Free", image: "assets/previews/nebula-art.svg", description: "An original abstract space-inspired artwork created for the GeneArt demo catalogue. Replace this preview with your own art listing when ready.", format: "Artwork preview · Sample", compatibility: "Digital image", tags: ["space", "abstract", "art", "nebula"], featured: true, date: "2026-11-24" },
  { id: "waveform-atmosphere", name: "Waveform Atmosphere", category: "Sound", type: "audio", price: "Paid", image: "assets/previews/waveform-sound.svg", description: "A visual sample for an ambience and sound-effects listing. Add a verified audio preview and a properly licensed download file before launch.", format: "Audio concept · Sample", compatibility: "Not specified", tags: ["sound", "ambience", "audio", "waveform"], featured: false, date: "2026-11-12" },
  { id: "motion-curves", name: "Motion Design Toolkit", category: "Animation", type: "motion", price: "Free", image: "assets/previews/motion-toolkit.svg", description: "A motion-design concept card for showcasing animation tools, workflow helpers and technical details.", format: "Toolkit concept · Sample", compatibility: "Not specified", tags: ["animation", "motion", "workflow"], featured: false, date: "2026-11-10" },
  { id: "vroid-studio", name: "Vroid Studio Character Study", category: "VRoid / VRM", type: "3d", price: "Paid", image: "assets/previews/vrm-character.svg", description: "A stylized avatar concept for a VRoid / VRM category listing. Verify model structure, permissions and supported applications before publishing.", format: "Avatar concept · Sample", compatibility: "Not specified", tags: ["vroid", "vrm", "avatar", "vtuber"], featured: false, date: "2026-11-08" },
  { id: "vfx-particles", name: "Prism Particle Effects", category: "VFX", type: "motion", price: "Free", image: "assets/previews/vfx-prism.svg", description: "A visual effects sample card for particle systems, glowing accents and realtime visual experiments.", format: "VFX concept · Sample", compatibility: "Not specified", tags: ["vfx", "particles", "glow", "realtime"], featured: false, date: "2026-11-06" },
  { id: "music-atmosphere", name: "Digital Atmosphere — Music", category: "Music", type: "audio", price: "Paid", image: "assets/previews/waveform-sound.svg", description: "A sample music listing layout. Add the audio file, preview player, license and attribution before publication.", format: "Music concept · Sample", compatibility: "Not specified", tags: ["music", "ambient", "soundtrack"], featured: false, date: "2026-11-04" },
  { id: "toolkit-utility", name: "Production Workflow Utility", category: "Tools", type: "tool", price: "Free", image: "assets/previews/motion-toolkit.svg", description: "A placeholder listing for production utilities, pipeline tools and workflow resources.", format: "Tool concept · Sample", compatibility: "Not specified", tags: ["tool", "utility", "workflow"], featured: false, date: "2026-11-02" },
  { id: "indie-game-pack", name: "Indie Game Starter Pack", category: "Apps & Games", type: "tool", price: "Paid", image: "assets/previews/orbit-game.svg", description: "A sample game-resource listing for testing category discovery and asset details. No game download is attached.", format: "Game resource concept · Sample", compatibility: "Not specified", tags: ["game", "indie", "starter", "app"], featured: false, date: "2026-10-29" }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const STORAGE_KEY = "geneart_saved_assets_v1";
const state = { category: "all", quickFilter: "all", search: "", type: "all", price: "all", sort: "featured", saved: readSaved() };
let toastTimer;

function readSaved() {
  try { const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); return Array.isArray(value) ? value : []; }
  catch { return []; }
}
function persistSaved() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.saved)); } catch (error) { console.warn("Saved assets could not be stored", error); } }
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}
function categoryCard(category) {
  const imagePath = `web_icon/${category.image}`;
  return `<button class="category-card" type="button" data-category="${escapeHTML(category.name)}" style="--category-bg:${category.tint};--category-ink:${category.ink};--category-tint:${category.tint}">
    <span class="category-art"><img src="${imagePath}" alt="" loading="lazy" onerror="this.remove();this.parentElement.insertAdjacentHTML('beforeend','<span class=\'category-fallback\'>${category.mark}</span>')"></span>
    <span class="category-meta"><strong>${escapeHTML(category.name)}</strong><span class="category-arrow">↗</span></span>
  </button>`;
}
function renderCategories() { $("#categoryGrid").innerHTML = CATEGORIES.map(categoryCard).join(""); }
function assetCard(asset) {
  const saved = state.saved.includes(asset.id);
  const priceClass = asset.price === "Free" ? "free" : "";
  return `<article class="asset-card">
    <div class="asset-preview"><img src="${escapeHTML(asset.image)}" alt="${escapeHTML(asset.name)}" loading="lazy"><span class="asset-kind">${escapeHTML(asset.category)}</span><button class="asset-save ${saved ? "is-saved" : ""}" type="button" data-save="${escapeHTML(asset.id)}" aria-label="${saved ? "Remove from" : "Save to"} favourites" aria-pressed="${saved}">${saved ? "♥" : "♡"}</button></div>
    <div class="asset-body"><span class="asset-category">${escapeHTML(asset.category)}</span><h3 title="${escapeHTML(asset.name)}">${escapeHTML(asset.name)}</h3><div class="asset-foot"><span class="asset-price ${priceClass}">${escapeHTML(asset.price)}</span><button class="asset-view" type="button" data-view="${escapeHTML(asset.id)}">View details <span>↗</span></button></div></div>
  </article>`;
}
function filteredAssets() {
  let list = ASSETS.filter(asset => {
    const searchable = `${asset.name} ${asset.category} ${asset.description} ${asset.tags.join(" ")}`.toLowerCase();
    const matchesSearch = !state.search || searchable.includes(state.search.toLowerCase());
    const matchesCategory = state.category === "all" || asset.category === state.category;
    const matchesType = state.type === "all" || asset.type === state.type || (state.type === "art" && asset.category === "Art");
    const matchesPrice = state.price === "all" || asset.price.toLowerCase() === state.price;
    const matchesQuick = state.quickFilter === "all" || (state.quickFilter === "free" && asset.price === "Free") || (state.quickFilter === "featured" && asset.featured) || (state.quickFilter === "saved" && state.saved.includes(asset.id));
    return matchesSearch && matchesCategory && matchesType && matchesPrice && matchesQuick;
  });
  if (state.sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
  else if (state.sort === "newest") list.sort((a, b) => b.date.localeCompare(a.date));
  else list.sort((a, b) => Number(b.featured) - Number(a.featured));
  return list;
}
function renderAssets() {
  const list = filteredAssets();
  $("#assetGrid").innerHTML = list.map(assetCard).join("");
  $("#emptyState").hidden = list.length !== 0;
  $("#assetGrid").hidden = list.length === 0;
  const descriptor = state.category !== "all" ? state.category : "all categories";
  $("#resultsLabel").textContent = `${list.length} sample ${list.length === 1 ? "asset" : "assets"} · ${descriptor}`;
  $("#savedCount").textContent = state.saved.length;
  $("#savedCount").hidden = state.saved.length === 0;
  $$(".filter-chip").forEach(button => button.classList.toggle("active", button.dataset.filter === state.quickFilter));
}
function syncControls() {
  $("#assetSearch").value = state.search;
  $("#typeFilter").value = state.type;
  $("#priceFilter").value = state.price;
  $("#sortSelect").value = state.sort;
}
function clearFilters() {
  Object.assign(state, { category: "all", quickFilter: "all", search: "", type: "all", price: "all", sort: "featured" });
  syncControls(); renderAssets();
}
function showToast(message) {
  const toast = $("#toast"); toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}
function openModal(content) {
  $("#modalContent").innerHTML = content;
  $("#modalBackdrop").hidden = false; document.body.classList.add("modal-open");
  $(".modal-panel").focus();
}
function closeModal() {
  $("#modalBackdrop").hidden = true; document.body.classList.remove("modal-open");
}
function showAsset(id) {
  const asset = ASSETS.find(item => item.id === id); if (!asset) return;
  const saved = state.saved.includes(asset.id);
  openModal(`<div class="detail-modal"><div class="detail-topline">GENEART / ${escapeHTML(asset.category.toUpperCase())} / SAMPLE LISTING</div><div class="detail-layout"><div class="detail-image"><img src="${escapeHTML(asset.image)}" alt="${escapeHTML(asset.name)}"></div><div class="detail-copy"><h2 id="modalTitle">${escapeHTML(asset.name)}</h2><p>${escapeHTML(asset.description)}</p><div class="detail-meta"><div><small>Category</small><strong>${escapeHTML(asset.category)}</strong></div><div><small>Price</small><strong>${escapeHTML(asset.price)}</strong></div><div><small>Format</small><strong>${escapeHTML(asset.format)}</strong></div><div><small>Compatibility</small><strong>${escapeHTML(asset.compatibility)}</strong></div></div><div class="detail-callout">Demonstration listing: a verified download, final license and production files have not been connected yet.</div><div class="detail-actions"><button class="button button-dark" type="button" data-modal-save="${escapeHTML(asset.id)}">${saved ? "♥ Saved" : "♡ Save asset"}</button><button class="button button-outline" type="button" data-modal-close>Close</button></div></div></div></div>`);
}
function showSaved() {
  const savedAssets = ASSETS.filter(asset => state.saved.includes(asset.id));
  openModal(`<div class="modal-info"><div class="eyebrow">YOUR PERSONAL SHORTLIST</div><h2 id="modalTitle">Saved assets</h2><p>${savedAssets.length ? "Your saved sample listings are collected here on this device." : "You haven't saved any assets yet. Use the heart on an asset card to add one here."}</p></div><div class="asset-grid saved-modal-grid">${savedAssets.map(assetCard).join("")}</div>`);
}
function showSupport() {
  openModal(`<div class="modal-info"><div class="eyebrow">GENEART / COMMUNITY</div><h2 id="modalTitle">Support the GeneArt project.</h2><p>Thank you for supporting the continued development of GeneArt and its digital marketplace.</p><div class="support-modal-grid"><a class="support-link" href="https://buymeacoffee.com/zgenenetworkstudio" target="_blank" rel="noopener noreferrer"><strong>Buy Me a Coffee ↗</strong><small>Project support</small></a><a class="support-link" href="https://ko-fi.com/zgenenetwork" target="_blank" rel="noopener noreferrer"><strong>Ko-fi ↗</strong><small>Project support</small></a><a class="support-link" href="https://www.patreon.com/cw/ZGeneNetworkStudio" target="_blank" rel="noopener noreferrer"><strong>Patreon ↗</strong><small>Membership page</small></a></div></div>`);
}
function toggleSaved(id) {
  if (state.saved.includes(id)) { state.saved = state.saved.filter(item => item !== id); showToast("Removed from saved assets"); }
  else { state.saved.push(id); showToast("Added to saved assets"); }
  persistSaved(); renderAssets();
}
function chooseCategory(name) {
  state.category = name; state.quickFilter = "all"; renderAssets();
  document.querySelector("#explore").scrollIntoView({ behavior: "smooth" });
}

// Category selection uses event delegation so newly rendered cards keep working.
document.addEventListener("click", event => {
  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) { chooseCategory(categoryButton.dataset.category); return; }
  const saveButton = event.target.closest("[data-save]");
  if (saveButton) { toggleSaved(saveButton.dataset.save); return; }
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) { showAsset(viewButton.dataset.view); return; }
  const modalSave = event.target.closest("[data-modal-save]");
  if (modalSave) { const id = modalSave.dataset.modalSave; toggleSaved(id); showAsset(id); return; }
  if (event.target.closest("[data-modal-close]")) { closeModal(); return; }
});

$("#assetSearch").addEventListener("input", event => { state.search = event.target.value.trim(); renderAssets(); });
$("#typeFilter").addEventListener("change", event => { state.type = event.target.value; renderAssets(); });
$("#priceFilter").addEventListener("change", event => { state.price = event.target.value; renderAssets(); });
$("#sortSelect").addEventListener("change", event => { state.sort = event.target.value; renderAssets(); });
$("#filterRow").addEventListener("click", event => { const button = event.target.closest("[data-filter]"); if (!button) return; state.quickFilter = button.dataset.filter; state.category = "all"; renderAssets(); });
$("#clearFilters").addEventListener("click", clearFilters);
$("#emptyClear").addEventListener("click", clearFilters);
$("#savedOpen").addEventListener("click", showSaved);
$("#supportButton").addEventListener("click", showSupport);
$("#footerSupport").addEventListener("click", showSupport);
$("#modalClose").addEventListener("click", closeModal);
$("#modalBackdrop").addEventListener("click", event => { if (event.target === $("#modalBackdrop")) closeModal(); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !$("#modalBackdrop").hidden) closeModal();
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); $("#assetSearch").focus(); }
});
const menuButton = $("#mobileMenuButton");
menuButton.addEventListener("click", () => { const isOpen = menuButton.getAttribute("aria-expanded") === "true"; menuButton.setAttribute("aria-expanded", String(!isOpen)); $("#mobileNav").hidden = isOpen; });
$$("#mobileNav a").forEach(link => link.addEventListener("click", () => { menuButton.setAttribute("aria-expanded", "false"); $("#mobileNav").hidden = true; }));

$("#currentYear").textContent = new Date().getFullYear();
renderCategories(); renderAssets();
window.addEventListener("load", () => { window.setTimeout(() => $("#pageLoader").classList.add("is-done"), 350); });
