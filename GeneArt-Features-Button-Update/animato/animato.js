const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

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

(async function bootAnimato() {
  const loading = $("#viewportLoading");
  const viewport = $("#viewport");
  try {
    const THREE = await import("three");
    const { OrbitControls } = await import("three/addons/controls/OrbitControls.js");
    const { GLTFLoader } = await import("three/addons/loaders/GLTFLoader.js");
    const { FBXLoader } = await import("three/addons/loaders/FBXLoader.js");
    const { TransformControls } = await import("three/addons/controls/TransformControls.js");
    const { GLTFExporter } = await import("three/addons/exporters/GLTFExporter.js");

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x24262a);
    scene.fog = new THREE.Fog(0x24262a, 10, 23);

    const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 100);
    camera.position.set(4.1, 3.15, 6.1);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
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
    scene.add(transformControls.getHelper());
    transformControls.addEventListener("dragging-changed", event => { controls.enabled = !event.value; });
    let selectedSceneObject = null;

    scene.add(new THREE.HemisphereLight(0xd6d9df, 0x44464b, 1.8));
    const keyLight = new THREE.DirectionalLight(0xfff3e4, 3.25);
    keyLight.position.set(4, 7, 4);
    keyLight.castShadow = true;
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
    let activeRoot = sampleRig.root;
    let uploadedModel = false;
    let activeMixer = null;
    let activeAnimationClip = null;
    let importedClips = [];
    let targetModelRoot = null;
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
    const clock = new THREE.Clock();
    const pressedKeys = new Set();

    scene.add(activeRoot);

    function resize() {
      const width = Math.max(1, viewport.clientWidth);
      const height = Math.max(1, viewport.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    }
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(viewport);

    function setCameraView(view) {
      const target = new THREE.Vector3(0, 1.22, 0);
      const distance = Math.max(5.6, camera.position.distanceTo(controls.target));
      const positions = {
        perspective: [4.1, 3.15, 6.1],
        front: [0, 1.8, distance],
        side: [distance, 1.8, 0],
        top: [0, distance, 0.001]
      };
      const position = positions[view] || positions.perspective;
      camera.position.set(position[0], position[1], position[2]);
      controls.target.copy(target);
      controls.update();
      $$("[data-camera]").forEach(button => button.classList.toggle("active", button.dataset.camera === view));
    }

    function setActionButtons(name) {
      $$("[data-action]").forEach(button => button.classList.toggle("active", button.dataset.action === name));
      const readable = name.charAt(0).toUpperCase() + name.slice(1);
      $("#activeMotionLabel").textContent = name.toUpperCase() + (["idle","walk","run","sprint","sneak","dance","crouch","sit"].includes(name) ? " / LOOP" : " / ACTION");
      $("#trackClipLabel").textContent = readable;
    }

    function getClipForAction(name) {
      const patterns = {
        idle: /idle|stand|rest|breath/i, walk: /walk|stroll/i, run: /run|sprint|jog/i,
        jump: /jump|leap/i, fight: /punch|attack|fight|combat|hit/i, dodge: /dodge|roll|evade/i,
        wave: /wave|hello|greet/i, dance: /dance|groove/i,
        sprint: /sprint|fast run/i, crouch: /crouch|duck/i, sneak: /sneak|stealth/i,
        kick: /kick/i, stumble: /stumble|hit reaction|fall/i, salute: /salute/i,
        clap: /clap|applause/i, celebrate: /celebrate|victory/i, bow: /bow/i, sit: /sit|rest seated/i
      };
      return importedClips.find(clip => patterns[name] && patterns[name].test(clip.name)) || null;
    }

    function playImportedClip(name) {
      if (!activeMixer) return false;
      const clip = getClipForAction(name);
      if (!clip) {
        activeMixer.stopAllAction();activeAnimationClip=null;
        viewportToast("No matching " + name + " clip in this model. Choose an imported clip below the motion library.");
        $("#workspaceStatus").textContent = "No matching motion clip";
        return false;
      }
      activeMixer.stopAllAction();
      activeAnimationClip = clip;
      const animation = activeMixer.clipAction(clip);
      animation.reset();
      animation.enabled = true;
      animation.setLoop(loopEnabled ? THREE.LoopRepeat : THREE.LoopOnce, loopEnabled ? Infinity : 1);
      animation.clampWhenFinished = !loopEnabled;
      animation.timeScale = speed;
      animation.play();
      $("#workspaceStatus").textContent = "Playing " + clip.name;
      return true;
    }

    function setAction(name, preserveTime) {
      activeAction = name;
      if (!preserveTime) actionTime = 0;
      setActionButtons(name);
      isPlaying = true;
      $("#playButton").textContent = "Ⅱ";
      if (uploadedModel) playImportedClip(name);
      else activeAnimationClip = null;
      const runningLabel = $(".motion-running");
      if (runningLabel) runningLabel.innerHTML = "<i></i> PLAYING";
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
      const duration = sequence.length ? sequence.length * segmentDuration : 10;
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
      panel.hidden=!uploadedModel||!importedClips.length;
      select.innerHTML=importedClips.map((clip,index)=>'<option value="'+index+'">'+String(index+1).padStart(2,"0")+' · '+safeText(clip.name||("Animation "+(index+1)))+'</option>').join("")||'<option value="">No embedded clips</option>';
      if(count)count.textContent=importedClips.length+" CLIPS";
      const activeIndex=importedClips.indexOf(activeAnimationClip);
      if(activeIndex>=0)select.value=String(activeIndex);
    }
    function playSelectedImportedClip(){
      if(!activeMixer||!importedClips.length){toast("This model has no embedded animation clips.");return;}
      const clip=importedClips[Number($("#importedClipSelect")?.value||0)];
      if(!clip){toast("Select an embedded animation clip.");return;}
      activeMixer.stopAllAction();activeAnimationClip=clip;
      const action=activeMixer.clipAction(clip);action.reset();action.enabled=true;
      action.setLoop(loopEnabled?THREE.LoopRepeat:THREE.LoopOnce,loopEnabled?Infinity:1);
      action.clampWhenFinished=!loopEnabled;action.timeScale=speed;action.play();
      activeAction="imported";isPlaying=true;sequencePlaying=false;timelineTime=0;actionTime=0;
      $("#activeMotionLabel").textContent="CLIP / "+clip.name.toUpperCase();
      $("#trackClipLabel").textContent=clip.name;
      $("#playButton").textContent="Ⅱ";$("#workspaceStatus").textContent="Playing imported clip";
      updateTimeUI();toast("Playing imported clip: "+clip.name+".");
    }
    function setImportedModelInfo(file, clips, hasSkeleton) {
      $("#modelName").textContent = file.name;
      $("#propertyModelName").textContent = file.name;
      $("#modelState").textContent = clips.length ? "Rig + " + clips.length + " animation clip(s)" : "Model loaded · no embedded clips";
      $("#propertyModelType").textContent = "Imported 3D model";
      $("#skeletonValue").textContent = hasSkeleton ? "RIG DETECTED" : "NO RIG FOUND";
      $("#skeletonValue").className = hasSkeleton ? "good-value" : "";
      $("#clipCount").textContent = clips.length + " CLIPS";
      $("#fileFormat").textContent = file.name.toLowerCase().endsWith(".fbx") ? "FBX" : "GLB";
      $("#modelReady").style.color = "#6cd5ad";
      $("#workspaceStatus").textContent = clips.length ? "Model ready · " + clips.length + " clips" : "Model ready · no motion clips";
    }

    function clearCurrentModel() {
      if (activeRoot) scene.remove(activeRoot);
      transformControls.detach();
      targetModelRoot = null;
      selectedRigNode = null;
      if (activeMixer) {
        activeMixer.stopAllAction();
        activeMixer = null;
      }
      activeAnimationClip = null;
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
      root.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          if (child.material) {
            const materials = Array.isArray(child.material) ? child.material : [child.material];
            materials.forEach(material => { if (material.map) material.map.colorSpace = THREE.SRGBColorSpace; });
          }
        }
      });
      const box = new THREE.Box3().setFromObject(root);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);
      if (!size.y || !Number.isFinite(size.y)) throw new Error("The selected model has no readable 3D geometry.");
      const wrapper = new THREE.Group();
      wrapper.name = "Imported Character";
      wrapper.add(root);
      wrapper.scale.setScalar(Math.min(3.2, Math.max(0.2, 2.75 / size.y)));
      wrapper.updateMatrixWorld(true);
      const scaledBox = new THREE.Box3().setFromObject(wrapper);
      const scaledCenter = new THREE.Vector3();
      scaledBox.getCenter(scaledCenter);
      wrapper.position.x -= scaledCenter.x;
      wrapper.position.z -= scaledCenter.z;
      wrapper.position.y -= scaledBox.min.y;
      return wrapper;
    }

    function assetPathKey(value) {
      let path = String(value || "").replace(/\\/g, "/").split(/[?#]/)[0];
      try { path = decodeURIComponent(path); } catch {}
      return path.replace(/^(\.\/)+/, "").replace(/^\/+/, "").toLowerCase();
    }

    function createModelAssetBundle(files, mainFile) {
      const exact = new Map();
      const basename = new Map();
      const urls = [];
      const urlByFile = new Map();
      for (const file of files) {
        const url = URL.createObjectURL(file);
        urls.push(url);
        urlByFile.set(file, url);
        const relative = assetPathKey(file.webkitRelativePath || file.name);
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
      return { manager, modelUrl: urlByFile.get(mainFile), urls };
    }

    function formatBytes(bytes) {
      if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
      const units = ["B", "KB", "MB", "GB"];
      const index = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
      return (bytes / Math.pow(1024, index)).toFixed(index ? 1 : 0) + " " + units[index];
    }

    function handleModelPackage(fileList) {
      const files = Array.from(fileList || []).filter(file => file && file.name && file.size >= 0);
      if (!files.length) return;
      pendingModelFiles = files;
      pendingModelCandidates = files.filter(file => /\.(glb|gltf|fbx)$/i.test(file.name));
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
          : "No supported character model found. Choose a .fbx, .glb or .gltf file, optionally with its texture and .bin files.";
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

    function loadUserModel(file, packageFiles = [file]) {
      if (!file) return;
      const extension = file.name.split(".").pop().toLowerCase();
      if (!["glb", "gltf", "fbx"].includes(extension)) {
        toast("Choose an FBX, GLB or glTF character model.");
        return;
      }
      const companionFiles = Array.from(packageFiles || [file]);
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
      loading.classList.remove("done");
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
          loaded.traverse(child => { if (child.isSkinnedMesh || child.skeleton) hasSkeleton = true; });
          const wrapper = normalizeImportedRoot(loaded);
          activeRoot = wrapper;
          scene.add(wrapper);
          uploadedModel = true;
          importedClips = clips || [];
          targetModelRoot = loaded;
          activeMixer = new THREE.AnimationMixer(loaded);
          renderImportedClipControls();
          selectedSceneObject = wrapper;
          transformControls.detach();
          actionTime = 0;
          timelineTime = 0;
          sequencePlaying = false;
          sequence = [];
          renderSequence();
          setImportedModelInfo(file, importedClips, hasSkeleton);
          setAction("idle");
          if (!importedClips.length) {
            viewportToast("Model loaded. This file has no embedded animation clips. Use Retarget & Transfer or import an animated FBX.");
          } else {
            viewportToast("Character loaded. Choose a matching motion clip or select an embedded clip below the library.");
          }
          const packageLabel = companionFiles.length + " files linked";
          $("#modelState").textContent = (hasSkeleton ? "Rig detected" : "No rig detected") + " · " + packageLabel + " · " + importedClips.length + " clips";
          $("#workspaceStatus").textContent = "Model ready · " + packageLabel + " · " + importedClips.length + " clips";
          refreshPackageAnimationButton();
          setCameraView("perspective");
          $("#modelReady").title = "Imported model ready";
          loading.classList.add("done");
          if (activeWorkspace === "transfer" && transferSourceRoot) setTransferComparison(true);
          if (activeWorkspace !== "live") renderWorkspacePanels();
          toast("Loaded " + file.name + " with " + companionFiles.length + " package file(s).");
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
          : "Could not load this package. Check the model file and matching resources, or re-export from Unreal as FBX / glTF.");
      };
      if (extension === "fbx") {
        new FBXLoader(bundle.manager).load(bundle.modelUrl, root => onSuccess(root, root.animations || []), undefined, onError);
      } else {
        new GLTFLoader(bundle.manager).load(bundle.modelUrl, gltf => onSuccess(gltf.scene, gltf.animations || []), undefined, onError);
      }
    }


    function getPendingPackageAnimationFiles() {
      return activePackageFiles.filter(file => file !== loadedModelFile &&
        /\.(fbx|glb|gltf)$/i.test(file.name) &&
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
          const clips = await new Promise((resolve, reject) => {
            const done = (root, animations) => resolve(animations || []);
            const fail = error => reject(error || new Error("Could not load " + file.name));
            const ext = file.name.split(".").pop().toLowerCase();
            if (ext === "fbx") {
              new FBXLoader(bundle.manager).load(bundle.modelUrl, root => done(root, root.animations || []), undefined, fail);
            } else {
              new GLTFLoader(bundle.manager).load(bundle.modelUrl, gltf => done(gltf.scene, gltf.animations || []), undefined, fail);
            }
          });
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
      $("#clipCount").textContent = importedClips.length + " CLIPS";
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
      $("#modelName").textContent = "Sample Character";
      $("#modelState").textContent = "Built-in preview rig";
      $("#propertyModelName").textContent = "Sample Character";
      $("#propertyModelType").textContent = "Procedural demo rig";
      $("#skeletonValue").textContent = "DEMO RIG";
      $("#skeletonValue").className = "good-value";
      $("#clipCount").textContent = "08 DEMO";
      $("#fileFormat").textContent = "INTERNAL";
      $("#workspaceStatus").textContent = "Sample rig ready";
      setAction("idle");
      setCameraView("perspective");
      if (activeWorkspace === "transfer" && transferSourceRoot) setTransferComparison(true);
      if (activeWorkspace !== "live") renderWorkspacePanels();
    }

    function toggleWireframe() {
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
          const duration = 10;
          if (timelineTime >= duration) {
            if (loopEnabled) timelineTime = timelineTime % duration;
            else {
              timelineTime = duration;
              isPlaying = false;
              $("#playButton").textContent = "▶";
            }
          }
        }
        if (activeMixer) activeMixer.update(delta);
        else if (!uploadedModel) updateSamplePose(delta);
      }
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


    // Blender-style workspace switcher and functional feature panels.
    const modeSidebar = $("#workspaceSidebar");
    const propertyHost = $("#propertyContent");
    const defaultPropertyMarkup = propertyHost.innerHTML;
    const modeNames = {
      live:"Live Animator", motion:"Motion Studio", transfer:"Retarget & Transfer",
      rig:"Rig & Skeleton", face:"Face Studio", objects:"Object Studio",
      vfx:"VFX Studio", camera:"Camera Studio", multi:"Multi-Character", export:"Export Center"
    };
    const safeText = value => String(value ?? "").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
    const collectBones = root => {
      const result=[];
      if(root)root.traverse(node=>{if(node.isBone)result.push(node);});
      return result;
    };
    const collectNamedNodes = root => {
      const result=[];
      if(root)root.traverse(node=>{if(node.name&&(node.isBone||node.isGroup||node.isMesh))result.push(node);});
      return result.slice(0,240);
    };
    const normalizeBoneKey = name => String(name||"").toLowerCase().replace(/mixamorig|armature|skeleton|rig/gi,"").replace(/[^a-z0-9]/g,"");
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
      list.innerHTML=nodes.length?nodes.map(node=>'<button class="mode-list-row '+(node===selectedRigNode?"selected":"")+'" type="button" data-rig-node="'+safeText(node.name)+'"><span>'+safeText(node.name)+'</span><small>'+(node.isBone?"BONE":node.isSkinnedMesh?"SKIN":"NODE")+'</small></button>').join(""):'<div class="mode-empty">'+(uploadedModel?"No matching nodes found.":"Demo preview has no deformable bones. Upload a rigged GLB/FBX to inspect its skeleton.")+'</div>';
      const count=$("#rigNodeCount");if(count)count.textContent=collectBones(targetModelRoot||activeRoot).length+" BONES";
    }
    function renderTransferMappings(){
      const host=$("#transferMapList");if(!host)return;
      if(!transferSourceRoot){host.innerHTML='<div class="mode-empty">Import an animated GLB or FBX in the left panel. Animato will compare source bones with the target character.</div>';return;}
      const sources=collectBones(transferSourceRoot),targets=collectBones(targetModelRoot||activeRoot);
      if(!sources.length||!targets.length){transferMappings=[];host.innerHTML='<div class="mode-empty">Both source and target need bone-based rigs. Source: '+sources.length+' · Target: '+targets.length+'.</div>';return;}
      const previous=new Map(transferMappings.map(mapping=>[mapping.sourceName,mapping.targetName]));
      transferMappings=sources.map(source=>({sourceName:source.name,targetName:(previous.get(source.name) ?? targets.find(target=>normalizeBoneKey(target.name)===normalizeBoneKey(source.name))?.name) || ""}));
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
        live:"Play ready-made actions and control your character in real time.",
        motion:"Compose a performance from clips and tune timing on the timeline.",
        transfer:"Bring in a source animation, map its skeleton and apply motion to a target.",
        rig:"Inspect the hierarchy, select bones and edit transforms or copy animation tracks.",
        face:"Adjust facial morph targets and apply expression presets.",
        objects:"Load props and attach them to character bones.",
        vfx:"Tune viewport particles, accent lighting and preview effects.",
        camera:"Frame the character, tune the lens and save reusable views.",
        multi:"Stage a second character and preview a two-actor scene.",
        export:"Export the character, capture the viewport or save project settings."
      };
      const contextTitle=$("#workspaceContextTitle");
      const contextDescription=$("#workspaceContextDescription");
      const contextStatus=$("#workspaceContextStatus");
      if(contextTitle)contextTitle.textContent=(modeNames[mode]||modeNames.live).toUpperCase();
      if(contextDescription)contextDescription.textContent=descriptions[mode]||descriptions.live;
      if(contextStatus)contextStatus.textContent=uploadedModel?"CHARACTER LOADED":"SAMPLE PREVIEW";
      $("#motion-library").hidden=!["live","motion"].includes(mode);
      $("#sequence-section").hidden=!["live","motion"].includes(mode);
      modeSidebar.hidden=mode==="live";
      if(mode==="live"){
        propertyHost.innerHTML=defaultPropertyMarkup;
        $$("#propertyContent .property-section").forEach(section=>section.hidden=false);
        return;
      }
      const sidebar={
        motion:
          '<div class="workspace-panel-title">CLIP SEQUENCER <small>'+sequence.length+' CLIPS</small></div>'+
          '<div class="mode-stat-grid"><div class="mode-stat"><strong>'+sequence.length+'</strong><span>Sequence clips</span></div><div class="mode-stat"><strong>'+(sequence.length*segmentDuration).toFixed(1)+'s</strong><span>Total duration</span></div></div>'+
          '<div class="mode-actions"><button class="mode-button primary" data-mode-action="add-current">＋ Add current action</button><button class="mode-button" data-mode-action="play-sequence">▶ Play sequence</button><button class="mode-button danger" data-mode-action="clear-sequence">Clear all</button></div>'+
          '<label class="mode-field"><span>Duration per action · <b id="segmentDurationValue">'+segmentDuration.toFixed(1)+'s</b></span><input type="range" id="segmentDuration" min=".5" max="8" step=".1" value="'+segmentDuration+'"></label>'+
          '<p class="mode-note">Choose actions from the Motion Library, add them to the sequence, then play the full performance on the timeline.</p>',
        transfer:
          '<div class="workspace-panel-title">SOURCE ANIMATION <small>GLB / FBX</small></div>'+
          '<label class="dropzone" for="transferSourceInput"><span class="upload-symbol">＋</span><strong>Import animation source</strong><small>Animated GLB or FBX file</small></label>'+
          '<input id="transferSourceInput" type="file" accept=".glb,.fbx" hidden>'+
          '<div class="model-current"><span class="model-file-icon">SRC</span><span class="model-current-copy"><strong id="transferSourceName">'+safeText(transferSourceRoot?"Animation source":"No source selected")+'</strong><small id="transferSourceInfo">'+transferSourceClips.length+' animation clip(s)</small></span></div>'+
          '<label class="mode-field"><span>Source animation clip</span><select id="transferClipSelect">'+transferSourceClips.map((clip,index)=>'<option value="'+index+'">'+safeText(clip.name||("Animation "+(index+1)))+'</option>').join("")+'<option value="" '+(transferSourceClips.length?"hidden":"selected")+'>No clips found</option></select></label>'+
          '<div class="mode-actions"><button class="mode-button" data-mode-action="play-source">▶ Preview source</button><button class="mode-button" data-mode-action="stop-source">■ Stop source</button><button class="mode-button primary" data-mode-action="analyze-transfer">Analyze bone mapping</button></div>'+
          '<p class="mode-note">Target: '+safeText($("#modelName").textContent)+'. Transfer maps compatible bone animation tracks by name. A rigged target model is required.</p>',
        rig:
          '<div class="workspace-panel-title">SKELETON HIERARCHY <small id="rigNodeCount">0 BONES</small></div>'+
          '<label class="mode-field"><span>Find bone / node</span><input id="boneSearch" type="text" placeholder="Search hierarchy…"></label>'+
          '<div class="mode-list" id="boneList"></div>'+
          '<div class="mode-actions"><button class="mode-button" data-mode-action="detach-transform">Detach gizmo</button><button class="mode-button" data-mode-action="reset-transform">Reset selected</button></div>'+
          '<p class="mode-note">Select a node to inspect it. Move, rotate and scale tools are available on the viewport toolbar.</p>',
        face:
          '<div class="workspace-panel-title">FACIAL CONTROLS <small>BLENDSHAPES</small></div>'+
          '<div class="mode-actions"><button class="mode-button" data-mode-action="face-neutral">Neutral</button><button class="mode-button" data-mode-action="face-happy">Happy</button><button class="mode-button" data-mode-action="face-angry">Angry</button><button class="mode-button" data-mode-action="face-surprised">Surprised</button></div>'+
          '<div id="faceMorphList" class="mode-list" style="margin-top:10px"></div>'+
          '<p class="mode-note">Requires facial morph targets / blendshapes. Facial bone rigs need mapped controls.</p>',
        objects:
          '<div class="workspace-panel-title">OBJECT ATTACHMENTS <small>PROPS</small></div>'+
          '<label class="dropzone" for="propInput"><span class="upload-symbol">＋</span><strong>Import prop / weapon</strong><small>GLB or FBX object file</small></label><input id="propInput" type="file" accept=".glb,.fbx" hidden>'+
          '<label class="mode-field"><span>Attach to bone</span><select id="propAnchorSelect">'+(targetBoneOptions()||'<option value="">Character root</option>')+'</select></label>'+
          '<label class="mode-field"><span>Prop size · <b id="propScaleValue">1.00×</b></span><input type="range" id="propScale" min=".1" max="3" step=".05" value="1"></label>'+
          '<div class="mode-transform-grid"><span>LOCAL POSITION</span><label>X<input id="propOffsetX" type="number" step=".01" value="0"></label><label>Y<input id="propOffsetY" type="number" step=".01" value="0"></label><label>Z<input id="propOffsetZ" type="number" step=".01" value="0"></label><span>LOCAL ROTATION · DEG</span><label>X<input id="propRotateX" type="number" step="5" value="0"></label><label>Y<input id="propRotateY" type="number" step="5" value="0"></label><label>Z<input id="propRotateZ" type="number" step="5" value="0"></label></div>'+
          '<div class="mode-actions"><button class="mode-button" data-mode-action="reset-prop-transform">Reset prop offset</button></div>'+
          '<div class="mode-actions"><button class="mode-button primary" data-mode-action="attach-prop">Attach prop</button><button class="mode-button danger" data-mode-action="remove-prop">Remove prop</button></div>'+
          '<p class="mode-note" id="propStatus">Import a prop, choose a character bone, and attach it.</p>',
        vfx:
          '<div class="workspace-panel-title">LIVE EFFECTS <small>VIEWPORT PREVIEW</small></div>'+
          '<label class="mode-field"><span><input type="checkbox" id="vfxParticles" checked> Particle field</span></label>'+
          '<label class="mode-field"><span><input type="checkbox" id="vfxGlow" checked> Accent lighting</span></label>'+
          '<label class="mode-field"><span>Particle intensity · <b id="vfxIntensityValue">0.43</b></span><input type="range" id="vfxIntensity" min="0" max="1" step=".01" value=".43"></label>'+
          '<label class="mode-field"><span>Particle scale · <b id="vfxScaleValue">1.00×</b></span><input type="range" id="vfxScale" min=".25" max="3" step=".05" value="1"></label>'+
          '<div class="mode-actions"><button class="mode-button primary" data-mode-action="vfx-burst">✧ Preview burst</button><button class="mode-button" data-mode-action="vfx-reset">Reset effects</button></div>'+
          '<p class="mode-note">Controls change the live viewport particles and accent lights.</p>',
        camera:
          '<div class="workspace-panel-title">VIEW & CAMERA <small>SHOT CONTROLS</small></div>'+
          '<div class="mode-actions"><button class="mode-button" data-camera="perspective">Perspective</button><button class="mode-button" data-camera="front">Front</button><button class="mode-button" data-camera="side">Side</button><button class="mode-button" data-camera="top">Top</button></div>'+
          '<label class="mode-field"><span>Field of view · <b id="cameraFovValue">'+camera.fov+'°</b></span><input type="range" id="cameraFov" min="20" max="90" step="1" value="'+camera.fov+'"></label>'+
          '<div class="mode-actions"><button class="mode-button primary" data-mode-action="save-camera-a">Save View A</button><button class="mode-button" data-mode-action="load-camera-a">Recall A</button><button class="mode-button" data-mode-action="save-camera-b">Save View B</button><button class="mode-button" data-mode-action="load-camera-b">Recall B</button></div>'+
          '<p class="mode-note">Orbit with the mouse, scroll to zoom, and save two framing bookmarks.</p>',
        multi:
          '<div class="workspace-panel-title">SECOND CHARACTER <small>DUAL ACTOR VIEW</small></div>'+
          '<label class="dropzone" for="secondModelInput"><span class="upload-symbol">＋</span><strong>Import second character</strong><small>GLB or FBX model</small></label><input id="secondModelInput" type="file" accept=".glb,.fbx" hidden>'+
          '<label class="mode-field"><span>Actor B animation</span><select id="secondaryClipSelect">'+secondaryClips.map((clip,index)=>'<option value="'+index+'">'+safeText(clip.name||("Animation "+(index+1)))+'</option>').join("")+'<option value="" '+(secondaryClips.length?"hidden":"selected")+'>No embedded clips</option></select></label>'+
          '<label class="mode-field"><span>Playback speed · <b id="secondarySpeedValue">1.00×</b></span><input type="range" id="secondarySpeed" min=".25" max="2" step=".05" value="1" '+(secondaryClips.length?"":"disabled")+'></label>'+
          '<div class="mode-actions"><button class="mode-button primary" data-mode-action="play-secondary" '+(secondaryClips.length?"":"disabled")+'>▶ Play Actor B</button><button class="mode-button" data-mode-action="stop-secondary" '+(secondaryClips.length?"":"disabled")+'>■ Stop</button></div>'+
          '<div class="mode-actions"><button class="mode-button danger" data-mode-action="remove-secondary">Remove Actor B</button><button class="mode-button" data-mode-action="swap-actors">Swap positions</button></div>'+
          '<p class="mode-note">'+(secondaryRoot?"Actor B is loaded · "+secondaryClips.length+" animation clip(s).":"Load a second character to stage two actors. The selected embedded clip can be played independently.")+'</p>',
        export:
          '<div class="workspace-panel-title">OUTPUT TOOLS <small>LOCAL EXPORT</small></div>'+
          '<div class="mode-actions"><button class="mode-button primary" data-mode-action="export-glb">Export character GLB</button><button class="mode-button" data-mode-action="export-png">Capture PNG</button><button class="mode-button" data-mode-action="export-video">Record WebM</button><button class="mode-button" data-mode-action="export-json">Save project setup</button></div>'+
          '<p class="mode-note">GLB packages the selected character and available clips. PNG/WebM capture the viewport. JSON stores project settings; reselect source files when reopening.</p>'
      };
      modeSidebar.innerHTML=sidebar[mode]||"";
      const inspector={
        motion:
          '<div class="mode-inspector-content"><section class="property-section"><div class="property-section-title"><span>01</span><strong>SEQUENCE OVERVIEW</strong></div><div class="property-row"><span>Current action</span><b>'+safeText(activeAction.toUpperCase())+'</b></div><div class="property-row"><span>Sequence clips</span><b>'+sequence.length+'</b></div><div class="property-row"><span>Total duration</span><b>'+(sequence.length*segmentDuration).toFixed(1)+'s</b></div></section><section class="property-section"><div class="property-section-title"><span>02</span><strong>PLAYBACK</strong></div><label class="mode-field"><span>Speed · <b id="motionSpeedLabel">'+speed.toFixed(2)+'×</b></span><input id="motionSpeed" type="range" min=".25" max="2" step=".05" value="'+speed+'"></label><label class="mode-field"><span><input id="motionLoop" type="checkbox" '+(loopEnabled?"checked":"")+'> Loop sequence</span></label><div class="mode-actions"><button class="mode-button primary" data-mode-action="play-sequence">▶ Play sequence</button><button class="mode-button" data-mode-action="stop-playback">■ Stop</button></div></section></div>',
        transfer:
          '<div class="mode-inspector-content"><section class="property-section"><div class="property-section-title"><span>01</span><strong>BONE MAPPING</strong><small id="transferMatchCount">0 MATCHED</small></div><div id="transferMapList"></div><div class="mode-actions"><button class="mode-button" data-mode-action="auto-map">Auto map</button><button class="mode-button primary" data-mode-action="apply-transfer">Apply animation transfer</button></div></section><section class="property-section"><div class="property-section-title"><span>02</span><strong>TRANSFER STATUS</strong></div><div class="property-row"><span>Source rig bones</span><b>'+(transferSourceRoot?collectBones(transferSourceRoot).length:0)+'</b></div><div class="property-row"><span>Target rig bones</span><b>'+collectBones(targetModelRoot||activeRoot).length+'</b></div><p class="mode-note">Bone tracks are copied to mapped target bones by name. Complex proportions and rig constraints may need cleanup.</p></section></div>',
        rig:
          '<div class="mode-inspector-content"><section class="property-section"><div class="property-section-title"><span>01</span><strong>SELECTED NODE</strong></div><div class="property-row"><span>Name</span><b id="selectedNodeName">'+safeText(selectedRigNode?.name||"None")+'</b></div><div class="property-row"><span>Type</span><b id="selectedNodeType">'+(selectedRigNode?.isBone?"BONE":"SCENE NODE")+'</b></div><div class="property-row"><span>Children</span><b id="selectedNodeChildren">'+(selectedRigNode?.children?.length||0)+'</b></div><div class="mode-actions"><button class="mode-button" data-mode-action="select-root">Select character root</button><button class="mode-button" data-mode-action="detach-transform">Detach gizmo</button></div></section><section class="property-section"><div class="property-section-title"><span>02</span><strong>POSE COPY</strong></div><label class="mode-field"><span>Copy selected transform to</span><select id="poseCopyTarget">'+(targetBoneOptions()||'<option value="">No bones found</option>')+'</select></label><div class="mode-actions"><button class="mode-button primary" data-mode-action="copy-pose">Copy pose transform</button></div><p class="mode-note">Copies current local position, rotation and scale.</p></section><section class="property-section"><div class="property-section-title"><span>03</span><strong>BONE ANIMATION COPY</strong></div><label class="mode-field"><span>Animation clip</span><select id="boneAnimClip">'+importedClips.map((clip,index)=>'<option value="'+index+'">'+safeText(clip.name||("Animation "+(index+1)))+'</option>').join("")+'</select></label><label class="mode-field"><span>Copy from bone</span><select id="boneAnimSource">'+(targetBoneOptions()||'<option value="">No bones found</option>')+'</select></label><label class="mode-field"><span>Paste onto bone</span><select id="boneAnimTarget">'+(targetBoneOptions()||'<option value="">No bones found</option>')+'</select></label><div class="mode-actions"><button class="mode-button primary" data-mode-action="copy-bone-animation">Copy animation track</button></div><p class="mode-note">Copies position, rotation and scale keyframes from one bone track to another within the selected animation clip. Requires embedded animation clips.</p></section></div>',
        face:
          '<div class="mode-inspector-content"><section class="property-section"><div class="property-section-title"><span>01</span><strong>FACE RIG STATUS</strong></div><div class="property-row"><span>Morph targets</span><b>'+findMorphTargets().length+'</b></div><div class="mode-actions"><button class="mode-button" data-mode-action="face-blink">Blink</button><button class="mode-button" data-mode-action="face-smile">Smile</button><button class="mode-button" data-mode-action="face-reset">Reset</button></div><p class="mode-note">'+(findMorphTargets().length?"Morph targets detected. Adjust the sliders in the left panel.":"No morph targets detected. Import a blendshape-enabled character for facial controls.")+'</p></section></div>',
        objects:
          '<div class="mode-inspector-content"><section class="property-section"><div class="property-section-title"><span>01</span><strong>ATTACHMENT STATUS</strong></div><div class="property-row"><span>Prop</span><b id="attachedPropName">'+(attachedPropRoot?"LOADED":"NONE")+'</b></div><div class="property-row"><span>Anchor</span><b id="attachedPropAnchorName">'+safeText(attachedPropAnchor||"—")+'</b></div><div class="mode-actions"><button class="mode-button primary" data-mode-action="attach-prop">Attach / Reattach</button><button class="mode-button danger" data-mode-action="remove-prop">Detach object</button></div></section></div>',
        vfx:
          '<div class="mode-inspector-content"><section class="property-section"><div class="property-section-title"><span>01</span><strong>SCENE EFFECTS</strong></div><div class="property-row"><span>Particles</span><b id="vfxParticleState">ON</b></div><div class="property-row"><span>Accent lights</span><b id="vfxGlowState">ON</b></div><div class="mode-actions"><button class="mode-button primary" data-mode-action="vfx-burst">Preview effect burst</button></div><p class="mode-note">Viewport preview effects are included in screen and WebM captures.</p></section></div>',
        camera:
          '<div class="mode-inspector-content"><section class="property-section"><div class="property-section-title"><span>01</span><strong>CAMERA DATA</strong></div><div class="property-row"><span>Field of view</span><b id="cameraFovReadout">'+camera.fov+'°</b></div><div class="property-row"><span>Bookmark A</span><b>'+(cameraBookmarks.A?"SAVED":"EMPTY")+'</b></div><div class="property-row"><span>Bookmark B</span><b>'+(cameraBookmarks.B?"SAVED":"EMPTY")+'</b></div><div class="mode-actions"><button class="mode-button primary" data-mode-action="focus-character">Focus character</button><button class="mode-button" data-mode-action="reset-camera">Reset camera</button></div></section></div>',
        multi:
          '<div class="mode-inspector-content"><section class="property-section"><div class="property-section-title"><span>01</span><strong>ACTORS IN SCENE</strong></div><div class="property-row"><span>Primary</span><b>'+(uploadedModel?"IMPORTED":"DEMO")+'</b></div><div class="property-row"><span>Secondary</span><b>'+(secondaryRoot?"LOADED":"EMPTY")+'</b></div><p class="mode-note">The second character is staged beside the primary character and can play its embedded animation clip.</p></section></div>',
        export:
          '<div class="mode-inspector-content"><section class="property-section"><div class="property-section-title"><span>01</span><strong>EXPORT CONTENT</strong></div><div class="property-row"><span>Character</span><b>'+safeText($("#modelName").textContent)+'</b></div><div class="property-row"><span>Embedded clips</span><b>'+importedClips.length+'</b></div><div class="property-row"><span>Sequence actions</span><b>'+sequence.length+'</b></div></section><section class="property-section"><div class="property-section-title"><span>02</span><strong>OUTPUT</strong></div><div class="property-row"><span>Model</span><b>GLB</b></div><div class="property-row"><span>Image</span><b>PNG</b></div><div class="property-row"><span>Video</span><b>WEBM</b></div><div class="property-row"><span>Setup</span><b>JSON</b></div></section></div>'
      };
      propertyHost.innerHTML=inspector[mode]||defaultPropertyMarkup;
      if(mode==="rig")renderRigSidebar();
      if(mode==="transfer")renderTransferMappings();
      if(mode==="face")renderFaceControls();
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
      const ext=file.name.split(".").pop().toLowerCase();
      if(!["glb","fbx"].includes(ext)){toast("Choose an animated GLB or FBX file.");return;}
      if(transferSourceRoot)scene.remove(transferSourceRoot);
      if(transferSourceMixer)transferSourceMixer.stopAllAction();
      transferSourceMixer=null;transferSourceRoot=null;transferSourceClips=[];transferMappings=[];
      if(transferSourceURL)URL.revokeObjectURL(transferSourceURL);
      transferSourceURL=URL.createObjectURL(file);transferSourceFileName=file.name;
      $("#workspaceStatus").textContent="Loading source animation…";
      const done=(root,clips)=>{
        transferSourceClips=clips||[];
        transferSourceRoot=normalizeImportedRoot(root);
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
      const fail=error=>{console.error(error);if(transferSourceURL)URL.revokeObjectURL(transferSourceURL);transferSourceURL=null;$("#workspaceStatus").textContent="Source import failed";toast("Could not read the source file. Check that it is a valid GLB or FBX.");};
      if(ext==="fbx")new FBXLoader().load(transferSourceURL,root=>done(root,root.animations||[]),undefined,fail);
      else new GLTFLoader().load(transferSourceURL,gltf=>done(gltf.scene,gltf.animations||[]),undefined,fail);
    }
    function copyBoneAnimationTrack(){
      if(!activeMixer||!importedClips.length){toast("This character has no embedded clips. Use Retarget & Transfer to import animation.");return;}
      const sourceName=$("#boneAnimSource")?.value,targetName=$("#boneAnimTarget")?.value;
      if(!sourceName||!targetName){toast("Choose both source and target bones.");return;}
      if(sourceName===targetName){toast("Choose two different bones.");return;}
      const clip=importedClips[Number($("#boneAnimClip")?.value||0)];
      if(!clip){toast("Choose an animation clip.");return;}
      const tracks=clip.tracks.filter(track=>track.name.startsWith(sourceName+".")||track.name.startsWith(sourceName+"[")).map(track=>{
        const copy=track.clone();copy.name=targetName+track.name.slice(sourceName.length);return copy;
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
    function applyAnimationTransfer(){
      if(!transferSourceRoot||!transferSourceClips.length){toast("Upload a source model with animation clips first.");return;}
      if(!uploadedModel||!targetModelRoot||!collectBones(targetModelRoot).length){toast("Import a rigged target character before transferring animation.");return;}
      const clip=transferSourceClips[Number($("#transferClipSelect")?.value||0)];
      if(!clip){toast("Choose a source animation clip.");return;}
      const map=new Map(transferMappings.map(item=>[item.sourceName,item.targetName]));
      const sourceBones=collectBones(transferSourceRoot).slice().sort((a,b)=>b.name.length-a.name.length);
      const tracks=[];
      clip.tracks.forEach(track=>{
        const bone=sourceBones.find(item=>track.name.startsWith(item.name+".")||track.name.startsWith(item.name+"["));
        if(!bone)return;
        const property=track.name.slice(bone.name.length+1).split(/[.[\]]/)[0];
        const targetName=map.get(bone.name);
        if(!targetName||!["position","quaternion","scale"].includes(property))return;
        const copy=track.clone();copy.name=targetName+"."+property;tracks.push(copy);
      });
      if(!tracks.length){toast("No compatible bone tracks matched. Check the bone map and both rig structures.");return;}
      const retargeted=new THREE.AnimationClip(clip.name+" · Retargeted",clip.duration,tracks);
      importedClips.push(retargeted);
      renderImportedClipControls();
      activeMixer.stopAllAction();
      activeAnimationClip=retargeted;
      const action=activeMixer.clipAction(retargeted);action.reset();action.enabled=true;
      action.setLoop(loopEnabled?THREE.LoopRepeat:THREE.LoopOnce,loopEnabled?Infinity:1);
      action.clampWhenFinished=!loopEnabled;action.timeScale=speed;action.play();
      isPlaying=true;sequencePlaying=false;activeAction="transfer";timelineTime=0;
      $("#activeMotionLabel").textContent="RETARGETED / "+clip.name.toUpperCase();
      $("#trackClipLabel").textContent="Retargeted "+clip.name;
      $("#playButton").textContent="Ⅱ";$("#workspaceStatus").textContent="Playing transferred animation";
      toast("Transferred "+tracks.length+" compatible bone tracks.");
    }
    function loadSecondaryModel(file){
      if(!file)return;const ext=file.name.split(".").pop().toLowerCase();
      if(!["glb","fbx"].includes(ext)){toast("Choose a GLB or FBX character.");return;}
      removeSecondaryModel();secondaryURL=URL.createObjectURL(file);
      const done=(root,clips)=>{
        const wrapper=normalizeImportedRoot(root);wrapper.position.x=1.5;
        secondaryRoot=wrapper;scene.add(secondaryRoot);secondaryClips=clips||[];
        secondaryMixer=secondaryClips.length?new THREE.AnimationMixer(root):null;
        if(secondaryMixer&&secondaryClips[0])secondaryMixer.clipAction(secondaryClips[0]).play();
        $("#workspaceStatus").textContent="Two characters in scene";
        if(activeWorkspace==="multi")renderWorkspacePanels();toast("Second character added.");
      };
      const fail=error=>{console.error(error);toast("Could not load the second character.");};
      if(ext==="fbx")new FBXLoader().load(secondaryURL,root=>done(root,root.animations||[]),undefined,fail);
      else new GLTFLoader().load(secondaryURL,gltf=>done(gltf.scene,gltf.animations||[]),undefined,fail);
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
      if(!file)return;const ext=file.name.split(".").pop().toLowerCase();
      if(!["glb","fbx"].includes(ext)){toast("Choose a GLB or FBX prop.");return;}
      if(attachedPropURL)URL.revokeObjectURL(attachedPropURL);attachedPropURL=URL.createObjectURL(file);
      const done=root=>{
        if(attachedPropRoot?.parent)attachedPropRoot.parent.remove(attachedPropRoot);
        attachedPropRoot=root;attachedPropRoot.scale.setScalar(.35);
        $("#propStatus").textContent=file.name+" loaded. Choose an anchor and click Attach.";
        if($("#attachedPropName"))$("#attachedPropName").textContent=file.name;
        toast("Prop loaded.");
      };
      const fail=error=>{console.error(error);toast("Could not load the prop file.");};
      if(ext==="fbx")new FBXLoader().load(attachedPropURL,root=>done(root),undefined,fail);
      else new GLTFLoader().load(attachedPropURL,gltf=>done(gltf.scene),undefined,fail);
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
    function exportGLB(){
      if(!activeRoot){toast("No character to export.");return;}
      const livePosition=activeRoot.position.clone();
      const wasComparisonOffset=activeWorkspace==="transfer"&&transferTargetPositionSnapshot;
      if(wasComparisonOffset)activeRoot.position.copy(transferTargetPositionSnapshot);
      new GLTFExporter().parse(activeRoot,result=>{
        if(wasComparisonOffset)activeRoot.position.copy(livePosition);
        const blob=result instanceof ArrayBuffer?new Blob([result],{type:"model/gltf-binary"}):new Blob([JSON.stringify(result)],{type:"model/gltf+json"});
        downloadBlob(blob,"animato-character.glb");toast("Character GLB export created.");
      },error=>{
        if(wasComparisonOffset)activeRoot.position.copy(livePosition);
        console.error(error);toast("GLB export failed for this model.");
      },{binary:true,animations:importedClips||[]});
    }
    function capturePNG(){
      renderer.domElement.toBlob(blob=>{if(blob){downloadBlob(blob,"animato-viewport.png");toast("Viewport PNG exported.");}else toast("Viewport capture failed.");},"image/png");
    }
    function saveProjectJSON(){
      const project={application:"Animato Studio",version:3,workspace:activeWorkspace,character:$("#modelName").textContent,animationClips:importedClips.map(clip=>clip.name),sourceAnimation:transferSourceFileName||null,secondaryCharacter:secondaryRoot?true:false,propAnchor:attachedPropAnchor,activeAction,playbackSpeed:speed,loop:loopEnabled,segmentDuration,sequence:sequence.slice(),camera:{position:camera.position.toArray(),fov:camera.fov},savedAt:new Date().toISOString(),note:"Project metadata only. Reselect original model, animation source and prop files when reopening."};
      downloadBlob(new Blob([JSON.stringify(project,null,2)],{type:"application/json"}),"animato-project.json");toast("Project setup saved as JSON.");
    }
    function runModeAction(action){
      switch(action){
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
        $("#speedValueProperty").textContent=value.toFixed(2)+"×";if(activeMixer)activeMixer.timeScale=value;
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
        $("#speedSlider").value=String(speed);$("#speedSliderProperty").value=String(speed);
        $("#speedValue").textContent=speed.toFixed(2)+"×";$("#speedValueProperty").textContent=speed.toFixed(2)+"×";
        if(activeMixer)activeMixer.timeScale=speed;
      }
    });
    $$(".workspace-tab").forEach(button=>button.addEventListener("click",()=>switchWorkspace(button.dataset.workspace)));
    switchWorkspace("live");

    const menuOptions={
      file:[["Import character","import"],["Restore demo character","restore"],["Save project setup","save"],["Export PNG","png"]],
      edit:[["Clear sequence","clear"],["Reset character transform","reset"]],
      view:[["Perspective","perspective"],["Front","front"],["Side","side"],["Toggle grid","grid"],["Toggle effects","effects"],["Toggle wireframe","wire"]],
      animation:[["Live Animator","live"],["Motion Studio","motion"],["Retarget & Transfer","transfer"],["Play sequence","play"]],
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
      const mode=button.dataset.transform;
      $$("#viewportFrame [data-transform]").forEach(item=>item.classList.toggle("selected",item===button));
      if(mode==="select"){transformControls.detach();selectedSceneObject=null;}
      else{transformControls.attach(selectedSceneObject||activeRoot);transformControls.setMode(mode);}
      toast(mode==="select"?"Select tool active":mode.charAt(0).toUpperCase()+mode.slice(1)+" gizmo active");
    }));
    ["posX","posY","posZ"].forEach((id,index)=>$("#"+id).addEventListener("change",event=>{
      if(!activeRoot)return;activeRoot.position[["x","y","z"][index]]=Number(event.target.value)||0;
    }));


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

    // Embedded clip selector for models whose clip names don't match preset actions.
    $("#playImportedClipButton").addEventListener("click",playSelectedImportedClip);
    $("#stopImportedClipButton").addEventListener("click",()=>{
      if(activeMixer)activeMixer.stopAllAction();
      isPlaying=false;$("#playButton").textContent="▶";toast("Imported clip stopped.");
    });
    $("#importedClipSelect").addEventListener("change",event=>{
      const clip=importedClips[Number(event.target.value||0)];
      if(clip)$("#trackClipLabel").textContent=clip.name;
    });

    // Playback and timeline
    $("#playButton").addEventListener("click", () => {
      isPlaying = !isPlaying;
      $("#playButton").textContent = isPlaying ? "Ⅱ" : "▶";
      if (isPlaying && activeMixer && activeAnimationClip) {
        const action = activeMixer.clipAction(activeAnimationClip);
        if (!action.isRunning()) action.play();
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
      $("#speedSlider").value = String(speed);
      $("#speedSliderProperty").value = String(speed);
      $("#speedValue").textContent = speed.toFixed(2) + "×";
      $("#speedValueProperty").textContent = speed.toFixed(2) + "×";
      if (activeMixer) activeMixer.timeScale = speed;
    };
    $("#speedSlider").addEventListener("input", event => syncSpeed(event.target.value));
    $("#speedSliderProperty").addEventListener("input", event => syncSpeed(event.target.value));
    $("#blendSlider").addEventListener("input", event => {
      const label = event.target.parentElement.querySelector("b");
      if (label) label.textContent = Number(event.target.value).toFixed(2) + "s";
    });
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

    // Viewport tools and scene effects
    $$("[data-camera]").forEach(button => button.addEventListener("click", () => setCameraView(button.dataset.camera)));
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

    // Transform controls
    ["posX", "posY", "posZ"].forEach((id, index) => {
      $("#" + id).addEventListener("change", event => {
        if (!activeRoot) return;
        const axis = ["x", "y", "z"][index];
        activeRoot.position[axis] = Number(event.target.value) || 0;
      });
    });

    // Inspector tabs
    $$("[data-property-tab]").forEach(button => button.addEventListener("click", () => {
      $$("[data-property-tab]").forEach(tab => tab.classList.toggle("active", tab === button));
      const sections = $$$("#propertyContent .property-section");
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
      resizeObserver.disconnect();
    });
    $("#modelInput").addEventListener("click", () => { $("#modelInput").value = ""; });
    setAction("idle");
    renderSequence();
    updateTimeUI();
    $("#viewportLoading").classList.add("done");
  } catch (error) {
    console.error("Animato could not initialize its 3D workspace.", error);
    if (loading) {
      loading.classList.add("done");
      loading.innerHTML = '<strong>3D preview could not start</strong><small>Check your WebGL support and internet connection, then refresh.</small>';
      loading.classList.remove("done");
    }
    toast("3D workspace could not start. Check WebGL and your internet connection.");
  }
})();
