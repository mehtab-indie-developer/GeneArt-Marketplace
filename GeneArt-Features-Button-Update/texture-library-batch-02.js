/* GeneArt texture batch 02 — 30 additional Poly Haven materials.
   Fast previews use 640px WebP thumbnails from Poly Haven's image CDN.
   Resolution buttons link directly to the source diffuse JPG at 1K and 2K.
   The complete PBR maps and alternate formats remain available on each source page. */
(function () {
  'use strict';
  if (typeof ASSETS === 'undefined' || !Array.isArray(ASSETS)) {
    console.error('GeneArt texture batch 02: base catalogue unavailable; additions were not applied.');
    return;
  }

  const materials = [
  {
    "id": "concrete_layers_02",
    "name": "Concrete Layers 02",
    "group": "Concrete Walls",
    "description": "A weathered grey concrete and plaster surface with chipped layers, rough board-form lines, fine cracks, dry dirt streaks and water staining. Useful for aged architectural walls, industrial interiors, ruins and environment props.",
    "tags": [
      "concrete",
      "plaster",
      "weathered",
      "cracked",
      "industrial",
      "wall",
      "grunge"
    ]
  },
  {
    "id": "marble_cliff_02",
    "name": "Marble Cliff 02",
    "group": "Stone & Rock",
    "description": "A natural, craggy marble rock surface with uneven sedimentary layers, dusty brown tones and deep fissures. Suitable for cliffs, rock formations, terrain meshes, canyon walls and large outdoor environment pieces.",
    "tags": [
      "marble",
      "rock",
      "cliff",
      "stone",
      "craggy",
      "sedimentary",
      "terrain"
    ]
  },
  {
    "id": "embedded_plank_flooring",
    "name": "Embedded Plank Flooring",
    "group": "Wood Flooring",
    "description": "Warm brown timber planks and end-grain blocks embedded in a light grout or mortar bed. The surface has varied wood grain and a worn matte finish, making it useful for rustic floors, workshops, old buildings and interior scenes.",
    "tags": [
      "wood",
      "planks",
      "flooring",
      "end grain",
      "grout",
      "worn",
      "interior"
    ]
  },
  {
    "id": "polar_fleece",
    "name": "Polar Fleece",
    "group": "Textiles & Leather",
    "description": "A soft cream-beige fleece textile with a dense napped pile and fluffy fibres. Designed for close-up fabric work such as blankets, jackets, soft props, clothing, cushions and cosy interior details.",
    "tags": [
      "fleece",
      "fabric",
      "textile",
      "soft",
      "plush",
      "clothing",
      "blanket"
    ]
  },
  {
    "id": "dark_wooden_planks",
    "name": "Dark Wooden Planks",
    "group": "Wood",
    "description": "Dark, aged timber boards with scratched and cracked grain, visible seams, worn edges and dusty surface variation. A strong choice for old floors, barns, docks, abandoned buildings and weathered wooden props.",
    "tags": [
      "wood",
      "dark wood",
      "planks",
      "weathered",
      "scratched",
      "floor",
      "timber"
    ]
  },
  {
    "id": "quatrefoil_jacquard_fabric",
    "name": "Quatrefoil Jacquard Fabric",
    "group": "Textiles & Leather",
    "description": "A rich burgundy woven jacquard textile with a raised quatrefoil brocade pattern and subtle sheen. Useful for upholstery, curtains, luxury furniture, decorative cushions, costume pieces and detailed fabric props.",
    "tags": [
      "fabric",
      "jacquard",
      "quatrefoil",
      "brocade",
      "burgundy",
      "upholstery",
      "woven"
    ]
  },
  {
    "id": "rebar_reinforced_concrete",
    "name": "Rebar Reinforced Concrete",
    "group": "Concrete Walls",
    "description": "A damaged concrete surface with exposed reinforcement, crumbling cement, cracked plaster and flaking painted areas. Suitable for construction sites, damaged buildings, post-apocalyptic environments and industrial assets.",
    "tags": [
      "concrete",
      "rebar",
      "reinforced",
      "cement",
      "damaged",
      "cracked",
      "industrial"
    ]
  },
  {
    "id": "waffle_pique_cotton",
    "name": "Waffle Pique Cotton",
    "group": "Textiles & Leather",
    "description": "Yellow cotton fabric with a clear recessed waffle-grid weave and a soft matte finish. Good for towels, robes, clothing, linens, textile close-ups and fabric-covered props.",
    "tags": [
      "cotton",
      "waffle",
      "pique",
      "fabric",
      "textile",
      "woven",
      "linen"
    ]
  },
  {
    "id": "knitted_fleece",
    "name": "Knitted Fleece",
    "group": "Textiles & Leather",
    "description": "A warm brown fleece textile with a dense knitted jersey structure and a soft insulating surface. Useful for sweaters, winter clothing, blankets, soft furnishings and close-up textile materials.",
    "tags": [
      "knit",
      "fleece",
      "fabric",
      "wool",
      "jersey",
      "soft",
      "winter clothing"
    ]
  },
  {
    "id": "mossy_brick_floor",
    "name": "Mossy Brick Floor",
    "group": "Brick & Paving",
    "description": "Weathered red-brown bricks arranged in a herringbone paving pattern, with worn edges, recessed joints, uneven relief and patches of green moss. Works well for garden paths, courtyards, old streets and abandoned outdoor scenes.",
    "tags": [
      "brick",
      "moss",
      "floor",
      "paving",
      "herringbone",
      "weathered",
      "outdoor"
    ]
  },
  {
    "id": "cracked_concrete",
    "name": "Cracked Concrete",
    "group": "Concrete Floors",
    "description": "A worn concrete surface broken into large irregular plates with deep jagged cracks, chipped edges and subtle warm-grey colour changes. Suitable for damaged floors, roads, ruins, construction areas and distressed environment art.",
    "tags": [
      "concrete",
      "cracked",
      "fractured",
      "floor",
      "damaged",
      "weathered",
      "grunge"
    ]
  },
  {
    "id": "wood_textured_concrete",
    "name": "Wood Textured Concrete",
    "group": "Concrete Walls",
    "description": "Stamped concrete with coarse vertical wood-grain impressions, brown-grey tones, visible seams, chips and weathered plaster texture. Useful for architectural walls, cast concrete forms, industrial spaces and stylised environment surfaces.",
    "tags": [
      "concrete",
      "wood grain",
      "stamped",
      "plaster",
      "wall",
      "rough",
      "industrial"
    ]
  },
  {
    "id": "terlenka",
    "name": "Terlenka",
    "group": "Textiles & Leather",
    "description": "A beige polyester textile with a fine woven structure and a slightly flexible, stretch-like surface. Useful for clothing, upholstery, fabric props, soft accessories and detailed garment materials.",
    "tags": [
      "polyester",
      "terlenka",
      "fabric",
      "woven",
      "textile",
      "apparel",
      "stretch"
    ]
  },
  {
    "id": "caban",
    "name": "Caban",
    "group": "Textiles & Leather",
    "description": "A warm orange wool-like fleece with a soft napped surface and visible fuzzy fibres. Suitable for coats, winter garments, blankets, cushions, upholstery and close-up soft-material work.",
    "tags": [
      "wool",
      "fleece",
      "fabric",
      "orange",
      "soft",
      "napped",
      "clothing"
    ]
  },
  {
    "id": "sapele_veneer",
    "name": "Sapele Veneer",
    "group": "Wood & Veneer",
    "description": "A warm reddish-brown hardwood veneer with fine linear grain and a smooth, subtly reflective surface. Useful for furniture panels, cabinets, doors, interior trim and polished wooden props.",
    "tags": [
      "sapele",
      "wood",
      "veneer",
      "hardwood",
      "grain",
      "furniture",
      "interior"
    ]
  },
  {
    "id": "rosewood_veneer_02",
    "name": "Rosewood Veneer 02",
    "group": "Wood & Veneer",
    "description": "A rich rosewood veneer with warm hardwood tones, fine natural grain and a restrained satin sheen. Suitable for premium cabinets, furniture faces, musical instrument details, trim and interior surfaces.",
    "tags": [
      "rosewood",
      "wood",
      "veneer",
      "hardwood",
      "grain",
      "furniture",
      "satin"
    ]
  },
  {
    "id": "bamboo_wall",
    "name": "Bamboo Wall",
    "group": "Wood & Paneling",
    "description": "A natural bamboo wall material with vertical culms, organic grain, subtle wear and a matte finish. Useful for tropical architecture, garden structures, interior wall panels, huts and decorative props.",
    "tags": [
      "bamboo",
      "wood",
      "wall",
      "paneling",
      "natural",
      "organic",
      "tropical"
    ]
  },
  {
    "id": "concrete_slab_wall_02",
    "name": "Concrete Slab Wall 02",
    "group": "Concrete Walls",
    "description": "A weathered precast concrete wall made from broad horizontal slab sections, with panel joints, discolouration, dirt streaks and patched cement. Good for industrial buildings, garages, retaining walls and urban environments.",
    "tags": [
      "concrete",
      "slab",
      "wall",
      "precast",
      "weathered",
      "architectural",
      "industrial"
    ]
  },
  {
    "id": "clay_plaster",
    "name": "Clay Plaster",
    "group": "Plaster & Stucco",
    "description": "A natural clay-based plaster surface with a matte, earthy finish and subtle irregular wall texture. Ideal for earthen architecture, rustic interiors, adobe walls, traditional buildings and natural material studies.",
    "tags": [
      "clay",
      "plaster",
      "wall",
      "stucco",
      "earth",
      "matte",
      "architecture"
    ]
  },
  {
    "id": "grey_stone_path",
    "name": "Grey Stone Path",
    "group": "Stone & Paving",
    "description": "A weathered grey stone path surface with irregular stone shapes, worn edges and natural surface variation. Suitable for garden paths, old courtyards, village streets, castle grounds and outdoor environment kits.",
    "tags": [
      "stone",
      "path",
      "paving",
      "grey",
      "weathered",
      "outdoor",
      "walkway"
    ]
  },
  {
    "id": "dirty_concrete",
    "name": "Dirty Concrete",
    "group": "Concrete Floors",
    "description": "A rough sandy concrete surface with mud stains, embedded grit, small organic debris and a worn outdoor finish. Useful for neglected walkways, construction sites, service yards, ground planes and gritty urban environments.",
    "tags": [
      "concrete",
      "dirty",
      "mud",
      "grit",
      "floor",
      "ground",
      "weathered"
    ]
  },
  {
    "id": "slate_floor_02",
    "name": "Slate Floor 02",
    "group": "Stone & Flooring",
    "description": "A slate-based floor material with dark natural stone variation and irregular mineral surface detail. Useful for tiled interiors, old buildings, kitchens, heritage architecture and stone flooring.",
    "tags": [
      "slate",
      "stone",
      "floor",
      "tile",
      "mineral",
      "interior",
      "natural"
    ]
  },
  {
    "id": "mixed_rock_tiles",
    "name": "Mixed Rock Tiles",
    "group": "Stone & Flooring",
    "description": "A mixed natural-rock tile surface with varied stone fragments, irregular shapes and contrasting mineral tones. Works for rustic floors, pathways, retaining walls, garden architecture and stylised stone environments.",
    "tags": [
      "rock",
      "stone",
      "tiles",
      "floor",
      "mixed stone",
      "natural",
      "paving"
    ]
  },
  {
    "id": "cobblestone_04",
    "name": "Cobblestone 04",
    "group": "Stone & Paving",
    "description": "An outdoor cobblestone paving material with individual rounded stone units, varied grey tones, surface wear and visible joints. Suitable for old streets, courtyards, village roads, plazas and medieval-style environments.",
    "tags": [
      "cobblestone",
      "stone",
      "paving",
      "street",
      "road",
      "courtyard",
      "outdoor"
    ]
  },
  {
    "id": "plastered_wall_05",
    "name": "Plastered Wall 05",
    "group": "Plaster & Stucco",
    "description": "A plastered wall surface for architectural interiors and exteriors, with a fine irregular finish and subtle material variation. Useful for painted or unpainted wall studies, room backgrounds, corridors and building facades.",
    "tags": [
      "plaster",
      "wall",
      "stucco",
      "architecture",
      "interior",
      "exterior",
      "surface"
    ]
  },
  {
    "id": "old_mosaic_floor",
    "name": "Old Mosaic Floor",
    "group": "Tiles & Flooring",
    "description": "An aged mosaic floor surface built from small repeated tile pieces, with a timeworn finish and varied tile-to-tile colour. Suitable for heritage interiors, bathhouses, old corridors, decorative floors and historic environment scenes.",
    "tags": [
      "mosaic",
      "floor",
      "tile",
      "old",
      "heritage",
      "pattern",
      "interior"
    ]
  },
  {
    "id": "concrete_block_wall",
    "name": "Concrete Block Wall",
    "group": "Concrete & Masonry",
    "description": "A rough masonry wall made from large concrete blocks with deep mortar joints, coarse aggregate detail and weathered surface variation. Good for exterior walls, industrial structures, barriers and urban environment assets.",
    "tags": [
      "concrete",
      "block",
      "wall",
      "masonry",
      "mortar",
      "rough",
      "exterior"
    ]
  },
  {
    "id": "stone_block_wall",
    "name": "Stone Block Wall",
    "group": "Stone & Masonry",
    "description": "A large-block stone wall material with natural variation between blocks, visible joints and rugged masonry detail. Suitable for castle walls, retaining walls, ruins, old buildings and rocky architectural structures.",
    "tags": [
      "stone",
      "block",
      "wall",
      "masonry",
      "castle",
      "ruins",
      "architecture"
    ]
  },
  {
    "id": "patterned_terracotta_tiling",
    "name": "Patterned Terracotta Tiling",
    "group": "Tiles & Flooring",
    "description": "A decorative terracotta tile surface with a repeating geometric pattern and warm fired-clay tones. Useful for Mediterranean interiors, courtyards, kitchens, traditional architecture and ornamental flooring.",
    "tags": [
      "terracotta",
      "tile",
      "pattern",
      "floor",
      "ceramic",
      "clay",
      "decorative"
    ]
  },
  {
    "id": "broken_brick_wall",
    "name": "Broken Brick Wall",
    "group": "Brick & Masonry",
    "description": "A crumbling red-brick wall with chipped, broken brick faces, rough edges, recessed mortar joints and weathered staining. Useful for ruins, demolished buildings, damaged facades, abandoned sites and destruction scenes.",
    "tags": [
      "brick",
      "wall",
      "broken",
      "damaged",
      "masonry",
      "ruins",
      "weathered"
    ]
  }
];
  const normalise = value => String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const seenIds = new Set(ASSETS.map(item => item && item.id).filter(Boolean));
  const seenNames = new Set(ASSETS.map(item => normalise(item && item.name)).filter(Boolean));
  const platforms = [
    { name: 'Blender', icon: 'B' },
    { name: 'Unreal Engine', icon: 'U' },
    { name: 'Unity', icon: '◈' },
    { name: 'Three.js', icon: '3' }
  ];

  let added = 0;
  let skipped = 0;
  materials.forEach(material => {
    const geneArtId = 'polyhaven-texture-' + material.id;
    const nameKey = normalise(material.name);
    if (seenIds.has(geneArtId) || seenIds.has(material.id) || seenNames.has(nameKey)) {
      skipped++;
      return;
    }

    const preview = 'https://cdn.polyhaven.com/asset_img/thumbs/' +
      material.id + '.png?width=640&height=640&format=webp';
    const oneK = 'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/' +
      material.id + '/' + material.id + '_diff_1k.jpg';
    const twoK = 'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/' +
      material.id + '/' + material.id + '_diff_2k.jpg';
    const source = 'https://polyhaven.com/a/' + material.id;

    ASSETS.push({
      id: geneArtId,
      name: material.name,
      category: 'Textures & Materials',
      type: '3d',
      price: 'Free',
      subcategories: [material.group, 'Textures'],
      shortDescription: material.description,
      description: material.description +
        ' The catalogue preview is delivered as a lightweight WebP thumbnail. Download the diffuse JPG directly in 1K or 2K; visit Poly Haven for the complete PBR maps, alternate formats and material information.',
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
      format: 'WebP preview · JPG diffuse · direct 1K / 2K downloads',
      fileSize: '640 × 640 WebP preview · 1K and 2K diffuse JPG · full PBR set on source page',
      compatibility: 'Blender · Unreal Engine · Unity · Three.js',
      wallpaperUse: '3D materials · architectural visualisation · game environments',
      platforms: platforms,
      license: 'CC0 1.0 · Poly Haven',
      creatorName: 'Poly Haven contributors',
      creatorUrl: source,
      sourceName: 'Poly Haven',
      tags: material.tags.concat(['Poly Haven', 'PBR', 'CC0', '1K', '2K']),
      featured: false,
      date: '2026-12-16',
      downloads: []
    });
    added++;
    seenIds.add(geneArtId);
    seenIds.add(material.id);
    seenNames.add(nameKey);
  });

  if (typeof renderCategories === 'function') renderCategories();
  if (typeof renderAssets === 'function') renderAssets();

  document.addEventListener('change', event => {
    const select = event.target && event.target.closest
      ? event.target.closest('[data-material-resolution]')
      : null;
    if (!select) return;
    const button = select.parentElement && select.parentElement.querySelector('[data-download-material]');
    if (!button || !/JPG MAP/i.test(button.textContent || '')) return;
    if (select.value === '1K' || select.value === '2K') {
      button.textContent = '↓ DOWNLOAD ' + select.value + ' JPG MAP';
    }
  });

  console.info('GeneArt Poly Haven texture batch 02:', {
    requested: materials.length,
    added: added,
    duplicateEntriesSkipped: skipped,
    previewFormat: 'WebP',
    previewDimensions: '640 × 640'
  });
})();