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

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x151e2a);
    scene.fog = new THREE.Fog(0x151e2a, 10, 23);

    const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 100);
    camera.position.set(4.1, 3.15, 6.1);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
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

    scene.add(new THREE.HemisphereLight(0xb7d5ed, 0x29313f, 1.65));
    const keyLight = new THREE.DirectionalLight(0xf0f7ff, 3.1);
    keyLight.position.set(4, 7, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -4;
    scene.add(keyLight);
    const cyanLight = new THREE.PointLight(0x57d2e7, 19, 9, 2);
    cyanLight.position.set(-3.2, 2.5, -1.7);
    scene.add(cyanLight);
    const violetLight = new THREE.PointLight(0x8176e9, 14, 8, 2);
    violetLight.position.set(3, 2, -2.5);
    scene.add(violetLight);

    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(8, 72),
      new THREE.MeshStandardMaterial({ color: 0x18232e, roughness: 0.87, metalness: 0.08 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.055;
    ground.receiveShadow = true;
    scene.add(ground);

    const grid = new THREE.GridHelper(14, 28, 0x466579, 0x293c4d);
    grid.position.y = -0.045;
    grid.material.transparent = true;
    grid.material.opacity = 0.52;
    scene.add(grid);

    const groundRing = new THREE.Mesh(
      new THREE.RingGeometry(1.28, 1.31, 80),
      new THREE.MeshBasicMaterial({ color: 0x4ab8c9, transparent: true, opacity: 0.34, side: THREE.DoubleSide })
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
      new THREE.PointsMaterial({ color: 0x9bdfea, size: 0.018, transparent: true, opacity: 0.43, sizeAttenuation: true })
    );
    scene.add(particles);

    const mat = (color, metalness, roughness, emissive) => new THREE.MeshStandardMaterial({
      color, metalness: metalness || 0.18, roughness: roughness === undefined ? 0.5 : roughness,
      emissive: emissive || 0x000000, emissiveIntensity: emissive ? 0.65 : 0
    });
    const bodyMat = mat(0x526578, 0.48, 0.37);
    const darkMat = mat(0x202a37, 0.52, 0.4);
    const armorMat = mat(0x35485a, 0.68, 0.32);
    const accentMat = mat(0x62d0dd, 0.56, 0.28, 0x1b7181);
    const visorMat = mat(0x182532, 0.68, 0.19);
    const jointMat = mat(0x96a9b7, 0.62, 0.36);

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
    let importedClips = [];
    let objectURL = null;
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
      $("#activeMotionLabel").textContent = name.toUpperCase() + (name === "idle" || name === "walk" || name === "run" || name === "dance" ? " / LOOP" : " / ACTION");
      $("#trackClipLabel").textContent = readable;
    }

    function getClipForAction(name) {
      const patterns = {
        idle: /idle|stand|rest|breath/i, walk: /walk|stroll/i, run: /run|sprint|jog/i,
        jump: /jump|leap/i, fight: /punch|attack|fight|combat|hit/i, dodge: /dodge|roll|evade/i,
        wave: /wave|hello|greet/i, dance: /dance|groove/i
      };
      return importedClips.find(clip => patterns[name] && patterns[name].test(clip.name)) || (importedClips.length === 1 ? importedClips[0] : null);
    }

    function playImportedClip(name) {
      if (!activeMixer) return false;
      const clip = getClipForAction(name);
      if (!clip) {
        viewportToast("No matching " + name + " clip in this model. Choose an imported clip from its file.");
        $("#workspaceStatus").textContent = "No matching motion clip";
        return false;
      }
      activeMixer.stopAllAction();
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
      }
    }

    function updateTimeUI() {
      const duration = sequence.length ? sequence.length * 2.2 : 10;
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
      toast(name.charAt(0).toUpperCase() + name.slice(1) + " added to sequence.");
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
      if (activeMixer) {
        activeMixer.stopAllAction();
        activeMixer = null;
      }
      if (objectURL) {
        URL.revokeObjectURL(objectURL);
        objectURL = null;
      }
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

    function loadUserModel(file) {
      if (!file) return;
      const extension = file.name.split(".").pop().toLowerCase();
      if (extension !== "glb" && extension !== "fbx") {
        toast("This preview accepts GLB and FBX files.");
        return;
      }
      $("#workspaceStatus").textContent = "Loading " + file.name + "…";
      $("#modelState").textContent = "Loading model…";
      loading.classList.remove("done");
      const url = URL.createObjectURL(file);
      objectURL = url;
      const onSuccess = (loaded, clips) => {
        try {
          clearCurrentModel();
          let hasSkeleton = false;
          loaded.traverse(child => { if (child.isSkinnedMesh || child.skeleton) hasSkeleton = true; });
          const wrapper = normalizeImportedRoot(loaded);
          activeRoot = wrapper;
          scene.add(wrapper);
          uploadedModel = true;
          importedClips = clips || [];
          activeMixer = importedClips.length ? new THREE.AnimationMixer(loaded) : null;
          actionTime = 0;
          timelineTime = 0;
          sequencePlaying = false;
          sequence = [];
          renderSequence();
          setImportedModelInfo(file, importedClips, hasSkeleton);
          setAction("idle");
          if (!importedClips.length) {
            viewportToast("Model loaded. This file has no embedded animation clips.");
          } else {
            viewportToast("Character loaded. Choose a matching motion clip.");
          }
          setCameraView("perspective");
          $("#modelReady").title = "Imported model ready";
          loading.classList.add("done");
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
        if (objectURL) URL.revokeObjectURL(objectURL);
        objectURL = null;
        $("#modelState").textContent = "Import failed";
        $("#workspaceStatus").textContent = "Import failed";
        loading.classList.add("done");
        toast("Could not load this file. Check that it is a valid GLB or FBX model.");
      };
      if (extension === "fbx") {
        new FBXLoader().load(url, (root) => onSuccess(root, root.animations || []), undefined, onError);
      } else {
        new GLTFLoader().load(url, (gltf) => onSuccess(gltf.scene, gltf.animations || []), undefined, onError);
      }
    }

    function restoreSampleRig() {
      clearCurrentModel();
      if (sampleRig.root.parent) sampleRig.root.parent.remove(sampleRig.root);
      sampleRig = createSampleRig();
      activeRoot = sampleRig.root;
      scene.add(activeRoot);
      uploadedModel = false;
      importedClips = [];
      activeMixer = null;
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
      if (isPlaying) {
        timelineTime += delta * speed;
        actionTime += delta;
        if (sequencePlaying && sequence.length) {
          const segmentDuration = 2.2;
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

    // UI: model import and drag-and-drop
    $("#modelInput").addEventListener("change", event => loadUserModel(event.target.files && event.target.files[0]));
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
      const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
      if (file) loadUserModel(file);
    });
    dropzone.addEventListener("drop", event => {
      const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
      if (file) loadUserModel(file);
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

    // Playback and timeline
    $("#playButton").addEventListener("click", () => {
      isPlaying = !isPlaying;
      $("#playButton").textContent = isPlaying ? "Ⅱ" : "▶";
      if (isPlaying && activeMixer) {
        const clip = getClipForAction(activeAction);
        if (clip) {
          const action = activeMixer.clipAction(clip);
          if (!action.isRunning()) action.reset().play();
        }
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
      if (activeMixer) playImportedClip(activeAction);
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
      if (activeMixer) playImportedClip(activeAction);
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
    $("#zoomIn").addEventListener("click", () => { camera.position.multiplyScalar(0.88); controls.update(); });
    $("#zoomOut").addEventListener("click", () => { camera.position.multiplyScalar(1.12); controls.update(); });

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
      cyanLight.intensity = sceneVisibleFX ? 19 : 0;
      violetLight.intensity = sceneVisibleFX ? 14 : 0;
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
