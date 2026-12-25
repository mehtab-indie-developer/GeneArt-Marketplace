(() => {
  'use strict';

  const UPLOAD_REQUEST_URL = 'https://mega.nz/filerequest/wAN1u_n4q8k';
  const CATEGORY_CONFIG = {
    "Textures & Materials": {
      icon: "◈",
      description: "Describe the material, texture workflow and maps included in your package.",
      hint: "Upload the original texture maps, material files and optional source project. Use a ZIP for a complete material pack.",
      accept: ".png,.jpg,.jpeg,.webp,.tga,.tif,.tiff,.exr,.hdr,.sbsar,.blend,.zip,.7z",
      extensions: [".png",".jpg",".jpeg",".webp",".tga",".tif",".tiff",".exr",".hdr",".sbsar",".blend",".zip",".7z"],
      fields: [
        {type:"select",name:"materialType",label:"Material type",required:true,options:["PBR material","Stylized material","Procedural material","Seamless texture","Decal","Trim sheet","HDRI","Other"]},
        {type:"select",name:"resolution",label:"Texture resolution",required:true,options:["512 × 512","1K / 1024","2K / 2048","4K / 4096","8K / 8192","Multiple resolutions","Other"]},
        {type:"select",name:"workflow",label:"Material workflow",required:true,options:["Metallic / Roughness","Specular / Glossiness","Unlit / Emissive","Not applicable","Other"]},
        {type:"select",name:"tileable",label:"Seamless / tileable",required:true,options:["Yes","No","Not applicable"]},
        {type:"checks",name:"textureMaps",label:"Included texture maps",required:true,minSelected:1,options:["Base Color / Albedo","Normal","Roughness","Metallic","Ambient Occlusion","Height / Displacement","Opacity","Emissive","Other"]},
        {type:"select",name:"colorSpace",label:"Color space",options:["sRGB","Linear / Non-Color","ACEScg","Other"]},
        {type:"select",name:"bitDepth",label:"Bit depth",options:["8-bit","16-bit","32-bit","Mixed / Other"]},
        {type:"checks",name:"software",label:"Tested software",options:["Blender","Unreal Engine","Unity","Substance 3D Painter","Substance 3D Designer","Other"]}
      ]
    },
    "3D Models": {
      icon: "⬡",
      description: "Provide model structure, geometry, rigging, formats and software compatibility.",
      hint: "Upload the model, included textures and any source project or documentation. A ZIP package is accepted.",
      accept: ".fbx,.obj,.glb,.gltf,.blend,.usd,.usdz,.abc,.stl,.3ds,.ma,.mb,.zip,.7z",
      extensions: [".fbx",".obj",".glb",".gltf",".blend",".usd",".usdz",".abc",".stl",".3ds",".ma",".mb",".zip",".7z"],
      fields: [
        {type:"select",name:"modelType",label:"Model type",required:true,options:["Character","Prop / Object","Vehicle","Weapon","Environment","Architecture","Creature","Other"]},
        {type:"select",name:"modelStyle",label:"Art style",required:true,options:["Realistic","Stylized","Low Poly","Anime","Cartoon","Photorealistic","Other"]},
        {type:"checks",name:"modelFormats",label:"Included formats",required:true,minSelected:1,options:["FBX","OBJ","GLB / glTF","BLEND","USD / USDZ","Other"]},
        {type:"number",name:"polygonCount",label:"Polygon / face count",placeholder:"e.g. 25000",min:"0"},
        {type:"number",name:"vertexCount",label:"Vertex count",placeholder:"e.g. 18000",min:"0"},
        {type:"number",name:"meshCount",label:"Mesh / object count",min:"0"},
        {type:"number",name:"materialCount",label:"Material count",min:"0"},
        {type:"select",name:"uvMapping",label:"UV mapping",required:true,options:["UV mapped","Procedural only","Not applicable"]},
        {type:"select",name:"rigging",label:"Rigging",required:true,options:["Rigged","Not rigged","Partially rigged"]},
        {type:"select",name:"animation",label:"Animations included",required:true,options:["Yes","No"]},
        {type:"number",name:"lodCount",label:"LOD levels",min:"0",placeholder:"0 if none"},
        {type:"select",name:"collision",label:"Collision setup",options:["Included","Not included","Not applicable"]},
        {type:"text",name:"scaleUnits",label:"Scale / units",placeholder:"e.g. centimeters, meters"},
        {type:"checks",name:"software",label:"Tested software / engines",options:["Blender","Unreal Engine","Unity","Maya","3ds Max","Godot","Other"]}
      ]
    },
    "Audio": {
      icon: "♫",
      description: "Describe the audio type, sound characteristics, technical quality and included files.",
      hint: "Upload the original WAV, MP3, OGG or other audio files. Include stems or a ZIP for multi-file packs.",
      accept: ".wav,.mp3,.ogg,.flac,.aiff,.aif,.m4a,.aac,.opus,.zip,.7z",
      extensions: [".wav",".mp3",".ogg",".flac",".aiff",".aif",".m4a",".aac",".opus",".zip",".7z"],
      fields: [
        {type:"select",name:"audioType",label:"Audio type",required:true,options:["Music track","Sound effects","Ambience / Environment","Voice recording","UI sounds","Audio pack","Podcast / Speech","Other"]},
        {type:"text",name:"genre",label:"Genre / sound style",placeholder:"e.g. cinematic, electronic, orchestral"},
        {type:"number",name:"duration",label:"Duration (seconds)",required:true,min:"0.1",step:"0.1",placeholder:"e.g. 92"},
        {type:"select",name:"audioFormat",label:"Original format",required:true,options:["WAV","MP3","OGG","FLAC","AIFF","M4A / AAC","Multiple formats","Other"]},
        {type:"select",name:"sampleRate",label:"Sample rate",options:["44.1 kHz","48 kHz","88.2 kHz","96 kHz","Other"]},
        {type:"select",name:"bitDepth",label:"Bit depth",options:["16-bit","24-bit","32-bit float","Not applicable / Other"]},
        {type:"select",name:"channels",label:"Channels",required:true,options:["Mono","Stereo","5.1 Surround","7.1 Surround","Other"]},
        {type:"select",name:"loopable",label:"Seamless loop",required:true,options:["Yes","No","Not applicable"]},
        {type:"number",name:"bpm",label:"BPM / tempo",min:"1",placeholder:"For music, if known"},
        {type:"text",name:"musicalKey",label:"Musical key",placeholder:"e.g. C minor (optional)"},
        {type:"text",name:"language",label:"Language",placeholder:"For voice or speech recordings"}
      ]
    },
    "VRoid / VRM": {
      icon: "◉",
      description: "Provide VRM version, avatar compatibility and explicit use permissions.",
      hint: "Upload the .vrm avatar file. Add the original VRoid / Blender project and a clear full-body preview when available.",
      accept: ".vrm,.vroid,.blend,.fbx,.png,.jpg,.jpeg,.webp,.zip,.7z",
      extensions: [".vrm",".vroid",".blend",".fbx",".zip",".7z"],
      fields: [
        {type:"select",name:"avatarType",label:"Avatar type",required:true,options:["VRoid character","VRM avatar","VTuber model","Other humanoid avatar"]},
        {type:"select",name:"vrmVersion",label:"VRM version",required:true,options:["VRM 0.x","VRM 1.0","Not a VRM file / Other"]},
        {type:"text",name:"modelVersion",label:"Avatar version",placeholder:"e.g. 1.0.0"},
        {type:"number",name:"polygonCount",label:"Polygon count",min:"0"},
        {type:"text",name:"textureResolution",label:"Texture resolution",placeholder:"e.g. 2048 × 2048"},
        {type:"select",name:"humanoidRig",label:"Humanoid rig",required:true,options:["Supported","Not supported","Custom / Other"]},
        {type:"checks",name:"expressions",label:"Included expressions",options:["Blink","Joy","Angry","Sorrow","Fun","Surprised","Custom expressions"]},
        {type:"select",name:"eyeTracking",label:"Eye tracking",options:["Supported","Not supported","Not tested"]},
        {type:"select",name:"lipSync",label:"Lip sync",options:["Supported","Not supported","Not tested"]},
        {type:"select",name:"springBones",label:"Spring bones / physics",options:["Included","Not included","Not tested"]},
        {type:"select",name:"commercialUse",label:"Commercial use permission",required:true,options:["Allowed","Not allowed","Allowed with conditions"]},
        {type:"select",name:"modification",label:"Modification permission",required:true,options:["Allowed","Not allowed","Allowed with conditions"]},
        {type:"select",name:"redistribution",label:"Redistribution permission",required:true,options:["Allowed","Not allowed","Allowed with conditions"]},
        {type:"text",name:"testedApps",label:"Tested applications",placeholder:"e.g. VSeeFace, Warudo, VRChat (only if tested)"}
      ]
    },
    "Apps & Games": {
      icon: "▣",
      description: "Provide the release, platform, installation, compatibility, safety and store information.",
      hint: "Upload a release package or web build, app icon and screenshots. Include installation instructions and a privacy policy when applicable.",
      accept: ".zip,.7z,.rar,.exe,.msi,.apk,.aab,.dmg,.pkg,.app,.html,.pdf,.txt",
      extensions: [".zip",".7z",".rar",".exe",".msi",".apk",".aab",".dmg",".pkg",".app",".html"],
      fields: [
        {type:"select",name:"productType",label:"Product type",required:true,options:["Application","PC game","Mobile game","Web application","Browser game","Other"]},
        {type:"text",name:"appVersion",label:"Release version",required:true,placeholder:"e.g. 1.0.0"},
        {type:"select",name:"genre",label:"Genre / store category",required:true,options:["Productivity","Art & Design","Audio & Video","Education","Entertainment","Action","Adventure","Puzzle","Strategy","Simulation","Utility","Other"]},
        {type:"checks",name:"platforms",label:"Supported platforms",required:true,minSelected:1,options:["Windows","macOS","Linux","Android","iOS","Web","VR / XR"]},
        {type:"text",name:"architecture",label:"Architecture",placeholder:"e.g. x64, ARM64, x86"},
        {type:"text",name:"engineTechnology",label:"Engine / technology",placeholder:"e.g. Unreal Engine, Unity, Godot, Web"},
        {type:"select",name:"installation",label:"Installation / delivery",required:true,options:["Installer","ZIP archive","APK","AAB","Web build","Store listing","Other"]},
        {type:"select",name:"internetRequirement",label:"Internet requirement",required:true,options:["Offline","Online","Both","Not applicable"]},
        {type:"textarea",name:"minimumRequirements",label:"Minimum system requirements",rows:3,placeholder:"OS, CPU, RAM, GPU and storage requirements"},
        {type:"text",name:"languages",label:"Supported languages",placeholder:"e.g. English, Hindi"},
        {type:"select",name:"contentRating",label:"Content / age rating",required:true,options:["Everyone","Everyone 10+","Teen / 13+","Mature / 17+","Not rated — review required"]},
        {type:"select",name:"advertising",label:"Contains advertising",required:true,options:["No","Yes"]},
        {type:"select",name:"inAppPurchases",label:"In-app purchases",required:true,options:["No","Yes"]},
        {type:"url",name:"privacyPolicy",label:"Privacy policy URL",placeholder:"Required where personal data is collected"}
      ]
    },
    "Tools": {
      icon: "⌘",
      description: "Describe the tool, its host application, version support, installation and dependencies.",
      hint: "Upload the plugin, extension, script or tool package with its source files and installation documentation.",
      accept: ".zip,.7z,.rar,.py,.js,.mjs,.ts,.cpp,.h,.cs,.uplugin,.unitypackage,.dll,.so,.dylib,.sh,.bat,.ps1,.blend",
      extensions: [".zip",".7z",".rar",".py",".js",".mjs",".ts",".cpp",".h",".cs",".uplugin",".unitypackage",".dll",".so",".dylib",".sh",".bat",".ps1",".blend"],
      fields: [
        {type:"select",name:"toolType",label:"Tool type",required:true,options:["Plugin","Extension","Add-on","Script","Editor utility","Standalone utility","API / SDK","Other"]},
        {type:"text",name:"targetSoftware",label:"Target software / host application",required:true,placeholder:"e.g. Unreal Engine, Blender, Photoshop"},
        {type:"text",name:"softwareVersions",label:"Supported software versions",required:true,placeholder:"e.g. UE 5.4–5.8"},
        {type:"checks",name:"operatingSystems",label:"Supported operating systems",options:["Windows","macOS","Linux","Web","Other"]},
        {type:"text",name:"programmingLanguage",label:"Programming language",placeholder:"e.g. Python, C++, JavaScript"},
        {type:"select",name:"installationMethod",label:"Installation method",required:true,options:["Manual copy","Plugin manager","Installer","Package manager","Command line","Other"]},
        {type:"textarea",name:"dependencies",label:"Dependencies / required plugins",rows:3,placeholder:"List versions, plugins, libraries or services this tool requires."},
        {type:"checks",name:"permissions",label:"Access / permissions required",options:["Local files","Network / internet","Microphone / camera","System settings","Account sign-in","None / not applicable"]},
        {type:"url",name:"documentationUrl",label:"Documentation / support URL",placeholder:"https://..."},
        {type:"textarea",name:"knownLimitations",label:"Known limitations",rows:3,placeholder:"List known restrictions or unsupported configurations."}
      ]
    },
    "Art": {
      icon: "✧",
      description: "Describe the artwork, medium, dimensions, style and included editable source files.",
      hint: "Upload the final artwork and optional editable project files. PNG, JPG, SVG, PSD, AI and other art formats are supported.",
      accept: ".png,.jpg,.jpeg,.webp,.svg,.psd,.ai,.kra,.clip,.tif,.tiff,.pdf,.eps,.zip,.7z",
      extensions: [".png",".jpg",".jpeg",".webp",".svg",".psd",".ai",".kra",".clip",".tif",".tiff",".pdf",".eps",".zip",".7z"],
      fields: [
        {type:"select",name:"artworkType",label:"Artwork type",required:true,options:["Digital illustration","Concept art","Character art","Environment art","Background","Poster / graphic","Icon / graphic pack","Other"]},
        {type:"select",name:"artStyle",label:"Art style",required:true,options:["Realistic","Anime","Cartoon","Pixel art","Abstract","Minimal","Painterly","Other"]},
        {type:"select",name:"medium",label:"Medium",required:true,options:["Digital painting","Vector artwork","3D render","Traditional artwork scan","Mixed media","Other"]},
        {type:"text",name:"subject",label:"Subject / theme",placeholder:"e.g. sci-fi city, fantasy character"},
        {type:"select",name:"orientation",label:"Orientation",required:true,options:["Portrait","Landscape","Square","Panoramic","Multiple sizes"]},
        {type:"text",name:"dimensions",label:"Image dimensions",placeholder:"e.g. 3840 × 2160 px"},
        {type:"select",name:"colorMode",label:"Color mode",options:["RGB","CMYK","Grayscale","Other"]},
        {type:"select",name:"editableSource",label:"Editable source file included",required:true,options:["Yes","No"]},
        {type:"select",name:"aiAssistance",label:"AI-assisted / AI-generated content",required:true,options:["No","AI-assisted","AI-generated","Mixed / other"]},
        {type:"textarea",name:"thirdPartyContent",label:"Third-party characters, logos or references",rows:3,placeholder:"Describe permissions or write Not applicable."}
      ]
    },
    "VFX": {
      icon: "✦",
      description: "Describe the effect system, engine, rendering setup and performance target.",
      hint: "Upload the reusable VFX project/effect package, textures, flipbooks, meshes and a short effect preview.",
      accept: ".zip,.7z,.uasset,.umap,.vfx,.vfxgraph,.unitypackage,.fbx,.png,.tga,.exr,.mp4,.mov",
      extensions: [".zip",".7z",".uasset",".umap",".vfx",".vfxgraph",".unitypackage",".fbx",".png",".tga",".exr"],
      fields: [
        {type:"select",name:"effectType",label:"Effect type",required:true,options:["Particles","Explosion","Fire / Smoke","Magic / Energy","Weather","Water","Impact / Hit","Environment","Other"]},
        {type:"select",name:"vfxSoftware",label:"VFX software / system",required:true,options:["Unreal Niagara","Unity VFX Graph","Unity Particle System","Blender","Houdini","Other"]},
        {type:"text",name:"engineVersion",label:"Engine / software version",required:true,placeholder:"e.g. Unreal Engine 5.8"},
        {type:"select",name:"renderPipeline",label:"Rendering pipeline",options:["Forward","Deferred","URP","HDRP","Path Tracing","Not applicable / Other"]},
        {type:"select",name:"simulationType",label:"Simulation",options:["GPU","CPU","GPU and CPU","Other"]},
        {type:"number",name:"effectDuration",label:"Effect duration (seconds)",min:"0",step:"0.1"},
        {type:"select",name:"looping",label:"Looping",required:true,options:["Looping","One-shot","Both variants"]},
        {type:"select",name:"collision",label:"Collision interaction",options:["Included","Not included","Not applicable"]},
        {type:"select",name:"lighting",label:"Dynamic lighting",options:["Included","Not included","Optional / configurable"]},
        {type:"checks",name:"targetPlatforms",label:"Target platforms",required:true,minSelected:1,options:["Mobile","PC","Console","VR / XR","Web"]}
      ]
    },
    "Animation": {
      icon: "▤",
      description: "Describe the animation clips, target rig, timing, looping and retargeting support.",
      hint: "Upload the animation files and any required skeleton/rig. Include a preview video or animated preview for review.",
      accept: ".fbx,.bvh,.glb,.gltf,.blend,.usd,.abc,.ma,.mb,.zip,.7z,.mp4,.mov",
      extensions: [".fbx",".bvh",".glb",".gltf",".blend",".usd",".abc",".ma",".mb",".zip",".7z"],
      fields: [
        {type:"select",name:"animationType",label:"Animation type",required:true,options:["Character","Creature","Object","Camera","Motion capture","Animation pack","Other"]},
        {type:"select",name:"animationStyle",label:"Animation style",required:true,options:["Realistic","Stylized","Cartoon","Motion capture","Procedural","Other"]},
        {type:"text",name:"targetRig",label:"Target model / skeleton",required:true,placeholder:"e.g. UE Manny, Mixamo, custom rig"},
        {type:"checks",name:"animationFormats",label:"Included formats",required:true,minSelected:1,options:["FBX","BVH","GLB / glTF","BLEND","USD","Other"]},
        {type:"number",name:"frameRate",label:"Frame rate (FPS)",required:true,min:"1",max:"240",step:"1",placeholder:"e.g. 30"},
        {type:"number",name:"duration",label:"Duration per clip (seconds)",required:true,min:"0.01",step:"0.01"},
        {type:"number",name:"frameCount",label:"Frame count",min:"1",step:"1"},
        {type:"select",name:"rootMotion",label:"Root motion",required:true,options:["Included","Not included","Not applicable"]},
        {type:"select",name:"looping",label:"Loopable",required:true,options:["Yes","No","Some clips"]},
        {type:"select",name:"retargetable",label:"Retargetable",required:true,options:["Yes","No","With adjustments"]},
        {type:"number",name:"clipCount",label:"Number of animation clips",min:"1",step:"1"},
        {type:"text",name:"software",label:"Tested software",placeholder:"e.g. Blender, Unreal Engine, Unity, Maya"}
      ]
    },
    "UI": {
      icon: "▦",
      description: "Describe the interface kit, component states, supported screens and editable source files.",
      hint: "Upload the UI pack, component images, editable source/project and a complete contact-sheet preview. Include font and icon licenses.",
      accept: ".png,.jpg,.jpeg,.webp,.svg,.psd,.ai,.fig,.sketch,.xd,.uasset,.unitypackage,.zip,.7z,.pdf",
      extensions: [".png",".jpg",".jpeg",".webp",".svg",".psd",".ai",".fig",".sketch",".xd",".uasset",".unitypackage",".zip",".7z",".pdf"],
      fields: [
        {type:"select",name:"uiType",label:"UI type",required:true,options:["Game HUD","Buttons and controls","Icons","Menus and navigation","Inventory / item system","Dashboard","Mobile UI","Web UI","Complete UI kit","Other"]},
        {type:"select",name:"designStyle",label:"Design style",required:true,options:["Futuristic / Sci-Fi","Minimal","Flat","Glass / Glassmorphism","Neumorphism","Cartoon","Fantasy","Industrial","Other"]},
        {type:"checks",name:"targetPlatforms",label:"Target platforms",required:true,minSelected:1,options:["PC","Mobile","Console","Web","VR / XR"]},
        {type:"select",name:"designSoftware",label:"Design software",required:true,options:["Figma","Photoshop","Illustrator","Sketch","Adobe XD","Other"]},
        {type:"text",name:"engineCompatibility",label:"Engine / implementation compatibility",placeholder:"e.g. Unreal UMG, Unity UI Toolkit, Godot, HTML/CSS"},
        {type:"text",name:"screenResolution",label:"Designed screen resolution",placeholder:"e.g. 1920 × 1080"},
        {type:"checks",name:"aspectRatios",label:"Supported aspect ratios",options:["16:9","16:10","4:3","21:9","9:16","4:5","1:1","Responsive / Fluid"]},
        {type:"select",name:"theme",label:"Theme",required:true,options:["Dark","Light","Dark and Light","Custom / Multiple"]},
        {type:"number",name:"componentCount",label:"Number of UI components",min:"1",step:"1"},
        {type:"select",name:"responsive",label:"Responsive layout",required:true,options:["Yes","No","Partially"]},
        {type:"select",name:"editableSource",label:"Editable source file included",required:true,options:["Yes","No"]},
        {type:"text",name:"fontDependencies",label:"Fonts used / required",placeholder:"List font names and their license/source"},
        {type:"checks",name:"uiComponents",label:"Components included in the pack",required:true,minSelected:1,options:["Buttons and button states","Icons","HUD elements","Main menus","Settings menus","Inventory panels","Progress bars","Status indicators","Notifications and popups","Sliders and toggles","Input fields","Other"]},
        {type:"select",name:"componentStates",label:"Component interaction states",options:["Normal, hover, pressed, focused and disabled","Normal and pressed","Static artwork only","Other"]}
      ]
    }
  };

  const categoryOrder = [
    "Textures & Materials","3D Models","Audio","VRoid / VRM","Apps & Games",
    "Tools","Art","VFX","Animation","UI"
  ];
  const categorySelector = document.getElementById('gaCategorySelector');
  const categoryInput = document.getElementById('gaUploadCategory');
  const categoryFields = document.getElementById('gaCategoryFields');
  const categoryFieldsSection = document.getElementById('gaCategoryFieldsSection');
  const categoryPrompt = document.getElementById('gaCategoryPrompt');
  const form = document.getElementById('gaCreatorUploadForm');
  const fileInput = document.getElementById('gaUploadFiles');
  const coverInput = document.getElementById('gaCoverImage');
  const dropzone = document.getElementById('gaUploadDropzone');
  const fileList = document.getElementById('gaUploadFileList');
  const fileCount = document.getElementById('gaUploadFileCount');
  const coverPreview = document.getElementById('gaCoverPreview');
  const coverPlaceholder = document.getElementById('gaCoverPlaceholder');
  const coverFileName = document.getElementById('gaCoverFileName');
  const status = document.getElementById('gaUploadStatus');
  const destinationLink = document.getElementById('gaUploadDestination');

  let activeCategory = '';
  let selectedFiles = [];
  let selectedCover = null;
  const categoryDrafts = Object.create(null);
  const categoryFiles = Object.create(null);
  const categoryCovers = Object.create(null);
  const previewUrls = new Set();
  let coverPreviewUrl = '';

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes < 0) return 'Unknown size';
    if (bytes < 1024) return bytes + ' B';
    const units = ['KB','MB','GB','TB'];
    let value = bytes / 1024, unit = 0;
    while (value >= 1024 && unit < units.length - 1) { value /= 1024; unit += 1; }
    return value.toFixed(value >= 10 ? 1 : 2) + ' ' + units[unit];
  }
  function extensionOf(name) {
    const dot = String(name).lastIndexOf('.');
    return dot >= 0 ? String(name).slice(dot).toLowerCase() : '';
  }
  function fileIcon(file) {
    const ext = extensionOf(file.name);
    if (file.type.startsWith('image/')) return 'IMG';
    if (file.type.startsWith('video/')) return 'VID';
    if (file.type.startsWith('audio/')) return 'AUD';
    if (['.zip','.7z','.rar','.tar','.gz'].includes(ext)) return 'ZIP';
    if (['.glb','.gltf','.fbx','.obj','.blend','.usd','.usdz','.vrm'].includes(ext)) return '3D';
    if (['.pdf','.txt','.md','.doc','.docx'].includes(ext)) return 'DOC';
    return (ext.replace('.','').slice(0,4).toUpperCase() || 'FILE');
  }
  function revokePreviews() {
    previewUrls.forEach((url) => URL.revokeObjectURL(url));
    previewUrls.clear();
    if (coverPreviewUrl) {
      URL.revokeObjectURL(coverPreviewUrl);
      coverPreviewUrl = '';
    }
  }
  function setStatus(title, message, ready) {
    status.replaceChildren();
    const strong = el('strong','',title);
    const span = el('span','',message);
    status.append(strong,span);
    status.classList.toggle('is-ready',Boolean(ready));
  }
  function renderCategoryButtons() {
    categorySelector.replaceChildren();
    categoryOrder.forEach((name,index) => {
      const config = CATEGORY_CONFIG[name];
      const button = el('button','ga-category-button');
      button.type = 'button';
      button.dataset.category = name;
      button.setAttribute('aria-pressed','false');
      button.setAttribute('aria-label','Select '+name+' upload form');
      const number = el('small','ga-category-number',String(index+1).padStart(2,'0'));
      const icon = el('span','ga-category-icon',config.icon);
      const label = el('strong','ga-category-name',name);
      const arrow = el('span','ga-category-arrow','↗');
      button.append(number,icon,label,arrow);
      button.addEventListener('click',() => selectCategory(name));
      categorySelector.appendChild(button);
    });
  }
  function fieldLabel(field) {
    return field.label + (field.required ? ' *' : '');
  }
  function renderField(field) {
    const wrapper = el('div','ga-category-field'+(field.wide || field.type === 'textarea' || field.type === 'checks' ? ' ga-category-field-wide' : ''));
    if (field.type === 'checks') {
      const fieldset = el('fieldset','ga-category-checks');
      fieldset.dataset.minSelected = String(field.minSelected || 0);
      fieldset.dataset.checkName = field.name;
      const legend = el('legend','',fieldLabel(field));
      fieldset.appendChild(legend);
      const options = el('div','ga-category-check-options');
      field.options.forEach((option) => {
        const label = el('label','ga-category-check');
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.name = field.name;
        input.value = option;
        input.dataset.categoryField = field.name;
        const span = el('span','',option);
        label.append(input,span);
        options.appendChild(label);
      });
      fieldset.appendChild(options);
      const note = el('small','ga-category-field-help',field.help || (field.minSelected ? 'Select at least one option.' : 'Select every option that applies.'));
      fieldset.appendChild(note);
      wrapper.appendChild(fieldset);
      return wrapper;
    }

    const label = el('label','ga-app-submit-field');
    const title = el('span','',fieldLabel(field));
    label.appendChild(title);
    let input;
    if (field.type === 'select') {
      input = document.createElement('select');
      const first = el('option','',field.placeholder || 'Choose an option');
      first.value = '';
      input.appendChild(first);
      field.options.forEach((option) => {
        const item = el('option','',option);
        item.value = option;
        input.appendChild(item);
      });
    } else if (field.type === 'textarea') {
      input = document.createElement('textarea');
      input.rows = field.rows || 3;
      input.maxLength = field.maxLength || 1200;
    } else {
      input = document.createElement('input');
      input.type = field.type === 'number' ? 'number' : field.type === 'url' ? 'url' : 'text';
      if (field.min !== undefined) input.min = field.min;
      if (field.max !== undefined) input.max = field.max;
      if (field.step !== undefined) input.step = field.step;
      if (field.maxLength) input.maxLength = field.maxLength;
    }
    input.name = field.name;
    input.dataset.categoryField = field.name;
    if (field.required) input.required = true;
    if (field.placeholder) input.placeholder = field.placeholder;
    label.appendChild(input);
    if (field.help) label.appendChild(el('small','ga-category-field-help',field.help));
    wrapper.appendChild(label);
    return wrapper;
  }
  function renderCategoryFields(name) {
    const config = CATEGORY_CONFIG[name];
    categoryFields.replaceChildren();
    config.fields.forEach((field) => categoryFields.appendChild(renderField(field)));
    document.getElementById('gaCategoryFieldLabel').textContent = name.toUpperCase();
    document.getElementById('gaCategoryFormName').textContent = name;
    document.getElementById('gaCategoryFormDescription').textContent = config.description;
    document.getElementById('gaCategoryFormIcon').textContent = config.icon;
    document.getElementById('gaUploadDropHint').textContent = config.hint;
    document.getElementById('gaFileRequirementLabel').textContent = 'FILES FOR '+name.toUpperCase();
    fileInput.accept = config.accept;
    restoreCategoryDraft(name);
  }
  function saveCategoryDraft(name) {
    if (!name) return;
    const draft = Object.create(null);
    categoryFields.querySelectorAll('[data-category-field]').forEach((input) => {
      if (input.type === 'checkbox') {
        if (!draft[input.name]) draft[input.name] = [];
        if (input.checked) draft[input.name].push(input.value);
      } else {
        draft[input.name] = input.value;
      }
    });
    categoryDrafts[name] = draft;
    categoryFiles[name] = selectedFiles.slice();
    categoryCovers[name] = selectedCover;
  }
  function restoreCategoryDraft(name) {
    const draft = categoryDrafts[name] || {};
    categoryFields.querySelectorAll('[data-category-field]').forEach((input) => {
      if (input.type === 'checkbox') {
        input.checked = Array.isArray(draft[input.name]) && draft[input.name].includes(input.value);
      } else if (Object.prototype.hasOwnProperty.call(draft,input.name)) {
        input.value = draft[input.name];
      }
    });
    selectedFiles = (categoryFiles[name] || []).slice();
    selectedCover = categoryCovers[name] || null;
    fileInput.value = '';
    renderFiles();
    renderCover();
  }
  function selectCategory(name) {
    if (!CATEGORY_CONFIG[name]) return;
    if (activeCategory) saveCategoryDraft(activeCategory);
    activeCategory = name;
    categoryInput.value = name;
    form.hidden = false;
    categoryFieldsSection.hidden = false;
    categorySelector.querySelectorAll('[data-category]').forEach((button) => {
      const active = button.dataset.category === name;
      button.classList.toggle('is-active',active);
      button.setAttribute('aria-pressed',String(active));
    });
    categoryPrompt.replaceChildren();
    categoryPrompt.append(el('span','ga-category-note-symbol','✓'),el('span','',name+' form selected. Only '+name+'-specific requirements are shown below.'));
    renderCategoryFields(name);
    setStatus('Complete the '+name+' form','Fill the required category details, select a cover image and add the original files.',false);
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    form.scrollIntoView({behavior: reduceMotion ? 'auto' : 'smooth', block: 'start'});
  }

  function revokeFilePreviews() {
    previewUrls.forEach((url) => URL.revokeObjectURL(url));
    previewUrls.clear();
  }
  function addFiles(files) {
    Array.from(files || []).forEach((file) => {
      const duplicate = selectedFiles.some((existing) =>
        existing.name === file.name && existing.size === file.size && existing.lastModified === file.lastModified
      );
      if (!duplicate) selectedFiles.push(file);
    });
    renderFiles();
  }
  function renderFiles() {
    revokeFilePreviews();
    fileList.replaceChildren();
    if (!selectedFiles.length) {
      fileList.appendChild(el('div','ga-upload-empty-files','Your selected original files will appear here.'));
      fileCount.textContent = 'No original files selected';
      return;
    }
    const total = selectedFiles.reduce((sum,file) => sum + file.size,0);
    fileCount.textContent = selectedFiles.length+' original file'+(selectedFiles.length === 1 ? '' : 's')+' · '+formatBytes(total);
    selectedFiles.forEach((file,index) => {
      const row = el('div','ga-upload-file-row');
      const icon = el('span','ga-upload-file-icon');
      if (file.type.startsWith('image/')) {
        const image = document.createElement('img');
        const url = URL.createObjectURL(file);
        previewUrls.add(url);
        image.src = url;
        image.alt = '';
        icon.appendChild(image);
      } else {
        icon.textContent = fileIcon(file);
      }
      const copy = el('span','ga-upload-file-copy');
      copy.append(el('strong','',file.name),el('small','',formatBytes(file.size)+(file.type?' · '+file.type:' · file type not reported')));
      const remove = el('button','ga-upload-file-remove','×');
      remove.type = 'button';
      remove.dataset.removeFile = String(index);
      remove.setAttribute('aria-label','Remove '+file.name);
      row.append(icon,copy,remove);
      fileList.appendChild(row);
    });
    if (selectedCover) fileCount.textContent += ' + cover image';
  }
  function renderCover() {
    if (coverPreviewUrl) {
      URL.revokeObjectURL(coverPreviewUrl);
      coverPreviewUrl = '';
    }
    if (!selectedCover) {
      coverPreview.hidden = true;
      coverPreview.removeAttribute('src');
      coverPlaceholder.hidden = false;
      coverFileName.textContent = 'No cover image selected';
      coverInput.value = '';
      return;
    }
    coverPreviewUrl = URL.createObjectURL(selectedCover);
    coverPreview.src = coverPreviewUrl;
    coverPreview.hidden = false;
    coverPlaceholder.hidden = true;
    coverFileName.textContent = selectedCover.name+' · '+formatBytes(selectedCover.size);
    coverInput.value = '';
  }
  function setCategoryStatusForFiles() {
    if (!activeCategory) return;
    const config = CATEGORY_CONFIG[activeCategory];
    const accepted = selectedFiles.filter((file) => config.extensions.some((extension) => extensionOf(file.name) === extension));
    if (selectedFiles.length && !accepted.length) {
      setStatus('Check the selected file formats','This category expects: '+config.extensions.join(', ')+'. You can still review your selection, but add at least one suitable original file before submitting.',false);
    }
  }

  fileInput.addEventListener('change',() => {
    addFiles(fileInput.files);
    fileInput.value = '';
    setCategoryStatusForFiles();
  });
  dropzone.addEventListener('click',(event) => {
    if (event.target !== fileInput) fileInput.click();
  });
  dropzone.addEventListener('keydown',(event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      fileInput.click();
    }
  });
  ['dragenter','dragover'].forEach((name) => dropzone.addEventListener(name,(event) => {
    event.preventDefault();
    dropzone.classList.add('is-dragover');
  }));
  ['dragleave','drop'].forEach((name) => dropzone.addEventListener(name,(event) => {
    event.preventDefault();
    dropzone.classList.remove('is-dragover');
  }));
  dropzone.addEventListener('drop',(event) => {
    addFiles(event.dataTransfer && event.dataTransfer.files);
    setCategoryStatusForFiles();
  });
  fileList.addEventListener('click',(event) => {
    const button = event.target.closest('[data-remove-file]');
    if (!button) return;
    const index = Number(button.dataset.removeFile);
    if (!Number.isInteger(index) || index < 0 || index >= selectedFiles.length) return;
    selectedFiles.splice(index,1);
    renderFiles();
  });
  coverInput.addEventListener('change',() => {
    const file = coverInput.files && coverInput.files[0];
    if (!file) return;
    if (!['image/png','image/jpeg','image/webp'].includes(file.type)) {
      setStatus('Unsupported cover format','Use a PNG, JPG or WebP image for the product cover.',false);
      coverInput.value = '';
      return;
    }
    selectedCover = file;
    renderCover();
  });

  function checkRequiredCheckboxGroups() {
    const groups = Array.from(categoryFields.querySelectorAll('[data-min-selected]'));
    for (const group of groups) {
      const requiredCount = Number(group.dataset.minSelected || 0);
      const selectedCount = group.querySelectorAll('input[type="checkbox"]:checked').length;
      if (selectedCount < requiredCount) {
        setStatus('Complete the category options','Please select at least '+requiredCount+' option(s) for "'+group.querySelector('legend').textContent.replace(' *','')+'".',false);
        group.scrollIntoView({behavior:'smooth',block:'center'});
        group.querySelector('input')?.focus();
        return false;
      }
    }
    return true;
  }
  function validateFiles() {
    if (!selectedCover) {
      setStatus('Add a cover image','Choose a PNG, JPG or WebP cover image before preparing the submission.',false);
      document.querySelector('.ga-upload-cover-picker').scrollIntoView({behavior:'smooth',block:'center'});
      return false;
    }
    if (!selectedFiles.length) {
      setStatus('Add your original files','Select at least one original file for the selected category.',false);
      dropzone.scrollIntoView({behavior:'smooth',block:'center'});
      return false;
    }
    const config = CATEGORY_CONFIG[activeCategory];
    const suitable = selectedFiles.some((file) => config.extensions.some((extension) => extensionOf(file.name) === extension));
    if (!suitable) {
      setStatus('Add a suitable category file','At least one selected file must match this category. Accepted extensions include: '+config.extensions.join(', ')+'.',false);
      dropzone.scrollIntoView({behavior:'smooth',block:'center'});
      return false;
    }
    return true;
  }
  function getFieldValue(data,name) {
    const values = data.getAll(name).map((value) => String(value).trim()).filter(Boolean);
    return values.length > 1 ? values.join(', ') : (values[0] || '');
  }
  function buildDetails(data) {
    const shared = [
      ['Submitter name','submitterName'],['Private contact email','contactEmail'],
      ['Creator / studio name','creatorName'],['Creator profile / website','creatorLink'],
      ['Asset title','assetName'],['Short description','shortDescription'],
      ['Full description','fullDescription'],['License / usage terms','license'],
      ['Tags / keywords','tags'],['License notes / source credits','licenseNotes']
    ];
    const config = CATEGORY_CONFIG[activeCategory];
    const categoryRows = config.fields.map((field) => [field.label,getFieldValue(data,field.name)]);
    const lines = [
      'GENEART — CREATOR ASSET SUBMISSION',
      'Submission status: Waiting for manual GeneArt review',
      'Publication: Not automatic; GeneArt approval is required',
      'Submission fee: Free',
      'Category: '+activeCategory,
      '',
      'CREATOR AND LISTING DETAILS',
      ...shared.map((row) => row[0]+': '+String(data.get(row[1]) || '').trim()),
      '',
      'CATEGORY-SPECIFIC DETAILS — '+activeCategory.toUpperCase(),
      ...categoryRows.map((row) => row[0]+': '+(row[1] || 'Not provided')),
      '',
      'COVER IMAGE',
      selectedCover.name+' — '+formatBytes(selectedCover.size),
      '',
      'ORIGINAL FILES TO UPLOAD',
      ...selectedFiles.map((file,index) => (index+1)+'. '+file.name+' — '+formatBytes(file.size)+(file.type?' — '+file.type:'')),
      '',
      'CREATOR DECLARATIONS',
      'Ownership / distribution permission: '+(data.get('rightsConfirmed') || 'No'),
      'File safety confirmation: '+(data.get('safetyConfirmed') || 'No'),
      'Manual review acknowledgement: '+(data.get('reviewConfirmed') || 'No'),
      '',
      'IMPORTANT',
      'Upload the cover image, every original file listed above and this details file to the GeneArt secure file request.',
      'The files are not published automatically. Wait for GeneArt review and approval.',
      'Prepared at: '+new Date().toISOString()
    ];
    return lines.join('\n')+'\n';
  }
  form.addEventListener('submit',(event) => {
    event.preventDefault();
    if (!activeCategory) {
      setStatus('Choose a category first','Select one of the ten category buttons at the top to load its form.',false);
      categorySelector.scrollIntoView({behavior:'smooth',block:'center'});
      return;
    }
    if (!form.reportValidity()) return;
    if (!checkRequiredCheckboxGroups() || !validateFiles()) return;

    const data = new FormData(form);
    const safeName = String(data.get('assetName') || 'GeneArt_Asset').trim()
      .replace(/[^a-z0-9_-]+/gi,'_').replace(/^_+|_+$/g,'').slice(0,60) || 'GeneArt_Asset';
    const uploadWindow = window.open(UPLOAD_REQUEST_URL,'_blank');
    if (uploadWindow) uploadWindow.opener = null;

    const blob = new Blob([buildDetails(data)],{type:'text/plain;charset=utf-8'});
    const objectUrl = URL.createObjectURL(blob);
    const download = document.createElement('a');
    download.href = objectUrl;
    download.download = safeName+'_'+activeCategory.replace(/[^a-z0-9]+/gi,'_')+'_GeneArt_SubmissionDetails.txt';
    document.body.appendChild(download);
    download.click();
    download.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl),2000);

    if (uploadWindow) {
      setStatus('Submission details prepared — finish the secure upload',
        'Your category-specific details file was downloaded and the secure file-request page was opened. Add the cover image, all original files and the details file there. GeneArt has not received the files until that upload is completed.',true);
    } else {
      setStatus('Details prepared — open the secure upload link',
        'Your details file was downloaded. Your browser blocked the new tab, so use the secure file-request link above and add the cover image, original files and details file there.',true);
    }
  });

  document.addEventListener('keydown',(event) => {
    if (event.key === 'Escape') window.location.href = './#top';
  });
  window.addEventListener('pagehide',revokePreviews,{once:true});
  destinationLink.href = UPLOAD_REQUEST_URL;
  renderCategoryButtons();

  // Receive files opened from the operating system through the installed PWA.
  // Files are routed into the existing category-specific creator submission form.
  if ("launchQueue" in window && typeof window.launchQueue.setConsumer === "function") {
    window.launchQueue.setConsumer(async (launchParams) => {
      if (!launchParams || !Array.isArray(launchParams.files) || !launchParams.files.length) return;

      try {
        const openedFiles = await Promise.all(launchParams.files.map(handle => handle.getFile()));
        const extensionOfFile = (file) => extensionOf(file && file.name);
        const categoryForFile = (file) => {
          const ext = extensionOfFile(file);
          if ([".vrm", ".vroid"].includes(ext)) return "VRoid / VRM";
          if ([".fbx", ".obj", ".glb", ".gltf", ".blend", ".usd", ".usdz", ".abc", ".stl", ".3ds", ".ma", ".mb"].includes(ext)) return "3D Models";
          if ([".wav", ".mp3", ".ogg", ".flac", ".aiff", ".aif", ".m4a", ".aac", ".opus"].includes(ext)) return "Audio";
          if ([".sbsar", ".exr", ".hdr", ".tga", ".tif", ".tiff"].includes(ext)) return "Textures & Materials";
          if ([".png", ".jpg", ".jpeg", ".webp", ".svg", ".psd", ".ai", ".kra", ".clip", ".pdf", ".eps"].includes(ext)) return "Art";
          return "";
        };

        const firstSupported = openedFiles.find(file => categoryForFile(file));
        if (!firstSupported) {
          setStatus("File received — choose a category",
            "GeneArt received the file-open request, but its format is not mapped to an upload category. Choose a category manually and add the file from this device.", false);
          return;
        }

        const category = categoryForFile(firstSupported);
        const categoryFilesToAdd = openedFiles.filter(file =>
          CATEGORY_CONFIG[category].extensions.includes(extensionOfFile(file))
        );

        selectCategory(category);
        addFiles(categoryFilesToAdd);
        setCategoryStatusForFiles();

        const skipped = openedFiles.length - categoryFilesToAdd.length;
        setStatus(
          "Files opened in GeneArt",
          categoryFilesToAdd.length + " supported file(s) added to the " + category + " form." +
          (skipped ? " " + skipped + " file(s) with a different format were not added; choose their matching category separately." : "") +
          " Review the details and files before submitting.",
          true
        );
      } catch (error) {
        setStatus("Could not open the selected files",
          "The browser could not pass one or more files to GeneArt. Open the Upload page and select them manually.", false);
      }
    });
  }
})();