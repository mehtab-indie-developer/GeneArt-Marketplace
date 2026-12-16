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