import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TransformControls } from 'three/addons/controls/TransformControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';
import { PLYLoader } from 'three/addons/loaders/PLYLoader.js';
import { ThreeMFLoader } from 'three/addons/loaders/3MFLoader.js';
import { ColladaLoader } from 'three/addons/loaders/ColladaLoader.js';
import { TDSLoader } from 'three/addons/loaders/TDSLoader.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { clone as cloneSkeleton } from 'three/addons/utils/SkeletonUtils.js';

const $ = (selector) => document.querySelector(selector);
const ui = {
  viewport: $('#viewport'), empty: $('#emptyWorkspace'), loading: $('#loadingOverlay'),
  loadingTitle: $('#loadingTitle'), loadingMessage: $('#loadingMessage'),
  fileInput: $('#modelFileInput'), textureInput: $('#textureFileInput'),
  tree: $('#sceneTree'), inspector: $('#inspectorContent'), sceneName: $('#sceneName'),
  objectCount: $('#objectCount'), meshCount: $('#meshCount'), materialCount: $('#materialCount'),
  triangleCount: $('#triangleCount'), status: $('#statusText'), statusDot: $('#statusDot'),
  selectionStatus: $('#selectionStatus'), fileSizeStatus: $('#fileSizeStatus'),
  viewportMode: $('#viewportModeLabel'), viewportObject: $('#viewportObjectLabel'),
  exportBtn: $('#exportCloneBtn'), sourceBtn: $('#sourceDownloadBtn')
};

let scene, camera, renderer, orbit, transformControls, gridHelper;
let referenceStage = null, cloneStage = null, referenceRoot = null, cloneRoot = null;
let selectedObject = null, selectedMaterialIndex = 0, currentPanel = 'inspect';
let currentFiles = [], modelAnimations = [], modelName = 'model';
let displayMode = 'clone', wireframeEnabled = false, activeTransform = 'translate';
let pendingTextureKey = 'map', toastTimer = null;
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const fileObjectUrls = new Map();
const mapSlots = [
  ['map', 'Base Color'], ['normalMap', 'Normal'], ['roughnessMap', 'Roughness'],
  ['metalnessMap', 'Metallic'], ['aoMap', 'Ambient Occlusion'], ['displacementMap', 'Height / Displacement'],
  ['emissiveMap', 'Emissive'], ['bumpMap', 'Bump'], ['alphaMap', 'Opacity']
];

init();

function init() {
  try {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b101b);
    camera = new THREE.PerspectiveCamera(42, 1, 0.01, 10000);
    camera.position.set(4.5, 3.1, 5.5);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    ui.viewport.appendChild(renderer.domElement);

    orbit = new OrbitControls(camera, renderer.domElement);
    orbit.enableDamping = true;
    orbit.dampingFactor = 0.07;
    orbit.minDistance = 0.01;
    orbit.maxDistance = 100000;

    scene.add(new THREE.HemisphereLight(0xaecaff, 0x151a2b, 1.55));
    const key = new THREE.DirectionalLight(0xffffff, 2.35);
    key.position.set(4, 7, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x6e8dff, 1.5);
    rim.position.set(-5, 2, -4);
    scene.add(rim);
    const fill = new THREE.PointLight(0x9d75ff, 35, 30);
    fill.position.set(0, 3, 3);
    scene.add(fill);

    gridHelper = new THREE.GridHelper(40, 40, 0x3b5279, 0x1b2b45);
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.42;
    scene.add(gridHelper);

    transformControls = new TransformControls(camera, renderer.domElement);
    scene.add(transformControls.getHelper());
    transformControls.setMode(activeTransform);
    transformControls.addEventListener('dragging-changed', (event) => {
      orbit.enabled = !event.value;
    });

    const resizeObserver = new ResizeObserver(resizeViewport);
    resizeObserver.observe(ui.viewport);
    window.addEventListener('resize', resizeViewport);
    renderer.domElement.addEventListener('pointerdown', onViewportPointerDown);
    bindUI();
    resizeViewport();
    animate();
  } catch (error) {
    showToast('The 3D viewport could not start. Check WebGL support in this browser.');
    console.error(error);
  }
}

function animate() {
  requestAnimationFrame(animate);
  if (orbit) orbit.update();
  if (renderer && scene && camera) renderer.render(scene, camera);
}

function resizeViewport() {
  if (!renderer || !camera) return;
  const width = Math.max(1, ui.viewport.clientWidth);
  const height = Math.max(1, ui.viewport.clientHeight);
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}

function bindUI() {
  $('#uploadBtn')?.addEventListener('click', () => ui.fileInput.click());
  $('#emptyDeviceUpload')?.addEventListener('click', () => ui.fileInput.click());
  $('#emptyUrlUpload')?.addEventListener('click', importFromUrl);
  $('#sourceDownloadBtn')?.addEventListener('click', downloadSourceFiles);
  $('#exportCloneBtn')?.addEventListener('click', exportClone);
  ui.fileInput.addEventListener('change', (event) => {
    if (event.target.files && event.target.files.length) loadModelFiles(Array.from(event.target.files));
    event.target.value = '';
  });

  $('#viewCloneBtn')?.addEventListener('click', () => setDisplayMode('clone'));
  $('#viewReferenceBtn')?.addEventListener('click', () => setDisplayMode('reference'));
  $('#viewCompareBtn')?.addEventListener('click', () => setDisplayMode('compare'));
  $('#gridBtn')?.addEventListener('click', (event) => {
    gridHelper.visible = !gridHelper.visible;
    event.currentTarget.classList.toggle('active', gridHelper.visible);
  });
  $('#wireframeBtn')?.addEventListener('click', (event) => {
    wireframeEnabled = !wireframeEnabled;
    applyWireframe();
    event.currentTarget.classList.toggle('active', wireframeEnabled);
  });
  $('#frameBtn')?.addEventListener('click', frameVisibleModels);

  document.querySelectorAll('[data-transform]').forEach((button) => {
    button.addEventListener('click', () => {
      activeTransform = button.dataset.transform;
      transformControls.setMode(activeTransform);
      document.querySelectorAll('[data-transform]').forEach((item) => item.classList.toggle('active', item === button));
    });
  });

  document.querySelectorAll('[data-panel-tab]').forEach((button) => {
    button.addEventListener('click', () => {
      currentPanel = button.dataset.panelTab;
      document.querySelectorAll('[data-panel-tab]').forEach((item) => {
        item.classList.toggle('active', item === button);
        item.setAttribute('aria-selected', item === button ? 'true' : 'false');
      });
      renderInspectorPanel();
    });
  });

  ui.tree.addEventListener('click', (event) => {
    const visibility = event.target.closest('[data-visibility-uuid]');
    if (visibility) {
      const object = findByUuid(cloneRoot, visibility.dataset.visibilityUuid);
      if (object) {
        object.visible = !object.visible;
        visibility.textContent = object.visible ? '◉' : '○';
        visibility.setAttribute('aria-label', object.visible ? 'Hide object' : 'Show object');
      }
      return;
    }
    const select = event.target.closest('[data-select-uuid]');
    if (select) selectObject(findByUuid(cloneRoot, select.dataset.selectUuid));
  });

  ui.inspector.addEventListener('input', onInspectorInput);
  ui.inspector.addEventListener('change', onInspectorChange);
  ui.inspector.addEventListener('click', onInspectorClick);
  ui.textureInput.addEventListener('change', (event) => {
    const file = event.target.files && event.target.files[0];
    if (file) replaceTexture(pendingTextureKey, file);
    event.target.value = '';
  });
}

function setStatus(message, ready = false) {
  ui.status.textContent = message;
  ui.statusDot.classList.toggle('ready', ready);
}

function showToast(message) {
  let toast = $('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3200);
}

function setLoading(visible, title = 'Reading model data', message = 'Preparing geometry and materials…') {
  ui.loading.hidden = !visible;
  ui.loadingTitle.textContent = title;
  ui.loadingMessage.textContent = message;
}

function getExtension(fileName) {
  return String(fileName).split('.').pop().toLowerCase();
}

function createLoadingManager(files) {
  const manager = new THREE.LoadingManager();
  manager.setURLModifier((url) => {
    const clean = decodeURIComponent(String(url).split(/[?#]/)[0]);
    const basename = clean.split(/[\\/]/).pop();
    const file = files.find((item) => item.webkitRelativePath === clean || item.name === basename);
    if (!file) return url;
    if (!fileObjectUrls.has(file)) fileObjectUrls.set(file, URL.createObjectURL(file));
    return fileObjectUrls.get(file);
  });
  return manager;
}

async function loadModelFiles(files) {
  const modelExtensions = ['glb', 'gltf', 'fbx', 'obj', 'stl', 'ply', '3mf', 'dae', '3ds'];
  const mainFile = files.find((file) => modelExtensions.includes(getExtension(file.name)));
  if (!mainFile) {
    showToast('Choose a supported 3D model file. Texture and MTL files can be selected alongside it.');
    return;
  }

  setLoading(true, 'Reading reference model', 'Parsing scene data, geometry and available materials…');
  setStatus('Importing ' + mainFile.name);
  try {
    const manager = createLoadingManager(files);
    const extension = getExtension(mainFile.name);
    const buffer = await mainFile.arrayBuffer();
    let loaded = null;
    let animations = [];

    if (extension === 'glb' || extension === 'gltf') {
      const loader = new GLTFLoader(manager);
      const gltf = await new Promise((resolve, reject) => loader.parse(buffer, '', resolve, reject));
      loaded = gltf.scene || (gltf.scenes && gltf.scenes[0]);
      animations = gltf.animations || [];
    } else if (extension === 'fbx') {
      loaded = new FBXLoader(manager).parse(buffer, '');
      animations = loaded.animations || [];
    } else if (extension === 'obj') {
      const mtlFile = files.find((file) => getExtension(file.name) === 'mtl');
      const loader = new OBJLoader(manager);
      if (mtlFile) {
        const creator = new MTLLoader(manager).parse(await mtlFile.text(), '');
        creator.preload();
        loader.setMaterials(creator);
      }
      loaded = loader.parse(await mainFile.text());
    } else if (extension === 'stl') {
      const geometry = new STLLoader(manager).parse(buffer);
      geometry.computeVertexNormals();
      loaded = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0xa8b7d4, metalness: 0.18, roughness: 0.42 }));
      loaded.name = mainFile.name;
    } else if (extension === 'ply') {
      const geometry = new PLYLoader(manager).parse(buffer);
      if (geometry.hasAttribute('position') && !geometry.hasAttribute('normal')) geometry.computeVertexNormals();
      loaded = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0xa8b7d4, metalness: 0.08, roughness: 0.68, vertexColors: geometry.hasAttribute('color') }));
      loaded.name = mainFile.name;
    } else if (extension === '3mf') {
      loaded = new ThreeMFLoader(manager).parse(buffer);
    } else if (extension === 'dae') {
      const collada = new ColladaLoader(manager).parse(await mainFile.text(), '');
      loaded = collada.scene;
      animations = collada.animations || [];
    } else if (extension === '3ds') {
      loaded = new TDSLoader(manager).parse(buffer);
    }

    if (!loaded) throw new Error('No scene was returned by the selected importer.');
    await installModel(loaded, mainFile.name, files, animations);
    setStatus('Reference read and independent clone created', true);
    showToast('Model loaded. The original and editable clone are separated.');
  } catch (error) {
    console.error(error);
    setStatus('Import could not be completed');
    showToast('Could not read this model: ' + (error && error.message ? error.message : 'unsupported or incomplete file'));
  } finally {
    setLoading(false);
  }
}

async function installModel(loadedRoot, fileName, files, animations = []) {
  disposeCurrentModel();
  currentFiles = files.slice();
  modelAnimations = animations || [];
  modelName = fileName.replace(/\.[^.]+$/, '') || 'model';

  referenceRoot = loadedRoot;
  referenceRoot.name = referenceRoot.name || modelName + ' — Reference';
  cloneRoot = makeIndependentClone(referenceRoot);
  cloneRoot.name = modelName + ' — Editable Clone';

  referenceStage = new THREE.Group();
  cloneStage = new THREE.Group();
  referenceStage.name = 'Original Reference';
  cloneStage.name = 'Editable Clone';
  referenceStage.add(referenceRoot);
  cloneStage.add(cloneRoot);

  referenceRoot.updateMatrixWorld(true);
  const sourceBounds = new THREE.Box3().setFromObject(referenceRoot);
  const center = sourceBounds.getCenter(new THREE.Vector3());
  referenceStage.position.copy(center).multiplyScalar(-1);
  cloneStage.position.copy(center).multiplyScalar(-1);

  scene.add(referenceStage, cloneStage);
  referenceStage.visible = false;
  cloneStage.visible = true;
  displayMode = 'clone';
  setDisplayButtons();
  ui.empty.hidden = true;
  ui.exportBtn.disabled = false;
  ui.sourceBtn.disabled = false;
  ui.sceneName.textContent = modelName;
  ui.fileSizeStatus.textContent = formatBytes(files.reduce((sum, file) => sum + file.size, 0));
  ui.viewportObject.textContent = fileName.toUpperCase();
  ui.viewportMode.textContent = 'CLONE VIEW';

  const firstMesh = findFirstMesh(cloneRoot);
  selectObject(firstMesh || cloneRoot);
  renderSceneTree();
  updateSceneStats();
  frameVisibleModels();
}

function makeIndependentClone(source) {
  const copy = cloneSkeleton(source);
  copy.traverse((object) => {
    if (!object.isMesh) return;
    if (object.geometry) object.geometry = object.geometry.clone();
    const cloneMaterial = (material) => {
      if (!material) return material;
      const materialCopy = material.clone();
      Object.keys(materialCopy).forEach((key) => {
        if (materialCopy[key] && materialCopy[key].isTexture) materialCopy[key] = materialCopy[key].clone();
      });
      return materialCopy;
    };
    object.material = Array.isArray(object.material) ? object.material.map(cloneMaterial) : cloneMaterial(object.material);
  });
  return copy;
}

function disposeCurrentModel() {
  if (transformControls) transformControls.detach();
  [referenceStage, cloneStage].forEach((stage) => {
    if (!stage) return;
    stage.traverse((object) => {
      if (object.geometry) object.geometry.dispose();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.filter(Boolean).forEach((material) => {
        Object.keys(material).forEach((key) => {
          if (material[key] && material[key].isTexture) material[key].dispose();
        });
        material.dispose();
      });
    });
    scene.remove(stage);
  });
  referenceStage = cloneStage = referenceRoot = cloneRoot = selectedObject = null;
  fileObjectUrls.forEach((url) => URL.revokeObjectURL(url));
  fileObjectUrls.clear();
}

function downloadSourceFiles() {
  if (!currentFiles.length) return;
  currentFiles.forEach((file, index) => {
    const url = URL.createObjectURL(file);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = file.name;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500 + index * 250);
  });
  showToast('Original source file set downloaded without editing.');
}

function downloadBlob(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function exportClone() {
  if (!cloneRoot) return;
  setLoading(true, 'Preparing clone export', 'Packaging the editable model and supported textures into GLB…');
  const exporter = new GLTFExporter();
  exporter.parse(
    cloneRoot,
    (result) => {
      const blob = new Blob([result], { type: 'model/gltf-binary' });
      downloadBlob(blob, modelName + '-clone.glb');
      setLoading(false);
      showToast('Editable clone exported as GLB.');
    },
    (error) => {
      console.error(error);
      setLoading(false);
      showToast('GLB export failed: ' + (error && error.message ? error.message : 'unsupported material or extension'));
    },
    { binary: true, animations: modelAnimations, onlyVisible: false }
  );
}

function makeIndependentCloneForDocs() {
  return cloneRoot;
}

async function importFromUrl() {
  const url = window.prompt('Paste a direct HTTPS link to a supported 3D model file. GLB is recommended.');
  if (!url) return;
  if (!/^https?:\/\//i.test(url.trim())) {
    showToast('Enter a full HTTP or HTTPS file URL.');
    return;
  }
  setLoading(true, 'Fetching linked model', 'The host must allow browser CORS access. GLB is recommended for a single-file link…');
  try {
    const response = await fetch(url.trim());
    if (!response.ok) throw new Error('The host returned HTTP ' + response.status);
    const blob = await response.blob();
    const path = new URL(url.trim()).pathname;
    const name = decodeURIComponent(path.split('/').pop() || 'linked-model.glb');
    const file = new File([blob], name, { type: blob.type });
    setLoading(false);
    await loadModelFiles([file]);
  } catch (error) {
    setLoading(false);
    showToast('Link import failed. Use a direct file URL that allows CORS, or upload the model from your device.');
    console.error(error);
  }
}

function renderSceneTree() {
  if (!cloneRoot) {
    ui.tree.innerHTML = '<div class="tree-empty"><span>◇</span><p>Your model objects will appear here.</p></div>';
    ui.objectCount.textContent = '0';
    return;
  }
  const rows = [];
  cloneRoot.traverse((object) => {
    if (object === cloneRoot || (!object.isMesh && !object.isGroup && !object.isBone)) return;
    rows.push(object);
  });
  ui.objectCount.textContent = String(rows.length);
  if (!rows.length) {
    ui.tree.innerHTML = '<div class="tree-empty"><p>No child objects found in this scene.</p></div>';
    return;
  }
  ui.tree.innerHTML = rows.slice(0, 220).map((object) => {
    const depth = Math.min(getDepth(object, cloneRoot), 5);
    const symbol = object.isMesh ? '◇' : object.isBone ? '⌁' : '▣';
    const label = object.name || (object.isMesh ? 'Mesh' : object.type);
    return '<div class="object-row" style="--depth:' + (depth * 10) + 'px">' +
      '<button class="object-select ' + (selectedObject === object ? 'selected' : '') + '" type="button" data-select-uuid="' + object.uuid + '">' +
      '<span class="object-symbol">' + symbol + '</span><span class="object-name">' + escapeHtml(label) + '</span></button>' +
      '<button class="visibility-button" type="button" data-visibility-uuid="' + object.uuid + '" aria-label="' + (object.visible ? 'Hide object' : 'Show object') + '">' + (object.visible ? '◉' : '○') + '</button></div>';
  }).join('') + (rows.length > 220 ? '<div class="readonly-note">Showing the first 220 scene objects.</div>' : '');
}

function getDepth(object, root) {
  let depth = 0, current = object.parent;
  while (current && current !== root) { depth++; current = current.parent; }
  return depth;
}

function updateSceneStats() {
  if (!cloneRoot) return;
  let meshes = 0, triangles = 0, materials = new Set();
  cloneRoot.traverse((object) => {
    if (!object.isMesh) return;
    meshes++;
    const geometry = object.geometry;
    if (geometry) {
      const count = geometry.index ? geometry.index.count : (geometry.attributes.position ? geometry.attributes.position.count : 0);
      triangles += Math.floor(count / 3);
    }
    (Array.isArray(object.material) ? object.material : [object.material]).filter(Boolean).forEach((material) => materials.add(material));
  });
  ui.meshCount.textContent = meshes.toLocaleString();
  ui.materialCount.textContent = materials.size.toLocaleString();
  ui.triangleCount.textContent = formatCount(triangles);
}

function selectObject(object) {
  if (!object || !cloneRoot) return;
  selectedObject = object;
  selectedMaterialIndex = 0;
  transformControls.detach();
  if (object !== cloneRoot && cloneRoot) transformControls.attach(object);
  renderSceneTree();
  renderInspectorPanel();
  ui.selectionStatus.textContent = object.name || object.type;
  ui.viewportObject.textContent = (object.name || object.type).toUpperCase();
}

function findByUuid(root, uuid) {
  if (!root || !uuid) return null;
  let found = null;
  root.traverse((object) => { if (object.uuid === uuid) found = object; });
  return found;
}

function findFirstMesh(root) {
  let found = null;
  root.traverse((object) => { if (!found && object.isMesh) found = object; });
  return found;
}

function getEditableMesh() {
  if (!selectedObject) return null;
  if (selectedObject.isMesh) return selectedObject;
  return findFirstMesh(selectedObject);
}

function renderInspectorPanel() {
  if (!cloneRoot || !selectedObject) {
    ui.inspector.innerHTML = '<div class="inspector-empty"><span>◈</span><strong>Nothing to inspect yet</strong><p>Upload a model and select an object to explore its geometry, transforms and materials.</p></div>';
    return;
  }
  if (currentPanel === 'materials') renderMaterialsPanel();
  else if (currentPanel === 'textures') renderTexturesPanel();
  else renderInspectPanel();
}

function renderInspectPanel() {
  const object = selectedObject;
  const mesh = getEditableMesh();
  const geometry = mesh && mesh.geometry;
  const positionCount = geometry && geometry.attributes.position ? geometry.attributes.position.count : 0;
  const indexCount = geometry ? (geometry.index ? geometry.index.count : positionCount) : 0;
  const triangleCount = Math.floor(indexCount / 3);
  const bounds = new THREE.Box3().setFromObject(object);
  const dimensions = bounds.getSize(new THREE.Vector3());
  const rotation = object.rotation;
  ui.inspector.innerHTML =
    '<section class="inspector-section"><div class="object-title"><span class="object-avatar">◇</span><span><strong>' + escapeHtml(object.name || object.type) + '</strong><small>' + escapeHtml(object.type) + (object.isMesh ? ' · MESH' : '') + '</small></span></div>' +
    '<div class="section-heading"><h3>Geometry snapshot</h3><span>READ FROM CLONE</span></div>' +
    '<div class="info-grid">' +
    infoCell('Vertices', formatCount(positionCount)) + infoCell('Triangles', formatCount(triangleCount)) +
    infoCell('Dimensions X', formatNumber(dimensions.x)) + infoCell('Dimensions Y', formatNumber(dimensions.y)) +
    infoCell('Dimensions Z', formatNumber(dimensions.z)) + infoCell('UV map', geometry && geometry.attributes.uv ? 'Present' : 'Not found') +
    '</div></section>' +
    '<section class="inspector-section"><div class="section-heading"><h3>Transform</h3><span>CLONE ONLY</span></div>' +
    vectorInputs('Position', 'position', object.position, false) +
    vectorInputs('Rotation °', 'rotation', rotation, true) +
    vectorInputs('Scale', 'scale', object.scale, false) +
    '<p class="readonly-note">Transform edits affect the independent clone. The reference object and uploaded source file are kept separate.</p></section>' +
    '<section class="inspector-section"><div class="section-heading"><h3>Object data</h3></div>' +
    '<div class="info-grid">' + infoCell('Object ID', object.id) + infoCell('Visible', object.visible ? 'Yes' : 'No') +
    infoCell('Cast shadow', object.castShadow ? 'Yes' : 'No') + infoCell('Receive shadow', object.receiveShadow ? 'Yes' : 'No') + '</div></section>';
}

function infoCell(label, value) {
  return '<div class="info-cell"><span>' + escapeHtml(label) + '</span><strong>' + escapeHtml(String(value)) + '</strong></div>';
}

function vectorInputs(label, prefix, vector, degrees) {
  const axes = ['x', 'y', 'z'];
  return '<div class="section-heading" style="margin-top:12px"><h3>' + label + '</h3></div><div class="vector-grid">' +
    axes.map((axis) => {
      const value = degrees ? vector[axis] * 180 / Math.PI : vector[axis];
      return '<label class="field-label">' + axis.toUpperCase() + '<input type="number" step="0.01" data-transform="' + prefix + '.' + axis + '" value="' + Number(value).toFixed(3) + '"></label>';
    }).join('') + '</div>';
}

function getMaterialList() {
  const mesh = getEditableMesh();
  if (!mesh || !mesh.material) return [];
  return Array.isArray(mesh.material) ? mesh.material : [mesh.material];
}

function getCurrentMaterial() {
  const materials = getMaterialList();
  if (!materials.length) return null;
  selectedMaterialIndex = Math.max(0, Math.min(selectedMaterialIndex, materials.length - 1));
  return materials[selectedMaterialIndex];
}

function renderMaterialsPanel() {
  const mesh = getEditableMesh();
  const materials = getMaterialList();
  if (!mesh || !materials.length) {
    ui.inspector.innerHTML = '<div class="inspector-empty"><span>◈</span><strong>No material selected</strong><p>Select a mesh with an assigned material to inspect its surface properties.</p></div>';
    return;
  }
  const material = getCurrentMaterial();
  const color = material.color ? '#' + material.color.getHexString() : '#ffffff';
  ui.inspector.innerHTML =
    '<section class="inspector-section"><div class="section-heading"><h3>Assigned materials</h3><span>' + materials.length + ' SLOT(S)</span></div>' +
    '<select class="material-select" id="materialSelect">' + materials.map((item, index) => '<option value="' + index + '"' + (index === selectedMaterialIndex ? ' selected' : '') + '>' + escapeHtml(item.name || ('Material ' + (index + 1))) + '</option>').join('') + '</select></section>' +
    '<section class="inspector-section"><div class="section-heading"><h3>Surface properties</h3><span>CLONE MATERIAL</span></div>' +
    '<label class="color-field">Base colour <input id="materialColor" type="color" value="' + color + '"' + (material.color ? '' : ' disabled') + '></label>' +
    rangeControl('Roughness', 'materialRoughness', material.roughness ?? 0.5, 0, 1) +
    rangeControl('Metalness', 'materialMetalness', material.metalness ?? 0, 0, 1) +
    rangeControl('Opacity', 'materialOpacity', material.opacity ?? 1, 0, 1) +
    '<p class="material-hint">Changes are applied to the selected clone material only. Original material data is not edited.</p></section>' +
    '<button class="small-button" type="button" data-action="open-textures">Open texture studio →</button>';
}

function rangeControl(label, id, value, min, max) {
  return '<label class="range-field"><span class="range-head">' + label + '<output id="' + id + 'Value">' + Number(value).toFixed(2) + '</output></span>' +
    '<input id="' + id + '" type="range" min="' + min + '" max="' + max + '" step="0.01" value="' + value + '"></label>';
}

function renderTexturesPanel() {
  const material = getCurrentMaterial();
  if (!material) {
    ui.inspector.innerHTML = '<div class="inspector-empty"><span>▧</span><strong>No texture slots found</strong><p>Select a mesh with a material. You can attach new image maps to the editable clone.</p></div>';
    return;
  }
  const cards = mapSlots.map(([key, label]) => {
    const texture = material[key];
    const preview = texture ? texturePreview(texture) : '';
    return '<div class="texture-card"><div class="texture-preview">' + (preview ? '<img src="' + preview + '" alt="' + label + ' texture preview">' : '▧') + '</div>' +
      '<div class="texture-meta"><strong>' + label + '</strong><small>' + (texture ? (texture.image ? texture.image.width + ' × ' + texture.image.height : 'Texture assigned') : 'No map assigned') + '</small></div>' +
      '<button class="small-button" type="button" data-replace-texture="' + key + '">' + (texture ? 'Replace' : 'Add') + '</button></div>';
  }).join('');
  ui.inspector.innerHTML =
    '<section class="inspector-section"><div class="section-heading"><h3>Texture maps</h3><span>' + material.name ? escapeHtml(material.name) : 'ACTIVE MATERIAL' + '</span></div>' +
    '<div class="texture-list">' + cards + '</div><p class="material-hint">Upload a replacement image to update the selected clone material. Supported image types depend on the browser.</p></section>' +
    '<section class="ai-card"><div class="ai-card-head"><strong>✧ AI texture assistant</strong><span>SETUP REQUIRED</span></div>' +
    '<p>Describe a new surface look. AI generation will activate after a secure image-generation service is connected to this project.</p>' +
    '<textarea class="prompt-box" id="aiTexturePrompt" placeholder="e.g. brushed titanium with fine machining lines…"></textarea>' +
    '<button class="ai-generate" type="button" data-action="ai-texture">Prepare AI texture request</button>' +
    '<div class="notice-box">No AI provider or secret API key is connected yet. This button does not generate an image or change your material.</div></section>';
}

function texturePreview(texture) {
  try {
    if (!texture || !texture.image) return '';
    const canvas = document.createElement('canvas');
    canvas.width = 180;
    canvas.height = 120;
    const context = canvas.getContext('2d');
    context.fillStyle = '#202b40';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(texture.image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.72);
  } catch (error) {
    return '';
  }
}

function onInspectorInput(event) {
  const target = event.target;
  if (target.dataset.transform && selectedObject) {
    const parts = target.dataset.transform.split('.');
    const prop = parts[0], axis = parts[1], value = Number(target.value);
    if (!Number.isFinite(value)) return;
    selectedObject[prop][axis] = prop === 'rotation' ? value * Math.PI / 180 : value;
    selectedObject.updateMatrixWorld(true);
    return;
  }
  const material = getCurrentMaterial();
  if (!material) return;
  if (target.id === 'materialColor' && material.color) {
    material.color.set(target.value);
    material.needsUpdate = true;
  } else if (target.id === 'materialRoughness') {
    material.roughness = Number(target.value);
    $('#materialRoughnessValue').textContent = Number(target.value).toFixed(2);
  } else if (target.id === 'materialMetalness') {
    material.metalness = Number(target.value);
    $('#materialMetalnessValue').textContent = Number(target.value).toFixed(2);
  } else if (target.id === 'materialOpacity') {
    material.opacity = Number(target.value);
    material.transparent = material.opacity < 1;
    material.needsUpdate = true;
    $('#materialOpacityValue').textContent = Number(target.value).toFixed(2);
  }
}

function onInspectorChange(event) {
  const target = event.target;
  if (target.id === 'materialSelect') {
    selectedMaterialIndex = Number(target.value);
    renderMaterialsPanel();
  }
}

function onInspectorClick(event) {
  const replace = event.target.closest('[data-replace-texture]');
  if (replace) {
    pendingTextureKey = replace.dataset.replaceTexture;
    ui.textureInput.click();
    return;
  }
  const action = event.target.closest('[data-action]');
  if (!action) return;
  if (action.dataset.action === 'open-textures') {
    currentPanel = 'textures';
    document.querySelectorAll('[data-panel-tab]').forEach((item) => {
      const active = item.dataset.panelTab === 'textures';
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    renderTexturesPanel();
  } else if (action.dataset.action === 'ai-texture') {
    showToast('AI texture generation needs a secure provider endpoint before it can run.');
  }
}

function replaceTexture(key, file) {
  const material = getCurrentMaterial();
  if (!material) return;
  const url = URL.createObjectURL(file);
  fileObjectUrls.set(file, url);
  new THREE.TextureLoader().load(url, (texture) => {
    if (key === 'map' || key === 'emissiveMap') texture.colorSpace = THREE.SRGBColorSpace;
    const previous = material[key];
    if (previous) {
      texture.wrapS = previous.wrapS;
      texture.wrapT = previous.wrapT;
      texture.repeat.copy(previous.repeat);
      texture.offset.copy(previous.offset);
      texture.rotation = previous.rotation;
      previous.dispose();
    }
    material[key] = texture;
    material.needsUpdate = true;
    renderInspectorPanel();
    updateSceneStats();
    showToast(file.name + ' applied to the clone material.');
  }, undefined, (error) => {
    console.error(error);
    showToast('This image could not be loaded as a texture.');
  });
}

function applyWireframe() {
  if (!cloneRoot) return;
  cloneRoot.traverse((object) => {
    if (!object.isMesh) return;
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    materials.filter(Boolean).forEach((material) => {
      material.wireframe = wireframeEnabled;
      material.needsUpdate = true;
    });
  });
}

function setDisplayMode(mode) {
  if (!cloneRoot || !referenceRoot) return;
  displayMode = mode;
  referenceStage.position.x = 0;
  cloneStage.position.x = 0;
  referenceStage.visible = mode !== 'clone';
  cloneStage.visible = mode !== 'reference';
  if (mode === 'compare') {
    const bounds = new THREE.Box3().setFromObject(cloneStage);
    const size = bounds.getSize(new THREE.Vector3());
    const gap = Math.max(size.length() * 0.7, 1.2);
    referenceStage.position.x = -gap * 0.48;
    cloneStage.position.x = gap * 0.48;
  }
  setDisplayButtons();
  ui.viewportMode.textContent = mode.toUpperCase() + ' VIEW';
  frameVisibleModels();
}

function setDisplayButtons() {
  const ids = { clone: '#viewCloneBtn', reference: '#viewReferenceBtn', compare: '#viewCompareBtn' };
  Object.keys(ids).forEach((mode) => $(ids[mode])?.classList.toggle('active', displayMode === mode));
}

function frameVisibleModels() {
  if (!cloneRoot) return;
  const bounds = new THREE.Box3();
  if (referenceStage && referenceStage.visible) bounds.expandByObject(referenceStage);
  if (cloneStage && cloneStage.visible) bounds.expandByObject(cloneStage);
  if (bounds.isEmpty()) return;
  const center = bounds.getCenter(new THREE.Vector3());
  const size = bounds.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z, 0.1);
  const distance = maxDim / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5))) * 1.45;
  camera.position.set(center.x + distance * 0.72, center.y + distance * 0.48, center.z + distance * 1.25);
  camera.near = Math.max(maxDim / 10000, 0.001);
  camera.far = Math.max(maxDim * 100, 1000);
  camera.updateProjectionMatrix();
  orbit.target.copy(center);
  orbit.update();
}

function onViewportPointerDown(event) {
  if (!cloneRoot || !renderer || transformControls.dragging) return;
  if (event.button !== 0) return;
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObject(cloneRoot, true);
  if (hits.length) selectObject(hits[0].object);
}

function importAxisView(axis) {
  if (!cloneRoot) return;
  const bounds = new THREE.Box3();
  if (cloneStage.visible) bounds.expandByObject(cloneStage);
  if (referenceStage.visible) bounds.expandByObject(referenceStage);
  const center = bounds.getCenter(new THREE.Vector3());
  const size = bounds.getSize(new THREE.Vector3());
  const distance = Math.max(size.length() * 1.8, 2);
  const directions = {
    front: new THREE.Vector3(0, 0, 1), back: new THREE.Vector3(0, 0, -1),
    left: new THREE.Vector3(-1, 0, 0), right: new THREE.Vector3(1, 0, 0),
    top: new THREE.Vector3(0, 1, 0), bottom: new THREE.Vector3(0, -1, 0)
  };
  const direction = directions[axis];
  if (!direction) return;
  camera.position.copy(center).addScaledVector(direction, distance);
  camera.up.set(0, 1, 0);
  if (axis === 'top') camera.up.set(0, 0, -1);
  if (axis === 'bottom') camera.up.set(0, 0, 1);
  orbit.target.copy(center);
  orbit.update();
}

function formatCount(value) {
  return Number(value || 0).toLocaleString();
}
function formatNumber(value) {
  return Number(value || 0).toFixed(3);
}
function formatBytes(bytes) {
  if (!bytes) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return (bytes / Math.pow(1024, index)).toFixed(index ? 1 : 0) + ' ' + units[index];
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
