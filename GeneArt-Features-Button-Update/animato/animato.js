const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const asArray = value => {
  if (Array.isArray(value)) return value;
  if (!value || typeof value === "string") return [];
  try {
    if (typeof value[Symbol.iterator] === "function") return Array.from(value);
    if (Number.isSafeInteger(value.length) && value.length >= 0) return Array.from(value);
  } catch {}
  return [];
};

const toast = (message) => {
  const el = $("#toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2500);
};
const viewportToast = (message) => {
  const el = $("#viewportToast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(viewportToast.timer);
  viewportToast.timer = setTimeout(() => el.classList.remove("show"), 2400);
};
const downloadBlob = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
};

let animatoBootStage = "loading Three.js modules";
(async function bootAnimato() {
  const loading = $("#viewportLoading");
  const viewport = $("#viewport");
  try {
    const refreshButton = $("#refreshAppButton");
    refreshButton?.addEventListener("click", () => window.location.reload());
    animatoBootStage = "loading core 3D engine";
    const [THREE, orbitModule, gltfModule, dracoModule, transformModule] = await Promise.all([
      import("three"),
      import("three/addons/controls/OrbitControls.js"),
      import("three/addons/loaders/GLTFLoader.js"),
      import("three/addons/loaders/DRACOLoader.js"),
      import("three/addons/controls/TransformControls.js")
    ]);
    const { OrbitControls } = orbitModule;
    const { GLTFLoader } = gltfModule;
    const { DRACOLoader } = dracoModule;
    const { TransformControls } = transformModule;

    const addonModuleCache = new Map();
    const importAddon = specifier => {
      if (!addonModuleCache.has(specifier)) {
        addonModuleCache.set(specifier, import(specifier).catch(error => {
          addonModuleCache.delete(specifier);
          throw error;
        }));
      }
      return addonModuleCache.get(specifier);
    };
    let FBXLoader = null, VRMLoaderPlugin = null, VRMUtils = null;
    let ColladaLoader = null, OBJLoader = null, MTLLoader = null;
    let STLLoader = null, PLYLoader = null, ThreeMFLoader = null;
    let TDSLoader = null, USDZLoader = null, VRMLLoader = null;

    async function prepareFormatLoader(extension) {
      const specs = {
        fbx: [["FBXLoader","three/addons/loaders/FBXLoader.js"]],
        vrm: [["VRM","@pixiv/three-vrm"]],
        dae: [["ColladaLoader","three/addons/loaders/ColladaLoader.js"]],
        obj: [["OBJLoader","three/addons/loaders/OBJLoader.js"],["MTLLoader","three/addons/loaders/MTLLoader.js"]],
        stl: [["STLLoader","three/addons/loaders/STLLoader.js"]],
        ply: [["PLYLoader","three/addons/loaders/PLYLoader.js"]],
        "3mf": [["ThreeMFLoader","three/addons/loaders/3MFLoader.js"]],
        "3ds": [["TDSLoader","three/addons/loaders/TDSLoader.js"]],
        usdz: [["USDZLoader","three/addons/loaders/USDZLoader.js"]],
        wrl: [["VRMLLoader","three/addons/loaders/VRMLLoader.js"]],
        vrml: [["VRMLLoader","three/addons/loaders/VRMLLoader.js"]]
      }[extension] || [];
      await Promise.all(specs.map(async ([name,specifier]) => {
        const module = await importAddon(specifier);
        if (name === "VRM") {
          VRMLoaderPlugin = module.VRMLoaderPlugin;
          VRMUtils = module.VRMUtils;
        } else if (name === "FBXLoader") FBXLoader = module.FBXLoader;
        else if (name === "ColladaLoader") ColladaLoader = module.ColladaLoader;
        else if (name === "OBJLoader") OBJLoader = module.OBJLoader;
        else if (name === "MTLLoader") MTLLoader = module.MTLLoader;
        else if (name === "STLLoader") STLLoader = module.STLLoader;
        else if (name === "PLYLoader") PLYLoader = module.PLYLoader;
        else if (name === "ThreeMFLoader") ThreeMFLoader = module.ThreeMFLoader;
        else if (name === "TDSLoader") TDSLoader = module.TDSLoader;
        else if (name === "USDZLoader") USDZLoader = module.USDZLoader;
        else if (name === "VRMLLoader") VRMLLoader = module.VRMLLoader;
      }));
    }

    animatoBootStage = "creating the 3D scene";
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x24262a);
    scene.fog = new THREE.Fog(0x24262a, 10, 23);

    const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 100);
    camera.position.set(4.1, 3.15, 6.1);

    animatoBootStage = "creating the WebGL renderer";
    let renderer;
    let rendererInitError = null;
    const rendererOptions = [
      { antialias: false, alpha: false, preserveDrawingBuffer: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: false },
      { antialias: false, alpha: false, preserveDrawingBuffer: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: false },
      { antialias: false, alpha: false, preserveDrawingBuffer: false }
    ];
    for (const options of rendererOptions) {
      try { renderer = new THREE.WebGLRenderer(options); break; }
      catch (error) { rendererInitError = error; }
    }
    if (!renderer) throw new Error("WebGL context creation failed. " + (rendererInitError?.message || "No compatible graphics context was provided."));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1));
    renderer.shadowMap.enabled = false;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.setAttribute("aria-label", "3D character preview. Drag to orbit and scroll to zoom.");
    viewport.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.25, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.065;
    controls.minDistance = 2.4;
    controls.maxDistance = 13;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.update();
    const transformControls = new TransformControls(camera, renderer.domElement);
    scene.add(typeof transformControls.getHelper === "function" ? transformControls.getHelper() : transformControls);
    transformControls.addEventListener("dragging-changed", event => { controls.enabled = !event.value; });
    let selectedSceneObject = null;

    const hemisphereLight = new THREE.HemisphereLight(0xd6d9df, 0x44464b, 1.8);
    scene.add(hemisphereLight);
    const keyLight = new THREE.DirectionalLight(0xfff3e4, 3.25);
    keyLight.position.set(4, 7, 4);
    keyLight.castShadow = false;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -4;
    scene.add(keyLight);
    const cyanLight = new THREE.PointLight(0xe5a04a, 8, 9, 2);
    cyanLight.position.set(-3.2, 2.5, -1.7);
    scene.add(cyanLight);
    const violetLight = new THREE.PointLight(0x929aa5, 5, 8, 2);
    violetLight.position.set(3, 2, -2.5);
    scene.add(violetLight);

    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(8, 72),
      new THREE.MeshStandardMaterial({ color: 0x24262a, roughness: 0.87, metalness: 0.08 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.055;
    ground.receiveShadow = true;
    scene.add(ground);

    const grid = new THREE.GridHelper(14, 28, 0x74787f, 0x44474d);
    grid.position.y = -0.045;
    grid.material.transparent = true;
    grid.material.opacity = 0.52;
    scene.add(grid);

    const groundRing = new THREE.Mesh(
      new THREE.RingGeometry(1.28, 1.31, 80),
      new THREE.MeshBasicMaterial({ color: 0xc08845, transparent: true, opacity: 0.34, side: THREE.DoubleSide })
    );
    groundRing.rotation.x = -Math.PI / 2;
    groundRing.position.y = -0.035;
    scene.add(groundRing);

    const particlePositions = new Float32Array(360 * 3);
    for (let i = 0; i < 360; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 11;
      particlePositions[i * 3 + 1] = Math.random() * 5.5;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.5;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ color: 0xd5a15e, size: 0.018, transparent: true, opacity: 0.43, sizeAttenuation: true })
    );
    scene.add(particles);

    const mat = (color, metalness, roughness, emissive) => new THREE.MeshStandardMaterial({
      color, metalness: metalness || 0.18, roughness: roughness === undefined ? 0.5 : roughness,
      emissive: emissive || 0x000000, emissiveIntensity: emissive ? 0.65 : 0
    });
    const bodyMat = mat(0x69717a, 0.48, 0.37);
    const darkMat = mat(0x282b30, 0.52, 0.4);
    const armorMat = mat(0x474c54, 0.68, 0.32);
    const accentMat = mat(0xe6a04b, 0.56, 0.28, 0x80501e);
    const visorMat = mat(0x1c1f23, 0.68, 0.19);
    const jointMat = mat(0xb0b4ba, 0.62, 0.36);

    function makeMesh(geometry, material, parent, position, scale) {
      const mesh = new THREE.Mesh(geometry, material);
      if (position) mesh.position.set(position[0], position[1], position[2]);
      if (scale) mesh.scale.set(scale[0], scale[1], scale[2]);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }
    function capsule(parent, radius, length, material, y) {
      return makeMesh(new THREE.CapsuleGeometry(radius, length, 4, 10), material, parent, [0, y, 0]);
    }
    function sphere(parent, radius, material, position, scale) {
      return makeMesh(new THREE.SphereGeometry(radius, 20, 14), material, parent, position, scale);
    }

    function createSampleRig() {
      const root = new THREE.Group();
      root.name = "Animato Sample Character";
      const body = new THREE.Group();
      root.add(body);

      capsule(body, 0.29, 0.48, bodyMat, 1.56);
      makeMesh(new THREE.BoxGeometry(0.66, 0.29, 0.39), armorMat, body, [0, 1.63, 0], [1, 1, 0.94]);
      makeMesh(new THREE.BoxGeometry(0.48, 0.075, 0.405), darkMat, body, [0, 1.82, 0.005]);
      makeMesh(new THREE.BoxGeometry(0.16, 0.18, 0.055), accentMat, body, [0, 1.59, 0.218]);
      makeMesh(new THREE.TorusGeometry(0.078, 0.012, 8, 28), accentMat, body, [0, 1.59, 0.253]);
      makeMesh(new THREE.CylinderGeometry(0.12, 0.14, 0.18, 12), darkMat, body, [0, 2.01, 0]);
      sphere(body, 0.27, armorMat, [0, 2.28, 0], [0.88, 1.08, 0.78]);
      makeMesh(new THREE.BoxGeometry(0.32, 0.1, 0.055), visorMat, body, [0, 2.29, 0.205]);
      makeMesh(new THREE.BoxGeometry(0.2, 0.025, 0.02), accentMat, body, [0, 2.29, 0.24]);
      sphere(body, 0.055, accentMat, [0, 2.57, 0], [0.78, 0.8, 0.78]);

      const leftArm = new THREE.Group();
      leftArm.position.set(-0.42, 1.79, 0);
      body.add(leftArm);
      capsule(leftArm, 0.105, 0.3, bodyMat, -0.22);
      sphere(leftArm, 0.12, armorMat, [0, -0.06, 0]);
      const leftFore = new THREE.Group();
      leftFore.position.set(0, -0.47, 0);
      leftArm.add(leftFore);
      capsule(leftFore, 0.082, 0.28, darkMat, -0.2);
      sphere(leftFore, 0.085, jointMat, [0, -0.42, 0]);
      sphere(leftFore, 0.095, armorMat, [0, -0.52, 0.015]);

      const rightArm = new THREE.Group();
      rightArm.position.set(0.42, 1.79, 0);
      body.add(rightArm);
      capsule(rightArm, 0.105, 0.3, bodyMat, -0.22);
      sphere(rightArm, 0.12, armorMat, [0, -0.06, 0]);
      const rightFore = new THREE.Group();
      rightFore.position.set(0, -0.47, 0);
      rightArm.add(rightFore);
      capsule(rightFore, 0.082, 0.28, darkMat, -0.2);
      sphere(rightFore, 0.085, jointMat, [0, -0.42, 0]);
      sphere(rightFore, 0.095, armorMat, [0, -0.52, 0.015]);

      const leftLeg = new THREE.Group();
      leftLeg.position.set(-0.19, 1.03, 0);
      body.add(leftLeg);
      capsule(leftLeg, 0.13, 0.36, bodyMat, -0.24);
      sphere(leftLeg, 0.135, armorMat, [0, -0.06, 0]);
      const leftShin = new THREE.Group();
      leftShin.position.set(0, -0.47, 0);
      leftLeg.add(leftShin);
      capsule(leftShin, 0.095, 0.33, darkMat, -0.23);
      makeMesh(new THREE.BoxGeometry(0.22, 0.13, 0.37), armorMat, leftShin, [0, -0.46, 0.095]);
      makeMesh(new THREE.BoxGeometry(0.15, 0.035, 0.025), accentMat, leftShin, [0, -0.37, 0.19]);

      const rightLeg = new THREE.Group();
      rightLeg.position.set(0.19, 1.03, 0);
      body.add(rightLeg);
      capsule(rightLeg, 0.13, 0.36, bodyMat, -0.24);
      sphere(rightLeg, 0.135, armorMat, [0, -0.06, 0]);
      const rightShin = new THREE.Group();
      rightShin.position.set(0, -0.47, 0);
      rightLeg.add(rightShin);
      capsule(rightShin, 0.095, 0.33, darkMat, -0.23);
      makeMesh(new THREE.BoxGeometry(0.22, 0.13, 0.37), armorMat, rightShin, [0, -0.46, 0.095]);
      makeMesh(new THREE.BoxGeometry(0.15, 0.035, 0.025), accentMat, rightShin, [0, -0.37, 0.19]);

      return { root, body, leftArm, rightArm, leftFore, rightFore, leftLeg, rightLeg, leftShin, rightShin };
    }

    let sampleRig = createSampleRig();
    let activeRoot = null;
    let uploadedModel = false;
    let activeMixer = null;
    let activeAnimationClip = null;
    let importedClips = [];
    let builtinMotionLibrary = null;
    let builtinMotionLibraryPromise = null;
    let isRestoringSavedModel = false;
    let targetModelRoot = null;
    let targetRestPose = new Map();
    let transferSourceRestPose = new Map();
    let objectURL = null;
    let companionObjectURLs = [];
    let pendingModelFiles = [];
    let pendingModelCandidates = [];
    let activePackageFiles = [];
    let loadedModelFile = null;
    let importedPackageAnimationFiles = new Set();
    let transferSourceRoot = null;
    let transferSourceClips = [];
    let transferMappings = [];
    let transferSourceURL = null;
    let transferSourceMixer = null;
    let transferSourceFileName = "";
    let transferTargetPositionSnapshot = null;
    let transferCameraSnapshot = null;
    let secondaryRoot = null;
    let secondaryMixer = null;
    let secondaryClips = [];
    let secondaryURL = null;
    let attachedPropRoot = null;
    let attachedPropURL = null;
    let attachedPropAnchor = null;
    let selectedRigNode = null;
    let skeletonOverlayGroup = null;
    let skeletonBoneVisuals = [];
    let skeletonJointVisuals = [];
    let skeletonBoneGeometry = null;
    let skeletonJointGeometry = null;
    let skeletonJointRadius = 0.024;
    let skeletonBoneMaterial = null;
    let skeletonBoneSelectedMaterial = null;
    let skeletonJointMaterial = null;
    let xrayEnabled = false;
    const xrayMaterialStates = new Map();
    let cameraBookmarks = {};
    let activeWorkspace = "live";
    let segmentDuration = 2.2;
    let activeAction = "idle";
    let actionTime = 0;
    let timelineTime = 0;
    let isPlaying = true;
    let loopEnabled = true;
    let speed = 1;
    let sequence = [];
    let sequencePlaying = false;
    let sequenceIndex = -1;
    let timelineZoom = 1;
    let currentRecording = null;
    let wireframeEnabled = false;
    let motionFilter = "all";
    let sceneVisibleFX = true;
    let viewportTimer = null;
    const cameraCapture = {stream:null,landmarker:null,raf:0,lastLandmarks:null,calibration:null,recording:false,startedAt:0,lastSampleAt:0,frames:[],targets:[],lastVideoTime:-1,lastDetectionAt:0};
    const clock = new THREE.Clock();
    const pressedKeys = new Set();

    function resize() {
      const frame = $("#viewportFrame");
      const rect = frame ? frame.getBoundingClientRect() : viewport.getBoundingClientRect();
      const width = Math.floor(rect.width || viewport.clientWidth);
      const height = Math.floor(rect.height || viewport.clientHeight);
      if (width < 2 || height < 2) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    }
    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe($("#viewportFrame"));
    window.addEventListener("resize", resize, { passive:true });
    requestAnimationFrame(() => {
      resize();
      renderer.render(scene, camera);
    });
    const workspaceShell = $(".studio-shell");
    const maximizeViewportButton = $("#maximizeViewport");
    maximizeViewportButton.addEventListener("click", () => {
      const expanded = workspaceShell.classList.toggle("viewport-maximized");
      maximizeViewportButton.setAttribute("aria-pressed", String(expanded));
      maximizeViewportButton.textContent = expanded ? "⛶ Restore Layout" : "⛶ Expand Viewport";
      maximizeViewportButton.title = expanded ? "Restore the editor panels" : "Expand the 3D viewport";
      requestAnimationFrame(() => {
        resize();
        controls.update();
        renderer.render(scene, camera);
      });
    });

    function getCharacterFrame(){
      const box=new THREE.Box3();
      if(activeRoot){
        activeRoot.updateWorldMatrix(true,true);
        box.setFromObject(activeRoot);
      }
      if(box.isEmpty())return {center:new THREE.Vector3(0,1.25,0),size:new THREE.Vector3(1.5,2.5,1)};
      const center=box.getCenter(new THREE.Vector3());
      const size=box.getSize(new THREE.Vector3());
      return {center,size};
    }
    function setCameraView(view) {
      const {center,size}=getCharacterFrame();
      const aspect=Math.max(0.65,viewport.clientWidth/Math.max(1,viewport.clientHeight));
      const vFov=THREE.MathUtils.degToRad(camera.fov);
      const hFov=2*Math.atan(Math.tan(vFov/2)*aspect);
      const verticalFit=(Math.max(size.y,0.5)*0.5)/Math.tan(vFov/2);
      const horizontalFit=(Math.max(size.x,size.z,0.5)*0.5)/Math.tan(hFov/2);
      const distance=Math.max(verticalFit,horizontalFit)*1.32+Math.max(size.z,0.25)*0.12;
      const directions={
        perspective:new THREE.Vector3(0.32,0.12,1).normalize(),
        front:new THREE.Vector3(0,0,1),
        side:new THREE.Vector3(1,0,0),
        top:new THREE.Vector3(0,1,0)
      };
      const direction=directions[view]||directions.perspective;
      camera.up.set(0,1,0);
      if(view==="top")camera.up.set(0,0,-1);
      camera.position.copy(center).addScaledVector(direction,distance);
      camera.near=Math.max(0.01,distance/1000);
      camera.far=Math.max(100,distance*20);
      camera.updateProjectionMatrix();
      controls.target.copy(center);
      controls.minDistance=Math.max(0.25,Math.min(1.2,size.y*0.12));
      controls.maxDistance=Math.max(24,distance*7);
      controls.update();
      $$("[data-camera]").forEach(button => button.classList.toggle("active", button.dataset.camera === view));
    }

    function setActionButtons(name) {
      $$("[data-action]").forEach(button => button.classList.toggle("active", button.dataset.action === name));
      const readable = name.charAt(0).toUpperCase() + name.slice(1);
      $("#activeMotionLabel").textContent = name.toUpperCase() + (["idle","walk","run","sprint","sneak","dance","crouch","sit"].includes(name) ? " / LOOP" : " / ACTION");
      $("#trackClipLabel").textContent = readable;
    }

    function isUsableFullBodyActionClip(clip) {
      if(!clip)return false;
      if(clip.userData?.animatoProcedural===true)return true;
      const bound=Number(clip.userData?.animatoBoundBoneCount||0);
      const total=Number(clip.userData?.animatoRigBoneCount||collectBones(targetModelRoot||activeRoot).length||0);
      if(!bound||!total)return false;
      // A clip with only a handful of mapped joints is not a full-body action.
      // The original clip is still preserved in the imported-clip selector.
      const required=total; // Action buttons use an imported clip only when every rig bone is keyed.
      return bound>=required;
    }

    function getClipForAction(name) {
      const patterns = {
        idle: /idle|stand|rest|breath/i, walk: /walk|stroll/i, run: /(?:^|[^a-z])run(?:ning)?(?:[^a-z]|$)|jog(?:ging)?/i,
        jump: /jump|leap/i, fight: /punch|attack|fight|combat|hit/i, dodge: /dodge|roll|evade/i,
        wave: /wave|hello|greet/i, dance: /dance|groove/i,
        sprint: /sprint|fast run/i, crouch: /crouch|duck/i, sneak: /sneak|stealth/i,
        kick: /kick/i, stumble: /stumble|hit reaction|fall/i, salute: /salute/i,
        clap: /clap|applause/i, celebrate: /celebrate|victory/i, bow: /bow/i, sit: /sit|rest seated/i
      };
      const pattern=patterns[name];
      if(!pattern)return null;
      const matches=importedClips.filter(clip=>clip&&pattern.test(String(clip.name||"")));
      return matches.find(clip=>!clip.userData?.animatoProcedural&&isUsableFullBodyActionClip(clip))
        ||matches.find(clip=>clip.userData?.animatoProcedural===true)
        ||null;
    }

    function syncMotionLibraryAvailability() {
      const buttons=$$("[data-action]");
      let ready=0;
      buttons.forEach(button=>{
        const actionName=button.dataset.action;
        const hasCharacter = !!activeRoot;
        const available = hasCharacter && (!uploadedModel ? activeRoot === sampleRig.root : !!getClipForAction(actionName));
        button.disabled=!available;
        button.classList.toggle("unavailable",!available);
        const actionClip=getClipForAction(actionName);
        button.title=available
          ? (uploadedModel
              ? (actionClip?.userData?.animatoProcedural
                  ? "Play the Animato-generated "+actionName+" motion on this rig."
                  : "Play the imported "+actionName+" animation.")
              : "Play "+actionName+".")
          : "Unavailable: this rig does not expose enough recognizable bones for "+actionName+".";
        const add=button.querySelector("[data-add-action]");
        if(add){
          add.setAttribute("aria-disabled",String(!available));
          add.disabled=!available;
          add.title=available ? "Add "+actionName+" to sequence" : "Unavailable: no matching animation clip";
        }
        if(available)ready++;
      });
      const count=$("#libraryCount");
      if(count)count.textContent = uploadedModel
        ? ready + " / " + buttons.length + " READY"
        : (activeRoot ? buttons.length + " DEMO ACTIONS" : "0 / " + buttons.length + " READY");
    }

    function startImportedClip(clip, actionName="imported") {
      if(!activeMixer||!clip)return false;
      activeMixer.stopAllAction();
      activeMixer.timeScale=1;
      activeAnimationClip=clip;
      const clipIndex=importedClips.indexOf(clip);
      if(clipIndex>=0){
        if($("#importedClipSelect"))$("#importedClipSelect").value=String(clipIndex);
        if($("#editorClipSelect"))$("#editorClipSelect").value=String(clipIndex);
      }
      const animation=activeMixer.clipAction(clip);
      animation.reset();
      animation.enabled=true;
      animation.setEffectiveWeight(1);
      animation.setEffectiveTimeScale(speed);
      animation.setLoop(loopEnabled?THREE.LoopRepeat:THREE.LoopOnce,loopEnabled?Infinity:1);
      animation.clampWhenFinished=!loopEnabled;
      animation.paused=false;
      animation.play();
      // Apply the first pose immediately, then let the render loop advance it.
      activeMixer.update(1/60);
      activeAction=actionName;
      if(actionName==="imported"){
        $$("[data-action]").forEach(button=>button.classList.remove("active"));
        $("#activeMotionLabel").textContent="CLIP / "+String(clip.name||"ANIMATION").toUpperCase();
      }else{
        setActionButtons(actionName);
      }
      $("#trackClipLabel").textContent=clip.name||"Animation";
      isPlaying=true;
      sequencePlaying=false;
      sequenceIndex=-1;
      timelineTime=0;
      actionTime=0;
      $("#playButton").textContent="Ⅱ";
      $("#workspaceStatus").textContent="Playing "+(clip.name||"animation")+" · "+clip.duration.toFixed(2)+"s";
      updateTimeUI();
      return true;
    }

    function playImportedClip(name) {
      const clip=getClipForAction(name);
      if(!clip){
        const available=importedClips.map(item=>item.name).filter(Boolean).join(", ");
        const message="No "+name+" clip is embedded in this character. Available: "+(available||"none")+".";
        viewportToast(message);
        $("#workspaceStatus").textContent=message;
        return false;
      }
      return startImportedClip(clip,name);
    }

    function playDefaultImportedClip() {
      for(const preferred of ["idle","walk"]){
        if(getClipForAction(preferred))return setAction(preferred);
      }
      if(importedClips.length)return startImportedClip(importedClips[0],"imported");
      return false;
    }

    function setAction(name, preserveTime) {
      if(!activeRoot){
        viewportToast("Import a rigged character before playing animation.");
        $("#workspaceStatus").textContent = "Waiting for a character upload";
        return false;
      }
      if(uploadedModel&&!getClipForAction(name)){
        const generated=createProceduralMotionClip(targetModelRoot||activeRoot,name);
        if(generated){
          importedClips.push(generated);
          renderImportedClipControls();
          syncMotionLibraryAvailability();
        }
      }
      if(uploadedModel&&!getClipForAction(name)){
        const available=importedClips.map(clip=>clip.name).filter(Boolean).join(", ");
        const message="No "+name+" animation is embedded. Available clips: "+(available||"none")+".";
        viewportToast(message);
        $("#workspaceStatus").textContent=message;
        $("#playButton").textContent=isPlaying&&activeAnimationClip?"Ⅱ":"▶";
        return false;
      }
      activeAction = name;
      if (!preserveTime) actionTime = 0;
      setActionButtons(name);
      isPlaying = true;
      $("#playButton").textContent = "Ⅱ";
      if (uploadedModel) playImportedClip(name);
      else activeAnimationClip = null;
      const runningLabel = $(".motion-running");
      if (runningLabel) runningLabel.innerHTML = "<i></i> PLAYING";
      return true;
    }

    function resetSamplePose() {
      const r = sampleRig;
      r.root.position.y = 0;
      r.body.rotation.set(0, 0, 0);
      r.leftArm.rotation.set(0, 0, 0);
      r.rightArm.rotation.set(0, 0, 0);
      r.leftFore.rotation.set(0, 0, 0);
      r.rightFore.rotation.set(0, 0, 0);
      r.leftLeg.rotation.set(0, 0, 0);
      r.rightLeg.rotation.set(0, 0, 0);
      r.leftShin.rotation.set(0, 0, 0);
      r.rightShin.rotation.set(0, 0, 0);
    }

    function updateSamplePose(delta) {
      const r = sampleRig;
      const t = actionTime * speed;
      const wave = Math.sin(t * 2.2);
      resetSamplePose();
      if (activeAction === "idle") {
        r.root.position.y = 0.018 + Math.sin(t * 2.3) * 0.025;
        r.body.rotation.z = Math.sin(t * 1.15) * 0.018;
        r.leftArm.rotation.z = -0.045 + wave * 0.025;
        r.rightArm.rotation.z = 0.045 - wave * 0.025;
      } else if (activeAction === "walk") {
        r.root.position.y = Math.abs(Math.sin(t * 5.5)) * 0.035;
        r.leftLeg.rotation.x = Math.sin(t * 5.5) * 0.58;
        r.rightLeg.rotation.x = -Math.sin(t * 5.5) * 0.58;
        r.leftShin.rotation.x = Math.max(0, -Math.sin(t * 5.5)) * 0.72;
        r.rightShin.rotation.x = Math.max(0, Math.sin(t * 5.5)) * 0.72;
        r.leftArm.rotation.x = -Math.sin(t * 5.5) * 0.48;
        r.rightArm.rotation.x = Math.sin(t * 5.5) * 0.48;
      } else if (activeAction === "run") {
        r.root.position.y = Math.abs(Math.sin(t * 8.5)) * 0.075;
        r.body.rotation.x = -0.13;
        r.leftLeg.rotation.x = Math.sin(t * 8.5) * 0.95;
        r.rightLeg.rotation.x = -Math.sin(t * 8.5) * 0.95;
        r.leftShin.rotation.x = Math.max(0, -Math.sin(t * 8.5)) * 1.15;
        r.rightShin.rotation.x = Math.max(0, Math.sin(t * 8.5)) * 1.15;
        r.leftArm.rotation.x = -Math.sin(t * 8.5) * 0.82;
        r.rightArm.rotation.x = Math.sin(t * 8.5) * 0.82;
      } else if (activeAction === "jump") {
        const phase = (t * 0.85) % 1;
        r.root.position.y = Math.sin(phase * Math.PI) * 0.95;
        r.leftArm.rotation.z = -0.85;
        r.rightArm.rotation.z = 0.85;
        r.leftArm.rotation.x = -0.25;
        r.rightArm.rotation.x = -0.25;
        r.leftLeg.rotation.x = -0.55 + Math.sin(phase * Math.PI) * 0.35;
        r.rightLeg.rotation.x = -0.55 + Math.sin(phase * Math.PI) * 0.35;
        r.leftShin.rotation.x = 0.45;
        r.rightShin.rotation.x = 0.45;
      } else if (activeAction === "fight") {
        const pulse = Math.max(0, Math.sin(t * 3.8));
        r.body.rotation.y = Math.sin(t * 1.9) * 0.12;
        r.body.rotation.x = -0.08;
        r.leftArm.rotation.x = -0.7;
        r.leftArm.rotation.z = -0.65;
        r.rightArm.rotation.x = -1.05 - pulse * 1.25;
        r.rightArm.rotation.z = 0.18;
        r.rightFore.rotation.x = -0.35 - pulse * 0.4;
        r.leftLeg.rotation.x = -0.12;
        r.rightLeg.rotation.x = 0.18 + pulse * 0.12;
      } else if (activeAction === "dodge") {
        r.body.rotation.z = Math.sin(t * 5.5) * 0.38;
        r.body.rotation.x = -0.18;
        r.root.position.y = Math.abs(Math.sin(t * 5.5)) * 0.08;
        r.leftArm.rotation.z = -0.8;
        r.rightArm.rotation.z = 0.8;
        r.leftLeg.rotation.x = 0.35;
        r.rightLeg.rotation.x = -0.5;
        r.leftShin.rotation.x = 0.65;
      } else if (activeAction === "wave") {
        r.leftArm.rotation.z = -1.9;
        r.leftArm.rotation.x = -0.25;
        r.leftFore.rotation.z = -0.1 + Math.sin(t * 8) * 0.7;
        r.rightArm.rotation.z = 0.08;
        r.root.position.y = Math.sin(t * 2) * 0.018;
      } else if (activeAction === "dance") {
        r.root.position.y = Math.abs(Math.sin(t * 5)) * 0.13;
        r.body.rotation.z = Math.sin(t * 5) * 0.2;
        r.body.rotation.y = Math.sin(t * 2.5) * 0.25;
        r.leftArm.rotation.z = -1.1 - Math.sin(t * 5) * 0.48;
        r.rightArm.rotation.z = 1.1 + Math.sin(t * 5) * 0.48;
        r.leftArm.rotation.x = Math.sin(t * 5) * 0.3;
        r.rightArm.rotation.x = -Math.sin(t * 5) * 0.3;
        r.leftLeg.rotation.x = Math.sin(t * 5) * 0.45;
        r.rightLeg.rotation.x = -Math.sin(t * 5) * 0.45;
      } else if (activeAction === "sprint") {
        const stride = Math.sin(t * 10.5);
        r.root.position.y = Math.abs(stride) * 0.09;
        r.body.rotation.x = -0.2;
        r.leftLeg.rotation.x = stride * 1.05;
        r.rightLeg.rotation.x = -stride * 1.05;
        r.leftShin.rotation.x = Math.max(0, -stride) * 1.2;
        r.rightShin.rotation.x = Math.max(0, stride) * 1.2;
        r.leftArm.rotation.x = -stride * 0.95;
        r.rightArm.rotation.x = stride * 0.95;
      } else if (activeAction === "crouch") {
        r.root.position.y = -0.12;
        r.body.rotation.x = 0.24;
        r.leftLeg.rotation.x = 0.8;
        r.rightLeg.rotation.x = 0.8;
        r.leftShin.rotation.x = -1.0;
        r.rightShin.rotation.x = -1.0;
        r.leftArm.rotation.z = -0.35;
        r.rightArm.rotation.z = 0.35;
      } else if (activeAction === "sneak") {
        const stride = Math.sin(t * 3.4);
        r.root.position.y = -0.07 + Math.abs(stride) * 0.025;
        r.body.rotation.x = 0.2;
        r.leftLeg.rotation.x = stride * 0.34;
        r.rightLeg.rotation.x = -stride * 0.34;
        r.leftArm.rotation.x = -stride * 0.28;
        r.rightArm.rotation.x = stride * 0.28;
      } else if (activeAction === "kick") {
        const strike = Math.max(0, Math.sin(t * 3.3));
        r.body.rotation.y = -0.16;
        r.body.rotation.x = -0.06;
        r.rightLeg.rotation.x = -1.35 * strike;
        r.rightShin.rotation.x = 0.22 + 0.25 * strike;
        r.leftLeg.rotation.x = 0.16;
        r.leftArm.rotation.z = -0.55;
        r.rightArm.rotation.z = 0.35;
      } else if (activeAction === "stumble") {
        r.body.rotation.x = -0.32 + Math.sin(t * 5) * 0.12;
        r.body.rotation.z = Math.sin(t * 4.5) * 0.2;
        r.root.position.y = Math.abs(Math.sin(t * 4.5)) * 0.04;
        r.leftArm.rotation.z = -1.15;
        r.rightArm.rotation.z = 1.15;
        r.leftLeg.rotation.x = -0.28;
        r.rightLeg.rotation.x = 0.42;
      } else if (activeAction === "salute") {
        r.rightArm.rotation.z = 1.75;
        r.rightArm.rotation.x = -0.25;
        r.rightFore.rotation.x = -0.65;
        r.rightFore.rotation.z = 0.12;
      } else if (activeAction === "clap") {
        const beat = Math.abs(Math.sin(t * 5.2));
        r.leftArm.rotation.x = -0.9;
        r.rightArm.rotation.x = -0.9;
        r.leftArm.rotation.z = -0.5 + beat * 0.12;
        r.rightArm.rotation.z = 0.5 - beat * 0.12;
        r.leftFore.rotation.x = -0.35;
        r.rightFore.rotation.x = -0.35;
      } else if (activeAction === "celebrate") {
        const bounce = Math.abs(Math.sin(t * 4.5));
        r.root.position.y = bounce * 0.16;
        r.leftArm.rotation.z = -2.15;
        r.rightArm.rotation.z = 2.15;
        r.leftArm.rotation.x = -0.35;
        r.rightArm.rotation.x = -0.35;
        r.body.rotation.z = Math.sin(t * 4.5) * 0.08;
      } else if (activeAction === "bow") {
        r.body.rotation.x = 0.42 + Math.sin(t * 1.4) * 0.035;
        r.leftArm.rotation.z = -0.18;
        r.rightArm.rotation.z = 0.18;
      } else if (activeAction === "sit") {
        r.root.position.y = -0.24;
        r.body.rotation.x = -0.08;
        r.leftLeg.rotation.x = 1.15;
        r.rightLeg.rotation.x = 1.15;
        r.leftShin.rotation.x = -1.1;
        r.rightShin.rotation.x = -1.1;
        r.leftArm.rotation.x = -0.22;
        r.rightArm.rotation.x = -0.22;
      }
    }

    function updateTimeUI() {
      const duration = sequence.length ? sequence.length * segmentDuration : (uploadedModel&&activeAnimationClip ? Math.max(0.05,activeAnimationClip.duration) : 10);
      const displayTime = Math.max(0, timelineTime);
      const minutes = Math.floor(displayTime / 60);
      const seconds = displayTime % 60;
      $("#timecode").textContent = String(minutes).padStart(2, "0") + ":" + seconds.toFixed(2).padStart(5, "0");
      $("#frameNumber").textContent = String(Math.floor(displayTime * 25) + 1).padStart(3, "0");
      $("#timelineDurationLabel").textContent = "DURATION " + (sequence.length ? duration.toFixed(1) : "10.0") + "s";
      $("#timelineScrubber").max = String(duration);
      if (document.activeElement !== $("#timelineScrubber")) $("#timelineScrubber").value = String(Math.min(duration, displayTime));
      const playhead = $("#playhead");
      if (playhead) playhead.style.left = Math.min(100, (displayTime / duration) * 100) + "%";
    }

    function renderSequence() {
      const host = $("#sequenceList");
      host.innerHTML = "";
      if (!sequence.length) {
        const empty = document.createElement("span");
        empty.className = "sequence-empty";
        empty.textContent = "Add actions with ＋ to build a sequence.";
        host.appendChild(empty);
      } else {
        sequence.forEach((name, index) => {
          const chip = document.createElement("span");
          chip.className = "sequence-chip";
          chip.textContent = (index + 1) + ". " + name.charAt(0).toUpperCase() + name.slice(1);
          const remove = document.createElement("button");
          remove.type = "button";
          remove.textContent = "×";
          remove.setAttribute("aria-label", "Remove " + name + " from sequence");
          remove.addEventListener("click", () => {
            sequence.splice(index, 1);
            sequencePlaying = false;
            sequenceIndex = -1;
            renderSequence();
            renderTimelineTrack();
          });
          chip.appendChild(remove);
          host.appendChild(chip);
        });
      }
      $("#playSequence").disabled = sequence.length === 0;
      renderTimelineTrack();
    }

    function renderTimelineTrack() {
      const track = $("#timelineTrack");
      if (!track) return;
      track.innerHTML = "";
      if (sequence.length) {
        sequence.forEach((name, index) => {
          const segment = document.createElement("div");
          segment.className = "track-clip";
          segment.style.left = (index / sequence.length * 100) + "%";
          segment.style.width = (100 / sequence.length) + "%";
          segment.style.background = index % 2 ? "linear-gradient(90deg,rgba(91,86,160,.8),rgba(58,83,132,.72))" : "linear-gradient(90deg,rgba(48,119,134,.85),rgba(57,92,130,.72))";
          segment.style.borderRight = "1px solid rgba(200,232,240,.23)";
          segment.textContent = name.toUpperCase();
          segment.style.paddingLeft = "5px";
          segment.style.fontSize = "7px";
          segment.style.zIndex = "1";
          track.appendChild(segment);
        });
      } else {
        const clip = document.createElement("div");
        clip.className = "track-clip";
        clip.style.width = "80%";
        clip.textContent = activeAction.toUpperCase();
        track.appendChild(clip);
      }
      const playhead = document.createElement("div");
      playhead.className = "playhead";
      playhead.id = "playhead";
      track.appendChild(playhead);
      updateTimeUI();
    }

    function addToSequence(name) {
      if(!activeRoot){toast("Import a character before adding animation to the timeline.");return;}
      if(uploadedModel&&!getClipForAction(name)){
        toast("This character has no "+name+" clip. Import or retarget a matching animation first.");
        return;
      }
      if (sequence.length >= 8) {
        toast("A sequence can contain up to 8 actions in this preview.");
        return;
      }
      sequence.push(name);
      renderSequence();
      if (activeWorkspace === "motion") renderWorkspacePanels();
      toast(name.charAt(0).toUpperCase() + name.slice(1) + " added to sequence.");
    }

    function renderImportedClipControls(){
      const panel=$("#importedClipsPanel");
      const select=$("#importedClipSelect");
      const count=$("#importedClipCount");
      if(!panel||!select)return;
      const previousEditorValue=$("#editorClipSelect")?.value;
      if($("#editorClipSelect")){
        $("#editorClipSelect").innerHTML=importedClips.map((clip,index)=>'<option value="'+index+'">'+String(index+1).padStart(2,"0")+' · '+safeText(clip.name||("Animation "+(index+1)))+(clip.userData?.animatoProcedural?' · ADDED TO BONES':' · IMPORTED')+'</option>').join("")||'<option value="">No embedded clips yet</option>';
        if(previousEditorValue!==undefined&&importedClips[Number(previousEditorValue)])$("#editorClipSelect").value=previousEditorValue;
      }
      panel.hidden=!uploadedModel||!importedClips.length;
      select.innerHTML=importedClips.map((clip,index)=>'<option value="'+index+'">'+String(index+1).padStart(2,"0")+' · '+safeText(clip.name||("Animation "+(index+1)))+(clip.userData?.animatoProcedural?' · ADDED TO BONES':' · IMPORTED')+'</option>').join("")||'<option value="">No embedded clips</option>';
      if(count)count.textContent=importedClips.length+" CLIPS";
      const activeIndex=importedClips.indexOf(activeAnimationClip);
      if(activeIndex>=0)select.value=String(activeIndex);
    }
    function playSelectedImportedClip(){
      if(!activeMixer||!importedClips.length){toast("This model has no embedded animation clips.");return;}
      const selectedClipValue=$("#editorClipSelect")?.value??$("#importedClipSelect")?.value??"0";
      const clip=importedClips[Number(selectedClipValue||0)];
      if(!clip){toast("Select an embedded animation clip.");return;}
      if(startImportedClip(clip,"imported"))toast("Playing imported clip: "+clip.name+".");
    }
    function setImportedModelInfo(file, clips, hasSkeleton) {
      const modelName=$("#modelName");
      const modelState=$("#modelState");
      const propertyModelName=$("#propertyModelName");
      const propertyModelType=$("#propertyModelType");
      const skeletonValue=$("#skeletonValue");
      const clipCount=$("#clipCount");
      const fileFormat=$("#fileFormat");
      const modelReady=$("#modelReady");
      const modelSummary=$("#modelSummary");
      const boneTotal=collectBones(targetModelRoot||activeRoot).length;
      if(modelName)modelName.textContent=file.name;
      if(modelState)modelState.textContent=hasSkeleton
        ? (clips.length ? "Rigged character · " + clips.length + " available animation(s)" : "Rigged character · no compatible animations")
        : "Model loaded · no skeleton rig";
      if(propertyModelName)propertyModelName.textContent=file.name;
      if(propertyModelType)propertyModelType.textContent=hasSkeleton?"Imported rigged character":"Imported model · no rig";
      if(skeletonValue){
        skeletonValue.textContent=hasSkeleton?"RIG DETECTED":"NO RIG FOUND";
        skeletonValue.className=hasSkeleton?"good-value":"";
      }
      if(clipCount)clipCount.textContent=clips.length+" CLIPS";
      updateBoneFeatureReadout();
      if(fileFormat){
        const formats={glb:"GLB",gltf:"GLTF",fbx:"FBX",vrm:"VRM",dae:"COLLADA",obj:"OBJ",stl:"STL",ply:"PLY","3mf":"3MF","3ds":"3DS",usdz:"USDZ",wrl:"VRML",vrml:"VRML"};
        fileFormat.textContent=formats[getModelExtension(file)]||getModelExtension(file).toUpperCase();
      }
      if(modelSummary)modelSummary.textContent=boneTotal+" bones · "+clips.length+" available animations";
      if(modelReady){
        modelReady.style.color=hasSkeleton?"#6cd5ad":"#e3ad70";
        modelReady.title=hasSkeleton?"Rigged character uploaded":"Character uploaded · no skeleton detected";
      }
      syncCharacterImportUI(file);
      $("#workspaceStatus").textContent=clips.length?"Model ready · "+clips.length+" clips":"Model ready · no motion clips";
    }

    function syncCharacterImportUI(file=null) {
      const hasCharacter=!!activeRoot;
      const hasUploadedCharacter=hasCharacter&&uploadedModel;
      const dropzone=$("#dropzone");
      const modelCurrent=$("#modelCurrent");
      const emptyState=$("#viewportEmptyState");
      const name=$("#modelName");
      const state=$("#modelState");
      const summary=$("#modelSummary");
      const ready=$("#modelReady");
      const remove=$("#removeModelButton");
      if(dropzone)dropzone.hidden=hasCharacter;
      if(modelCurrent)modelCurrent.hidden=!hasCharacter;
      if(emptyState)emptyState.hidden=hasCharacter;
      if(remove)remove.textContent=hasUploadedCharacter?"Replace Character":"Remove Demo";
      const clearButton=$("#clearModelButton");
      if(clearButton)clearButton.hidden=!hasUploadedCharacter;
      if(!hasCharacter){
        const workspaceStatus=$("#workspaceStatus");
        if(workspaceStatus)workspaceStatus.textContent="Waiting for character upload";
        if(name)name.textContent="NO CHARACTER LOADED";
        if(state)state.textContent="Import a 3D model to begin";
        if(summary)summary.textContent="The viewport is ready for your character.";
        if(ready){ready.textContent="○";ready.style.color="#8f98a5";ready.title="No character loaded";}
      }else if(!hasUploadedCharacter){
        const workspaceStatus=$("#workspaceStatus");
        if(workspaceStatus)workspaceStatus.textContent="Demo character ready";
        if(name)name.textContent="Demo Character";
        if(state)state.textContent="Procedural demo · not an uploaded rig";
        if(summary)summary.textContent="Demo preview only · import your rigged character to animate it.";
        if(ready){ready.textContent="●";ready.style.color="#e3ad70";ready.title="Demo character";}
      }else{
        if(name)name.textContent=file?.name||loadedModelFile?.name||name.textContent;
        if(summary)summary.textContent=collectBones(targetModelRoot||activeRoot).length+" bones · "+importedClips.length+" animation clips";
        if(ready){ready.textContent="●";ready.style.color=collectBones(targetModelRoot||activeRoot).length?"#6cd5ad":"#e3ad70";ready.title="Character uploaded";}
      }
    }

    function removeActiveCharacter() {
      if(!activeRoot&&!uploadedModel){toast("There is no character to remove.");return;}
      if(activeWorkspace==="transfer")setTransferComparison(false);
      if(cameraCapture.stream)stopCameraCapture();
      clearCurrentModel();
      activeRoot=null;
      targetModelRoot=null;
      targetRestPose=new Map();
      selectedRigNode=null;
      selectedSceneObject=null;
      importedClips=[];
      sequence=[];
      sequenceIndex=-1;
      sequencePlaying=false;
      timelineTime=0;
      actionTime=0;
      isPlaying=false;
      $("#playButton").textContent="▶";
      $("#modelPackagePanel").hidden=true;
      $("#starterModelCredit").hidden=true;
      renderImportedClipControls();
      refreshPackageAnimationButton();
      syncCharacterImportUI();
      syncMotionLibraryAvailability();
      updateBoneFeatureReadout();
      renderSequence();
      renderWorkspacePanels();
      setCameraView("perspective");
      updateTimeUI();
      deleteSavedModelPackage().catch(error=>console.warn("Animato could not delete the saved character:",error));
      toast("Character removed. Its saved browser copy was deleted.");
    }

    function clearCurrentModel() {
      clearSkeletonOverlay();
      if (activeRoot) scene.remove(activeRoot);
      activeRoot = null;
      uploadedModel = false;
      importedClips = [];
      targetRestPose = new Map();
      transformControls.detach();
      targetModelRoot = null;
      selectedRigNode = null;
      if (activeMixer) {
        activeMixer.stopAllAction();
        activeMixer = null;
      }
      activeAnimationClip = null;
      isPlaying = false;
      sequencePlaying = false;
      activeAction = "";
      if (objectURL) {
        URL.revokeObjectURL(objectURL);
        objectURL = null;
      }
      companionObjectURLs.forEach(url => URL.revokeObjectURL(url));
      companionObjectURLs = [];
      activePackageFiles = [];
      loadedModelFile = null;
      importedPackageAnimationFiles = new Set();
    }

    function normalizeImportedRoot(root) {
      root.traverse(child => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          if (child.material) {
            const materials = Array.isArray(child.material) ? child.material : [child.material];
            materials.forEach(material => { if (material.map) material.map.colorSpace = THREE.SRGBColorSpace; });
          }
        }
      });

      const wrapper = new THREE.Group();
      wrapper.name = "Imported Character";
      wrapper.add(root);

      wrapper.updateMatrixWorld(true);
      const originalBounds = new THREE.Box3().setFromObject(wrapper);
      const originalSize = originalBounds.getSize(new THREE.Vector3());
      if (![originalSize.x, originalSize.y, originalSize.z].every(Number.isFinite) || originalSize.length() < 0.001) {
        throw new Error("The selected model has no readable 3D geometry.");
      }
      const candidates = [
        { x: 0, z: 0, label: "Y-up", score: originalSize.y / Math.max(originalSize.x, originalSize.z, 0.001) },
        { x: Math.PI / 2, z: 0, label: "Z-up (+90° X)", score: originalSize.z / Math.max(originalSize.x, originalSize.y, 0.001) },
        { x: 0, z: Math.PI / 2, label: "X-up (+90° Z)", score: originalSize.x / Math.max(originalSize.y, originalSize.z, 0.001) }
      ];
      const best = candidates.reduce((winner,candidate)=>candidate.score>winner.score?candidate:winner,candidates[0]);

      wrapper.rotation.set(best.x, 0, best.z);
      wrapper.updateMatrixWorld(true);
      const bounds = new THREE.Box3().setFromObject(wrapper);
      const size = bounds.getSize(new THREE.Vector3());
      if (!Number.isFinite(size.y) || size.y < 0.001) throw new Error("Could not determine the character's upright axis.");

      wrapper.scale.setScalar(Math.min(3.2, Math.max(0.2, 2.75 / size.y)));
      wrapper.updateMatrixWorld(true);
      const scaledBounds = new THREE.Box3().setFromObject(wrapper);
      const center = scaledBounds.getCenter(new THREE.Vector3());
      wrapper.position.set(-center.x, -scaledBounds.min.y, -center.z);
      wrapper.updateMatrixWorld(true);
      wrapper.userData.animatoUpAxis = best.label;
      return wrapper;
    }

    function assetPathKey(value) {
      let path = String(value || "").replace(/\\/g, "/").split(/[?#]/)[0];
      try { path = decodeURIComponent(path); } catch {}
      return path.replace(/^(\.\/)+/, "").replace(/^\/+/, "").toLowerCase();
    }

    function createModelAssetBundle(files, mainFile) {
      files = asArray(files);
      const exact = new Map();
      const basename = new Map();
      const urls = [];
      const urlByFile = new Map();
      for (const file of files) {
        const url = URL.createObjectURL(file);
        urls.push(url);
        urlByFile.set(file, url);
        const relative = assetPathKey(file._animatoRelativePath || file.webkitRelativePath || file.name);
        exact.set(relative, url);
        const base = relative.split("/").pop();
        if (!basename.has(base)) basename.set(base, []);
        basename.get(base).push(url);
      }
      const manager = new THREE.LoadingManager();
      manager.setURLModifier(requested => {
        if (!requested || /^(blob:|data:|https?:)/i.test(requested)) return requested;
        const key = assetPathKey(requested);
        if (exact.has(key)) return exact.get(key);
        const suffixMatch = [...exact.entries()].find(([path]) => key.endsWith("/" + path) || path.endsWith("/" + key));
        if (suffixMatch) return suffixMatch[1];
        const candidates = basename.get(key.split("/").pop()) || [];
        return candidates.length ? candidates[0] : requested;
      });
      return { manager, modelUrl: urlByFile.get(mainFile), urls, urlByFile, files: files.slice() };
    }

    const ANIMATO_STORAGE_DB = "animato-studio-local-projects";
    const ANIMATO_STORAGE_VERSION = 1;
    function openAnimatoStorage(){
      return new Promise((resolve,reject)=>{
        if(!("indexedDB" in window)){reject(new Error("IndexedDB is unavailable in this browser."));return;}
        const request=indexedDB.open(ANIMATO_STORAGE_DB,ANIMATO_STORAGE_VERSION);
        request.onupgradeneeded=()=>{
          const db=request.result;
          if(!db.objectStoreNames.contains("projectFiles"))db.createObjectStore("projectFiles");
        };
        request.onsuccess=()=>resolve(request.result);
        request.onerror=()=>reject(request.error||new Error("Could not open local model storage."));
        request.onblocked=()=>reject(new Error("Local model storage is blocked by another tab."));
      });
    }
    async function saveModelPackageLocally(files,mainFile){
      const packageFiles=asArray(files).filter(file=>file&&typeof file.slice==="function");
      if(!mainFile||!packageFiles.includes(mainFile))throw new Error("The selected main model is missing from its save package.");
      try{
        if(navigator.storage?.persist)await navigator.storage.persist();
      }catch(storageError){
        console.info("Animato could not request persistent browser storage:",storageError);
      }
      const db=await openAnimatoStorage();
      try{
        const mainIndex=packageFiles.indexOf(mainFile);
        const storedFiles=await Promise.all(packageFiles.map(async file=>({
          name:file.name,
          type:file.type||"",
          lastModified:file.lastModified||Date.now(),
          relativePath:file._animatoRelativePath||file.webkitRelativePath||file.name,
          blob:file.slice(0,file.size,file.type||"application/octet-stream")
        })));
        const record={version:1,mainIndex,files:storedFiles,savedAt:Date.now()};
        await new Promise((resolve,reject)=>{
          const tx=db.transaction("projectFiles","readwrite");
          tx.objectStore("projectFiles").put(record,"activeCharacter");
          tx.oncomplete=()=>resolve();
          tx.onerror=()=>reject(tx.error||new Error("Could not save the character locally."));
          tx.onabort=()=>reject(tx.error||new Error("Local character save was cancelled."));
        });
      }finally{db.close();}
    }
    async function readSavedModelPackage(){
      const db=await openAnimatoStorage();
      try{
        return await new Promise((resolve,reject)=>{
          const tx=db.transaction("projectFiles","readonly");
          const request=tx.objectStore("projectFiles").get("activeCharacter");
          request.onsuccess=()=>resolve(request.result||null);
          request.onerror=()=>reject(request.error||new Error("Could not read the saved character."));
          tx.onabort=()=>reject(tx.error||new Error("Could not read local character storage."));
        });
      }finally{db.close();}
    }
    async function deleteSavedModelPackage(){
      const db=await openAnimatoStorage();
      try{
        await new Promise((resolve,reject)=>{
          const tx=db.transaction("projectFiles","readwrite");
          tx.objectStore("projectFiles").delete("activeCharacter");
          tx.oncomplete=()=>resolve();
          tx.onerror=()=>reject(tx.error||new Error("Could not remove the saved character."));
          tx.onabort=()=>reject(tx.error||new Error("Local character removal was cancelled."));
        });
      }finally{db.close();}
    }
    async function restoreSavedModelPackage(){
      try{
        const record=await readSavedModelPackage();
        if(!record||!Array.isArray(record.files)||!record.files.length)return false;
        const files=record.files.map(entry=>{
          const file=new File([entry.blob],entry.name,{type:entry.type||"",lastModified:entry.lastModified||Date.now()});
          Object.defineProperty(file,"_animatoRelativePath",{value:entry.relativePath||entry.name,configurable:true});
          return file;
        });
        const mainFile=files[Math.min(files.length-1,Math.max(0,Number(record.mainIndex)||0))];
        isRestoringSavedModel=true;
        $("#workspaceStatus").textContent="Restoring your last character from this browser…";
        $("#modelState").textContent="Restoring saved character and companion files…";
        loadUserModel(mainFile,files,{persist:false,restored:true});
        return true;
      }catch(error){
        console.warn("Animato could not restore the last local character:",error);
        $("#workspaceStatus").textContent="Saved character could not be restored · re-import the model";
        toast("Your saved character could not be restored from this browser. Re-import the model file.");
        return false;
      }finally{
        isRestoringSavedModel=false;
      }
    }

    const supportedModelExtensions = new Set([
      "glb","gltf","fbx","vrm","dae","obj","stl","ply","3mf","3ds","usdz","wrl","vrml"
    ]);
    const animationModelExtensions = new Set(["glb","gltf","fbx","vrm","dae"]);
    const getModelExtension = file => String(file?.name||"").split(".").pop().toLowerCase();
    const isSupportedModelFile = file => supportedModelExtensions.has(getModelExtension(file));

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("https://cdn.jsdelivr.net/npm/three@0.162.0/examples/jsm/libs/draco/");
    function createGltfLoader(manager) {
      const loader = new GLTFLoader(manager);
      loader.setDRACOLoader(dracoLoader);
      if (VRMLoaderPlugin) loader.register(parser => new VRMLoaderPlugin(parser));
      return loader;
    }

    async function loadModelAsset(file, bundle, onLoad, onError) {
      const ext = getModelExtension(file);
      const url = bundle?.urlByFile?.get(file) || bundle?.modelUrl;
      const manager = bundle?.manager;
      const fail = error => {
        console.error("Animato model loader failed:", file?.name, error);
        if (onError) onError(error || new Error("Could not load " + (file?.name||"the selected model") + "."));
      };
      const done = (root, clips = []) => {
        if (!root || typeof root.traverse !== "function") {
          fail(new Error("The selected file did not contain a readable 3D scene."));
          return;
        }
        onLoad(root, asArray(clips));
      };
      if (!url) { fail(new Error("The selected model file is missing from its upload package.")); return; }

      try {
        await prepareFormatLoader(ext);
        if (ext === "glb" || ext === "gltf" || ext === "vrm") {
          createGltfLoader(manager).load(url, gltf => {
            const vrm = gltf.userData?.vrm;
            if (vrm && VRMUtils?.rotateVRM0) VRMUtils.rotateVRM0(vrm);
            done(vrm?.scene || gltf.scene || gltf.scenes?.[0], gltf.animations || []);
          }, undefined, fail);
          return;
        }
        if (ext === "fbx") {
          new FBXLoader(manager).load(url, root => done(root, root.animations || []), undefined, fail);
          return;
        }
        if (ext === "dae") {
          new ColladaLoader(manager).load(url, collada => done(collada.scene || collada, collada.animations || []), undefined, fail);
          return;
        }
        if (ext === "obj") {
          const selectedPath = assetPathKey(file.webkitRelativePath || file.name);
          const selectedFolder = selectedPath.includes("/") ? selectedPath.slice(0, selectedPath.lastIndexOf("/") + 1) : "";
          const objectBase = selectedPath.split("/").pop().replace(/\.obj$/i, "");
          const mtlPath = selectedFolder + objectBase + ".mtl";
          const mtlFile = (bundle.files || []).find(candidate =>
            assetPathKey(candidate.webkitRelativePath || candidate.name) === mtlPath
          );
          const loadObject = materials => {
            const loader = new OBJLoader(manager);
            if (materials) loader.setMaterials(materials);
            loader.load(url, root => done(root, []), undefined, fail);
          };
          if (mtlFile && bundle.urlByFile?.get(mtlFile)) {
            const materialsLoader = new MTLLoader(manager);
            materialsLoader.setResourcePath("");
            materialsLoader.load(bundle.urlByFile.get(mtlFile), materials => {
              materials.preload();
              loadObject(materials);
            }, undefined, fail);
          } else {
            loadObject(null);
          }
          return;
        }
        if (ext === "stl") {
          new STLLoader(manager).load(url, geometry => {
            geometry.computeVertexNormals();
            const root = new THREE.Group();
            const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({
              color: 0xb9c0c9, metalness: 0.18, roughness: 0.58
            }));
            mesh.name = file.name.replace(/\.stl$/i, "");
            root.add(mesh);
            done(root, []);
          }, undefined, fail);
          return;
        }
        if (ext === "ply") {
          new PLYLoader(manager).load(url, geometry => {
            if (!geometry.getAttribute("normal")) geometry.computeVertexNormals();
            const hasVertexColors = !!geometry.getAttribute("color");
            const root = new THREE.Group();
            const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({
              color: hasVertexColors ? 0xffffff : 0xb9c0c9,
              vertexColors: hasVertexColors, metalness: 0.12, roughness: 0.62
            }));
            mesh.name = file.name.replace(/\.ply$/i, "");
            root.add(mesh);
            done(root, []);
          }, undefined, fail);
          return;
        }
        if (ext === "3mf") {
          new ThreeMFLoader(manager).load(url, root => done(root, []), undefined, fail);
          return;
        }
        if (ext === "3ds") {
          new TDSLoader(manager).load(url, root => done(root, []), undefined, fail);
          return;
        }
        if (ext === "usdz") {
          fetch(url).then(response => {
            if (!response.ok) throw new Error("Could not read the USDZ model data.");
            return response.arrayBuffer();
          }).then(buffer => done(new USDZLoader().parse(buffer), [])).catch(fail);
          return;
        }
        if (ext === "wrl" || ext === "vrml") {
          fetch(url).then(response => {
            if (!response.ok) throw new Error("Could not read the VRML model data.");
            return response.text();
          }).then(source => done(new VRMLLoader(manager).parse(source), [])).catch(fail);
          return;
        }
        fail(new Error("Unsupported model format: ." + ext));
      } catch (error) {
        fail(error);
      }
    }

    function loadBuiltInMotionLibrary(){
      if(builtinMotionLibraryPromise)return builtinMotionLibraryPromise;
      builtinMotionLibraryPromise=new Promise(resolve=>{
        const modelUrl=new URL("../assets/3dmodel/scene.gltf",document.baseURI).href;
        createGltfLoader().load(modelUrl,gltf=>{
          try{
            const sourceRoot=gltf.scene||gltf.scenes?.[0];
            if(!sourceRoot)throw new Error("The built-in motion source contains no scene.");
            const clips=asArray(gltf.animations).map(clip=>{
              const copy=clip.clone();
              copy.name=String(copy.name||"Animation").split("|").pop();
              return copy;
            });
            const wrapper=normalizeImportedRoot(sourceRoot);
            wrapper.name="Animato Built-in Motion Source";
            wrapper.visible=false;
            scene.add(wrapper);
            builtinMotionLibrary={
              root:wrapper,
              animatedRoot:sourceRoot,
              clips,
              restPose:captureRestPose(sourceRoot)
            };
            console.info("Animato built-in motion library ready:",clips.map(clip=>clip.name));
            resolve(builtinMotionLibrary);
          }catch(error){
            console.warn("Animato built-in motion library setup failed:",error);
            resolve(null);
          }
        },undefined,error=>{
          console.warn("Animato built-in motion library could not be loaded:",error);
          resolve(null);
        });
      });
      return builtinMotionLibraryPromise;
    }

    function formatBytes(bytes) {
      if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
      const units = ["B", "KB", "MB", "GB"];
      const index = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
      return (bytes / Math.pow(1024, index)).toFixed(index ? 1 : 0) + " " + units[index];
    }

    function handleModelPackage(fileList) {
      const files = asArray(fileList).filter(file => file && file.name && file.size >= 0);
      if (!files.length) return;
      pendingModelFiles = files;
      pendingModelCandidates = files.filter(isSupportedModelFile);
      $("#importPackageAnimations").disabled = true;
      $("#packageAnimationStatus").textContent = "Load the selected main character model before importing companion animation files.";
      const panel = $("#modelPackagePanel");
      const selector = $("#packageModelSelect");
      const loadButton = $("#loadPackageModel");
      const title = $("#modelPackageTitle");
      const summary = $("#modelPackageSummary");
      const textures = files.filter(file => /\.(png|jpe?g|webp|tga|bmp)$/i.test(file.name)).length;
      const binaries = files.filter(file => /\.bin$/i.test(file.name)).length;
      const unrealNative = files.filter(file => /\.(uasset|umap|uexp|ubulk)$/i.test(file.name)).length;
      if (!pendingModelCandidates.length) {
        panel.hidden = true;
        const message = unrealNative
          ? "This folder contains Unreal Editor assets (.uasset/.umap). Export the character as FBX or glTF/GLB from Unreal first, then select that export folder with its textures."
          : "No supported character model found. Choose GLB, glTF, FBX, DAE, OBJ, STL, PLY, 3MF, 3DS, USDZ or VRML.";
        $("#modelState").textContent = "No browser-ready model found";
        $("#workspaceStatus").textContent = "Model package needs an FBX / glTF export";
        toast(message);
        return;
      }
      selector.innerHTML = pendingModelCandidates.map((file, index) => {
        const rel = file.webkitRelativePath || file.name;
        return '<option value="' + index + '">' + safeText(rel) + " · " + formatBytes(file.size) + "</option>";
      }).join("");
      const modelWord = pendingModelCandidates.length === 1 ? "model" : "models";
      title.textContent = pendingModelCandidates.length + " " + modelWord + " detected";
      $("#modelPackageCount").textContent = files.length + " FILES";
      summary.textContent = files.length + " files · " + textures + " texture files · " + binaries + " binary files · " + unrealNative + " Unreal native files. Choose the character model to load; matching companion resources will be linked automatically.";
      panel.hidden = false;
      loadButton.textContent = pendingModelCandidates.length === 1 ? "Load Model" : "Choose & Load Model";
      if (pendingModelCandidates.length === 1) {
        loadUserModel(pendingModelCandidates[0], pendingModelFiles);
      } else {
        $("#modelState").textContent = pendingModelCandidates.length + " models in package";
        $("#workspaceStatus").textContent = "Choose the main character model";
        toast("Package ready. Choose the main character FBX / GLB / glTF, then click Load Model.");
      }
    }

    function loadUserModel(file, packageFiles = [file], options = {}) {
      if (!file) return;
      const extension = file.name.split(".").pop().toLowerCase();
      if (!supportedModelExtensions.has(extension)) {
        toast("Supported formats: GLB, glTF, FBX, VRM, DAE, OBJ, STL, PLY, 3MF, 3DS, USDZ and VRML.");
        return;
      }
      const allowedCompanionExtensions = new Set(["bin","mtl","png","jpg","jpeg","webp","tga","bmp","ktx2","avif"]);
      const companionFiles = asArray(packageFiles || [file]).filter(candidate => {
        if (candidate === file) return true;
        const ext = getModelExtension(candidate);
        return allowedCompanionExtensions.has(ext) || animationModelExtensions.has(ext);
      });
      const bundle = createModelAssetBundle(companionFiles, file);
      if (!bundle.modelUrl) {
        bundle.urls.forEach(url => URL.revokeObjectURL(url));
        toast("Could not prepare the selected model package.");
        return;
      }
      const previousModelState = $("#modelState").textContent;
      const hadPreviousCharacter = !!activeRoot;
      $("#workspaceStatus").textContent = "Loading " + file.name + " with " + companionFiles.length + " package file(s)…";
      $("#modelState").textContent = "Loading model and companion assets…";
      if(!options.restored) loading.classList.remove("done");
      const onSuccess = (loaded, clips) => {
        try {
          // Keep the currently displayed model alive until the new package has finished loading.
          // Only swap tracked object URLs after the old model has been disposed.
          clearCurrentModel();
          objectURL = bundle.modelUrl;
          companionObjectURLs = bundle.urls.filter(url => url !== bundle.modelUrl);
          activePackageFiles = companionFiles.slice();
          loadedModelFile = file;
          importedPackageAnimationFiles = new Set();
          let hasSkeleton = false;
          loaded.traverse(child => { if (child.isSkinnedMesh || child.skeleton || child.isBone) hasSkeleton = true; });
          const wrapper = normalizeImportedRoot(loaded);
          activeRoot = wrapper;
          scene.add(wrapper);
          uploadedModel = true;
          setCameraView("perspective");
          targetModelRoot = loaded;
          loaded.updateMatrixWorld(true);
          const animationBinding = bindAnimationClipsToBones(clips, loaded);
          importedClips = animationBinding.clips;
          ensureProceduralMotionsForRig(loaded);
          syncMotionLibraryAvailability();
          targetRestPose = captureRestPose(loaded);
          activeMixer = new THREE.AnimationMixer(loaded);
          try { refreshSkeletonOverlay(); } catch (overlayError) { console.warn("Animato skeleton overlay unavailable:", overlayError); }
          renderImportedClipControls();
          selectedSceneObject = wrapper;
          transformControls.detach();
          actionTime = 0;
          timelineTime = 0;
          sequencePlaying = false;
          sequence = [];
          renderSequence();
          setImportedModelInfo(file, importedClips, hasSkeleton);
          syncMotionLibraryAvailability();
          if($("#starterModelCredit"))$("#starterModelCredit").hidden=true;
          let playbackIssue = "";
          try {
            if (importedClips.length && !playDefaultImportedClip()) playbackIssue = "No playable embedded animation clip was found.";
          } catch (playError) {
            playbackIssue = playError?.message || String(playError);
            console.error("Animato imported animation preview failed:", playError);
          }
          if (!importedClips.length) {
            viewportToast("No clips are embedded. Animato is applying its built-in Idle and Walk motions to this rig.");
          } else {
            viewportToast("Character loaded. Choose a matching motion clip or select an embedded clip below the library.");
          }
          const packageLabel = companionFiles.length + " files linked";
          $("#modelState").textContent = hasSkeleton
            ? "Character uploaded · " + collectBones(loaded).length + " bones · " + importedClips.length + " clips"
            : "Character uploaded · no skeleton detected · " + packageLabel;
          $("#workspaceStatus").textContent = playbackIssue
            ? "Model loaded · playback issue: " + playbackIssue
            : "Model ready · " + packageLabel + " · " + importedClips.length + " clips";
          refreshPackageAnimationButton();
          $("#modelReady").title = "Imported model ready";
          loading.classList.add("done");
          if (activeWorkspace === "transfer" && transferSourceRoot) setTransferComparison(true);
          renderWorkspacePanels();
          toast("Loaded " + file.name + " with " + companionFiles.length + " package file(s).");
          if(options.persist!==false){
            saveModelPackageLocally(companionFiles,file).then(()=>{
              if(loadedModelFile===file&&activeRoot){
                $("#workspaceStatus").textContent="Model ready · saved in this browser";
                toast("Character saved locally. It will return after refresh.");
              }
            }).catch(storageError=>{
              console.warn("Animato could not save this model locally:",storageError);
              viewportToast("Character loaded, but this browser could not save it for refresh.");
            });
          }
          if(hasSkeleton){
            applyBuiltInMotionsToCharacter().catch(motionError=>{
              console.error("Animato built-in motion retarget failed:",motionError);
              viewportToast("Character loaded, but automatic motion setup failed. Use Retarget Motion.");
            });
          }
        } catch (error) {
          clearCurrentModel();
          console.error(error);
          $("#workspaceStatus").textContent = "Model could not be prepared";
          loading.classList.add("done");
          toast(error.message || "Could not prepare this model.");
        }
      };
      const onError = (error) => {
        console.error(error);
        // Failed pending imports must not revoke assets belonging to the currently active model.
        bundle.urls.forEach(url => URL.revokeObjectURL(url));
        $("#modelState").textContent = hadPreviousCharacter ? previousModelState : "Import failed";
        $("#workspaceStatus").textContent = hadPreviousCharacter
          ? "New import failed · previous character kept"
          : "Import failed";
        loading.classList.add("done");
        refreshPackageAnimationButton();
        toast(hadPreviousCharacter
          ? "Could not load the new package. Your previous character is still loaded."
          : "Could not load this package. Check that the file is valid and that matching companion textures/material files are included.");
      };
      loadModelAsset(file, bundle, onSuccess, onError);
    }



    function loadStarterCharacter(){
      const modelUrl=new URL("../assets/3dmodel/scene.gltf",document.baseURI).href;
      const starterFile={name:"CyberStyle Anime Character.gltf"};
      $("#workspaceStatus").textContent="Loading built-in CyberStyle character…";
      $("#modelState").textContent="Loading rig and embedded animations…";
      loading.classList.remove("done");
      new GLTFLoader().load(modelUrl,gltf=>{
        try{
          clearCurrentModel();
          const loaded=gltf.scene;
          const wrapper=normalizeImportedRoot(loaded);
          activeRoot=wrapper;
          scene.add(wrapper);
          uploadedModel=true;
          setCameraView("perspective");
          const starterClips=asArray(gltf.animations).map(clip=>{
            const clean=clip.clone();
            clean.name=String(clean.name||"Animation").split("|").pop();
            return clean;
          });
          targetModelRoot=loaded;
          loaded.updateMatrixWorld(true);
          importedClips=bindAnimationClipsToBones(starterClips,loaded).clips;
          ensureProceduralMotionsForRig(loaded);
          syncMotionLibraryAvailability();
          activeMixer=new THREE.AnimationMixer(loaded);
          selectedSceneObject=wrapper;
          transformControls.detach();
          actionTime=0;timelineTime=0;sequencePlaying=false;sequence=[];renderSequence();
          renderImportedClipControls();
          setImportedModelInfo(starterFile,importedClips,collectBones(loaded).length>0);
          $("#modelName").textContent="CyberStyle Anime Character";
          if($("#propertyModelName"))$("#propertyModelName").textContent="CyberStyle Anime Character";
          $("#modelState").textContent="Built-in rig · "+collectBones(loaded).length+" bones · "+importedClips.length+" clips";
          $("#workspaceStatus").textContent="CyberStyle ready · "+collectBones(loaded).length+" bones · "+importedClips.length+" clips";
          if($("#starterModelCredit"))$("#starterModelCredit").hidden=false;
          try { refreshSkeletonOverlay(); } catch (overlayError) { console.warn("Animato skeleton overlay unavailable:", overlayError); }
          let playbackIssue = "";
          try {
            if (importedClips.length && !playDefaultImportedClip()) playbackIssue = "No playable embedded animation clip was found.";
          } catch (playError) {
            playbackIssue = playError?.message || String(playError);
            console.error("Animato starter animation preview failed:", playError);
          }
          if($("#workspaceStatus"))$("#workspaceStatus").textContent=playbackIssue
            ? "Character upright · playback issue: "+playbackIssue
            : "CyberStyle ready · "+wrapper.userData.animatoUpAxis+" · "+collectBones(loaded).length+" bones · Walk + Idle";
          $("#modelReady").title="Built-in rigged character ready";
          refreshPackageAnimationButton();
          renderWorkspacePanels();
          switchWorkspace("motion");
          loading.classList.add("done");
          toast("CyberStyle character loaded · "+collectBones(loaded).length+" bones · Walk + Idle clips.");
        }catch(error){
          console.error("Built-in character setup failed:",error);
          $("#workspaceStatus").textContent="Built-in setup issue: "+(error?.message||"unknown error");
          loading.classList.add("done");
          toast("Built-in character setup failed: "+(error?.message||"unknown error"));
        }
      },undefined,error=>{
        console.error("Built-in CyberStyle model failed to load:",error);
        $("#workspaceStatus").textContent="Built-in character unavailable · sample rig active";
        $("#modelState").textContent="Built-in model could not be loaded";
        loading.classList.add("done");
        toast("Could not load the repository character. Use Import rigged model to select it manually.");
      });
    }

    function getPendingPackageAnimationFiles() {
      return activePackageFiles.filter(file => file !== loadedModelFile &&
        animationModelExtensions.has(getModelExtension(file)) &&
        !importedPackageAnimationFiles.has(file));
    }

    function refreshPackageAnimationButton() {
      const button = $("#importPackageAnimations");
      const status = $("#packageAnimationStatus");
      if (!button || !status) return;
      const candidates = getPendingPackageAnimationFiles();
      button.disabled = !uploadedModel || !candidates.length;
      button.textContent = candidates.length
        ? "＋ Import " + candidates.length + " companion animation file(s)"
        : "✓ No unimported animation files";
      status.textContent = candidates.length
        ? "Other FBX / GLB / glTF files in this selected package can be scanned for embedded animation clips."
        : (uploadedModel
          ? "No additional model files remain in this package. Use Retarget & Transfer to load an animation file separately."
          : "Load the main character first to scan companion animation files.");
    }

    async function importPackageAnimations() {
      const files = getPendingPackageAnimationFiles();
      if (!files.length) {
        toast("There are no unimported companion model files in this package.");
        return;
      }
      const button = $("#importPackageAnimations");
      button.disabled = true;
      let clipCount = 0;
      let failedCount = 0;
      for (let index = 0; index < files.length; index++) {
        const file = files[index];
        $("#packageAnimationStatus").textContent =
          "Scanning " + (index + 1) + " / " + files.length + " · " + file.name;
        const bundle = createModelAssetBundle(activePackageFiles, file);
        try {
          const clips = asArray(await new Promise((resolve, reject) => {
            loadModelAsset(file, bundle, (root, animations) => resolve(animations || []), reject);
          }));
          importedPackageAnimationFiles.add(file);
          if (clips.length) {
            const label = file.name.replace(/\.[^.]+$/, "");
            clips.forEach((clip, clipIndex) => {
              const copy = clip.clone();
              copy.name = label + " / " + (clip.name || ("Clip " + (clipIndex + 1)));
              importedClips.push(copy);
              clipCount++;
            });
          }
        } catch (error) {
          console.warn("Animato companion animation import failed:", file.name, error);
          importedPackageAnimationFiles.add(file);
          failedCount++;
        } finally {
          bundle.urls.forEach(url => URL.revokeObjectURL(url));
        }
      }
      renderImportedClipControls();
      if (activeWorkspace === "rig") renderWorkspacePanels();
      refreshPackageAnimationButton();
      if($("#clipCount"))$("#clipCount").textContent=importedClips.length+" CLIPS";
      $("#workspaceStatus").textContent = "Animation scan complete · " + clipCount + " clip(s) imported";
      toast(clipCount
        ? "Imported " + clipCount + " animation clip(s)" + (failedCount ? " · " + failedCount + " file(s) skipped" : "") + "."
        : "No embedded clips found in those files. Check the FBX export settings.");
    }

    function restoreSampleRig() {
      clearCurrentModel();
      if (sampleRig.root.parent) sampleRig.root.parent.remove(sampleRig.root);
      sampleRig = createSampleRig();
      activeRoot = sampleRig.root;
      selectedSceneObject = activeRoot;
      scene.add(activeRoot);
      uploadedModel = false;
      importedClips = [];
      activeMixer = null;
      activeAnimationClip = null;
      targetModelRoot = null;
      renderImportedClipControls();
      refreshPackageAnimationButton();
      if($("#modelName"))$("#modelName").textContent="Sample Character";
      if($("#modelState"))$("#modelState").textContent="Built-in preview rig";
      if($("#propertyModelName"))$("#propertyModelName").textContent="Sample Character";
      if($("#propertyModelType"))$("#propertyModelType").textContent="Procedural demo rig";
      if($("#skeletonValue")){$("#skeletonValue").textContent="DEMO RIG";$("#skeletonValue").className="good-value";}
      if($("#clipCount"))$("#clipCount").textContent="08 DEMO";
      if($("#fileFormat"))$("#fileFormat").textContent="INTERNAL";
      if($("#workspaceStatus"))$("#workspaceStatus").textContent="Demo character ready";
      syncCharacterImportUI();
      syncMotionLibraryAvailability();
      updateBoneFeatureReadout();
      setAction("idle");
      setCameraView("perspective");
      if (activeWorkspace === "transfer" && transferSourceRoot) setTransferComparison(true);
      renderWorkspacePanels();
    }

    function toggleWireframe() {
      if(!activeRoot){toast("Import a character before changing its wireframe.");return;}
      wireframeEnabled = !wireframeEnabled;
      activeRoot.traverse(child => {
        if (!child.isMesh || !child.material) return;
        const materials = Array.isArray(child.material) ? child.material : [child.material];
        materials.forEach(material => { material.wireframe = wireframeEnabled; });
      });
      $("#wireToggle").classList.toggle("active", wireframeEnabled);
      $("#wireToggle").setAttribute("aria-pressed", String(wireframeEnabled));
    }

    function animate() {
      requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      controls.update();
      particles.rotation.y += delta * 0.012;
      if (secondaryMixer) secondaryMixer.update(delta);
      if (transferSourceMixer && activeWorkspace === "transfer") transferSourceMixer.update(delta);
      if (isPlaying) {
        timelineTime += delta * speed;
        actionTime += delta;
        if (sequencePlaying && sequence.length) {
          const duration = sequence.length * segmentDuration;
          if (timelineTime >= duration) {
            if (loopEnabled) timelineTime = timelineTime % duration;
            else {
              timelineTime = duration;
              sequencePlaying = false;
              isPlaying = false;
              $("#playButton").textContent = "▶";
            }
          }
          const index = Math.min(sequence.length - 1, Math.floor(timelineTime / segmentDuration));
          if (index !== sequenceIndex && sequence[index]) {
            sequenceIndex = index;
            setAction(sequence[index]);
          }
        } else {
          const duration = uploadedModel&&activeAnimationClip ? Math.max(0.05,activeAnimationClip.duration) : 10;
          if (timelineTime >= duration) {
            if (loopEnabled) timelineTime = timelineTime % duration;
            else {
              timelineTime = duration;
              isPlaying = false;
              $("#playButton").textContent = "▶";
            }
          }
        }
        if (!uploadedModel) updateSamplePose(delta);
      }
      if(activeMixer) {
        activeMixer.timeScale = isPlaying ? 1 : 0;
        activeMixer.update(delta);
      }
      if(skeletonOverlayGroup && skeletonOverlayGroup.visible)updateSkeletonOverlay();
      updateTimeUI();
      if (activeRoot && !uploadedModel) {
        const moveSpeed = 1.7 * delta;
        if (pressedKeys.has("a")) activeRoot.position.x -= moveSpeed;
        if (pressedKeys.has("d")) activeRoot.position.x += moveSpeed;
        if (pressedKeys.has("w")) activeRoot.position.z -= moveSpeed;
        if (pressedKeys.has("s")) activeRoot.position.z += moveSpeed;
        activeRoot.position.x = THREE.MathUtils.clamp(activeRoot.position.x, -2.1, 2.1);
        activeRoot.position.z = THREE.MathUtils.clamp(activeRoot.position.z, -2.1, 2.1);
      }
      renderer.render(scene, camera);
    }
    animate();
    loading.classList.add("done");


    animatoBootStage = "wiring editor controls";
    // Focused editor workflows and functional feature panels.
    const modeSidebar = $("#workspaceSidebar");
    const propertyHost = $("#propertyContent");
    const defaultPropertyMarkup = propertyHost.innerHTML;
    const modeNames = {
      live:"Camera Capture", motion:"Animate Character", transfer:"Retarget Motion"
    };
    const safeText = value => String(value ?? "").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
    const collectBones = root => {
      const result=[];
      if(root)root.traverse(node=>{if(node.isBone)result.push(node);});
      return result;
    };
    function restoreXRayMaterials(){
      xrayMaterialStates.forEach((state,material)=>{
        material.transparent=state.transparent;
        material.opacity=state.opacity;
        material.depthWrite=state.depthWrite;
        material.side=state.side;
        material.needsUpdate=true;
      });
      xrayMaterialStates.clear();
    }
    function disposeSkeletonOverlay(){
      if(skeletonOverlayGroup){
        scene.remove(skeletonOverlayGroup);
        skeletonOverlayGroup.clear();
        skeletonOverlayGroup=null;
      }
      skeletonBoneVisuals=[];
      skeletonJointVisuals=[];
      skeletonBoneGeometry?.dispose();
      skeletonJointGeometry?.dispose();
      skeletonBoneMaterial?.dispose();
      skeletonBoneSelectedMaterial?.dispose();
      skeletonJointMaterial?.dispose();
      skeletonBoneGeometry=null;
      skeletonJointGeometry=null;
      skeletonBoneMaterial=null;
      skeletonBoneSelectedMaterial=null;
      skeletonJointMaterial=null;
    }
    function clearSkeletonOverlay(){
      restoreXRayMaterials();
      disposeSkeletonOverlay();
      xrayEnabled=false;
      const toggle=$("#xrayToggle");
      if(toggle){toggle.classList.remove("active");toggle.setAttribute("aria-pressed","false");}
    }
    function createOctahedralBoneGeometry(){
      const geometry=new THREE.BufferGeometry();
      geometry.setAttribute("position",new THREE.Float32BufferAttribute([
        0,0,0,
        0,1,0,
        -0.13,0.5,0,
        0,0.5,0.13,
        0.13,0.5,0,
        0,0.5,-0.13
      ],3));
      geometry.setIndex([
        0,2,3, 0,3,4, 0,4,5, 0,5,2,
        1,3,2, 1,4,3, 1,5,4, 1,2,5
      ]);
      geometry.computeVertexNormals();
      return geometry;
    }
    function updateSkeletonOverlay(){
      if(!skeletonOverlayGroup||!activeRoot||!uploadedModel)return;
      activeRoot.updateWorldMatrix(true,true);
      const head=new THREE.Vector3();
      const tail=new THREE.Vector3();
      const direction=new THREE.Vector3();
      const axis=new THREE.Vector3(0,1,0);
      skeletonBoneVisuals.forEach(item=>{
        item.parentBone.getWorldPosition(head);
        item.bone.getWorldPosition(tail);
        direction.subVectors(tail,head);
        const length=direction.length();
        item.mesh.visible=length>0.0001;
        if(length<=0.0001)return;
        item.mesh.position.copy(head);
        item.mesh.quaternion.setFromUnitVectors(axis,direction.multiplyScalar(1/length));
        const width=THREE.MathUtils.clamp(length*0.14,0.012,0.052);
        item.mesh.scale.set(width,length,width);
        const selected=item.bone===selectedRigNode||item.parentBone===selectedRigNode;
        item.mesh.material=selected?skeletonBoneSelectedMaterial:skeletonBoneMaterial;
      });
      skeletonJointVisuals.forEach(item=>{
        item.bone.getWorldPosition(head);
        item.mesh.position.copy(head);
        item.mesh.scale.setScalar(skeletonJointRadius*(item.bone===selectedRigNode?1.35:1));
        item.mesh.material=item.bone===selectedRigNode?skeletonBoneSelectedMaterial:skeletonJointMaterial;
      });
    }
    function setCharacterXRay(enabled){
      xrayEnabled=!!enabled;
      if(!activeRoot||!uploadedModel||!collectBones(targetModelRoot||activeRoot).length){
        xrayEnabled=false;
        toast("Load a rigged character before enabling X-Ray.");
      }else if(xrayEnabled){
        activeRoot.traverse(node=>{
          if(!node.isMesh||!node.material)return;
          const materials=Array.isArray(node.material)?node.material:[node.material];
          materials.forEach(material=>{
            if(!xrayMaterialStates.has(material)){
              xrayMaterialStates.set(material,{
                transparent:material.transparent,
                opacity:material.opacity,
                depthWrite:material.depthWrite,
                side:material.side
              });
            }
            material.transparent=true;
            material.opacity=Math.min(Number(material.opacity??1),0.16);
            material.depthWrite=false;
            material.side=THREE.DoubleSide;
            material.needsUpdate=true;
          });
        });
      }else restoreXRayMaterials();
      if(skeletonOverlayGroup)skeletonOverlayGroup.visible=xrayEnabled;
      if(xrayEnabled)updateSkeletonOverlay();
      const toggle=$("#xrayToggle");
      if(toggle){toggle.classList.toggle("active",xrayEnabled);toggle.setAttribute("aria-pressed",String(xrayEnabled));}
      if(enabled&&xrayEnabled)toast("Blender-style bone X-Ray enabled.");
      else if(!enabled)toast("Bone X-Ray disabled.");
    }
    function refreshSkeletonOverlay(){
      disposeSkeletonOverlay();
      const bones=collectBones(targetModelRoot||activeRoot);
      if(uploadedModel&&activeRoot&&bones.length){
        skeletonOverlayGroup=new THREE.Group();
        skeletonOverlayGroup.name="Animato Blender-style Skeleton Overlay";
        skeletonBoneGeometry=createOctahedralBoneGeometry();
        skeletonJointGeometry=new THREE.SphereGeometry(1,12,10);
        const modelHeight=new THREE.Box3().setFromObject(activeRoot).getSize(new THREE.Vector3()).y;
        skeletonJointRadius=THREE.MathUtils.clamp(modelHeight*0.009,0.018,0.034);
        skeletonBoneMaterial=new THREE.MeshBasicMaterial({
          color:0xf0bb78,transparent:true,opacity:0.98,depthTest:false,depthWrite:false,
          side:THREE.DoubleSide,toneMapped:false
        });
        skeletonBoneSelectedMaterial=new THREE.MeshBasicMaterial({
          color:0x69e8ff,transparent:true,opacity:1,depthTest:false,depthWrite:false,
          side:THREE.DoubleSide,toneMapped:false
        });
        skeletonJointMaterial=new THREE.MeshBasicMaterial({
          color:0xffe2b0,transparent:true,opacity:1,depthTest:false,depthWrite:false,
          side:THREE.DoubleSide,toneMapped:false
        });
        bones.forEach(bone=>{
          const children=bone.children.filter(child=>child.isBone);
          children.forEach(child=>{
            const mesh=new THREE.Mesh(skeletonBoneGeometry,skeletonBoneMaterial);
            mesh.name="Bone · "+(child.name||"Joint");
            mesh.renderOrder=100;
            skeletonOverlayGroup.add(mesh);
            skeletonBoneVisuals.push({parentBone:bone,bone:child,mesh});
          });
          const joint=new THREE.Mesh(skeletonJointGeometry,skeletonJointMaterial);
          joint.name="Joint · "+(bone.name||"Bone");
          joint.renderOrder=101;
          skeletonOverlayGroup.add(joint);
          skeletonJointVisuals.push({bone,mesh:joint});
        });
        scene.add(skeletonOverlayGroup);
        skeletonOverlayGroup.visible=xrayEnabled;
        updateSkeletonOverlay();
      }
      if(xrayEnabled)setCharacterXRay(true);
      updateBoneFeatureReadout();
    }
    function updateBoneFeatureReadout(){
      const count=collectBones(targetModelRoot||activeRoot).length;
      const badge=$("#boneCountBadge");
      if(badge){badge.textContent=count+" BONES";badge.title=count+" skeletal bones detected";}
      const scanCount=$("#boneScanCount");
      if(scanCount)scanCount.textContent=count+" BONES DETECTED";
    }
    function renderBoneScan(){
      const root=targetModelRoot||activeRoot;
      const bones=collectBones(root);
      const query=($("#boneScanSearch")?.value||"").trim().toLowerCase();
      const list=$("#boneScanList");
      if(!list)return;
      const filtered=bones.map((bone,index)=>{
        let parent=bone.parent,depth=0,parentName="—";
        while(parent){
          if(parent.isBone){if(parentName==="—")parentName=parent.name||"Bone";depth++;}
          parent=parent.parent;
        }
        return {bone,index,depth,parentName};
      }).filter(item=>!query||String(item.bone.name||"").toLowerCase().includes(query)||item.parentName.toLowerCase().includes(query));
      const count=$("#boneScanCount");
      if(count)count.textContent=bones.length+" BONES DETECTED";
      list.innerHTML=filtered.length?filtered.map(item=>
        '<button class="bone-scan-row '+(item.bone===selectedRigNode?"selected":"")+'" type="button" data-bone-index="'+item.index+'" style="--bone-depth:'+Math.min(item.depth,8)+'">'+
          '<span class="bone-scan-joint"></span><span class="bone-scan-name">'+safeText(item.bone.name||("Bone "+(item.index+1)))+'</span>'+
          '<small>'+safeText(item.parentName)+'</small></button>'
      ).join(""):'<div class="bone-scan-empty">'+(bones.length?"No bones match this search.":"No skeleton bones were detected on this character.")+'</div>';
      const selected=$("#boneScanSelected");
      if(selected)selected.textContent=selectedRigNode?.name||"Select a bone to inspect";
      const total=$("#boneScanTotal");
      if(total)total.textContent=String(bones.length);
    }

    const collectNamedNodes = root => {
      const result=[];
      if(root)root.traverse(node=>{if(node.name&&(node.isBone||node.isGroup||node.isMesh))result.push(node);});
      return result.slice(0,240);
    };
    const normalizeBoneKey = name => {
      let value=String(name||"").trim().toLowerCase();
      if(!value)return "";
      value=value.replace(/\.(?:position|quaternion|rotation|scale)(?:\[.*\])?$/i,"");
      value=value.split(/[|/\\]/).pop();
      value=value.replace(/^(?:armature|skeleton|rig)[\s:._-]*/,"");
      value=value.replace(/^(?:mixamorig|mixamo)[\s:._-]*/,"");
      // Mixamo FBX often concatenates the namespace: mixamorigHips.
      value=value.replace(/^mixamorig(?=[a-z])/,"");
      value=value.replace(/^valvebiped[.\s]*bip0*1[_\s]*/,"");
      value=value.replace(/^bip0*1(?:[\s:._-]+)?/,"");
      value=value.replace(/^(?:def|org|mch)[_.\-\s]*/,"");
      value=value.replace(/^cc[_-]?base[_-]?/,"");
      value=value.replace(/(?:[_\-.]\d{2,4})+$/,"");
      value=value.replace(/(?:_end)+$/,"");
      return value.replace(/[^a-z0-9]/g,"");
    };
    const canonicalBoneKey = name => {
      let raw=String(name||"").trim().toLowerCase();
      raw=raw.replace(/^j_bip_([lr])_/,(match,side)=>side==="l"?"left_":"right_");
      raw=raw.replace(/^j_bip_c_/,"");
      raw=raw.replace(/^(?:def|org|mch)[_.\-\s]*/,"");
      const key=normalizeBoneKey(raw);
      const aliases={
        pelvis:"hips",bip001pelvis:"hips",
        leftthigh:"leftupleg",thighl:"leftupleg",lthigh:"leftupleg",leftupperleg:"leftupleg",upperlegl:"leftupleg",lupperleg:"leftupleg",
        rightthigh:"rightupleg",thighr:"rightupleg",rthigh:"rightupleg",rightupperleg:"rightupleg",upperlegr:"rightupleg",rupperleg:"rightupleg",
        leftcalf:"leftleg",calfl:"leftleg",shinl:"leftleg",leftlowerleg:"leftleg",leftshin:"leftleg",lcalf:"leftleg",
        rightcalf:"rightleg",calfr:"rightleg",shinr:"rightleg",rightlowerleg:"rightleg",rightshin:"rightleg",rcalf:"rightleg",
        leftupperarm:"leftarm",upperarml:"leftarm",leftarmupper:"leftarm",lupperarm:"leftarm",
        rightupperarm:"rightarm",upperarmr:"rightarm",rightarmupper:"rightarm",rupperarm:"rightarm",
        leftlowerarm:"leftforearm",lowerarml:"leftforearm",forearml:"leftforearm",leftforearmtwist:"leftforearm",llowerarm:"leftforearm",
        rightlowerarm:"rightforearm",lowerarmr:"rightforearm",forearmr:"rightforearm",rightforearmtwist:"rightforearm",rlowerarm:"rightforearm",
        leftclavicle:"leftshoulder",claviclel:"leftshoulder",shoulderl:"leftshoulder",lshoulder:"leftshoulder",
        rightclavicle:"rightshoulder",clavicler:"rightshoulder",shoulderr:"rightshoulder",rshoulder:"rightshoulder",
        handl:"lefthand",lhand:"lefthand",handr:"righthand",rhand:"righthand",
        footl:"leftfoot",lfoot:"leftfoot",footr:"rightfoot",rfoot:"rightfoot",
        toeleft:"lefttoe",toel:"lefttoe",toeright:"righttoe",toer:"righttoe",
        spine1:"spine",spine01:"spine",spine02:"spine",spine3:"spine2",spine03:"spine2",
        upperchest:"spine2",chest:"spine2",neck01:"neck",headtop:"head",
        upperarml:"leftarm",upperarmr:"rightarm",lowerarml:"leftforearm",lowerarmr:"rightforearm",
        thighl:"leftupleg",thighr:"rightupleg",calfl:"leftleg",calfr:"rightleg",
        claviclel:"leftshoulder",clavicler:"rightshoulder",
        leftclavicle:"leftshoulder",rightclavicle:"rightshoulder",
        lefthandindex1:"lefthand",lefthandmiddle1:"lefthand",lefthandring1:"lefthand",lefthandpinky1:"lefthand",lefthandthumb1:"lefthand",
        righthandindex1:"righthand",righthandmiddle1:"righthand",righthandring1:"righthand",righthandpinky1:"righthand",righthandthumb1:"righthand"
      };
      return aliases[key]||key;
    };
    function buildAutomaticBoneMappings(sourceBones,targetBones,previousMappings=[]){
      const sources=asArray(sourceBones);
      const targets=asArray(targetBones);
      const previous=new Map(asArray(previousMappings).map(item=>[item.sourceName,item.targetName]));
      const used=new Set();
      return sources.map(source=>{
        const savedName=previous.get(source.name);
        let target=savedName?targets.find(item=>item.name===savedName&&!used.has(item.name)):null;
        if(!target){
          const key=canonicalBoneKey(source.name);
          target=targets.find(item=>!used.has(item.name)&&canonicalBoneKey(item.name)===key);
        }
        if(target)used.add(target.name);
        return {sourceName:source.name,targetName:target?.name||""};
      });
    }
    const captureRestPose = root => {
      const pose = new Map();
      collectBones(root).forEach(bone => pose.set(bone, {
        position: bone.position.clone(),
        quaternion: bone.quaternion.clone(),
        scale: bone.scale.clone()
      }));
      return pose;
    };
    function getBoneTrackDescriptor(trackName, bones) {
      const rawName = String(trackName || "");
      const property = rawName.match(/[.\]](position|quaternion|rotation|scale)(?:$|\[)/i)?.[1]?.toLowerCase();
      if (!property) return null;
      const ordered = asArray(bones).slice().sort((a,b)=>(String(b.name||"").length)-(String(a.name||"").length));
      // Clips created by Animato use UUID bindings so duplicate bone names are safe.
      const uuidBone = ordered.find(bone => rawName.startsWith(bone.uuid + ".") || rawName.startsWith(bone.uuid + "["));
      if (uuidBone) return {bone:uuidBone, property};
      const normalizedTrack = normalizeBoneKey(rawName);
      for (const bone of ordered) {
        const name = String(bone.name||"");
        if (!name) continue;
        const directMatch = rawName.includes(name);
        const normalizedName = normalizeBoneKey(name);
        const normalizedMatch = normalizedName.length >= 3 && normalizedTrack.includes(normalizedName);
        if (directMatch || normalizedMatch) return {bone, property};
      }
      return null;
    }

    // Imported FBX/glTF files often encode a bone path differently (armature
    // prefixes, separators, or sanitized node names). Resolve each transform
    // track to the actual Bone object before it reaches AnimationMixer.
    function bindAnimationClipsToBones(clips, root) {
      const bones = collectBones(root);
      const summary = {clips:[], totalTracks:0, boundTracks:0, bones:bones.length};
      for (const clip of asArray(clips)) {
        if (!clip || !Array.isArray(clip.tracks)) continue;
        let clipBound = 0;
        const boundBoneUuids = new Set();
        const tracks = clip.tracks.map(track => {
          summary.totalTracks++;
          const descriptor = getBoneTrackDescriptor(track.name, bones);
          if (!descriptor) return track;
          const bindingName = descriptor.bone.uuid + "." + descriptor.property;
          boundBoneUuids.add(descriptor.bone.uuid);
          if (track.name === bindingName) {
            summary.boundTracks++;
            clipBound++;
            return track;
          }
          const rebound = track.clone();
          rebound.name = bindingName;
          summary.boundTracks++;
          clipBound++;
          return rebound;
        });
        if (clipBound) {
          const reboundClip = new THREE.AnimationClip(clip.name, clip.duration, tracks, clip.blendMode);
          reboundClip.userData = {
            ...(clip.userData || {}),
            animatoBoundBoneTracks:clipBound,
            animatoBoundBoneCount:boundBoneUuids.size,
            animatoRigBoneCount:bones.length
          };
          summary.clips.push(reboundClip);
        } else {
          summary.clips.push(clip);
        }
      }
      console.info("[Animato] Bone animation bindings:", {
        bones:summary.bones,
        clips:summary.clips.length,
        boundTracks:summary.boundTracks,
        totalTracks:summary.totalTracks
      });
      return summary;
    }

    function createProceduralMotionClip(root, motionName) {
      const bones = collectBones(root);
      if (!root || bones.length < 3) return null;
      const action = String(motionName || "").toLowerCase();
      const byKey = new Map();
      bones.forEach(bone => {
        const key = canonicalBoneKey(bone.name);
        if (key && !byKey.has(key)) byKey.set(key, bone);
      });
      const find = (...keys) => {
        for (const key of keys) {
          const bone = byKey.get(canonicalBoneKey(key));
          if (bone) return bone;
        }
        return null;
      };

      const hips = find("hips","pelvis","bip001pelvis");
      const spine = find("spine","spine1");
      const chest = find("spine2","chest","upperchest");
      const neck = find("neck");
      const head = find("head");
      let leftUpperLeg = find("leftupleg","leftthigh","lthigh","thighl","leftupperleg","upperlegl");
      let rightUpperLeg = find("rightupleg","rightthigh","rthigh","thighr","rightupperleg","upperlegr");
      let leftLowerLeg = find("leftleg","leftshin","leftlowerleg","lcalf","leftcalf","calfl","shinl");
      let rightLowerLeg = find("rightleg","rightshin","rightlowerleg","rcalf","rightcalf","calfr","shinr");
      const leftFoot = find("leftfoot","footl","lfoot");
      const rightFoot = find("rightfoot","footr","rfoot");
      const leftShoulder = find("leftshoulder","leftclavicle","claviclel","shoulderl");
      const rightShoulder = find("rightshoulder","rightclavicle","clavicler","shoulderr");
      const leftUpperArm = find("leftarm","leftupperarm","upperarml","lupperarm");
      const rightUpperArm = find("rightarm","rightupperarm","upperarmr","rupperarm");
      const leftForearm = find("leftforearm","leftlowerarm","forearml","lowerarml");
      const rightForearm = find("rightforearm","rightlowerarm","forearmr","lowerarmr");
      const leftHand = find("lefthand","handl","lhand");
      const rightHand = find("righthand","handr","rhand");

      // Position-based fallback for common biped hierarchies whose bones are
      // named generically. Prefer direct descendants of the pelvis for thighs.
      if ((!leftUpperLeg || !rightUpperLeg) && hips) {
        root.updateMatrixWorld(true);
        const hipPosition = hips.getWorldPosition(new THREE.Vector3());
        const sideCandidates = {left:[],right:[]};
        bones.forEach(bone => {
          if (bone === hips) return;
          let parent = bone.parent, descendant = false;
          while (parent) { if (parent === hips) { descendant = true; break; } parent = parent.parent; }
          if (!descendant) return;
          const position = bone.getWorldPosition(new THREE.Vector3());
          if (position.y >= hipPosition.y - 0.02 || Math.abs(position.x-hipPosition.x) < 0.025) return;
          sideCandidates[position.x > hipPosition.x ? "left" : "right"].push({bone,position});
        });
        const chooseUpper = side => sideCandidates[side].sort((a,b)=>b.position.y-a.position.y)[0]?.bone || null;
        if (!leftUpperLeg) leftUpperLeg = chooseUpper("left");
        if (!rightUpperLeg) rightUpperLeg = chooseUpper("right");
      }
      const findLowerByHierarchy = upper => {
        if (!upper) return null;
        const upperPosition=upper.getWorldPosition(new THREE.Vector3());
        const candidates=[];
        bones.forEach(bone=>{
          if(bone===upper)return;
          let parent=bone.parent,descendant=false;
          while(parent){if(parent===upper){descendant=true;break;}parent=parent.parent;}
          if(!descendant)return;
          const position=bone.getWorldPosition(new THREE.Vector3());
          if(position.y<upperPosition.y-0.025)candidates.push({bone,position});
        });
        return candidates.sort((a,b)=>b.position.y-a.position.y)[0]?.bone||null;
      };
      if(!leftLowerLeg)leftLowerLeg=findLowerByHierarchy(leftUpperLeg);
      if(!rightLowerLeg)rightLowerLeg=findLowerByHierarchy(rightUpperLeg);

      const presets = {
        idle:{duration:2.4,rate:1,loop:true},
        walk:{duration:1.12,rate:1,loop:true},
        run:{duration:.86,rate:1.5,loop:true},
        sprint:{duration:.68,rate:1.9,loop:true},
        jump:{duration:1.05,rate:1,loop:false},
        fight:{duration:.82,rate:1.4,loop:true},
        dodge:{duration:.78,rate:1,loop:false},
        wave:{duration:1.35,rate:1,loop:true},
        dance:{duration:1.5,rate:1,loop:true},
        crouch:{duration:1.15,rate:1,loop:true},
        sneak:{duration:1.45,rate:.8,loop:true},
        kick:{duration:1.0,rate:1,loop:false},
        stumble:{duration:.9,rate:1,loop:false},
        salute:{duration:1.0,rate:1,loop:false},
        clap:{duration:.72,rate:1,loop:true},
        celebrate:{duration:1.35,rate:1,loop:true},
        bow:{duration:1.15,rate:1,loop:false},
        sit:{duration:1.25,rate:1,loop:true}
      };
      const preset = presets[action];
      if (!preset) return null;
      if (!leftUpperLeg && !rightUpperLeg && !leftUpperArm && !rightUpperArm && !hips && !spine) {
        console.warn("[Animato] No standard humanoid names found for "+action+"; using the rig hierarchy to animate its bone branches.",bones.map(bone=>bone.name));
      }

      const duration=preset.duration;
      const sampleCount=16;
      const times=Array.from({length:sampleCount+1},(_,index)=>duration*index/sampleCount);
      const tau=Math.PI*2;
      const tracks=[];
      const poseFunctions=new Map();
      const trackedBones=new Set();
      const axisForRotation=new THREE.Euler();
      const addRotation=(bone, poseAt)=>{
        if(!bone||trackedBones.has(bone))return;
        trackedBones.add(bone);
        poseFunctions.set(bone,poseAt);
        const rest=bone.quaternion.clone();
        const values=[];
        times.forEach((time,index)=>{
          const u=index/sampleCount;
          const pose=poseAt(u)||[0,0,0];
          axisForRotation.set(pose[0]||0,pose[1]||0,pose[2]||0,"XYZ");
          const delta=new THREE.Quaternion().setFromEuler(axisForRotation);
          const q=rest.clone().multiply(delta).normalize();
          values.push(q.x,q.y,q.z,q.w);
        });
        tracks.push(new THREE.QuaternionKeyframeTrack(bone.uuid+".quaternion",times,values));
      };
      const addPosition=(bone, offsetAt)=>{
        if(!bone)return;
        const rest=bone.position.clone();
        const values=[];
        times.forEach((time,index)=>{
          const offset=offsetAt(index/sampleCount)||[0,0,0];
          values.push(rest.x+(offset[0]||0),rest.y+(offset[1]||0),rest.z+(offset[2]||0));
        });
        tracks.push(new THREE.VectorKeyframeTrack(bone.uuid+".position",times,values));
      };
      const wave=u=>Math.sin(u*tau);
      const counter=u=>Math.sin(u*tau+Math.PI);
      const smooth=u=>Math.sin(Math.PI*u);
      const pulse=u=>Math.sin(Math.PI*u)**2;
      const addLegSwing=(amplitude,kneeAmplitude,bounce,lean=0)=>{
        addRotation(leftUpperLeg,u=>[wave(u)*amplitude,0,0]);
        addRotation(rightUpperLeg,u=>[counter(u)*amplitude,0,0]);
        addRotation(leftLowerLeg,u=>[Math.max(0,counter(u))*kneeAmplitude,0,0]);
        addRotation(rightLowerLeg,u=>[Math.max(0,wave(u))*kneeAmplitude,0,0]);
        addRotation(leftFoot,u=>[-Math.max(0,counter(u))*.3,0,0]);
        addRotation(rightFoot,u=>[-Math.max(0,wave(u))*.3,0,0]);
        addPosition(hips,u=>[0,bounce*(1-Math.cos(u*tau*2)),0]);
        addRotation(spine,u=>[lean+wave(u)*.025,0,0]);
        addRotation(chest,u=>[wave(u)*.025,0,0]);
      };

      switch(action){
        case "idle":
          addRotation(spine,u=>[wave(u)*.025,0,0]);
          addRotation(chest,u=>[wave(u)*.018,0,0]);
          addRotation(leftUpperArm,u=>[0,0,-.035+wave(u)*.02]);
          addRotation(rightUpperArm,u=>[0,0,.035-wave(u)*.02]);
          addPosition(hips,u=>[0,.014*(1-Math.cos(u*tau)),0]);
          break;
        case "walk": addLegSwing(.48,.72,.025,.025);
          addRotation(leftUpperArm,u=>[-wave(u)*.32,0,0]);
          addRotation(rightUpperArm,u=>[-counter(u)*.32,0,0]);
          break;
        case "run": addLegSwing(.95,1.12,.065,.12);
          addRotation(leftUpperArm,u=>[-wave(u)*.82,0,0]);
          addRotation(rightUpperArm,u=>[-counter(u)*.82,0,0]);
          addRotation(leftForearm,u=>[-.8-Math.max(0,wave(u))*.18,0,0]);
          addRotation(rightForearm,u=>[-.8-Math.max(0,counter(u))*.18,0,0]);
          break;
        case "sprint": addLegSwing(1.18,1.38,.085,.2);
          addRotation(leftUpperArm,u=>[-wave(u)*1.02,0,0]);
          addRotation(rightUpperArm,u=>[-counter(u)*1.02,0,0]);
          addRotation(leftForearm,u=>[-1.0,0,0]);
          addRotation(rightForearm,u=>[-1.0,0,0]);
          break;
        case "jump":
          addPosition(hips,u=>[0,.58*smooth(u),0]);
          addRotation(leftUpperLeg,u=>[-.68*smooth(u),0,0]);
          addRotation(rightUpperLeg,u=>[-.68*smooth(u),0,0]);
          addRotation(leftLowerLeg,u=>[.95*smooth(u),0,0]);
          addRotation(rightLowerLeg,u=>[.95*smooth(u),0,0]);
          addRotation(leftUpperArm,u=>[0,0,-1.2*smooth(u)]);
          addRotation(rightUpperArm,u=>[0,0,1.2*smooth(u)]);
          addRotation(spine,u=>[-.12*smooth(u),0,0]);
          break;
        case "fight":
          addRotation(leftUpperArm,u=>[-.3-.45*Math.max(0,wave(u*2)),0,-.35]);
          addRotation(rightUpperArm,u=>[-.3-.45*Math.max(0,counter(u*2)),0,.35]);
          addRotation(leftForearm,u=>[-.7-1.0*Math.max(0,wave(u*2)),0,0]);
          addRotation(rightForearm,u=>[-.7-1.0*Math.max(0,counter(u*2)),0,0]);
          addRotation(spine,u=>[0,wave(u*2)*.12,0]);
          addRotation(hips,u=>[0,wave(u*2)*.05,0]);
          break;
        case "dodge":
          addPosition(hips,u=>[.32*smooth(u),-.08*smooth(u),0]);
          addRotation(spine,u=>[.08*smooth(u),0,.38*smooth(u)]);
          addRotation(leftUpperLeg,u=>[.45*smooth(u),0,0]);
          addRotation(rightUpperLeg,u=>[-.35*smooth(u),0,0]);
          addRotation(leftUpperArm,u=>[0,0,-.65*smooth(u)]);
          addRotation(rightUpperArm,u=>[0,0,.65*smooth(u)]);
          break;
        case "wave":
          addRotation(rightUpperArm,u=>[-.25+Math.sin(u*tau*1.6)*.1,0,1.05]);
          addRotation(rightForearm,u=>[-.7+Math.sin(u*tau*1.6)*.28,0,0]);
          addRotation(rightHand,u=>[Math.sin(u*tau*1.6)*.28,0,0]);
          addRotation(head,u=>[0,0,-.04]);
          addRotation(leftUpperArm,u=>[0,0,-.08]);
          break;
        case "dance":
          addLegSwing(.6,.35,.035,0);
          addRotation(leftUpperArm,u=>[Math.sin(u*tau*2)*.7,0,-.8]);
          addRotation(rightUpperArm,u=>[Math.sin(u*tau*2+Math.PI)*.7,0,.8]);
          addRotation(leftForearm,u=>[-.55+wave(u)*.3,0,0]);
          addRotation(rightForearm,u=>[-.55+counter(u)*.3,0,0]);
          addRotation(spine,u=>[0,0,wave(u)*.15]);
          break;
        case "crouch":
          addPosition(hips,u=>[0,-.28,0]);
          addRotation(leftUpperLeg,u=>[.62,0,0]);
          addRotation(rightUpperLeg,u=>[.62,0,0]);
          addRotation(leftLowerLeg,u=>[-.95,0,0]);
          addRotation(rightLowerLeg,u=>[-.95,0,0]);
          addRotation(spine,u=>[-.08,0,0]);
          break;
        case "sneak":
          addLegSwing(.32,.65,.018,.24);
          addRotation(leftUpperArm,u=>[-wave(u)*.18,0,-.16]);
          addRotation(rightUpperArm,u=>[-counter(u)*.18,0,.16]);
          addRotation(spine,u=>[.22,0,0]);
          addPosition(hips,u=>[0,-.12,0]);
          break;
        case "kick":
          addRotation(rightUpperLeg,u=>[-1.15*smooth(u),0,0]);
          addRotation(rightLowerLeg,u=>[1.25*smooth(u),0,0]);
          addRotation(leftUpperLeg,u=>[.22*smooth(u),0,0]);
          addRotation(leftUpperArm,u=>[0,0,-.7*smooth(u)]);
          addRotation(rightUpperArm,u=>[0,0,.7*smooth(u)]);
          addRotation(spine,u=>[.12*smooth(u),0,0]);
          break;
        case "stumble":
          addRotation(spine,u=>[.28*smooth(u),0,.32*Math.sin(u*Math.PI*2)*smooth(u)]);
          addRotation(chest,u=>[.18*smooth(u),0,0]);
          addRotation(leftUpperArm,u=>[0,0,-1.0*smooth(u)]);
          addRotation(rightUpperArm,u=>[0,0,1.0*smooth(u)]);
          addRotation(leftUpperLeg,u=>[.35*smooth(u),0,0]);
          addRotation(rightUpperLeg,u=>[-.22*smooth(u),0,0]);
          addPosition(hips,u=>[.1*Math.sin(u*Math.PI*2)*smooth(u),-.08*smooth(u),0]);
          break;
        case "salute":
          addRotation(rightUpperArm,u=>[0,0,1.05*smooth(u)]);
          addRotation(rightForearm,u=>[-1.0*smooth(u),0,0]);
          addRotation(rightHand,u=>[-.22*smooth(u),0,0]);
          addRotation(head,u=>[-.06*smooth(u),0,0]);
          break;
        case "clap":
          addRotation(leftUpperArm,u=>[0,0,-.62+Math.sin(u*tau*2)*.08]);
          addRotation(rightUpperArm,u=>[0,0,.62-Math.sin(u*tau*2)*.08]);
          addRotation(leftForearm,u=>[-1.1+Math.sin(u*tau*2)*.12,0,0]);
          addRotation(rightForearm,u=>[-1.1+Math.sin(u*tau*2)*.12,0,0]);
          break;
        case "celebrate":
          addRotation(leftUpperArm,u=>[Math.sin(u*tau*2)*.22,0,-1.35]);
          addRotation(rightUpperArm,u=>[Math.sin(u*tau*2+Math.PI)*.22,0,1.35]);
          addRotation(leftForearm,u=>[-.45+Math.sin(u*tau*2)*.18,0,0]);
          addRotation(rightForearm,u=>[-.45+Math.sin(u*tau*2+Math.PI)*.18,0,0]);
          addPosition(hips,u=>[0,.06*(1-Math.cos(u*tau*2)),0]);
          break;
        case "bow":
          addRotation(spine,u=>[.58*smooth(u),0,0]);
          addRotation(chest,u=>[.22*smooth(u),0,0]);
          addRotation(neck,u=>[.18*smooth(u),0,0]);
          addRotation(head,u=>[.18*smooth(u),0,0]);
          addRotation(leftUpperArm,u=>[0,0,-.18*smooth(u)]);
          addRotation(rightUpperArm,u=>[0,0,.18*smooth(u)]);
          break;
        case "sit":
          addPosition(hips,u=>[0,-.5,0]);
          addRotation(leftUpperLeg,u=>[-1.15,0,0]);
          addRotation(rightUpperLeg,u=>[-1.15,0,0]);
          addRotation(leftLowerLeg,u=>[1.25,0,0]);
          addRotation(rightLowerLeg,u=>[1.25,0,0]);
          addRotation(spine,u=>[-.08,0,0]);
          break;
      }

      // Propagate each action through the complete bone hierarchy. Fingers,
      // toes, twist joints and extra deform bones inherit a reduced version
      // of the nearest animated parent joint, so added motions do not stop at
      // the hips/arms and leave the rest of the skeleton frozen.
      let inheritedBoneTracks=0;
      bones.forEach((bone,boneIndex)=>{
        if(trackedBones.has(bone))return;
        let ancestor=bone.parent;
        let ancestorPose=null;
        let boneDepth=0;
        while(ancestor){
          if(ancestor.isBone){
            boneDepth++;
            if(poseFunctions.has(ancestor)){ancestorPose=poseFunctions.get(ancestor);break;}
          }
          ancestor=ancestor.parent;
        }
        const key=canonicalBoneKey(bone.name);
        const fingerOrToe=/(thumb|index|middle|ring|pinky|finger|toe)/.test(key);
        const helperBone=/(twist|roll|ik|end|helper|nub)/.test(key);
        let poseAt;
        if(ancestorPose){
          const factor=(fingerOrToe?0.38:helperBone?0.12:0.2)/Math.sqrt(Math.max(1,boneDepth));
          poseAt=u=>{
            const parentPose=ancestorPose(u)||[0,0,0];
            const curl=fingerOrToe?Math.sin(u*tau*2)*0.045:0;
            return [
              (parentPose[0]||0)*factor+curl,
              (parentPose[1]||0)*factor,
              (parentPose[2]||0)*factor
            ];
          };
        }else{
          // Last-resort path for unfamiliar bone names: animate each isolated
          // branch with a small action-specific motion instead of a dead clip.
          const rootControlBone=/^(root|armature|skeleton|master)$/.test(key);
          const phase=(boneIndex%7)*0.19;
          const amplitude=rootControlBone?0.008:(fingerOrToe?0.018:0.04);
          poseAt=u=>{
            const loopWave=Math.sin(u*tau*2+phase)-Math.sin(phase);
            const oneShot=Math.sin(Math.PI*u);
            if(action==="jump"||action==="kick"||action==="bow"||action==="salute"){
              return [amplitude*oneShot,0,amplitude*0.25*oneShot];
            }
            if(action==="crouch"||action==="sit"){
              return [amplitude*0.8,0,0];
            }
            if(action==="walk"||action==="run"||action==="sprint"||action==="sneak"){
              return [amplitude*loopWave,0,0];
            }
            return [amplitude*loopWave,amplitude*0.22*Math.sin(u*tau+phase),amplitude*0.16*Math.cos(u*tau+phase)];
          };
        }
        addRotation(bone,poseAt);
        inheritedBoneTracks++;
      });

      // On rigs that expose only a small number of named joints, retain a
      // fallback root/torso key so the clip is never empty.
      if (!tracks.length) {
        const fallback = spine || chest || hips || bones.find(bone=>bone.parent?.isBone) || bones[0];
        if (fallback) addRotation(fallback,u=>[.12*Math.sin(u*tau),0,.08*Math.cos(u*tau)]);
      }
      if (!tracks.length) return null;
      const animatedBoneUuids=new Set(tracks.map(track=>String(track.name||"").split(".")[0]));
      const clip = new THREE.AnimationClip(
        action.charAt(0).toUpperCase()+action.slice(1)+" · Animato Procedural",
        duration,
        tracks
      );
      clip.userData = {
        ...(clip.userData||{}),
        animatoProcedural:true,
        animatoMotion:action,
        animatoBoundBoneTracks:tracks.length,
        animatoBoundBoneCount:animatedBoneUuids.size,
        animatoRigBoneCount:bones.length,
        animatoInheritedBoneTracks:inheritedBoneTracks
      };
      return clip;
    }

    function ensureProceduralMotionsForRig(root) {
      if (!root) return [];
      const actions=["idle","walk","run","sprint","jump","fight","dodge","wave","dance","crouch","sneak","kick","stumble","salute","clap","celebrate","bow","sit"];
      const added=[];
      const patterns={
        idle:/idle|stand|rest|breath/i,walk:/walk|stroll/i,run:/(?:^|[^a-z])run(?:ning)?(?:[^a-z]|$)|jog(?:ging)?/i,
        jump:/jump|leap/i,fight:/punch|attack|fight|combat|hit/i,dodge:/dodge|roll|evade/i,
        wave:/wave|hello|greet/i,dance:/dance|groove/i,sprint:/sprint|fast run/i,
        crouch:/crouch|duck/i,sneak:/sneak|stealth/i,kick:/kick/i,
        stumble:/stumble|hit reaction|fall/i,salute:/salute/i,clap:/clap|applause/i,
        celebrate:/celebrate|victory/i,bow:/bow/i,sit:/sit|rest seated/i
      };
      actions.forEach(action=>{
        const matching=importedClips.filter(clip=>patterns[action]?.test(String(clip?.name||"")));
        const hasBoundImportedClip=matching.some(clip=>!clip.userData?.animatoProcedural&&isUsableFullBodyActionClip(clip));
        const hasGeneratedClip=matching.some(clip=>clip.userData?.animatoProcedural===true);
        if(hasBoundImportedClip||hasGeneratedClip)return;

        const generated=createProceduralMotionClip(root,action);
        if(generated){
          // Keep the user's original animation untouched and available in the
          // clip selector. Animato's added movement is a separate new clip.
          generated.name=action.charAt(0).toUpperCase()+action.slice(1)+" · Animato Added to Bones";
          importedClips.push(generated);
          added.push(action);
        }
      });
      if(added.length){
        console.info("[Animato] Added separate bone animation clips without replacing source clips:",added);
        renderImportedClipControls();
        syncMotionLibraryAvailability();
        const count=$("#clipCount");
        if(count)count.textContent=importedClips.length+" CLIPS";
      }
      return added;
    }

    const findMorphTargets = () => {
      const entries=[];
      if(activeRoot)activeRoot.traverse(node=>{
        if(node.morphTargetDictionary&&node.morphTargetInfluences)
          Object.entries(node.morphTargetDictionary).forEach(([name,index])=>entries.push({name,index,node}));
      });
      return entries;
    };
    const targetBoneOptions = () => collectBones(targetModelRoot||activeRoot).map(bone=>'<option value="'+safeText(bone.name)+'">'+safeText(bone.name||"Bone")+'</option>').join("");
    function renderRigSidebar(){
      if(activeWorkspace!=="rig")return;
      const list=$("#boneList");if(!list)return;
      const query=($("#boneSearch")?.value||"").toLowerCase();
      const nodes=collectNamedNodes(activeRoot).filter(node=>(node.name||"").toLowerCase().includes(query));
      list.innerHTML=nodes.length?nodes.map(node=>'<button class="mode-list-row '+(node===selectedRigNode?"selected":"")+'" type="button" data-rig-node="'+safeText(node.name)+'"><span>'+safeText(node.name)+'</span><small>'+(node.isBone?"BONE":node.isSkinnedMesh?"SKIN":"NODE")+'</small></button>').join(""):'<div class="mode-empty">'+(uploadedModel?"No matching nodes found.":"No character loaded. Import a rigged GLB/FBX to inspect its skeleton.")+'</div>';
      const count=$("#rigNodeCount");if(count)count.textContent=collectBones(targetModelRoot||activeRoot).length+" BONES";
    }
    function renderTransferMappings(){
      const host=$("#transferMapList");if(!host)return;
      if(!transferSourceRoot){host.innerHTML='<div class="mode-empty">Import an animated GLB, glTF, FBX, VRM or DAE in the left panel. Animato will compare source bones with the target character.</div>';return;}
      const sources=collectBones(transferSourceRoot),targets=collectBones(targetModelRoot||activeRoot);
      if(!sources.length||!targets.length){transferMappings=[];host.innerHTML='<div class="mode-empty">Both source and target need bone-based rigs. Source: '+sources.length+' · Target: '+targets.length+'.</div>';return;}
      transferMappings=buildAutomaticBoneMappings(sources,targets,transferMappings);
      host.innerHTML=transferMappings.map(mapping=>'<label class="mode-map-row"><span>'+safeText(mapping.sourceName)+'</span><select data-map-source="'+safeText(mapping.sourceName)+'"><option value="">— Not mapped —</option>'+targets.map(target=>'<option value="'+safeText(target.name)+'" '+(target.name===mapping.targetName?"selected":"")+'>'+safeText(target.name)+'</option>').join("")+'</select></label>').join("");
      $("#transferMatchCount").textContent=transferMappings.filter(item=>item.targetName).length+" / "+transferMappings.length+" MATCHED";
    }
    function renderFaceControls(){
      const host=$("#faceMorphList");if(!host)return;
      const morphs=findMorphTargets();
      host.innerHTML=morphs.length?morphs.slice(0,80).map(item=>'<label class="mode-morph"><span>'+safeText(item.name)+'</span><input type="range" min="0" max="1" step=".01" value="'+Number(item.node.morphTargetInfluences[item.index]||0)+'" data-morph-index="'+item.index+'" data-morph-name="'+safeText(item.name)+'"><b>'+Number(item.node.morphTargetInfluences[item.index]||0).toFixed(2)+'</b></label>').join(""):'<div class="mode-empty">No facial blendshapes found. Upload a model with facial morph targets / visemes to enable expression sliders.</div>';
    }
    function renderWorkspacePanels(){
      const mode=activeWorkspace;
      $("#leftPanelTitle").textContent=modeNames[mode]||modeNames.live;
      const descriptions={
        live:"Capture body movement from your camera and turn it into a character animation clip.",
        motion:"Apply existing animation clips to your imported rigged character and preview them on the timeline.",
        transfer:"Import another animated character, map its skeleton and retarget its motion to your character."
      };
      const contextTitle=$("#workspaceContextTitle");
      const contextDescription=$("#workspaceContextDescription");
      const contextStatus=$("#workspaceContextStatus");
      if(contextTitle)contextTitle.textContent=(modeNames[mode]||modeNames.live).toUpperCase();
      if(contextDescription)contextDescription.textContent=descriptions[mode]||descriptions.live;
      if(contextStatus)contextStatus.textContent=uploadedModel?"RIGGED CHARACTER LOADED":"IMPORT A RIGGED CHARACTER";
      $("#motion-library").hidden=mode!=="motion";
      $("#sequence-section").hidden=mode!=="motion";
      modeSidebar.hidden=false;
      const left={
        live:
          '<div class="feature-kicker">01 / REAL-TIME CAPTURE</div>'+
          '<h2 class="feature-heading">Camera motion capture</h2>'+
          '<p class="feature-subheading">Track your body movement live, calibrate your starting pose and record it as an animation for the active rig.</p>'+
          '<div class="capture-status-card"><strong id="captureStatusTitle">Camera is off</strong><span id="captureStatusText">Import a rigged character, enable your camera and stand fully in frame.</span></div>'+
          '<div class="capture-control-stack">'+
            '<button class="mode-button primary wide" type="button" data-mode-action="start-camera">Enable camera</button>'+
            '<button class="mode-button" type="button" data-mode-action="calibrate-camera">Calibrate pose</button>'+
            '<button class="mode-button" type="button" data-mode-action="record-camera">● Record motion</button>'+
            '<button class="mode-button" type="button" data-mode-action="finish-camera">Finish capture</button>'+
            '<button class="mode-button wide" type="button" data-mode-action="stop-camera">Stop camera</button>'+
          '</div>'+
          '<div class="mode-stat-grid"><div class="mode-stat"><strong id="captureBoneCount">0</strong><span>Mapped rig bones</span></div><div class="mode-stat"><strong id="captureFrameCount">0</strong><span>Captured frames</span></div></div>'+
          '<p class="mode-note">Best results: full body visible, steady camera and even lighting. Camera pose is processed locally in your browser. Current capture maps common Mixamo-style arm and leg bones.</p>',
        motion:
          '<div class="feature-kicker">02 / CHARACTER ANIMATION</div>'+
          '<h2 class="feature-heading">Animate your rig</h2>'+
          '<p class="feature-subheading">Load a rigged character on the left, then choose one of its embedded clips or a matching motion preset below.</p>'+
          '<div class="capture-status-card"><strong>'+(uploadedModel?"Character rig loaded":"No character loaded")+'</strong><span>'+(uploadedModel?importedClips.length+" animation clip(s) available. Preview a clip or add actions to the timeline.":"Import a rigged GLB, glTF, FBX, VRM or DAE character to begin. The viewport stays empty until your rig is uploaded.")+'</span></div>'+
          '<label class="mode-field"><span>Animation clip</span><select id="editorClipSelect">'+importedClips.map((clip,index)=>'<option value="'+index+'">'+String(index+1).padStart(2,"0")+' · '+safeText(clip.name||("Animation "+(index+1)))+(clip.userData?.animatoProcedural?' · ADDED TO BONES':' · IMPORTED')+'</option>').join("")+'<option value="" '+(importedClips.length?"hidden":"selected")+'>No embedded clips yet</option></select></label>'+
          '<div class="mode-actions"><button class="mode-button primary" type="button" id="playImportedFromEditor" '+(importedClips.length?"":"disabled")+'>▶ Play selected clip</button><button class="mode-button" type="button" id="stopImportedFromEditor" '+(importedClips.length?"":"disabled")+'>■ Stop</button></div>'+
          '<p class="mode-note">Imported clips play on the active character. Preset actions are mapped by animation name when a compatible clip exists.</p>',
        transfer:
          '<div class="feature-kicker">03 / MOTION RETARGETING</div>'+
          '<h2 class="feature-heading">Clone motion from another rig</h2>'+
          '<p class="feature-subheading">Load an animated source character, choose its motion clip, inspect automatic bone matches and apply the result to your character.</p>'+
          '<label class="dropzone" for="transferSourceInput"><span class="upload-symbol">＋</span><strong>Import source character + animation</strong><small>Animated GLB / glTF / FBX / VRM / DAE</small></label>'+
          '<input id="transferSourceInput" type="file" accept=".glb,.gltf,.fbx,.vrm,.dae" hidden>'+
          '<div class="capture-status-card"><strong id="transferSourceName">'+safeText(transferSourceRoot?transferSourceFileName:"No source character loaded")+'</strong><span id="transferSourceInfo">'+(transferSourceRoot?collectBones(transferSourceRoot).length+" bones · "+transferSourceClips.length+" animation clip(s)":"Source rig and animation clips will appear here.")+'</span></div>'+
          '<label class="mode-field"><span>Source animation clip</span><select id="transferClipSelect">'+transferSourceClips.map((clip,index)=>'<option value="'+index+'">'+safeText(clip.name||("Animation "+(index+1)))+'</option>').join("")+'<option value="" '+(transferSourceClips.length?"hidden":"selected")+'>No animation clips found</option></select></label>'+
          '<div class="mode-actions"><button class="mode-button" type="button" data-mode-action="play-source">▶ Preview source</button><button class="mode-button" type="button" data-mode-action="stop-source">■ Stop</button></div>'+
          '<button class="mode-button primary wide" type="button" data-mode-action="analyze-transfer">Analyze bone mapping</button>'+
          '<p class="mode-note">Your target character is the model imported in the Character panel above. Source and target must both contain skeleton bones.</p>'
      };
      modeSidebar.innerHTML=left[mode]||"";
      const inspector={
        live:
          '<section class="property-section"><div class="property-section-title"><span>01</span><strong>CAPTURE TARGET</strong></div>'+
          '<div class="property-model-card"><div class="property-model-preview">3D</div><div><strong>'+safeText($("#modelName").textContent)+'</strong><small>'+(uploadedModel?"Imported rigged character":"No character loaded")+'</small></div></div>'+
          '<div class="property-row"><span>Rig bones</span><b>'+collectBones(targetModelRoot||activeRoot).length+'</b></div><div class="property-row"><span>Pose tracking</span><b id="captureTrackingReadout">OFF</b></div></section>'+
          '<section class="property-section"><div class="property-section-title"><span>02</span><strong>CAPTURE GUIDANCE</strong></div>'+
          '<div class="property-summary-card"><strong>Body landmark tracking</strong><p>Keep shoulders, elbows, wrists, hips, knees and ankles visible. This capture pass records supported arm and leg rotations; root motion, fingers and facial motion are not included yet.</p></div>'+
          '<div class="property-row"><span>Output</span><b>ANIMATION CLIP</b></div><div class="property-row"><span>Capture sampling</span><b>UP TO 24 FPS</b></div></section>',
        motion:
          '<section class="property-section"><div class="property-section-title"><span>01</span><strong>ACTIVE CHARACTER</strong></div>'+
          '<div class="property-row"><span>Model</span><b>'+safeText($("#modelName").textContent)+'</b></div><div class="property-row"><span>Rig status</span><b>'+(uploadedModel&&collectBones(targetModelRoot||activeRoot).length?"RIG DETECTED":"WAITING")+'</b></div><div class="property-row"><span>Available clips</span><b>'+importedClips.length+'</b></div></section>'+
          '<section class="property-section"><div class="property-section-title"><span>02</span><strong>PLAYBACK CONTROL</strong></div>'+
          '<label class="mode-field"><span>Playback speed · <b id="motionSpeedLabel">'+speed.toFixed(2)+'×</b></span><input id="motionSpeed" type="range" min=".25" max="2" step=".05" value="'+speed+'"></label>'+
          '<label class="mode-field"><span><input id="motionLoop" type="checkbox" '+(loopEnabled?"checked":"")+'> Loop playback</span></label>'+
          '<div class="mode-actions"><button class="mode-button primary" type="button" data-mode-action="play-sequence">▶ Play timeline</button><button class="mode-button" type="button" data-mode-action="stop-playback">■ Stop</button></div></section>',
        transfer:
          '<section class="property-section"><div class="property-section-title"><span>01</span><strong>BONE MAPPING</strong><small id="transferMatchCount">0 MATCHED</small></div>'+
          '<div id="transferMapList"></div><div class="mode-actions"><button class="mode-button" type="button" data-mode-action="auto-map">Auto map</button><button class="mode-button primary" type="button" data-mode-action="apply-transfer">Apply retargeted animation</button></div></section>'+
          '<section class="property-section"><div class="property-section-title"><span>02</span><strong>RIG COMPARISON</strong></div>'+
          '<div class="property-row"><span>Source bones</span><b>'+(transferSourceRoot?collectBones(transferSourceRoot).length:0)+'</b></div><div class="property-row"><span>Target bones</span><b>'+collectBones(targetModelRoot||activeRoot).length+'</b></div>'+
          '<div class="property-summary-card"><strong>Retargeting note</strong><p>Mapped bone tracks are converted from the source rest pose to the target rest pose. Preview the result and adjust mappings when the rigs use different joint conventions.</p></div></section>'
      };
      propertyHost.innerHTML=inspector[mode]||"";
      const activeClipIndex=importedClips.indexOf(activeAnimationClip);
      if(activeClipIndex>=0){
        if($("#importedClipSelect"))$("#importedClipSelect").value=String(activeClipIndex);
        if($("#editorClipSelect"))$("#editorClipSelect").value=String(activeClipIndex);
      }
      if(mode==="transfer")renderTransferMappings();
      if(mode==="live"){
        if(cameraCapture.recording)setCaptureStatus("Recording body motion","Move through the action smoothly. Select Finish capture to create an animation clip.","RECORDING");
        else if(cameraCapture.stream)setCaptureStatus("Camera and pose tracker active","Camera remains connected. Calibrate or start another recording when ready.",cameraCapture.lastLandmarks?"POSE TRACKED":"CAMERA ON");
        updateCaptureReadouts();
      }
    }
    function switchWorkspace(mode){
      if(!modeNames[mode])return;
      if(activeWorkspace==="transfer" && mode!=="transfer")setTransferComparison(false);
      activeWorkspace=mode;
      $$(".workspace-tab").forEach(button=>{
        const selected=button.dataset.workspace===mode;
        button.classList.toggle("active",selected);
        button.setAttribute("aria-current",selected?"page":"false");
      });
      renderWorkspacePanels();
      if(mode==="transfer" && transferSourceRoot)setTransferComparison(true);
      toast(modeNames[mode]+" workspace");
    }
    function playSequenceNow(){
      if(!sequence.length){toast("Add actions from the Motion Library first.");return;}
      sequencePlaying=true;sequenceIndex=0;timelineTime=0;actionTime=0;isPlaying=true;
      setAction(sequence[0]);$("#playButton").textContent="Ⅱ";updateTimeUI();
    }
    function setTransferComparison(enabled){
      const frame=$("#viewportFrame");
      const labels=$("#viewportRoleLabels");
      if(enabled && transferSourceRoot && activeRoot){
        if(!transferTargetPositionSnapshot)transferTargetPositionSnapshot=activeRoot.position.clone();
        if(!transferCameraSnapshot)transferCameraSnapshot={
          position:camera.position.clone(),target:controls.target.clone(),fov:camera.fov
        };
        transferSourceRoot.visible=true;
        transferSourceRoot.position.x=-1.45;
        activeRoot.position.x=1.45;
        camera.position.set(0,2.9,9.2);
        controls.target.set(0,1.25,0);
        camera.fov=42;camera.updateProjectionMatrix();controls.update();
        frame.classList.add("is-transfer-comparison");
        if(labels)labels.hidden=false;
      }else{
        if(transferSourceRoot)transferSourceRoot.visible=false;
        if(transferTargetPositionSnapshot && activeRoot)activeRoot.position.copy(transferTargetPositionSnapshot);
        transferTargetPositionSnapshot=null;
        if(transferCameraSnapshot){
          camera.position.copy(transferCameraSnapshot.position);
          controls.target.copy(transferCameraSnapshot.target);
          camera.fov=transferCameraSnapshot.fov;
          camera.updateProjectionMatrix();controls.update();
        }
        transferCameraSnapshot=null;
        frame.classList.remove("is-transfer-comparison");
        if(labels)labels.hidden=true;
      }
    }
    function playTransferSourceClip(){
      if(!transferSourceMixer || !transferSourceClips.length){toast("The source file has no embedded animation clips.");return;}
      const clip=transferSourceClips[Number($("#transferClipSelect")?.value||0)];
      if(!clip){toast("Choose a source animation clip first.");return;}
      transferSourceMixer.stopAllAction();
      const action=transferSourceMixer.clipAction(clip);action.reset();action.enabled=true;
      action.setLoop(THREE.LoopRepeat,Infinity);action.play();
      toast("Previewing source animation: "+clip.name+".");
    }
    function stopTransferSourceClip(){
      if(transferSourceMixer)transferSourceMixer.stopAllAction();
      toast("Source animation preview stopped.");
    }
    function loadTransferSource(file){
      if(!file)return;
      const ext=getModelExtension(file);
      if(!animationModelExtensions.has(ext)){toast("For retargeting, choose an animated GLB, glTF, FBX, VRM or DAE file.");return;}
      if(transferSourceRoot)scene.remove(transferSourceRoot);
      if(transferSourceMixer)transferSourceMixer.stopAllAction();
      transferSourceMixer=null;transferSourceRoot=null;transferSourceClips=[];transferSourceRestPose=new Map();transferMappings=[];
      if(transferSourceURL)URL.revokeObjectURL(transferSourceURL);
      const bundle=createModelAssetBundle([file],file);
      transferSourceURL=bundle.modelUrl;transferSourceFileName=file.name;
      $("#workspaceStatus").textContent="Loading source animation…";
      const done=(root,clips)=>{
        transferSourceRoot=normalizeImportedRoot(root);
        transferSourceClips=bindAnimationClipsToBones(clips||[],root).clips;
        transferSourceRestPose=captureRestPose(root);
        transferSourceRoot.name="Animation Source";
        transferSourceRoot.position.x=-1.45;
        scene.add(transferSourceRoot);
        transferSourceMixer=transferSourceClips.length?new THREE.AnimationMixer(root):null;
        $("#transferSourceName").textContent=file.name;
        $("#transferSourceInfo").textContent=collectBones(transferSourceRoot).length+" bones · "+transferSourceClips.length+" clip(s)";
        $("#transferClipSelect").innerHTML=transferSourceClips.map((clip,index)=>'<option value="'+index+'">'+safeText(clip.name||("Animation "+(index+1)))+'</option>').join("")||'<option value="">No animation clips found</option>';
        if(activeWorkspace==="transfer")setTransferComparison(true);
        renderTransferMappings();
        $("#workspaceStatus").textContent=transferSourceClips.length?"Source character ready · "+transferSourceClips.length+" clips":"Source character loaded · no clips";
        toast("Source character loaded into comparison view.");
      };
      const fail=error=>{
        console.error(error);
        bundle.urls.forEach(url=>URL.revokeObjectURL(url));
        transferSourceURL=null;
        $("#workspaceStatus").textContent="Source import failed";
        toast("Could not read the source file. Check that it is a supported animated model with valid clips.");
      };
      loadModelAsset(file,bundle,done,fail);
    }
    function copyBoneAnimationTrack(){
      if(!activeMixer||!importedClips.length){toast("This character has no embedded clips. Use Retarget & Transfer to import animation.");return;}
      const sourceName=$("#boneAnimSource")?.value,targetName=$("#boneAnimTarget")?.value;
      if(!sourceName||!targetName){toast("Choose both source and target bones.");return;}
      if(sourceName===targetName){toast("Choose two different bones.");return;}
      const clip=importedClips[Number($("#boneAnimClip")?.value||0)];
      if(!clip){toast("Choose an animation clip.");return;}
      const bones=collectBones(targetModelRoot||activeRoot);
      const sourceBone=bones.find(bone=>bone.name===sourceName);
      const targetBone=bones.find(bone=>bone.name===targetName);
      if(!sourceBone||!targetBone){toast("The selected source or target bone is no longer available.");return;}
      const sourcePrefixes=[sourceName+".",sourceName+"[",sourceBone.uuid+".",sourceBone.uuid+"["];
      const tracks=asArray(clip.tracks).filter(track=>sourcePrefixes.some(prefix=>track.name.startsWith(prefix))).map(track=>{
        const prefix=sourcePrefixes.find(value=>track.name.startsWith(value));
        const copy=track.clone();copy.name=targetBone.uuid+track.name.slice(prefix.length-1);return copy;
      });
      if(!tracks.length){toast("No transform animation tracks were found for "+sourceName+".");return;}
      const copied=new THREE.AnimationClip(clip.name+" · "+sourceName+" to "+targetName,clip.duration,tracks);
      importedClips.push(copied);
      renderImportedClipControls();
      activeMixer.stopAllAction();
      activeAnimationClip=copied;
      const action=activeMixer.clipAction(copied);action.reset();action.enabled=true;
      action.setLoop(loopEnabled?THREE.LoopRepeat:THREE.LoopOnce,loopEnabled?Infinity:1);
      action.clampWhenFinished=!loopEnabled;action.timeScale=speed;action.play();
      isPlaying=true;activeAction="bone-copy";timelineTime=0;
      $("#activeMotionLabel").textContent="BONE COPY / "+targetName.toUpperCase();
      $("#trackClipLabel").textContent="Bone copy "+targetName;
      $("#playButton").textContent="Ⅱ";
      $("#workspaceStatus").textContent="Playing copied bone animation";
      if(activeWorkspace==="rig")renderWorkspacePanels();
      toast("Copied "+tracks.length+" animation track(s) from "+sourceName+" to "+targetName+".");
    }
    function retargetAnimationClip(sourceRoot,sourceRestPose,clip,mappings,targetRoot=targetModelRoot,outputName=null){
      if(!sourceRoot||!clip||!targetRoot)return null;
      const sourceBones=collectBones(sourceRoot);
      const targetBones=collectBones(targetRoot);
      const mapping=new Map(asArray(mappings).map(item=>[item.sourceName,item.targetName]));
      const targetByName=new Map(asArray(targetBones).map(bone=>[bone.name,bone]));
      const motionScale=(activeRoot?.scale?.x||1)/(sourceRoot.scale?.x||1);
      const tracks=[];
      asArray(clip.tracks).forEach(track=>{
        const descriptor=getBoneTrackDescriptor(track.name,sourceBones);
        if(!descriptor)return;
        const targetBone=targetByName.get(mapping.get(descriptor.bone.name));
        if(!targetBone)return;
        const property=descriptor.property;
        const sourceRest=sourceRestPose.get(descriptor.bone)||{
          position:descriptor.bone.position.clone(),
          quaternion:descriptor.bone.quaternion.clone(),
          scale:descriptor.bone.scale.clone()
        };
        const targetRest=targetRestPose.get(targetBone)||{
          position:targetBone.position.clone(),
          quaternion:targetBone.quaternion.clone(),
          scale:targetBone.scale.clone()
        };
        const copy=track.clone();
        copy.name=targetBone.uuid+"."+property;
        const values=new Float32Array(track.values.length);
        if(property==="quaternion"&&track.values.length>=track.times.length*4){
          const inverseSourceRest=sourceRest.quaternion.clone().invert();
          let previous=null;
          for(let index=0;index<track.times.length;index++){
            const offset=index*4;
            const sourceRotation=new THREE.Quaternion(
              track.values[offset],track.values[offset+1],track.values[offset+2],track.values[offset+3]
            );
            const delta=inverseSourceRest.clone().multiply(sourceRotation).normalize();
            const targetRotation=targetRest.quaternion.clone().multiply(delta).normalize();
            if(previous&&previous.dot(targetRotation)<0){
              targetRotation.set(-targetRotation.x,-targetRotation.y,-targetRotation.z,-targetRotation.w);
            }
            values.set([targetRotation.x,targetRotation.y,targetRotation.z,targetRotation.w],offset);
            previous=targetRotation;
          }
        }else if(property==="position"&&track.values.length>=track.times.length*3){
          for(let index=0;index<track.times.length;index++){
            const offset=index*3;
            values[offset]=targetRest.position.x+(track.values[offset]-sourceRest.position.x)*motionScale;
            values[offset+1]=targetRest.position.y+(track.values[offset+1]-sourceRest.position.y)*motionScale;
            values[offset+2]=targetRest.position.z+(track.values[offset+2]-sourceRest.position.z)*motionScale;
          }
        }else if(property==="rotation"&&track.values.length>=track.times.length*3){
          const sourceOrder=descriptor.bone.rotation?.order||"XYZ";
          const targetOrder=targetBone.rotation?.order||"XYZ";
          const inverseSourceRest=sourceRest.quaternion.clone().invert();
          for(let index=0;index<track.times.length;index++){
            const offset=index*3;
            const sourceEuler=new THREE.Euler(track.values[offset],track.values[offset+1],track.values[offset+2],sourceOrder);
            const sourceRotation=new THREE.Quaternion().setFromEuler(sourceEuler);
            const delta=inverseSourceRest.clone().multiply(sourceRotation).normalize();
            const targetRotation=targetRest.quaternion.clone().multiply(delta).normalize();
            const targetEuler=new THREE.Euler().setFromQuaternion(targetRotation,targetOrder);
            values.set([targetEuler.x,targetEuler.y,targetEuler.z],offset);
          }
        }else if(property==="scale"&&track.values.length>=track.times.length*3){
          for(let index=0;index<track.times.length;index++){
            const offset=index*3;
            const sx=Math.abs(sourceRest.scale.x)>1e-6?track.values[offset]/sourceRest.scale.x:1;
            const sy=Math.abs(sourceRest.scale.y)>1e-6?track.values[offset+1]/sourceRest.scale.y:1;
            const sz=Math.abs(sourceRest.scale.z)>1e-6?track.values[offset+2]/sourceRest.scale.z:1;
            values[offset]=targetRest.scale.x*sx;
            values[offset+1]=targetRest.scale.y*sy;
            values[offset+2]=targetRest.scale.z*sz;
          }
        }else return;
        copy.values=values;
        tracks.push(copy);
      });
      return tracks.length?new THREE.AnimationClip(outputName||clip.name,clip.duration,tracks):null;
    }

    async function applyBuiltInMotionsToCharacter(){
      if(!uploadedModel||!activeMixer||!targetModelRoot||!collectBones(targetModelRoot).length)return false;
      const needsIdle=!getClipForAction("idle");
      const needsWalk=!getClipForAction("walk");
      if(!needsIdle&&!needsWalk)return false;
      const library=builtinMotionLibrary||await loadBuiltInMotionLibrary();
      if(!library)return false;
      const sourceBones=collectBones(library.root);
      const targetBones=collectBones(targetModelRoot);
      const mappings=buildAutomaticBoneMappings(sourceBones,targetBones);
      const matched=mappings.filter(item=>item.targetName).length;
      if(matched<5){
        console.warn("Animato could not automatically map enough humanoid bones for its built-in motion library.",{matched,sourceBones:sourceBones.length,targetBones:targetBones.length});
        $("#workspaceStatus").textContent="Rig loaded · no compatible humanoid bone mapping found";
        viewportToast("This rig uses a different bone layout. Use Retarget Motion and adjust the bone map.");
        return false;
      }
      const added=[];
      for(const sourceClip of asArray(library.clips)){
        const actionName=/idle|stand|rest/i.test(sourceClip.name)?"idle":/walk|stroll/i.test(sourceClip.name)?"walk":"";
        if(!actionName||getClipForAction(actionName))continue;
        const label=actionName==="idle"?"Idle":"Walk";
        const converted=retargetAnimationClip(
          library.root,library.restPose,sourceClip,mappings,targetModelRoot,
          label+" · Animato Motion Library"
        );
        if(converted&&converted.tracks.length){
          importedClips.push(converted);
          added.push({actionName,clip:converted});
        }
      }
      if(!added.length)return false;
      renderImportedClipControls();
      syncMotionLibraryAvailability();
      updateBoneFeatureReadout();
      if(activeWorkspace==="motion")renderWorkspacePanels();
      const preview=added.find(item=>item.actionName==="idle")||added[0];
      startImportedClip(preview.clip,preview.actionName);
      $("#modelState").textContent="Character uploaded · "+collectBones(targetModelRoot).length+" bones · "+importedClips.length+" clips";
      $("#workspaceStatus").textContent="Animato motions retargeted · "+matched+" bones matched · "+added.map(item=>item.actionName).join(" + ");
      const summary=$("#modelSummary");
      if(summary)summary.textContent=collectBones(targetModelRoot).length+" bones · "+importedClips.length+" available animation clips";
      const clipCount=$("#clipCount");
      if(clipCount)clipCount.textContent=importedClips.length+" CLIPS";
      syncCharacterImportUI();
      viewportToast("Animato motion library applied · Idle and Walk are ready.");
      return true;
    }

    function applyAnimationTransfer(){
      if(!transferSourceRoot||!transferSourceClips.length){toast("Upload a source model with animation clips first.");return;}
      if(!uploadedModel||!targetModelRoot||!collectBones(targetModelRoot).length){toast("Import a rigged target character before transferring animation.");return;}
      const clip=transferSourceClips[Number($("#transferClipSelect")?.value||0)];
      if(!clip){toast("Choose a source animation clip.");return;}
      if(!transferMappings.length)renderTransferMappings();
      const retargeted=retargetAnimationClip(
        transferSourceRoot,transferSourceRestPose,clip,transferMappings,targetModelRoot,
        clip.name+" · Retargeted"
      );
      if(!retargeted){
        toast("No compatible bone tracks matched. Check the source clip and bone map.");
        return;
      }
      importedClips.push(retargeted);
      renderImportedClipControls();
      syncMotionLibraryAvailability();
      startImportedClip(retargeted,"transfer");
      $("#activeMotionLabel").textContent="RETARGETED / "+clip.name.toUpperCase();
      $("#trackClipLabel").textContent="Retargeted "+clip.name;
      $("#workspaceStatus").textContent="Retarget complete · "+retargeted.tracks.length+" bone tracks applied";
      toast("Retargeted "+retargeted.tracks.length+" bone tracks using source and target rest poses.");
    }
    function loadSecondaryModel(file){
      if(!file)return;
      if(!isSupportedModelFile(file)){toast("Choose a supported 3D model format.");return;}
      removeSecondaryModel();
      const bundle=createModelAssetBundle([file],file);secondaryURL=bundle.modelUrl;
      const done=(root,clips)=>{
        const wrapper=normalizeImportedRoot(root);wrapper.position.x=1.5;
        secondaryRoot=wrapper;scene.add(secondaryRoot);
        secondaryClips=bindAnimationClipsToBones(clips||[],root).clips;
        secondaryMixer=secondaryClips.length?new THREE.AnimationMixer(root):null;
        if(secondaryMixer&&secondaryClips[0])secondaryMixer.clipAction(secondaryClips[0]).play();
        $("#workspaceStatus").textContent="Two characters in scene";
        if(activeWorkspace==="multi")renderWorkspacePanels();toast("Second model added.");
      };
      const fail=error=>{
        console.error(error);
        bundle.urls.forEach(url=>URL.revokeObjectURL(url));
        secondaryURL=null;
        toast("Could not load the second model.");
      };
      loadModelAsset(file,bundle,done,fail);
    }
    function playSecondaryAnimation(){
      if(!secondaryMixer||!secondaryClips.length){toast("Actor B has no embedded animation clips.");return;}
      const clip=secondaryClips[Number($("#secondaryClipSelect")?.value||0)];
      if(!clip){toast("Choose an Actor B animation clip.");return;}
      secondaryMixer.stopAllAction();
      const action=secondaryMixer.clipAction(clip);action.reset();action.enabled=true;
      action.setLoop(THREE.LoopRepeat,Infinity);action.timeScale=Number($("#secondarySpeed")?.value||1);action.play();
      toast("Actor B playing: "+clip.name+".");
    }
    function stopSecondaryAnimation(){
      if(secondaryMixer)secondaryMixer.stopAllAction();
      toast("Actor B animation stopped.");
    }
    function removeSecondaryModel(){
      if(secondaryRoot)scene.remove(secondaryRoot);secondaryRoot=null;
      if(secondaryMixer)secondaryMixer.stopAllAction();secondaryMixer=null;secondaryClips=[];
      if(secondaryURL)URL.revokeObjectURL(secondaryURL);secondaryURL=null;
      if(activeWorkspace==="multi")renderWorkspacePanels();
    }
    function loadProp(file){
      if(!file)return;
      if(!isSupportedModelFile(file)){toast("Choose a supported 3D model format for the prop.");return;}
      if(attachedPropURL)URL.revokeObjectURL(attachedPropURL);
      const bundle=createModelAssetBundle([file],file);attachedPropURL=bundle.modelUrl;
      const done=root=>{
        if(attachedPropRoot?.parent)attachedPropRoot.parent.remove(attachedPropRoot);
        attachedPropRoot=root;attachedPropRoot.scale.setScalar(.35);
        $("#propStatus").textContent=file.name+" loaded. Choose an anchor and click Attach.";
        if($("#attachedPropName"))$("#attachedPropName").textContent=file.name;
        toast("Prop loaded.");
      };
      const fail=error=>{
        console.error(error);
        bundle.urls.forEach(url=>URL.revokeObjectURL(url));
        attachedPropURL=null;
        toast("Could not load the prop file.");
      };
      loadModelAsset(file,bundle,root=>done(root),fail);
    }
    function updateAttachedPropTransform(){
      if(!attachedPropRoot)return;
      const number=id=>Number($("#"+id)?.value||0);
      attachedPropRoot.position.set(number("propOffsetX"),number("propOffsetY"),number("propOffsetZ"));
      const radians=Math.PI/180;
      attachedPropRoot.rotation.set(number("propRotateX")*radians,number("propRotateY")*radians,number("propRotateZ")*radians);
      attachedPropRoot.scale.setScalar(Number($("#propScale")?.value||1)*.35);
    }
    function attachProp(){
      if(!attachedPropRoot){toast("Import a prop first.");return;}
      const anchorName=$("#propAnchorSelect")?.value||"";let anchor=activeRoot;
      if(anchorName&&targetModelRoot)targetModelRoot.traverse(node=>{if(node.isBone&&node.name===anchorName)anchor=node;});
      if(attachedPropRoot.parent)attachedPropRoot.parent.remove(attachedPropRoot);
      anchor.add(attachedPropRoot);attachedPropAnchor=anchor.name||"Character root";
      updateAttachedPropTransform();
      if($("#attachedPropAnchorName"))$("#attachedPropAnchorName").textContent=attachedPropAnchor;
      toast("Prop attached to "+attachedPropAnchor+".");
    }
    function removeProp(){
      if(attachedPropRoot?.parent)attachedPropRoot.parent.remove(attachedPropRoot);
      attachedPropRoot=null;attachedPropAnchor=null;
      if($("#attachedPropName"))$("#attachedPropName").textContent="NONE";
      if($("#attachedPropAnchorName"))$("#attachedPropAnchorName").textContent="—";
      toast("Prop detached.");
    }
    function setFacePreset(preset){
      const morphs=findMorphTargets();
      if(!morphs.length){toast("No facial blendshapes found on this character.");return;}
      morphs.forEach(item=>{
        const name=item.name.toLowerCase();let value=0;
        if(preset==="happy"&&/smile|happy|mouthsmile/.test(name))value=.85;
        if(preset==="angry"&&/angry|browdown|frown/.test(name))value=.8;
        if(preset==="surprised"&&/surprise|wideeye|jawopen/.test(name))value=.85;
        if(preset==="blink"&&/blink|eyeclose/.test(name))value=.9;
        item.node.morphTargetInfluences[item.index]=value;
      });
      renderFaceControls();toast("Face preset: "+preset+".");
    }
    async function exportGLB(){
      if(!activeRoot){toast("No character to export.");return;}
      let GLTFExporter;
      try {
        ({GLTFExporter}=await importAddon("three/addons/exporters/GLTFExporter.js"));
      } catch(error) {
        console.error("Animato GLB exporter module failed to load:",error);
        toast("The GLB exporter could not be loaded. Check your connection and try again.");
        return;
      }
      const livePosition=activeRoot.position.clone();
      const wasComparisonOffset=activeWorkspace==="transfer"&&transferTargetPositionSnapshot;
      if(wasComparisonOffset)activeRoot.position.copy(transferTargetPositionSnapshot);
      const clipsToExport=importedClips.filter(clip=>clip&&clip.tracks&&clip.tracks.length);
      new GLTFExporter().parse(activeRoot,result=>{
        if(wasComparisonOffset)activeRoot.position.copy(livePosition);
        const blob=result instanceof ArrayBuffer?new Blob([result],{type:"model/gltf-binary"}):new Blob([JSON.stringify(result)],{type:"model/gltf+json"});
        downloadBlob(blob,"animato-character-with-animations.glb");toast("Exported character with "+clipsToExport.length+" animation clip(s).");
      },error=>{
        if(wasComparisonOffset)activeRoot.position.copy(livePosition);
        console.error(error);toast("GLB export failed for this model.");
      },{binary:true,animations:clipsToExport});
    }
    function capturePNG(){
      renderer.domElement.toBlob(blob=>{if(blob){downloadBlob(blob,"animato-viewport.png");toast("Viewport PNG exported.");}else toast("Viewport capture failed.");},"image/png");
    }
    function saveProjectJSON(){
      const project={application:"Animato Studio",version:3,workspace:activeWorkspace,character:$("#modelName").textContent,animationClips:importedClips.map(clip=>clip.name),sourceAnimation:transferSourceFileName||null,secondaryCharacter:secondaryRoot?true:false,propAnchor:attachedPropAnchor,activeAction,playbackSpeed:speed,loop:loopEnabled,segmentDuration,sequence:sequence.slice(),camera:{position:camera.position.toArray(),fov:camera.fov},savedAt:new Date().toISOString(),note:"Project metadata only. Reselect original model, animation source and prop files when reopening."};
      downloadBlob(new Blob([JSON.stringify(project,null,2)],{type:"application/json"}),"animato-project.json");toast("Project setup saved as JSON.");
    }
    const captureBoneSpecs=[
      {key:"leftArm",from:11,to:13,aliases:["leftarm","leftupperarm"]},
      {key:"leftForeArm",from:13,to:15,aliases:["leftforearm","leftlowerarm"]},
      {key:"rightArm",from:12,to:14,aliases:["rightarm","rightupperarm"]},
      {key:"rightForeArm",from:14,to:16,aliases:["rightforearm","rightlowerarm"]},
      {key:"leftThigh",from:23,to:25,aliases:["leftupleg","leftthigh"]},
      {key:"leftShin",from:25,to:27,aliases:["leftleg","leftcalf"]},
      {key:"rightThigh",from:24,to:26,aliases:["rightupleg","rightthigh"]},
      {key:"rightShin",from:26,to:28,aliases:["rightleg","rightcalf"]}
    ];
    function setCaptureStatus(title,message,poseState){
      if($("#captureStatusTitle"))$("#captureStatusTitle").textContent=title;
      if($("#captureStatusText"))$("#captureStatusText").textContent=message;
      if($("#capturePoseState")){
        $("#capturePoseState").textContent=poseState||"CAMERA OFF";
        $("#capturePoseState").classList.toggle("pose-detected",poseState==="POSE TRACKED");
      }
      if($("#captureTrackingReadout"))$("#captureTrackingReadout").textContent=poseState==="POSE TRACKED"?"ACTIVE":"OFF";
    }
    function updateCaptureReadouts(){
      if($("#captureBoneCount"))$("#captureBoneCount").textContent=String(cameraCapture.calibration?.length||0);
      if($("#captureFrameCount"))$("#captureFrameCount").textContent=String(cameraCapture.frames.length);
      if($("#captureTrackingReadout"))$("#captureTrackingReadout").textContent=cameraCapture.lastLandmarks?"ACTIVE":"OFF";
    }
    function getCaptureTargets(){
      const bones=collectBones(targetModelRoot||activeRoot);
      const normal=bones.map(bone=>({bone,key:normalizeBoneKey(bone.name)}));
      return captureBoneSpecs.map(spec=>{
        const found=normal.find(item=>spec.aliases.some(alias=>item.key.endsWith(alias)||item.key===alias));
        return found?{...spec,bone:found.bone}:null;
      }).filter(Boolean);
    }
    function poseSegmentAngle(landmarks,from,to){
      const a=landmarks[from],b=landmarks[to];
      if(!a||!b||(a.visibility??1)<.35||(b.visibility??1)<.35)return null;
      return Math.atan2(-(b.y-a.y),b.x-a.x);
    }
    function calibrateCameraPose(){
      if(!cameraCapture.lastLandmarks){toast("Wait until the camera detects your full-body pose.");return;}
      if(!uploadedModel||!collectBones(targetModelRoot||activeRoot).length){toast("Import a rigged character before calibrating motion.");return;}
      const targets=getCaptureTargets();
      if(!targets.length){toast("No supported Mixamo-style arm or leg bones were found on this rig.");return;}
      cameraCapture.targets=targets;
      cameraCapture.calibration=targets.map(target=>({
        ...target,baseAngle:poseSegmentAngle(cameraCapture.lastLandmarks,target.from,target.to),
        baseQuaternion:target.bone.quaternion.clone()
      })).filter(item=>item.baseAngle!==null);
      updateCaptureReadouts();
      setCaptureStatus("Pose calibrated",cameraCapture.calibration.length+" rig controls mapped. Move naturally in front of the camera, then record.","POSE TRACKED");
      toast("Motion capture calibrated: "+cameraCapture.calibration.length+" bones mapped.");
    }
    function applyCameraPose(landmarks,timestamp){
      cameraCapture.lastLandmarks=landmarks;
      if(!cameraCapture.calibration?.length)return;
      const rotations=[];
      cameraCapture.calibration.forEach(item=>{
        const angle=poseSegmentAngle(landmarks,item.from,item.to);
        if(angle===null)return;
        const delta=Math.atan2(Math.sin(angle-item.baseAngle),Math.cos(angle-item.baseAngle));
        const correction=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),delta);
        item.bone.quaternion.copy(item.baseQuaternion).multiply(correction);
        rotations.push({name:item.bone.name,quaternion:item.bone.quaternion.toArray()});
      });
      if(cameraCapture.recording&&timestamp-cameraCapture.lastSampleAt>=33){
        cameraCapture.lastSampleAt=timestamp;
        cameraCapture.frames.push({time:(timestamp-cameraCapture.startedAt)/1000,rotations});
        updateCaptureReadouts();
      }
    }
    function drawCapturePose(landmarks){
      const canvas=$("#captureOverlay"),video=$("#captureVideo");
      if(!canvas||!video||!video.videoWidth)return;
      if(canvas.width!==video.videoWidth||canvas.height!==video.videoHeight){
        canvas.width=video.videoWidth;canvas.height=video.videoHeight;
      }
      const ctx=canvas.getContext("2d");
      ctx.clearRect(0,0,canvas.width,canvas.height);
      const links=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28]];
      ctx.save();ctx.translate(canvas.width,0);ctx.scale(-1,1);
      ctx.lineWidth=Math.max(2,canvas.width*.003);
      ctx.strokeStyle="rgba(239,174,94,.92)";
      links.forEach(([a,b])=>{
        if(!landmarks[a]||!landmarks[b])return;
        ctx.beginPath();
        ctx.moveTo(landmarks[a].x*canvas.width,landmarks[a].y*canvas.height);
        ctx.lineTo(landmarks[b].x*canvas.width,landmarks[b].y*canvas.height);
        ctx.stroke();
      });
      ctx.fillStyle="#fff0d8";
      [11,12,13,14,15,16,23,24,25,26,27,28].forEach(i=>{
        const point=landmarks[i];if(!point)return;
        ctx.beginPath();ctx.arc(point.x*canvas.width,point.y*canvas.height,Math.max(3,canvas.width*.006),0,Math.PI*2);ctx.fill();
      });
      ctx.restore();
    }
    async function startCameraCapture(){
      if(!uploadedModel||!collectBones(targetModelRoot||activeRoot).length){
        toast("First import your rigged target character in the Character panel.");return;
      }
      if(!navigator.mediaDevices?.getUserMedia){
        toast("Camera access requires HTTPS or localhost and a browser with camera support.");return;
      }
      try{
        if(!cameraCapture.stream){
          cameraCapture.stream=await navigator.mediaDevices.getUserMedia({
            audio:false,video:{facingMode:"user",width:{ideal:1280},height:{ideal:720}}
          });
          const video=$("#captureVideo");
          video.srcObject=cameraCapture.stream;
          await video.play();
        }
        $("#captureCameraPip").hidden=false;
        setCaptureStatus("Loading body tracker","Preparing pose tracking. The first model load needs an internet connection.","CAMERA ON");
        if(!cameraCapture.landmarker){
          const vision=await import("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/vision_bundle.mjs");
          const fileset=await vision.FilesetResolver.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm");
          const options={
            baseOptions:{modelAssetPath:"https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task"},
            runningMode:"VIDEO",numPoses:1
          };
          cameraCapture.landmarker=await vision.PoseLandmarker.createFromOptions(fileset,options);
        }
        if(!cameraCapture.raf){
          const tick=()=>{
            if(!cameraCapture.stream)return;
            const video=$("#captureVideo");
            if(video&&video.readyState>=2&&cameraCapture.landmarker){
              try{
                const now=performance.now();
                if(video.currentTime!==cameraCapture.lastVideoTime&&now-cameraCapture.lastDetectionAt>=42){
                  cameraCapture.lastVideoTime=video.currentTime;
                  cameraCapture.lastDetectionAt=now;
                  const result=cameraCapture.landmarker.detectForVideo(video,now);
                  const landmarks=result.landmarks?.[0];
                  if(landmarks){
                    drawCapturePose(landmarks);applyCameraPose(landmarks,now);setCapturePoseStatus(true);
                  }else{
                    const canvas=$("#captureOverlay");
                    if(canvas)canvas.getContext("2d").clearRect(0,0,canvas.width,canvas.height);
                    setCapturePoseStatus(false);
                  }
                }
              }catch(error){console.warn("Pose tracking frame failed",error);}
            }
            cameraCapture.raf=requestAnimationFrame(tick);
          };
          cameraCapture.raf=requestAnimationFrame(tick);
        }
        setCaptureStatus("Camera and pose tracker ready","Stand far enough back to keep your full body visible, then calibrate your neutral pose.","CAMERA ON");
        toast("Camera motion capture is ready.");
      }catch(error){
        console.error("Camera capture could not start",error);
        if(cameraCapture.raf)cancelAnimationFrame(cameraCapture.raf);
        cameraCapture.raf=0;
        if(cameraCapture.stream)cameraCapture.stream.getTracks().forEach(track=>track.stop());
        cameraCapture.stream=null;
        const video=$("#captureVideo");if(video)video.srcObject=null;
        if($("#captureCameraPip"))$("#captureCameraPip").hidden=true;
        setCaptureStatus("Camera setup failed",
          error.name==="NotAllowedError"?"Allow camera permission in your browser, then try again.":"Check camera access and internet connection, then retry.",
          "CAMERA ERROR");
        toast("Could not start camera capture. Check browser permission and connection.");
      }
    }
    function setCapturePoseStatus(detected){
      if($("#capturePoseState")){
        $("#capturePoseState").textContent=cameraCapture.recording?(detected?"RECORDING · TRACKED":"RECORDING · SEARCHING"):(detected?"POSE TRACKED":"SEARCHING FOR BODY");
        $("#capturePoseState").classList.toggle("pose-detected",detected);
      }
      if($("#captureStatusTitle")&&!cameraCapture.recording&&detected){
        $("#captureStatusTitle").textContent=cameraCapture.calibration?"Body tracking active":"Body detected · calibrate pose";
      }
    }
    function beginCameraRecording(){
      if(!cameraCapture.stream||!cameraCapture.landmarker){
        toast("Enable the camera and wait for pose tracking first.");return;
      }
      if(!cameraCapture.calibration?.length){
        calibrateCameraPose();
        if(!cameraCapture.calibration?.length)return;
      }
      cameraCapture.frames=[];
      cameraCapture.recording=true;
      cameraCapture.startedAt=performance.now();
      cameraCapture.lastSampleAt=0;
      setCaptureStatus("Recording body motion","Move through the action smoothly. Select Finish capture to create an animation clip.","RECORDING");
      $("#captureCameraPip")?.classList.add("is-recording");
      toast("Motion recording started.");
    }
    function finishCameraRecording(){
      cameraCapture.recording=false;
      $("#captureCameraPip")?.classList.remove("is-recording");
      if(cameraCapture.frames.length<2){
        setCaptureStatus("Capture too short","Record longer while your body is visible, then finish again.","CAMERA ON");
        toast("Not enough motion frames to create a clip.");return;
      }
      const names=cameraCapture.calibration?.map(item=>item.bone.name)||[];
      const times=cameraCapture.frames.map(frame=>frame.time);
      const tracks=names.map(name=>{
        const values=[];
        cameraCapture.frames.forEach(frame=>{
          const found=frame.rotations.find(rotation=>rotation.name===name);
          if(found)values.push(...found.quaternion);
          else{
            const baseline=cameraCapture.calibration.find(item=>item.bone.name===name);
            values.push(...(baseline?.baseQuaternion.toArray()||[0,0,0,1]));
          }
        });
        return values.length===times.length*4
          ?new THREE.QuaternionKeyframeTrack(name+".quaternion",times,values):null;
      }).filter(Boolean);
      if(!tracks.length){toast("No bone animation tracks were recorded.");return;}
      const clip=new THREE.AnimationClip("Camera Capture "+new Date().toLocaleTimeString(),-1,tracks);
      importedClips.push(clip);
      if(!activeMixer)activeMixer=new THREE.AnimationMixer(targetModelRoot||activeRoot);
      renderImportedClipControls();
      const selector=$("#importedClipSelect");
      if(selector)selector.value=String(importedClips.length-1);
      if($("#importedClipsPanel"))$("#importedClipsPanel").hidden=false;
      activeMixer.stopAllAction();
      activeAnimationClip=clip;
      const action=activeMixer.clipAction(clip);
      action.reset();action.enabled=true;action.setLoop(THREE.LoopRepeat,Infinity);action.play();
      isPlaying=true;activeAction="camera-capture";$("#playButton").textContent="Ⅱ";
      $("#activeMotionLabel").textContent="CAMERA CAPTURE / "+clip.name.toUpperCase();
      $("#trackClipLabel").textContent=clip.name;
      cameraCapture.calibration.forEach(item=>item.bone.quaternion.copy(item.baseQuaternion));
      cameraCapture.calibration=null;
      setCaptureStatus("Animation clip created",clip.name+" · "+tracks.length+" bone tracks · "+cameraCapture.frames.length+" samples.","POSE TRACKED");
      updateCaptureReadouts();
      toast("Camera motion created as an editable animation clip.");
    }
    function stopCameraCapture(){
      cameraCapture.recording=false;
      if(cameraCapture.raf)cancelAnimationFrame(cameraCapture.raf);
      cameraCapture.raf=0;
      if(cameraCapture.stream){
        cameraCapture.stream.getTracks().forEach(track=>track.stop());
        cameraCapture.stream=null;
      }
      const video=$("#captureVideo");
      if(video)video.srcObject=null;
      if($("#captureCameraPip"))$("#captureCameraPip").hidden=true;
      cameraCapture.lastLandmarks=null;
      cameraCapture.calibration=null;
      cameraCapture.frames=[];
      if($("#captureOverlay"))$("#captureOverlay").getContext("2d").clearRect(0,0,$("#captureOverlay").width,$("#captureOverlay").height);
      $("#captureCameraPip")?.classList.remove("is-recording");
      updateCaptureReadouts();
      setCaptureStatus("Camera stopped","Enable the camera when you are ready for another capture.","CAMERA OFF");
    }
    function runModeAction(action){
      switch(action){
        case "start-camera":startCameraCapture();break;
        case "stop-camera":stopCameraCapture();break;
        case "calibrate-camera":calibrateCameraPose();break;
        case "record-camera":beginCameraRecording();break;
        case "finish-camera":finishCameraRecording();break;
        case "add-current":addToSequence(activeAction);renderWorkspacePanels();break;
        case "play-sequence":playSequenceNow();break;
        case "clear-sequence":sequence=[];sequencePlaying=false;sequenceIndex=-1;timelineTime=0;renderSequence();renderWorkspacePanels();toast("Sequence cleared.");break;
        case "stop-playback":$("#stopButton").click();break;
        case "play-source":playTransferSourceClip();break;
        case "stop-source":stopTransferSourceClip();break;
        case "analyze-transfer":renderTransferMappings();toast("Bone mapping analyzed.");break;
        case "auto-map":transferMappings=[];renderTransferMappings();toast("Automatic bone mapping refreshed.");break;
        case "apply-transfer":applyAnimationTransfer();break;
        case "copy-bone-animation":copyBoneAnimationTrack();break;
        case "detach-transform":transformControls.detach();toast("Transform gizmo detached.");break;
        case "select-root":selectedRigNode=activeRoot;transformControls.attach(activeRoot);renderRigSidebar();break;
        case "reset-transform":
          if(selectedRigNode){selectedRigNode.position.set(0,0,0);selectedRigNode.rotation.set(0,0,0);selectedRigNode.scale.set(1,1,1);toast("Selected transform reset.");}break;
        case "copy-pose":{
          const source=selectedRigNode,targetName=$("#poseCopyTarget")?.value;let target=null;
          if(targetModelRoot)targetModelRoot.traverse(node=>{if(node.isBone&&node.name===targetName)target=node;});
          if(!source||!target){toast("Select a source node and target bone first.");break;}
          target.position.copy(source.position);target.quaternion.copy(source.quaternion);target.scale.copy(source.scale);toast("Pose transform copied to "+target.name+".");break;
        }
        case "face-neutral":case "face-reset":setFacePreset("neutral");break;
        case "face-happy":case "face-smile":setFacePreset("happy");break;
        case "face-angry":setFacePreset("angry");break;
        case "face-surprised":setFacePreset("surprised");break;
        case "face-blink":setFacePreset("blink");break;
        case "attach-prop":attachProp();break;
        case "remove-prop":removeProp();break;
        case "reset-prop-transform":["propOffsetX","propOffsetY","propOffsetZ","propRotateX","propRotateY","propRotateZ"].forEach(id=>{if($("#"+id))$("#"+id).value="0";});updateAttachedPropTransform();toast("Prop transform reset.");break;
        case "vfx-burst":
          particles.visible=true;particles.material.opacity=.95;particles.scale.setScalar(2.3);
          setTimeout(()=>{particles.scale.setScalar(Number($("#vfxScale")?.value||1));particles.material.opacity=Number($("#vfxIntensity")?.value||.43);},850);
          toast("Particle burst preview.");break;
        case "vfx-reset":
          particles.visible=true;particles.material.opacity=.43;particles.scale.setScalar(1);cyanLight.intensity=8;violetLight.intensity=5;
          if($("#vfxParticles"))$("#vfxParticles").checked=true;if($("#vfxGlow"))$("#vfxGlow").checked=true;toast("Effects reset.");break;
        case "save-camera-a":case "save-camera-b":{
          const key=action.endsWith("a")?"A":"B";
          cameraBookmarks[key]={position:camera.position.clone(),quaternion:camera.quaternion.clone(),target:controls.target.clone(),fov:camera.fov};
          toast("Camera view "+key+" saved.");renderWorkspacePanels();break;
        }
        case "load-camera-a":case "load-camera-b":{
          const key=action.endsWith("a")?"A":"B",view=cameraBookmarks[key];
          if(!view){toast("Camera view "+key+" is empty.");break;}
          camera.position.copy(view.position);camera.quaternion.copy(view.quaternion);controls.target.copy(view.target);camera.fov=view.fov;camera.updateProjectionMatrix();controls.update();toast("Camera view "+key+" recalled.");break;
        }
        case "focus-character":controls.target.set(0,1.2,0);controls.update();setCameraView("perspective");break;
        case "reset-camera":setCameraView("perspective");camera.fov=39;camera.updateProjectionMatrix();if($("#cameraFov"))$("#cameraFov").value="39";break;
        case "play-secondary":playSecondaryAnimation();break;
        case "stop-secondary":stopSecondaryAnimation();break;
        case "remove-secondary":removeSecondaryModel();toast("Second character removed.");break;
        case "swap-actors":
          if(!secondaryRoot){toast("Load a second character first.");break;}
          const oldX=activeRoot.position.x;activeRoot.position.x=secondaryRoot.position.x;secondaryRoot.position.x=oldX;toast("Actor positions swapped.");break;
        case "export-glb":exportGLB();break;
        case "export-png":capturePNG();break;
        case "export-video":$("#recordButton").click();break;
        case "export-json":saveProjectJSON();break;
      }
    }
    modeSidebar.addEventListener("click",event=>{
      const editorButton=event.target.closest("#playImportedFromEditor,#stopImportedFromEditor");
      if(editorButton){
        if(editorButton.id==="playImportedFromEditor")playSelectedImportedClip();
        else{
          if(activeMixer)activeMixer.stopAllAction();
          isPlaying=false;$("#playButton").textContent="▶";toast("Character animation stopped.");
        }
      }
      const action=event.target.closest("[data-mode-action]");if(action)runModeAction(action.dataset.modeAction);
      const cameraButton=event.target.closest("[data-camera]");
      if(cameraButton){setCameraView(cameraButton.dataset.camera);return;}
      const rigButton=event.target.closest("[data-rig-node]");
      if(rigButton){
        let found=null;activeRoot.traverse(node=>{if(!found&&node.name===rigButton.dataset.rigNode)found=node;});
        if(found){selectedRigNode=found;selectedSceneObject=found;transformControls.attach(found);renderRigSidebar();}
        if($("#selectedNodeName"))$("#selectedNodeName").textContent=found?.name||"";
        if($("#selectedNodeType"))$("#selectedNodeType").textContent=found?.isBone?"BONE":"SCENE NODE";
        if($("#selectedNodeChildren"))$("#selectedNodeChildren").textContent=found?.children?.length||0;
      }
    });
    propertyHost.addEventListener("click",event=>{
      const action=event.target.closest("[data-mode-action]");if(action)runModeAction(action.dataset.modeAction);
      const tab=event.target.closest("[data-property-tab]");
      if(tab){
        $$("[data-property-tab]",propertyHost).forEach(item=>item.classList.toggle("active",item===tab));
        const sections=$$(".property-section",propertyHost);
        sections.forEach((section,index)=>{
          if(tab.dataset.propertyTab==="character")section.hidden=index>1&&index!==3;
          if(tab.dataset.propertyTab==="motion")section.hidden=index<2||index===3;
          if(tab.dataset.propertyTab==="scene")section.hidden=index<1||index===2;
        });
      }
    });
    propertyHost.addEventListener("input",event=>{
      if(event.target.id==="speedSliderProperty"){
        const value=Number(event.target.value);speed=value;
        $("#speedSlider").value=String(value);$("#speedValue").textContent=value.toFixed(2)+"×";
        const propertySpeedLabel=$("#speedValueProperty");if(propertySpeedLabel)propertySpeedLabel.textContent=value.toFixed(2)+"×";if(activeMixer&&activeAnimationClip)activeMixer.clipAction(activeAnimationClip).setEffectiveTimeScale(value);
      }
      if(event.target.id==="blendSlider"){
        const label=event.target.parentElement.querySelector("b");
        if(label)label.textContent=Number(event.target.value).toFixed(2)+"s";
      }
    });
    propertyHost.addEventListener("change",event=>{
      if(["posX","posY","posZ"].includes(event.target.id)&&activeRoot){
        const axis={posX:"x",posY:"y",posZ:"z"}[event.target.id];
        activeRoot.position[axis]=Number(event.target.value)||0;
      }
    });
    modeSidebar.addEventListener("input",event=>{
      if(event.target.id==="boneSearch")renderRigSidebar();
      if(event.target.id==="motionSpeed"){
        speed=Number(event.target.value);
        $("#speedSlider").value=String(speed);
        $("#speedValue").textContent=speed.toFixed(2)+"×";
        if(activeMixer&&activeAnimationClip)activeMixer.clipAction(activeAnimationClip).setEffectiveTimeScale(speed);
        if($("#motionSpeedLabel"))$("#motionSpeedLabel").textContent=speed.toFixed(2)+"×";
      }
      if(event.target.id==="segmentDuration"){segmentDuration=Number(event.target.value);$("#segmentDurationValue").textContent=segmentDuration.toFixed(1)+"s";const stats=modeSidebar.querySelectorAll(".mode-stat strong");if(stats[1])stats[1].textContent=(sequence.length*segmentDuration).toFixed(1)+"s";updateTimeUI();}
      if(event.target.id==="propScale"){$("#propScaleValue").textContent=Number(event.target.value).toFixed(2)+"×";if(attachedPropRoot)updateAttachedPropTransform();}
      if(["propOffsetX","propOffsetY","propOffsetZ","propRotateX","propRotateY","propRotateZ"].includes(event.target.id))updateAttachedPropTransform();
      if(event.target.id==="vfxIntensity"){particles.material.opacity=Number(event.target.value);$("#vfxIntensityValue").textContent=Number(event.target.value).toFixed(2);}
      if(event.target.id==="vfxScale"){$("#vfxScaleValue").textContent=Number(event.target.value).toFixed(2)+"×";particles.scale.setScalar(Number(event.target.value));}
      if(event.target.id==="secondarySpeed"){const value=Number(event.target.value);if(secondaryMixer)secondaryMixer.timeScale=value;$("#secondarySpeedValue").textContent=value.toFixed(2)+"×";}
      if(event.target.id==="cameraFov"){camera.fov=Number(event.target.value);camera.updateProjectionMatrix();$("#cameraFovValue").textContent=camera.fov+"°";$("#cameraFovReadout").textContent=camera.fov+"°";}
      if(event.target.matches("[data-morph-index]")){
        const item=findMorphTargets().find(entry=>entry.index===Number(event.target.dataset.morphIndex)&&entry.name===event.target.dataset.morphName);
        if(item){item.node.morphTargetInfluences[item.index]=Number(event.target.value);event.target.nextElementSibling.textContent=Number(event.target.value).toFixed(2);}
      }
    });
    modeSidebar.addEventListener("change",event=>{
      if(event.target.id==="editorClipSelect"){
        const clip=importedClips[Number(event.target.value||0)];
        if(clip){
          $("#trackClipLabel").textContent=clip.name;
          if($("#importedClipSelect"))$("#importedClipSelect").value=event.target.value;
        }
      }
      if(event.target.id==="transferSourceInput")loadTransferSource(event.target.files?.[0]);
      if(event.target.id==="propInput")loadProp(event.target.files?.[0]);
      if(event.target.id==="secondModelInput")loadSecondaryModel(event.target.files?.[0]);
      if(event.target.id==="vfxParticles")particles.visible=event.target.checked;
      if(event.target.id==="vfxGlow"){cyanLight.intensity=event.target.checked?8:0;violetLight.intensity=event.target.checked?5:0;}
    });
    propertyHost.addEventListener("change",event=>{
      if(event.target.id==="motionLoop"){loopEnabled=event.target.checked;$("#loopToggle").checked=loopEnabled;}
      if(event.target.matches("[data-map-source]")){
        const match=transferMappings.find(item=>item.sourceName===event.target.dataset.mapSource);
        if(match)match.targetName=event.target.value;
      }
    });
    propertyHost.addEventListener("input",event=>{
      if(event.target.id==="motionSpeed"){
        speed=Number(event.target.value);$("#motionSpeedLabel").textContent=speed.toFixed(2)+"×";
        const mainSpeedSlider=$("#speedSlider"),propertySpeedSlider=$("#speedSliderProperty");
        const mainSpeedLabel=$("#speedValue"),propertySpeedLabel=$("#speedValueProperty");
        if(mainSpeedSlider)mainSpeedSlider.value=String(speed);
        if(propertySpeedSlider)propertySpeedSlider.value=String(speed);
        if(mainSpeedLabel)mainSpeedLabel.textContent=speed.toFixed(2)+"×";
        if(propertySpeedLabel)propertySpeedLabel.textContent=speed.toFixed(2)+"×";
        if(activeMixer&&activeAnimationClip)activeMixer.clipAction(activeAnimationClip).setEffectiveTimeScale(speed);
      }
    });
    $$(".workspace-tab").forEach(button=>button.addEventListener("click",()=>switchWorkspace(button.dataset.workspace)));
    switchWorkspace("live");

    const menuOptions={
      file:[["Import character","import"],["Restore demo character","restore"],["Save project setup","save"],["Export PNG","png"]],
      edit:[["Clear sequence","clear"],["Reset character transform","reset"]],
      view:[["Perspective","perspective"],["Front","front"],["Side","side"],["Toggle grid","grid"],["Toggle effects","effects"],["Toggle wireframe","wire"]],
      animation:[["Camera Capture","live"],["Animate Character","motion"],["Retarget Motion","transfer"],["Play animation sequence","play"]],
      help:[["Keyboard shortcuts","shortcuts"],["Rig / transfer help","righelp"]]
    };
    const menuPopover=$("#menuPopover");
    function openTopMenu(name,anchor){
      menuPopover.innerHTML=(menuOptions[name]||[]).map(item=>'<button type="button" data-menu-action="'+item[1]+'">'+safeText(item[0])+'<span>↵</span></button>').join("");
      menuPopover.hidden=false;
      $$(".main-menu [data-menu-trigger]").forEach(button=>button.setAttribute("aria-expanded",String(button===anchor)));
    }
    $(".main-menu").addEventListener("click",event=>{
      const button=event.target.closest("[data-menu-trigger]");if(!button)return;
      if(!menuPopover.hidden&&button.getAttribute("aria-expanded")==="true"){menuPopover.hidden=true;button.setAttribute("aria-expanded","false");return;}
      openTopMenu(button.dataset.menuTrigger,button);
    });
    menuPopover.addEventListener("click",event=>{
      const button=event.target.closest("[data-menu-action]");if(!button)return;
      menuPopover.hidden=true;
      switch(button.dataset.menuAction){
        case "import":$("#modelInput").click();break;
        case "restore":restoreSampleRig();break;
        case "save":saveProjectJSON();break;
        case "png":capturePNG();break;
        case "clear":$("#clearSequence").click();break;
        case "reset":if(activeRoot){activeRoot.position.set(0,0,0);activeRoot.rotation.set(0,0,0);activeRoot.scale.set(1,1,1);}toast("Character transform reset.");break;
        case "perspective":case "front":case "side":case "top":setCameraView(button.dataset.menuAction);break;
        case "grid":$("#gridToggle").click();break;
        case "effects":$("#fxToggle").click();break;
        case "wire":$("#wireToggle").click();break;
        case "live":case "motion":case "transfer":switchWorkspace(button.dataset.menuAction);break;
        case "play":playSequenceNow();break;
        case "shortcuts":toast("WASD move · Space jump · R run · F fight · I idle");break;
        case "righelp":toast("Upload a rigged GLB/FBX, inspect its bones, then use Retarget & Transfer.");break;
      }
    });
    document.addEventListener("click",event=>{
      if(!event.target.closest(".topbar")){menuPopover.hidden=true;$$(".main-menu [data-menu-trigger]").forEach(button=>button.setAttribute("aria-expanded","false"));}
    });
    $("#leftPanelMenu").addEventListener("click",()=>toast("Choose a workspace from the tabs above the editor."));
    $("#inspectorMenu").addEventListener("click",()=>{
      const panel=$(".right-panel");panel.classList.toggle("inspector-collapsed");
      $("#inspectorMenu").textContent=panel.classList.contains("inspector-collapsed")?"＋":"⋯";
      toast(panel.classList.contains("inspector-collapsed")?"Inspector collapsed":"Inspector restored");
    });
    $$(".main-menu [data-menu-trigger]").forEach(button=>button.setAttribute("aria-expanded","false"));
    $$("#viewportFrame [data-transform]").forEach(button=>button.addEventListener("click",()=>{
      if(!activeRoot){toast("Import a character before using transform tools.");return;}
      const mode=button.dataset.transform;
      $$("#viewportFrame [data-transform]").forEach(item=>item.classList.toggle("selected",item===button));
      if(mode==="select"){transformControls.detach();selectedSceneObject=null;}
      else{transformControls.attach(selectedSceneObject||activeRoot);transformControls.setMode(mode);}
      toast(mode==="select"?"Select tool active":mode.charAt(0).toUpperCase()+mode.slice(1)+" gizmo active");
    }));
    // Legacy transform inputs were removed from the focused workflow inspector.


    // UI: model package / folder import and drag-and-drop.
    $("#modelInput").addEventListener("change", event => {
      handleModelPackage(event.target.files);
      event.target.value = "";
    });
    $("#chooseModelFolder").addEventListener("click", () => $("#modelFolderInput").click());
    $("#modelFolderInput").addEventListener("change", event => {
      handleModelPackage(event.target.files);
      event.target.value = "";
    });
    $("#loadPackageModel").addEventListener("click", () => {
      const file = pendingModelCandidates[Number($("#packageModelSelect").value || 0)];
      if (!file) { toast("Choose a valid FBX / GLB / glTF model first."); return; }
      loadUserModel(file, pendingModelFiles);
    });
    $("#importPackageAnimations").addEventListener("click", importPackageAnimations);
    const dropzone = $("#dropzone");
    ["dragenter", "dragover"].forEach(type => dropzone.addEventListener(type, event => {
      event.preventDefault();
      dropzone.classList.add("dragover");
      $("#viewportDropHint").hidden = false;
    }));
    ["dragleave", "drop"].forEach(type => dropzone.addEventListener(type, event => {
      event.preventDefault();
      dropzone.classList.remove("dragover");
      $("#viewportDropHint").hidden = true;
    }));
    $("#viewportFrame").addEventListener("dragover", event => { event.preventDefault(); $("#viewportDropHint").hidden = false; });
    $("#viewportFrame").addEventListener("dragleave", event => { if (!event.relatedTarget || !$("#viewportFrame").contains(event.relatedTarget)) $("#viewportDropHint").hidden = true; });
    $("#viewportFrame").addEventListener("drop", event => {
      event.preventDefault();
      $("#viewportDropHint").hidden = true;
      const files = event.dataTransfer && event.dataTransfer.files;
      if (files && files.length) handleModelPackage(files);
    });
    dropzone.addEventListener("drop", event => {
      const files = event.dataTransfer && event.dataTransfer.files;
      if (files && files.length) handleModelPackage(files);
    });

    // Motion selection, filters and action-sequence builder
    $("#actionGrid").addEventListener("click", event => {
      const addButton = event.target.closest("[data-add-action]");
      if (addButton) {
        event.stopPropagation();
        addToSequence(addButton.dataset.addAction);
        return;
      }
      const card = event.target.closest("[data-action]");
      if (card) {
        sequencePlaying = false;
        sequenceIndex = -1;
        setAction(card.dataset.action);
      }
    });
    $$("[data-motion-filter]").forEach(button => button.addEventListener("click", () => {
      motionFilter = button.dataset.motionFilter;
      $$("[data-motion-filter]").forEach(tab => tab.classList.toggle("active", tab === button));
      $$("[data-action]").forEach(card => { card.hidden = motionFilter !== "all" && card.dataset.category !== motionFilter; });
    }));
    $("#clearSequence").addEventListener("click", () => {
      sequence = [];
      sequencePlaying = false;
      sequenceIndex = -1;
      timelineTime = 0;
      renderSequence();
      if (activeWorkspace === "motion") renderWorkspacePanels();
      toast("Sequence cleared.");
    });
    $("#playSequence").addEventListener("click", () => {
      if (!sequence.length) return;
      sequencePlaying = true;
      sequenceIndex = -1;
      timelineTime = 0;
      actionTime = 0;
      isPlaying = true;
      const first = sequence[0];
      sequenceIndex = 0;
      setAction(first);
      $("#playButton").textContent = "Ⅱ";
      toast("Playing your action sequence.");
    });

    // Skeleton inspection and X-Ray controls.
    $("#boneScanToggle").addEventListener("click",()=>{
      const panel=$("#boneScanPanel");
      panel.hidden=!panel.hidden;
      if(!panel.hidden){renderBoneScan();$("#boneScanSearch").focus();}
      $("#boneScanToggle").classList.toggle("active",!panel.hidden);
      $("#boneScanToggle").setAttribute("aria-expanded",String(!panel.hidden));
    });
    $("#boneScanClose").addEventListener("click",()=>{
      $("#boneScanPanel").hidden=true;
      $("#boneScanToggle").classList.remove("active");
      $("#boneScanToggle").setAttribute("aria-expanded","false");
    });
    $("#boneScanSearch").addEventListener("input",renderBoneScan);
    $("#boneScanList").addEventListener("click",event=>{
      const row=event.target.closest("[data-bone-index]");
      if(!row)return;
      const bone=collectBones(targetModelRoot||activeRoot)[Number(row.dataset.boneIndex)];
      if(!bone)return;
      selectedRigNode=bone;
      selectedSceneObject=bone;
      renderBoneScan();
      $("#boneScanSelected").textContent=bone.name||"Bone";
      $("#boneScanParent").textContent=bone.parent?.name||"Scene root";
      $("#boneScanChildren").textContent=String(bone.children.filter(child=>child.isBone).length);
      updateSkeletonOverlay();
    });
    $("#xrayToggle").addEventListener("click",()=>setCharacterXRay(!xrayEnabled));
    updateBoneFeatureReadout();

    // Embedded clip selector for models whose clip names don't match preset actions.
    $("#playImportedClipButton").addEventListener("click",playSelectedImportedClip);
    $("#exportAnimatedCharacterButton").addEventListener("click",exportGLB);
    $("#stopImportedClipButton").addEventListener("click",()=>{
      if(activeMixer)activeMixer.stopAllAction();
      isPlaying=false;$("#playButton").textContent="▶";toast("Imported clip stopped.");
    });
    $("#importedClipSelect").addEventListener("change",event=>{
      const clip=importedClips[Number(event.target.value||0)];
      if($("#editorClipSelect"))$("#editorClipSelect").value=event.target.value;
      if(clip)$("#trackClipLabel").textContent=clip.name;
    });

    // Playback and timeline
    $("#playButton").addEventListener("click", () => {
      isPlaying = !isPlaying;
      $("#playButton").textContent = isPlaying ? "Ⅱ" : "▶";
      if (isPlaying && activeMixer && activeAnimationClip) {
        const action = activeMixer.clipAction(activeAnimationClip);
        action.enabled=true;
        action.setEffectiveWeight(1);
        action.setEffectiveTimeScale(speed);
        if (!action.isRunning()) action.reset().play();
        activeMixer.update(0.001);
      }
    });
    $("#stopButton").addEventListener("click", () => {
      isPlaying = false;
      sequencePlaying = false;
      timelineTime = 0;
      actionTime = 0;
      $("#playButton").textContent = "▶";
      if (activeMixer) activeMixer.stopAllAction();
      if (!uploadedModel) updateSamplePose(0);
      updateTimeUI();
    });
    $("#restartButton").addEventListener("click", () => {
      timelineTime = 0;
      actionTime = 0;
      isPlaying = true;
      if (activeMixer && activeAnimationClip) {
        activeMixer.stopAllAction();
        const action=activeMixer.clipAction(activeAnimationClip);
        action.reset();action.setLoop(loopEnabled?THREE.LoopRepeat:THREE.LoopOnce,loopEnabled?Infinity:1);
        action.clampWhenFinished=!loopEnabled;action.timeScale=speed;action.play();
      }
      $("#playButton").textContent = "Ⅱ";
    });
    $("#timelineScrubber").addEventListener("input", event => {
      timelineTime = Number(event.target.value) || 0;
      actionTime = timelineTime;
      isPlaying = false;
      $("#playButton").textContent = "▶";
      if (activeMixer) activeMixer.setTime(actionTime);
      else if (!uploadedModel) updateSamplePose(0);
      updateTimeUI();
    });
    $("#loopToggle").addEventListener("change", event => {
      loopEnabled = event.target.checked;
      if (activeMixer && activeAnimationClip) {
        activeMixer.stopAllAction();
        const action=activeMixer.clipAction(activeAnimationClip);
        action.reset();action.setLoop(loopEnabled?THREE.LoopRepeat:THREE.LoopOnce,loopEnabled?Infinity:1);
        action.clampWhenFinished=!loopEnabled;action.timeScale=speed;action.play();
      }
    });
    const syncSpeed = value => {
      speed = Number(value);
      const mainSlider = $("#speedSlider");
      const propertySlider = $("#speedSliderProperty");
      const mainLabel = $("#speedValue");
      const propertyLabel = $("#speedValueProperty");
      if (mainSlider) mainSlider.value = String(speed);
      if (propertySlider) propertySlider.value = String(speed);
      if (mainLabel) mainLabel.textContent = speed.toFixed(2) + "×";
      if (propertyLabel) propertyLabel.textContent = speed.toFixed(2) + "×";
      if (activeMixer&&activeAnimationClip) activeMixer.clipAction(activeAnimationClip).setEffectiveTimeScale(speed);
    };
    $("#speedSlider").addEventListener("input", event => syncSpeed(event.target.value));
    $("#zoomIn").addEventListener("click", () => {
      timelineZoom = Math.min(3, timelineZoom + 0.25);
      $("#timelineTrack").style.flex = "0 0 " + (100 * timelineZoom) + "%";
      $("#timelineTrack").parentElement.style.overflowX = "auto";
      toast("Timeline zoom " + timelineZoom.toFixed(2) + "×");
    });
    $("#zoomOut").addEventListener("click", () => {
      timelineZoom = Math.max(0.5, timelineZoom - 0.25);
      $("#timelineTrack").style.flex = "0 0 " + (100 * timelineZoom) + "%";
      $("#timelineTrack").parentElement.style.overflowX = timelineZoom > 1 ? "auto" : "hidden";
      toast("Timeline zoom " + timelineZoom.toFixed(2) + "×");
    });

    // Viewport tools, sky presets and live scene lighting controls

    const sceneSettingsPanel = $("#sceneSettingsPanel");
    const sceneSettingsToggle = $("#sceneSettingsToggle");
    const defaultSceneLighting = { environment: 1.8, key: 3.25, exposure: 1.08 };
    const skyPresets = {
      studio:{background:0x24262a,fog:0x24262a,sky:0xd6d9df,ground:0x44464b,key:0xfff3e4},
      daylight:{background:0x8eb8d8,fog:0x8eb8d8,sky:0xd9edff,ground:0x596b78,key:0xffffff},
      sunset:{background:0xb87959,fog:0xb87959,sky:0xffd2a1,ground:0x514047,key:0xffc17f},
      night:{background:0x101a32,fog:0x101a32,sky:0x8799c7,ground:0x252d48,key:0xb8c9ff}
    };
    const setSceneSky = presetName => {
      const preset = skyPresets[presetName] || skyPresets.studio;
      scene.background.setHex(preset.background);
      if(scene.fog) scene.fog.color.setHex(preset.fog);
      hemisphereLight.color.setHex(preset.sky);
      hemisphereLight.groundColor.setHex(preset.ground);
      keyLight.color.setHex(preset.key);
      ground.material.color.setHex(preset.ground);
      const selector=$("#skyPreset");
      if(selector) selector.value=skyPresets[presetName]?presetName:"studio";
    };
    if(sceneSettingsPanel && sceneSettingsToggle){
      sceneSettingsToggle.addEventListener("click",()=>{
        const open=sceneSettingsPanel.hidden;
        sceneSettingsPanel.hidden=!open;
        sceneSettingsToggle.classList.toggle("active",open);
        sceneSettingsToggle.setAttribute("aria-expanded",String(open));
      });
      $("#sceneSettingsClose")?.addEventListener("click",()=>{
        sceneSettingsPanel.hidden=true;
        sceneSettingsToggle.classList.remove("active");
        sceneSettingsToggle.setAttribute("aria-expanded","false");
      });
      $("#skyPreset")?.addEventListener("change",event=>setSceneSky(event.target.value));
      $("#environmentLight")?.addEventListener("input",event=>{
        const value=Number(event.target.value),out=$("#environmentLightValue");
        if(out)out.textContent=value.toFixed(1);
        hemisphereLight.intensity=value;
      });
      $("#keyLightPower")?.addEventListener("input",event=>{
        const value=Number(event.target.value),out=$("#keyLightPowerValue");
        if(out)out.textContent=value.toFixed(1);
        keyLight.intensity=value;
      });
      $("#sceneExposure")?.addEventListener("input",event=>{
        const value=Number(event.target.value),out=$("#sceneExposureValue");
        if(out)out.textContent=value.toFixed(2);
        renderer.toneMappingExposure=value;
      });
      $("#resetSceneSettings")?.addEventListener("click",()=>{
        const environment=$("#environmentLight"),key=$("#keyLightPower"),exposure=$("#sceneExposure");
        if(environment)environment.value=String(defaultSceneLighting.environment);
        if(key)key.value=String(defaultSceneLighting.key);
        if(exposure)exposure.value=String(defaultSceneLighting.exposure);
        const e=$("#environmentLightValue"),k=$("#keyLightPowerValue"),x=$("#sceneExposureValue");
        if(e)e.textContent=defaultSceneLighting.environment.toFixed(1);
        if(k)k.textContent=defaultSceneLighting.key.toFixed(1);
        if(x)x.textContent=defaultSceneLighting.exposure.toFixed(2);
        hemisphereLight.intensity=defaultSceneLighting.environment;
        keyLight.intensity=defaultSceneLighting.key;
        renderer.toneMappingExposure=defaultSceneLighting.exposure;
        setSceneSky("studio");
        toast("Scene lighting reset to studio defaults.");
      });
    }
    $$("[data-camera]").forEach(button=>button.addEventListener("click",()=>setCameraView(button.dataset.camera)));
    $("#gridToggle").addEventListener("click", () => {
      grid.visible = !grid.visible;
      groundRing.visible = grid.visible;
      $("#gridToggle").classList.toggle("active", grid.visible);
      $("#gridToggle").setAttribute("aria-pressed", String(grid.visible));
    });
    $("#fxToggle").addEventListener("click", () => {
      sceneVisibleFX = !sceneVisibleFX;
      particles.visible = sceneVisibleFX;
      cyanLight.intensity = sceneVisibleFX ? 8 : 0;
      violetLight.intensity = sceneVisibleFX ? 5 : 0;
      $("#fxToggle").classList.toggle("active", sceneVisibleFX);
      $("#fxToggle").setAttribute("aria-pressed", String(sceneVisibleFX));
    });
    $("#wireToggle").addEventListener("click", toggleWireframe);

    // Transform gizmo controls are driven directly from the viewport toolbar.

    // Inspector tabs
    $$("[data-property-tab]").forEach(button => button.addEventListener("click", () => {
      $$("[data-property-tab]").forEach(tab => tab.classList.toggle("active", tab === button));
      const sections = $$("#propertyContent .property-section");
      sections.forEach((section, index) => {
        if (button.dataset.propertyTab === "character") section.hidden = index > 1 && index !== 3;
        if (button.dataset.propertyTab === "motion") section.hidden = index < 2 || index === 3;
        if (button.dataset.propertyTab === "scene") section.hidden = index < 1 || index === 2;
      });
    }));

    // Keyboard shortcuts for the live preview mannequin
    window.addEventListener("keydown", event => {
      if (event.target && ["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName)) return;
      const key = event.key.toLowerCase();
      if (["w", "a", "s", "d"].includes(key)) {
        pressedKeys.add(key);
        event.preventDefault();
      }
      if (event.code === "Space") {
        event.preventDefault();
        sequencePlaying = false;
        setAction("jump");
      }
      if (key === "f") setAction("fight");
      if (key === "r") setAction("run");
      if (key === "i") setAction("idle");
    });
    window.addEventListener("keyup", event => pressedKeys.delete(event.key.toLowerCase()));
    window.addEventListener("blur", () => pressedKeys.clear());

    // Save the current setup as a small JSON file (model binary is not embedded).
    $("#saveSetup").addEventListener("click", () => {
      const setup = {
        application: "Animato Studio",
        version: "Example workspace",
        activeAction,
        playbackSpeed: speed,
        loop: loopEnabled,
        sequence: sequence.slice(),
        importedModel: uploadedModel ? $("#modelName").textContent : null,
        importedAnimationClips: importedClips.map(clip=>clip.name),
        note: "This setup stores animation controls and sequence metadata. Re-select the original model file when reopening."
      };
      downloadBlob(new Blob([JSON.stringify(setup, null, 2)], { type: "application/json" }), "animato-workspace.json");
      toast("Workspace setup saved. Re-select your model file when reopening.");
    });

    // Record the actual viewport canvas as WebM where MediaRecorder is supported.
    $("#recordButton").addEventListener("click", () => {
      const button = $("#recordButton");
      if (currentRecording && currentRecording.state !== "inactive") {
        currentRecording.stop();
        button.classList.remove("is-recording");
        button.innerHTML = '<span class="record-dot"></span> Record';
        return;
      }
      if (!renderer.domElement.captureStream || !window.MediaRecorder) {
        toast("Viewport recording is not supported by this browser.");
        return;
      }
      try {
        const stream = renderer.domElement.captureStream(30);
        const mime = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"].find(type => MediaRecorder.isTypeSupported(type));
        currentRecording = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
        const chunks = [];
        currentRecording.ondataavailable = event => { if (event.data && event.data.size) chunks.push(event.data); };
        currentRecording.onerror = () => toast("Recording stopped because the browser reported an error.");
        currentRecording.onstop = () => {
          stream.getTracks().forEach(track => track.stop());
          if (chunks.length) downloadBlob(new Blob(chunks, { type: currentRecording.mimeType || "video/webm" }), "animato-viewport-preview.webm");
          toast("Viewport recording exported as WebM.");
        };
        currentRecording.start(250);
        button.classList.add("is-recording");
        button.innerHTML = '<span class="record-dot"></span> Stop';
        toast("Recording the 3D viewport.");
      } catch (error) {
        console.error(error);
        toast("Could not start recording in this browser.");
      }
    });

    // Keep the canvas responsive and avoid running stale drag state.
    window.addEventListener("beforeunload", () => {
      if (currentRecording && currentRecording.state !== "inactive") currentRecording.stop();
      if (cameraCapture.raf) cancelAnimationFrame(cameraCapture.raf);
      if (cameraCapture.stream) cameraCapture.stream.getTracks().forEach(track => track.stop());
      resizeObserver.disconnect();
      window.removeEventListener("resize", resize);
    });
    $("#modelInput").addEventListener("click", () => { $("#modelInput").value = ""; });
    $("#removeModelButton").addEventListener("click", () => {
      if(uploadedModel)$("#modelInput").click();
      else removeActiveCharacter();
    });
    $("#clearModelButton")?.addEventListener("click", removeActiveCharacter);
    $("#viewportImportButton").addEventListener("click", () => $("#modelInput").click());
    syncCharacterImportUI();
    syncMotionLibraryAvailability();
    updateBoneFeatureReadout();
    activeAction = "";
    isPlaying = false;
    restoreSampleRig();
    renderSequence();
    updateTimeUI();
    const restoreSavedProject = () => restoreSavedModelPackage();
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(restoreSavedProject,{timeout:1600});
    } else {
      setTimeout(restoreSavedProject,700);
    }
    animatoBootStage = "ready";
  } catch (error) {
    console.error("Animato startup failed at: " + animatoBootStage, error);
    let webgl2 = false;
    let webgl1 = false;
    try {
      const probe = document.createElement("canvas");
      webgl2 = !!probe.getContext("webgl2");
      webgl1 = !!(probe.getContext("webgl") || probe.getContext("experimental-webgl"));
    } catch {}
    const detail = "Stage: " + animatoBootStage + " | " + (error?.name || "Error") + ": " + (error?.message || String(error)) +
      " | WebGL2: " + (webgl2 ? "available" : "unavailable") + " | WebGL1: " + (webgl1 ? "available" : "unavailable");
    const canvasAlreadyMounted = !!viewport?.querySelector("canvas");
    if (loading && canvasAlreadyMounted) {
      loading.classList.add("done");
      console.error("Animato editor setup warning; keeping the live 3D viewport visible.", detail);
    } else if (loading) {
      loading.classList.add("done");
      loading.replaceChildren();
      const heading = document.createElement("strong");
      heading.textContent = "3D preview could not start";
      const message = document.createElement("small");
      message.textContent = detail;
      message.style.maxWidth = "min(760px, 90%)";
      message.style.textAlign = "center";
      message.style.lineHeight = "1.6";
      loading.append(heading, message);
      loading.classList.remove("done");
    }
    toast((canvasAlreadyMounted ? "Viewport is running; editor setup warning: " : "3D startup failed. ") + (error?.message || "Check browser graphics support."));
  }
})();
