/* ==========================================================
   GENEART — marketplace interactions
   Edit ASSETS to add or change marketplace demo listings.
   Edit CATEGORIES to connect your own web_icon PNG files.
   Add real platform downloads with downloads: [{ platform: "Blender", url: "https://..." }].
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

// Suggested platform tags for the demo catalogue. Confirm these against each real file before publishing.
const PLATFORM_TARGETS = {
  "Textures & Materials": ["Blender", "Unreal Engine", "Unity"],
  "3D Models": ["Blender", "Unreal Engine", "Unity"],
  "3D Anime Models": ["Blender", "VRoid Studio", "VRChat"],
  "VRoid / VRM": ["VRoid Studio", "VRChat", "Blender"],
  "Apps & Games": ["Windows", "macOS", "Unity"],
  "Tools": ["Windows", "macOS"],
  "Art": ["PNG", "JPG"],
  "Music": ["WAV", "MP3"],
  "Sound": ["WAV", "MP3"],
  "VFX": ["Unreal Engine", "Unity", "Blender"],
  "Animation": ["Blender", "Unreal Engine", "Unity"],
  "UI": ["Unreal Engine", "Unity", "Godot"]
};
const PLATFORM_MARKS = {
  "Blender": "BL", "Unreal Engine": "UE", "Unity": "U", "Godot": "G",
  "VRoid Studio": "VR", "VRChat": "VC", "Windows": "⊞", "macOS": "⌘",
  "PNG": "PNG", "JPG": "JPG", "WAV": "WAV", "MP3": "MP3"
};
function platformsFor(asset) { return asset.platforms || PLATFORM_TARGETS[asset.category] || []; }
function platformBadge(platform, compact = false) {
  const mark = PLATFORM_MARKS[platform] || platform.slice(0, 2).toUpperCase();
  return `<span class="platform-chip${compact ? " platform-chip-compact" : ""}" title="${escapeHTML(platform)}"><span class="platform-symbol" aria-hidden="true">${escapeHTML(mark)}</span><span>${escapeHTML(platform)}</span></span>`;
}
function safeExternalUrl(value) {
  try { const url = new URL(String(value || ""), window.location.href); return ["https:", "http:"].includes(url.protocol) ? url.href : ""; }
  catch { return ""; }
}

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
  const platforms = platformsFor(asset);
  const platformPreview = platforms.slice(0, 3).map(platform => platformBadge(platform, true)).join("");
  const extra = platforms.length > 3 ? `<span class="platform-more">+${platforms.length - 3}</span>` : "";
  return `<article class="asset-card" data-asset="${escapeHTML(asset.id)}" tabindex="0" aria-label="Open details for ${escapeHTML(asset.name)}">
    <div class="asset-preview">
      <img src="${escapeHTML(asset.image)}" alt="${escapeHTML(asset.name)}" loading="lazy">
      <span class="asset-kind">${escapeHTML(asset.category)}</span>
      <button class="asset-save ${saved ? "is-saved" : ""}" type="button" data-save="${escapeHTML(asset.id)}" aria-label="${saved ? "Remove from" : "Save to"} favourites" aria-pressed="${saved}">${saved ? "♥" : "♡"}</button>
      <span class="asset-open-hint">VIEW DETAILS <b>↗</b></span>
    </div>
    <div class="asset-body">
      <span class="asset-category">${escapeHTML(asset.category)}</span>
      <h3 title="${escapeHTML(asset.name)}">${escapeHTML(asset.name)}</h3>
      <div class="asset-platforms" aria-label="Suggested target platforms">${platformPreview}${extra}</div>
      <div class="asset-foot"><span class="asset-price ${priceClass}">${escapeHTML(asset.price)}</span><button class="asset-view" type="button" data-view="${escapeHTML(asset.id)}">Full details <span>↗</span></button></div>
    </div>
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
  const asset = ASSETS.find(item => item.id === id);
  if (!asset) return;
  const saved = state.saved.includes(asset.id);
  const platforms = platformsFor(asset);
  const downloads = Array.isArray(asset.downloads) ? asset.downloads : [];
  const downloadByPlatform = new Map(downloads.map(item => [item.platform, safeExternalUrl(item.url)]));
  const downloadButtons = platforms.map(platform => {
    const url = downloadByPlatform.get(platform) || "";
    const mark = PLATFORM_MARKS[platform] || platform.slice(0, 2).toUpperCase();
    return url
      ? `<a class="platform-download" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer"><span class="platform-symbol" aria-hidden="true">${escapeHTML(mark)}</span><span class="platform-download-copy"><strong>${escapeHTML(platform)}</strong><small>Open download ↗</small></span><span class="platform-download-arrow">↗</span></a>`
      : `<button class="platform-download is-pending" type="button" disabled aria-label="${escapeHTML(platform)} download link not connected"><span class="platform-symbol" aria-hidden="true">${escapeHTML(mark)}</span><span class="platform-download-copy"><strong>${escapeHTML(platform)}</strong><small>Download link not connected</small></span><span class="platform-pending-mark" aria-hidden="true">—</span></button>`;
  }).join("");
  const firstDownloadUrl = platforms.map(platform => downloadByPlatform.get(platform)).find(Boolean) || "";
  const hasDownload = Boolean(firstDownloadUrl);
  const tags = (asset.tags || []).map(tag => `<span class="detail-tag">${escapeHTML(tag)}</span>`).join("");
  openModal(`<div class="detail-modal">
    <div class="detail-topline">GENEART / ${escapeHTML(asset.category.toUpperCase())} / ASSET DETAILS</div>
    <div class="detail-layout">
      <div class="detail-visual-column">
        <div class="detail-image"><img src="${escapeHTML(asset.image)}" alt="${escapeHTML(asset.name)}"></div>
        <div class="detail-visual-note"><span class="detail-live-dot"></span> MARKETPLACE PREVIEW <span>DEMO ITEM</span></div>
      </div>
      <div class="detail-copy">
        <div class="detail-title-row"><span class="detail-category-pill">${escapeHTML(asset.category)}</span><span class="detail-price-pill ${asset.price === "Free" ? "is-free" : ""}">${escapeHTML(asset.price)}</span></div>
        <h2 id="modalTitle">${escapeHTML(asset.name)}</h2>
        <p class="detail-description">${escapeHTML(asset.description)}</p>
        <div class="detail-meta">
          <div><small>FILE FORMAT</small><strong>${escapeHTML(asset.format || "Not specified")}</strong></div>
          <div><small>ASSET TYPE</small><strong>${escapeHTML(asset.type || "Digital resource").toUpperCase()}</strong></div>
          <div><small>COMPATIBILITY</small><strong>${escapeHTML(asset.compatibility || "Not verified")}</strong></div>
          <div><small>LISTING STATUS</small><strong>Demo preview</strong></div>
          <div class="detail-meta-wide"><small>LICENSE / USAGE</small><strong>${escapeHTML(asset.license || "Sample listing — confirm license before use")}</strong></div>
        </div>
        <div class="detail-primary-download">
          ${hasDownload ? `<a class="button button-download-primary" href="${escapeHTML(firstDownloadUrl)}" target="_blank" rel="noopener noreferrer">Download asset <span>↓</span></a>` : `<button class="button button-download-primary" type="button" disabled>Download unavailable <span>↓</span></button>`}
          <span>${hasDownload ? "Choose a platform-specific file below" : "Sample item · no real file attached"}</span>
        </div>
        <div class="detail-platform-block">
          <div class="detail-section-heading"><span>PLATFORM & FILE SUPPORT</span><small>Suggested targets · verify before use</small></div>
          <div class="detail-platform-list">${platforms.map(platform => platformBadge(platform)).join("")}</div>
        </div>
        <div class="detail-download-block">
          <div class="detail-section-heading"><span>DOWNLOAD OPTIONS</span><small>${hasDownload ? "Choose your platform" : "Files not connected yet"}</small></div>
          <div class="platform-download-list">${downloadButtons}</div>
          ${hasDownload ? "" : `<div class="download-pending-note"><span aria-hidden="true">ⓘ</span> This is a demonstration listing. Add a real file URL to this asset's <code>downloads</code> array in <code>app.js</code> to activate its download button.</div>`}
        </div>
        <div class="detail-tags">${tags}</div>
        <div class="detail-actions"><button class="button button-dark" type="button" data-modal-save="${escapeHTML(asset.id)}">${saved ? "♥ Saved to favourites" : "♡ Save asset"}</button><button class="button button-outline" type="button" data-modal-close>Close details</button></div>
      </div>
    </div>
  </div>`);
}
function showSaved() {
  const savedAssets = ASSETS.filter(asset => state.saved.includes(asset.id));
  openModal(`<div class="modal-info"><div class="eyebrow">YOUR PERSONAL SHORTLIST</div><h2 id="modalTitle">Saved assets</h2><p>${savedAssets.length ? "Your saved sample listings are collected here on this device." : "You haven't saved any assets yet. Use the heart on an asset card to add one here."}</p></div><div class="asset-grid saved-modal-grid">${savedAssets.map(assetCard).join("")}</div>`);
}
function showSupport() {
  openModal(`<div class="modal-info"><div class="eyebrow">GENEART / COMMUNITY</div><h2 id="modalTitle">Support the GeneArt project.</h2><p>Thank you for supporting the continued development of GeneArt and its digital marketplace.</p><div class="support-modal-grid"><a class="support-link" href="https://buymeacoffee.com/zgenenetworkstudio" target="_blank" rel="noopener noreferrer"><strong>Buy Me a Coffee ↗</strong><small>Project support</small></a><a class="support-link" href="https://ko-fi.com/zgenenetwork" target="_blank" rel="noopener noreferrer"><strong>Ko-fi ↗</strong><small>Project support</small></a><a class="support-link" href="https://www.patreon.com/cw/ZGeneNetworkStudio" target="_blank" rel="noopener noreferrer"><strong>Patreon ↗</strong><small>Membership page</small></a></div></div>`);
}
let documentaryPreviousFocus = null;
function openAboutDocumentary() {
  const page = $("#aboutDocumentary");
  if (!page) {
    console.error("GeneArt About Us page is missing from index.html");
    showToast("About Us page is not available. Please refresh the website.");
    return;
  }
  documentaryPreviousFocus = document.activeElement;
  page.hidden = false;
  document.body.classList.add("documentary-open");
  page.focus({ preventScroll: true });
  const closeButton = $("#aboutDocumentaryClose");
  if (closeButton) closeButton.focus({ preventScroll: true });
}
function closeAboutDocumentary() {
  const page = $("#aboutDocumentary");
  if (!page || page.hidden) return;
  page.hidden = true;
  document.body.classList.remove("documentary-open");
  if (documentaryPreviousFocus && typeof documentaryPreviousFocus.focus === "function") {
    documentaryPreviousFocus.focus({ preventScroll: true });
  } else {
    const trigger = $("#aboutDocumentaryButton");
    if (trigger) trigger.focus({ preventScroll: true });
  }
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

/* ----------------------------------------------------------
   GENEART INTERFACE AUDIO
   Soft Web Audio tones are generated in the browser. No audio
   files or external libraries are required. Audio begins only
   after the visitor interacts with the page; use the speaker
   control in the header to mute or enable it.
   ---------------------------------------------------------- */
const SOUND_KEY = "geneart_interface_sound_v1";
let soundEnabled = (() => {
  try { return localStorage.getItem(SOUND_KEY) !== "off"; }
  catch { return true; }
})();
let audioContext = null;
let lastScrollSoundAt = 0;
let lastScrollSoundY = window.scrollY;
let scrollSoundDistance = 0;

function getAudioContext() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioContext = new AudioContextClass();
  }
  if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
  return audioContext;
}
function playTone(startFrequency, endFrequency, duration, volume, waveform = "sine", delay = 0) {
  if (!soundEnabled) return;
  const context = getAudioContext();
  if (!context) return;
  const play = () => {
    if (!soundEnabled || !audioContext || audioContext.state !== "running") return;
    const now = audioContext.currentTime + delay;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = waveform;
    oscillator.frequency.setValueAtTime(startFrequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(30, endFrequency), now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + Math.min(0.012, duration * 0.28));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.012);
  };
  if (context.state === "running") play();
  else context.resume().then(play).catch(() => {});
}
function playInterfaceSound(kind = "click") {
  if (!soundEnabled) return;
  if (kind === "scroll") {
    playTone(820, 610, 0.045, 0.009, "sine");
    return;
  }
  if (kind === "open") {
    playTone(390, 620, 0.09, 0.018, "sine");
    playTone(780, 1040, 0.065, 0.006, "sine", 0.025);
    return;
  }
  if (kind === "toggle") {
    playTone(500, 760, 0.07, 0.016, "triangle");
    return;
  }
  playTone(620, 840, 0.045, 0.012, "sine");
}
function renderSoundControl() {
  const actions = $(".header-actions");
  if (!actions || $("#soundToggle")) return;
  const control = document.createElement("button");
  control.className = "icon-button sound-toggle";
  control.id = "soundToggle";
  control.type = "button";
  control.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h3l5 4V6l-5 4H4Z"/><path class="sound-wave" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg><span class="sound-toggle-dot" aria-hidden="true"></span>`;
  const browseButton = $(".header-cta", actions);
  actions.insertBefore(control, browseButton || null);
  control.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    try { localStorage.setItem(SOUND_KEY, soundEnabled ? "on" : "off"); } catch (error) { console.warn("Sound preference could not be saved", error); }
    updateSoundControl();
    if (soundEnabled) playInterfaceSound("toggle");
  });
  updateSoundControl();
}
function updateSoundControl() {
  const control = $("#soundToggle");
  if (!control) return;
  control.classList.toggle("is-muted", !soundEnabled);
  control.setAttribute("aria-pressed", String(soundEnabled));
  control.setAttribute("aria-label", soundEnabled ? "Mute interface sounds" : "Enable interface sounds");
  control.title = soundEnabled ? "Interface sounds: on" : "Interface sounds: off";
  const wave = $(".sound-wave", control);
  if (wave) wave.style.display = soundEnabled ? "" : "none";
}
function initInterfaceSounds() {
  renderSoundControl();
  // Browser audio is unlocked only by a real visitor gesture.
  document.addEventListener("pointerdown", () => { if (soundEnabled) getAudioContext(); }, { once: true, passive: true });
  document.addEventListener("click", event => {
    const target = event.target.closest("button, a, select, .asset-card");
    if (!target || target.id === "soundToggle" || target.disabled || target.getAttribute("aria-disabled") === "true") return;
    if (target.matches("button, a, select, .asset-card")) {
      const soundKind = target.dataset.sound === "open" || target.matches(".asset-card, .asset-view, .category-card") ? "open" : "click";
      playInterfaceSound(soundKind);
    }
  }, true);
  window.addEventListener("scroll", () => {
    if (!soundEnabled || !audioContext || audioContext.state !== "running" || document.body.classList.contains("modal-open")) return;
    const currentY = window.scrollY;
    scrollSoundDistance += Math.abs(currentY - lastScrollSoundY);
    lastScrollSoundY = currentY;
    const now = performance.now();
    if (scrollSoundDistance >= 190 && now - lastScrollSoundAt > 560) {
      scrollSoundDistance = 0;
      lastScrollSoundAt = now;
      playInterfaceSound("scroll");
    }
  }, { passive: true });
}

// Category selection uses event delegation so newly rendered cards keep working.
document.addEventListener("click", event => {
  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) { chooseCategory(categoryButton.dataset.category); return; }
  const saveButton = event.target.closest("[data-save]");
  if (saveButton) { toggleSaved(saveButton.dataset.save); return; }
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) { showAsset(viewButton.dataset.view); return; }
  const assetCardElement = event.target.closest("[data-asset]");
  if (assetCardElement && !event.target.closest("[data-save]")) { showAsset(assetCardElement.dataset.asset); return; }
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
const aboutDocumentaryButton = $("#aboutDocumentaryButton");
const aboutDocumentaryClose = $("#aboutDocumentaryClose");
if (aboutDocumentaryButton) aboutDocumentaryButton.addEventListener("click", openAboutDocumentary);
if (aboutDocumentaryClose) aboutDocumentaryClose.addEventListener("click", closeAboutDocumentary);
$("#modalClose").addEventListener("click", closeModal);
$("#modalBackdrop").addEventListener("click", event => { if (event.target === $("#modalBackdrop")) closeModal(); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    const documentary = $("#aboutDocumentary");
    if (documentary && !documentary.hidden) closeAboutDocumentary();
    else if (!$("#modalBackdrop").hidden) closeModal();
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); $("#assetSearch").focus(); }
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".asset-card")) { event.preventDefault(); showAsset(event.target.dataset.asset); }
});
const menuButton = $("#mobileMenuButton");
menuButton.addEventListener("click", () => { const isOpen = menuButton.getAttribute("aria-expanded") === "true"; menuButton.setAttribute("aria-expanded", String(!isOpen)); $("#mobileNav").hidden = isOpen; });
$$("#mobileNav a").forEach(link => link.addEventListener("click", () => { menuButton.setAttribute("aria-expanded", "false"); $("#mobileNav").hidden = true; }));

$("#currentYear").textContent = new Date().getFullYear();
renderCategories(); renderAssets(); initInterfaceSounds();
function dismissPageLoader() {
  const loader = $("#pageLoader");
  if (loader) loader.classList.add("is-done");
}
window.addEventListener("load", () => { window.setTimeout(dismissPageLoader, 350); }, { once: true });
// Secondary fail-safe in case a network resource prevents the load event from firing.
window.setTimeout(dismissPageLoader, 6500);
