/* GeneArt texture additions — 20 distinct Poly Haven CC0 materials.
   Each listing links directly to the 1K and 2K diffuse JPG. The source page provides
   the complete PBR map set and any additional available formats. */
(function () {
  'use strict';
  if (typeof ASSETS === 'undefined' || !Array.isArray(ASSETS)) {
    console.error('GeneArt textures: base catalogue unavailable; additions were not applied.');
    return;
  }

  const materials = [
  {
    "id": "black_painted_planks",
    "name": "Black Painted Planks",
    "group": "Wood",
    "tags": [
      "wood",
      "painted",
      "planks",
      "black wood"
    ]
  },
  {
    "id": "walnut_veneer_02",
    "name": "Walnut Veneer 02",
    "group": "Wood",
    "tags": [
      "walnut",
      "wood",
      "veneer",
      "interior"
    ]
  },
  {
    "id": "oak_wood_planks",
    "name": "Oak Wood Planks",
    "group": "Wood",
    "tags": [
      "oak",
      "wood",
      "planks",
      "flooring"
    ]
  },
  {
    "id": "coated_pine",
    "name": "Coated Pine",
    "group": "Wood",
    "tags": [
      "pine",
      "wood",
      "coated",
      "timber"
    ]
  },
  {
    "id": "roof_tiles_14",
    "name": "Roof Tiles 14",
    "group": "Roofing",
    "tags": [
      "roof",
      "tiles",
      "ceramic",
      "clay"
    ]
  },
  {
    "id": "clay_roof_tiles_03",
    "name": "Clay Roof Tiles 03",
    "group": "Roofing",
    "tags": [
      "clay",
      "roof",
      "tiles",
      "ceramic"
    ]
  },
  {
    "id": "terracotta_floor_tiles",
    "name": "Terracotta Floor Tiles",
    "group": "Tiles",
    "tags": [
      "terracotta",
      "floor",
      "tiles",
      "ceramic"
    ]
  },
  {
    "id": "interior_tiles",
    "name": "Interior Tiles",
    "group": "Tiles",
    "tags": [
      "interior",
      "tiles",
      "floor",
      "ceramic"
    ]
  },
  {
    "id": "long_white_tiles",
    "name": "Long White Tiles",
    "group": "Tiles",
    "tags": [
      "white",
      "tiles",
      "wall",
      "ceramic"
    ]
  },
  {
    "id": "concrete_wall_009",
    "name": "Concrete Wall 009",
    "group": "Concrete",
    "tags": [
      "concrete",
      "wall",
      "architectural"
    ]
  },
  {
    "id": "granite_tile",
    "name": "Granite Tile",
    "group": "Stone",
    "tags": [
      "granite",
      "stone",
      "tile",
      "floor"
    ]
  },
  {
    "id": "brushed_concrete_04",
    "name": "Brushed Concrete 04",
    "group": "Concrete",
    "tags": [
      "concrete",
      "brushed",
      "cement",
      "floor"
    ]
  },
  {
    "id": "hessian_230",
    "name": "Hessian 230",
    "group": "Fabric",
    "tags": [
      "hessian",
      "burlap",
      "fabric",
      "woven"
    ]
  },
  {
    "id": "rough_linen",
    "name": "Rough Linen",
    "group": "Fabric",
    "tags": [
      "linen",
      "fabric",
      "woven",
      "cloth"
    ]
  },
  {
    "id": "cotton_jersey",
    "name": "Cotton Jersey",
    "group": "Fabric",
    "tags": [
      "cotton",
      "jersey",
      "fabric",
      "cloth"
    ]
  },
  {
    "id": "velour_velvet",
    "name": "Velour Velvet",
    "group": "Fabric",
    "tags": [
      "velour",
      "velvet",
      "fabric",
      "soft"
    ]
  },
  {
    "id": "poly_wool_herringbone",
    "name": "Poly Wool Herringbone",
    "group": "Fabric",
    "tags": [
      "wool",
      "herringbone",
      "fabric",
      "woven"
    ]
  },
  {
    "id": "denim_fabric_06",
    "name": "Denim Fabric 06",
    "group": "Fabric",
    "tags": [
      "denim",
      "jeans",
      "fabric",
      "textile"
    ]
  },
  {
    "id": "brown_leather",
    "name": "Brown Leather",
    "group": "Leather",
    "tags": [
      "leather",
      "brown",
      "upholstery",
      "material"
    ]
  },
  {
    "id": "leather_white",
    "name": "Leather White",
    "group": "Leather",
    "tags": [
      "leather",
      "white",
      "upholstery",
      "material"
    ]
  }
];
  const seenIds = new Set(ASSETS.map(item => item && item.id).filter(Boolean));
  const normalise = value => String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const seenNames = new Set(ASSETS.map(item => normalise(item && item.name)).filter(Boolean));
  const platformList = [
    { name: 'Blender', icon: 'B' },
    { name: 'Unreal Engine', icon: 'U' },
    { name: 'Unity', icon: '◈' },
    { name: 'Three.js', icon: '3' }
  ];

  let added = 0;
  let skipped = 0;
  materials.forEach(material => {
    const nameKey = normalise(material.name);
    if (seenIds.has('polyhaven-texture-' + material.id) || seenNames.has(nameKey)) {
      skipped++;
      return;
    }
    const preview = 'https://cdn.polyhaven.com/asset_img/thumbs/' + material.id + '.png?width=640&height=640&format=webp';
    const oneK = 'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/' + material.id + '/' + material.id + '_diff_1k.jpg';
    const twoK = 'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/' + material.id + '/' + material.id + '_diff_2k.jpg';
    const source = 'https://polyhaven.com/a/' + material.id;
    ASSETS.push({
      id: 'polyhaven-texture-' + material.id,
      name: material.name,
      category: 'Textures & Materials',
      type: '3d',
      price: 'Free',
      subcategories: [material.group, 'Textures'],
      image: preview,
      materialMaps: { base: preview },
      polyhavenType: 'texture',
      polyhavenId: material.id,
      polyhavenPage: source,
      polyhavenDownloads: { '1k': oneK, '2k': twoK },
      resolutions: [
        { label: '1K', size: '1024 × 1024', kind: 'file', url: oneK },
        { label: '2K', size: '2048 × 2048', kind: 'file', url: twoK }
      ],
      description: material.name + ' is a CC0 surface texture from Poly Haven. Download the diffuse JPG directly in 1K or 2K. Open the source page for the complete PBR texture maps and other available formats.',
      format: 'JPG diffuse · direct 1K / 2K downloads',
      fileSize: '1K and 2K diffuse JPG files · complete PBR set on Poly Haven',
      compatibility: 'Blender · Unreal Engine · Unity · Three.js',
      wallpaperUse: '3D materials · Blender · Unreal Engine · Unity',
      platforms: platformList,
      license: 'CC0 1.0 · Poly Haven',
      creatorName: 'Poly Haven',
      creatorUrl: source,
      tags: material.tags.concat(['Poly Haven', 'PBR', 'CC0', '1K', '2K']),
      featured: false,
      date: '2026-12-16',
      downloads: []
    });
    seenIds.add('polyhaven-texture-' + material.id);
    seenNames.add(nameKey);
    added++;
  });

  if (typeof renderCategories === 'function') renderCategories();
  if (typeof renderAssets === 'function') renderAssets();

  // Keep the download button in sync with the selected 1K / 2K diffuse map.
  document.addEventListener('change', event => {
    const select = event.target && event.target.closest
      ? event.target.closest('[data-material-resolution]')
      : null;
    if (!select) return;
    const button = select.parentElement && select.parentElement.querySelector('[data-download-material]');
    const selected = String(select.value || '').toUpperCase();
    const resolution = selected.startsWith('1K') ? '1K' : selected.startsWith('2K') ? '2K' : '';
    if (!button || !resolution) return;
    if (/JPG MAP/i.test(button.textContent || '') || selected.includes('JPG')) {
      button.textContent = '↓ DOWNLOAD ' + resolution + ' JPG MAP';
    } else {
      button.textContent = '↓ DOWNLOAD ' + resolution + ' PBR ZIP';
    }
  });

  console.info('GeneArt Poly Haven texture additions:', {
    requested: materials.length,
    added: added,
    duplicatesSkipped: skipped
  });
})();
/* GeneArt texture batch 3 — 30 additional Poly Haven CC0 materials. */
(function(){'use strict';if(typeof ASSETS==='undefined'||!Array.isArray(ASSETS))return;
const materials=[{"id":"concrete","name":"Concrete","group":"Concrete","tags":["concrete","weathered","wall","pbr"]},{"id":"concrete_layers","name":"Concrete Layers","group":"Concrete","tags":["concrete","cracked","wall","pbr"]},{"id":"concrete_pavement","name":"Concrete Pavement","group":"Concrete","tags":["pavers","pavement","aggregate","outdoor"]},{"id":"smooth_concrete_floor","name":"Smooth Concrete Floor","group":"Concrete","tags":["concrete","floor","worn","interior"]},{"id":"stone_wall","name":"Stone Wall","group":"Stone","tags":["stone","wall","weathered","masonry"]},{"id":"metal_plate_02","name":"Metal Plate 02","group":"Metal","tags":["metal","steel","rusted","industrial"]},{"id":"metal_plate","name":"Metal Plate","group":"Metal","tags":["metal","steel","diamond plate","industrial"]},{"id":"beige_wall_002","name":"Beige Wall 002","group":"Concrete","tags":["beige","paint","wall","plaster"]},{"id":"bi_stretch","name":"Bi Stretch","group":"Fabric","tags":["polyester","fabric","woven","textile"]},{"id":"bicolour_gravel","name":"Bicolour Gravel","group":"Ground","tags":["gravel","pebbles","ground","outdoor"]},{"id":"bitumen","name":"Bitumen","group":"Asphalt","tags":["bitumen","asphalt","roofing","rough"]},{"id":"black_oak_veneer","name":"Black Oak Veneer","group":"Wood","tags":["oak","wood","veneer","grain"]},{"id":"grass_ground","name":"Grass Ground","group":"Ground","tags":["grass","ground","vegetation","terrain"]},{"id":"white_stucco","name":"White Stucco","group":"Concrete","tags":["stucco","white","plaster","wall"]},{"id":"white_stucco_02","name":"White Stucco 02","group":"Concrete","tags":["stucco","white","wall","plaster"]},{"id":"raw_wooden_floor_01","name":"Raw Wooden Floor 01","group":"Wood","tags":["wood","floor","raw","planks"]},{"id":"stacked_brick_wall","name":"Stacked Brick Wall","group":"Brick","tags":["brick","wall","masonry","red"]},{"id":"herringbone_concrete_tile_03","name":"Herringbone Concrete Tile 03","group":"Concrete","tags":["concrete","tile","herringbone","floor"]},{"id":"forest_ground_06","name":"Forest Ground 06","group":"Ground","tags":["forest","soil","leaves","terrain"]},{"id":"farm_soil","name":"Farm Soil","group":"Ground","tags":["soil","earth","farm","terrain"]},{"id":"hinoki_planks","name":"Hinoki Planks","group":"Wood","tags":["hinoki","wood","planks","floor"]},{"id":"dark_rock","name":"Dark Rock","group":"Stone","tags":["rock","dark","stone","natural"]},{"id":"oak_veneer_05","name":"Oak Veneer 05","group":"Wood","tags":["oak","wood","veneer","grain"]},{"id":"old_wooden_floor_03","name":"Old Wooden Floor 03","group":"Wood","tags":["wood","floor","aged","weathered"]},{"id":"rocky_terrain_02","name":"Rocky Terrain 02","group":"Ground","tags":["rock","terrain","ground","natural"]},{"id":"rock_wall_17","name":"Rock Wall 17","group":"Stone","tags":["rock","wall","stone","natural"]},{"id":"dark_rock_02","name":"Dark Rock 02","group":"Stone","tags":["rock","dark","stone","natural"]},{"id":"dry_river_pebbles","name":"Dry River Pebbles","group":"Ground","tags":["river","pebbles","stone","ground"]},{"id":"multicolored_pebble_floor","name":"Multicolored Pebble Floor","group":"Stone","tags":["pebbles","floor","stone","multicolor"]},{"id":"gravel_embedded_concrete_02","name":"Gravel Embedded Concrete 02","group":"Concrete","tags":["concrete","gravel","aggregate","floor"]}];
const norm=v=>String(v||'').toLowerCase().replace(/[^a-z0-9]/g,'');
const ids=new Set(ASSETS.map(x=>x&&x.id).filter(Boolean)),names=new Set(ASSETS.map(x=>norm(x&&x.name)).filter(Boolean));
const platforms=[{name:'Blender',icon:'B'},{name:'Unreal Engine',icon:'U'},{name:'Unity',icon:'◈'},{name:'Three.js',icon:'3'}];let added=0,skipped=0;
materials.forEach(m=>{const id='polyhaven-texture-'+m.id,key=norm(m.name);if(ids.has(id)||names.has(key)){skipped++;return;}
const preview='https://cdn.polyhaven.com/asset_img/thumbs/'+m.id+'.png?width=640&height=640&format=webp',one='https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/'+m.id+'/'+m.id+'_diff_1k.jpg',two='https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/'+m.id+'/'+m.id+'_diff_2k.jpg',source='https://polyhaven.com/a/'+m.id;
ASSETS.push({id,name:m.name,category:'Textures & Materials',type:'3d',price:'Free',subcategories:[m.group,'Textures'],image:preview,materialMaps:{base:preview},polyhavenType:'texture',polyhavenId:m.id,polyhavenPage:source,polyhavenDownloads:{'1k':one,'2k':two},resolutions:[{label:'1K',size:'1024 × 1024',kind:'file',url:one},{label:'2K',size:'2048 × 2048',kind:'file',url:two}],description:m.name+' is a CC0 PBR surface texture from Poly Haven. Download the diffuse JPG directly in 1K or 2K. Open the source page for the complete PBR map set, author information and available formats.',format:'JPG diffuse · direct 1K / 2K downloads',fileSize:'1K and 2K diffuse JPG · complete PBR maps on Poly Haven',compatibility:'Blender · Unreal Engine · Unity · Three.js',platforms,license:'CC0 1.0 · Poly Haven',creatorName:'Poly Haven',creatorUrl:source,tags:m.tags.concat(['Poly Haven','PBR','CC0','1K','2K']),featured:false,date:'2026-12-16',downloads:[]});ids.add(id);names.add(key);added++;});
if(typeof renderCategories==='function')renderCategories();if(typeof renderAssets==='function')renderAssets();console.info('GeneArt Poly Haven batch 3:',{requested:materials.length,added,duplicatesSkipped:skipped});})();


// Stable texture browsing controls. Capture handlers keep category, subcategory
// and search interactions working after the grids and filter chips are rebuilt.
(() => {
  if (window.__geneArtTextureBrowseControlsInstalled) return;
  window.__geneArtTextureBrowseControlsInstalled = true;

  const eventElement = event => event.target instanceof Element
    ? event.target
    : event.target && event.target.parentElement instanceof Element
      ? event.target.parentElement
      : null;

  const scrollExploreIntoView = () => {
    const section = document.getElementById('explore');
    if (!section) return;
    const header = document.querySelector('.site-header');
    const headerOffset = header ? Math.max(0, header.getBoundingClientRect().height) : 0;
    const top = Math.max(0, section.getBoundingClientRect().top + window.scrollY - headerOffset - 12);
    window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  document.addEventListener('click', event => {
    const target = eventElement(event);
    if (!target) return;

    const categoryButton = target.closest('#categoryGrid [data-category]');
    if (categoryButton) {
      event.preventDefault();
      event.stopImmediatePropagation();
      try {
        if (typeof chooseCategory !== 'function') throw new Error('Category navigation is unavailable.');
        chooseCategory(categoryButton.dataset.category || 'all');
        window.requestAnimationFrame(scrollExploreIntoView);
      } catch (error) {
        console.error('GeneArt category navigation failed:', error);
        if (typeof showToast === 'function') showToast('This category could not be opened. Please try again.');
      }
      return;
    }

    const subcategoryButton = target.closest('#materialSubcategoryFilters [data-asset-subcategory]');
    if (!subcategoryButton) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    try {
      if (typeof state === 'undefined' || typeof renderAssets !== 'function') {
        throw new Error('Texture filters are not ready.');
      }
      const host = document.getElementById('materialSubcategoryFilters');
      const oldOptions = host && host.querySelector('.mat-subcat-filter-options');
      const oldScrollLeft = oldOptions ? oldOptions.scrollLeft : 0;
      state.subcategory = subcategoryButton.dataset.assetSubcategory || 'all';
      state.audioVisibleLimit = 30;
      renderAssets();
      window.requestAnimationFrame(() => {
        const nextHost = document.getElementById('materialSubcategoryFilters');
        const nextOptions = nextHost && nextHost.querySelector('.mat-subcat-filter-options');
        if (nextOptions) nextOptions.scrollLeft = oldScrollLeft;
      });
    } catch (error) {
      console.error('GeneArt texture subcategory filter failed:', error);
      if (typeof showToast === 'function') showToast('This texture filter could not be applied. Please try again.');
    }
  }, true);

  const updateSearch = event => {
    const input = eventElement(event);
    if (!input || !input.matches('#assetSearch')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    try {
      if (typeof state === 'undefined' || typeof renderAssets !== 'function') return;
      state.search = String(input.value || '').trim();
      state.audioVisibleLimit = 30;
      renderAssets();
    } catch (error) {
      console.error('GeneArt live asset search failed:', error);
    }
  };
  document.addEventListener('input', updateSearch, true);
  document.addEventListener('search', updateSearch, true);
})();
