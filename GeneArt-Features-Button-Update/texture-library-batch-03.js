/* GeneArt texture batch 03 — 30 additional Poly Haven CC0 materials.
   Previews: 640px WebP thumbnails served by Poly Haven's CDN.
   Resolution buttons: direct 1K and 2K diffuse JPG downloads.
   Full PBR maps and alternate formats remain available from each source page. */
(function () {
  'use strict';
  if (typeof ASSETS === 'undefined' || !Array.isArray(ASSETS)) {
    console.error('GeneArt texture batch 03: base catalogue unavailable; additions were not applied.');
    return;
  }

  const materials = [
  {
    "id": "bamboo_wall_03",
    "name": "Bamboo Wall 03",
    "group": "Bamboo & Natural Surfaces",
    "description": "A natural bamboo wall surface made from closely arranged bamboo pieces with visible grain, warm straw-to-honey tones and subtle spacing between the woven or panelled elements. A useful material for tropical interiors, huts, garden structures and lightweight architectural details.",
    "tags": [
      "bamboo",
      "wall",
      "natural",
      "woven",
      "tropical",
      "wood",
      "architecture"
    ]
  },
  {
    "id": "marble_cliff_05",
    "name": "Marble Cliff 05",
    "group": "Marble & Stone",
    "description": "A weathered marble surface with soft beige and grey mineral veining, irregular striations and natural stone variation. Suitable for cliff faces, rock props, carved stone, terrain meshes and large-scale architectural surfaces.",
    "tags": [
      "marble",
      "cliff",
      "stone",
      "rock",
      "mineral",
      "veining",
      "terrain"
    ]
  },
  {
    "id": "marble_cliff_06",
    "name": "Marble Cliff 06",
    "group": "Marble & Stone",
    "description": "A distinct natural marble cliff material with layered mineral colour, uneven erosion marks and fractured stone detail. Designed for rocky landscapes, canyon walls, terrain blending, sculpted rock and environment art.",
    "tags": [
      "marble",
      "cliff",
      "stone",
      "rock",
      "erosion",
      "terrain",
      "natural"
    ]
  },
  {
    "id": "marble_rock_03",
    "name": "Marble Rock 03",
    "group": "Marble & Stone",
    "description": "A rugged marble rock surface with varied stone tones, subtle mineral streaks and irregular natural relief. Useful for close-up rock meshes, boulders, cliff assets, stone set dressing and outdoor environments.",
    "tags": [
      "marble",
      "rock",
      "stone",
      "boulder",
      "mineral",
      "natural",
      "environment"
    ]
  },
  {
    "id": "curly_teddy_checkered",
    "name": "Curly Teddy Checkered",
    "group": "Textiles & Upholstery",
    "description": "A soft curly-pile teddy textile with a repeating checkered pattern and plush raised fibres. Works well for cushions, blankets, upholstered furniture, clothing details, soft props and stylised fabric close-ups.",
    "tags": [
      "fabric",
      "textile",
      "teddy",
      "plush",
      "curly pile",
      "checkered",
      "upholstery"
    ]
  },
  {
    "id": "crepe_satin",
    "name": "Crepe Satin",
    "group": "Textiles & Upholstery",
    "description": "A fine satin textile with a smooth reflective finish and gentle crepe-like surface variation. Suitable for draped cloth, premium upholstery, fashion garments, curtains, decorative fabrics and close-up material studies.",
    "tags": [
      "fabric",
      "textile",
      "satin",
      "crepe",
      "silk-like",
      "cloth",
      "fashion"
    ]
  },
  {
    "id": "ribbed_corduroy",
    "name": "Ribbed Corduroy",
    "group": "Textiles & Upholstery",
    "description": "A corduroy fabric with clearly defined parallel ribs and a soft woven surface. Designed for furniture upholstery, jackets, cushions, padded props, clothing and tactile close-up textile work.",
    "tags": [
      "corduroy",
      "fabric",
      "textile",
      "ribbed",
      "upholstery",
      "cloth",
      "woven"
    ]
  },
  {
    "id": "dirty_carpet",
    "name": "Dirty Carpet",
    "group": "Textiles & Flooring",
    "description": "A worn carpet surface with flattened fibres, faded colour and irregular dirt and use marks. Useful for abandoned interiors, old offices, hallways, lived-in rooms, game environments and architectural visualisation.",
    "tags": [
      "carpet",
      "flooring",
      "fabric",
      "worn",
      "dirty",
      "interior",
      "aged"
    ]
  },
  {
    "id": "wood_table_worn",
    "name": "Wood Table Worn",
    "group": "Wood & Timber",
    "description": "A used timber surface with visible wood grain, scratches, softened edges and uneven wear. Suitable for tabletops, furniture props, workshop benches, rustic interiors, wooden assets and close-up prop materials.",
    "tags": [
      "wood",
      "table",
      "timber",
      "worn",
      "scratched",
      "furniture",
      "grain"
    ]
  },
  {
    "id": "slumped_mortar_brick",
    "name": "Slumped Mortar Brick",
    "group": "Brick & Masonry",
    "description": "A weathered brick-and-mortar surface with irregular mortar lines, softened brick edges and aged masonry variation. Ideal for old walls, damaged buildings, industrial environments, ruins and architectural props.",
    "tags": [
      "brick",
      "mortar",
      "masonry",
      "wall",
      "aged",
      "weathered",
      "architecture"
    ]
  },
  {
    "id": "brick_pavement_03",
    "name": "Brick Pavement 03",
    "group": "Brick & Paving",
    "description": "An outdoor brick pavement made from closely fitted rectangular blocks with worn surfaces, uneven edges and dark recessed joints. Useful for streets, courtyards, pathways, plazas and historical environment scenes.",
    "tags": [
      "brick",
      "pavement",
      "paving",
      "street",
      "floor",
      "outdoor",
      "masonry"
    ]
  },
  {
    "id": "pavement_03",
    "name": "Pavement 03",
    "group": "Concrete & Paving",
    "description": "A rough outdoor pavement material with weathering, surface variation and the character of a frequently used pedestrian or service path. Suitable for sidewalks, alleys, courtyards, roadsides and urban environments.",
    "tags": [
      "pavement",
      "sidewalk",
      "concrete",
      "outdoor",
      "path",
      "urban",
      "floor"
    ]
  },
  {
    "id": "cobblestone_floor_001",
    "name": "Cobblestone Floor 001",
    "group": "Stone & Paving",
    "description": "An irregular cobblestone floor with individually varied stones and dark joints that create a traditional hand-laid surface. Useful for medieval streets, old town squares, courtyards, paths and historic game environments.",
    "tags": [
      "cobblestone",
      "stone",
      "floor",
      "paving",
      "medieval",
      "street",
      "historic"
    ]
  },
  {
    "id": "asphalt_05",
    "name": "Asphalt 05",
    "group": "Road & Asphalt",
    "description": "A road asphalt material with a granular bitumen surface and subtle aggregate variation. Suitable for roads, parking areas, service lanes, urban streets, racetracks and vehicle environments.",
    "tags": [
      "asphalt",
      "road",
      "bitumen",
      "street",
      "parking",
      "aggregate",
      "pavement"
    ]
  },
  {
    "id": "moss_wood",
    "name": "Moss Wood",
    "group": "Wood & Natural Surfaces",
    "description": "Aged timber planks with weathered grain, cracks and natural green moss growth. Useful for forest paths, damp decks, abandoned structures, woodland props, old fences and outdoor environment blending.",
    "tags": [
      "wood",
      "moss",
      "weathered",
      "forest",
      "planks",
      "aged",
      "nature"
    ]
  },
  {
    "id": "mossy_rock",
    "name": "Mossy Rock",
    "group": "Rock & Terrain",
    "description": "A natural rock surface with rough fractured stone, patches of moss and organic weathering. Suitable for boulders, forest floors, damp cliffs, woodland terrain, caves and outdoor environment assets.",
    "tags": [
      "rock",
      "moss",
      "stone",
      "forest",
      "terrain",
      "weathered",
      "natural"
    ]
  },
  {
    "id": "fine_grained_wood",
    "name": "Fine Grained Wood",
    "group": "Wood & Timber",
    "description": "A fine-grained timber surface with subtle linear grain, natural tonal variation and a lightly aged finish. A versatile choice for furniture, panels, trim, interior props, wood floors and close-up modelling.",
    "tags": [
      "wood",
      "timber",
      "grain",
      "fine grain",
      "furniture",
      "panel",
      "interior"
    ]
  },
  {
    "id": "concrete_floor_painted",
    "name": "Concrete Floor Painted",
    "group": "Concrete & Industrial",
    "description": "A painted concrete floor showing worn coating, chipped areas and the roughness of an aged industrial surface. Useful for factories, garages, workshops, warehouses, service corridors and distressed interiors.",
    "tags": [
      "concrete",
      "painted",
      "floor",
      "industrial",
      "worn",
      "garage",
      "warehouse"
    ]
  },
  {
    "id": "rock_surface",
    "name": "Rock Surface",
    "group": "Rock & Terrain",
    "description": "A coarse natural rock material with irregular relief, earthy colour variation and weathered stone detail. Useful for rocky terrain, cliff meshes, boulders, canyon environments and natural landscape assets.",
    "tags": [
      "rock",
      "stone",
      "surface",
      "terrain",
      "cliff",
      "boulder",
      "natural"
    ]
  },
  {
    "id": "anti_slip_concrete",
    "name": "Anti Slip Concrete",
    "group": "Concrete & Industrial",
    "description": "A textured concrete surface with a repeated raised anti-slip pattern and a worn utilitarian finish. Designed for industrial walkways, ramps, loading areas, platforms, utility spaces and safety flooring.",
    "tags": [
      "concrete",
      "anti slip",
      "industrial",
      "floor",
      "ramp",
      "walkway",
      "pattern"
    ]
  },
  {
    "id": "coast_sand_01",
    "name": "Coast Sand 01",
    "group": "Sand & Ground",
    "description": "A coastal sand surface with natural grains, damp tonal variation and scattered small pebbles. Suitable for beaches, shorelines, tidal flats, coastal terrain, landscape scenes and shoreline transitions.",
    "tags": [
      "sand",
      "coast",
      "beach",
      "shore",
      "pebbles",
      "ground",
      "terrain"
    ]
  },
  {
    "id": "cobblestone_01",
    "name": "Cobblestone 01",
    "group": "Stone & Paving",
    "description": "A traditional cobblestone surface with individual rounded stones, uneven levels and dark joints between blocks. Ideal for old streets, courtyards, paths, village scenes and historical architecture.",
    "tags": [
      "cobblestone",
      "stone",
      "paving",
      "street",
      "floor",
      "old town",
      "historic"
    ]
  },
  {
    "id": "stone_embedded_concrete",
    "name": "Stone Embedded Concrete",
    "group": "Concrete & Stone",
    "description": "A rugged concrete surface with embedded stones and exposed aggregate, giving it a coarse utilitarian appearance. Useful for outdoor paving, retaining structures, paths, foundations and industrial environments.",
    "tags": [
      "concrete",
      "stone",
      "aggregate",
      "embedded",
      "paving",
      "outdoor",
      "rough"
    ]
  },
  {
    "id": "stone_pathway",
    "name": "Stone Pathway",
    "group": "Stone & Paving",
    "description": "A weathered stone pathway surface with uneven slabs, natural colour shifts and worn edges. Suitable for garden paths, old courtyards, rural walkways, ruins, landscape scenes and architectural exteriors.",
    "tags": [
      "stone",
      "pathway",
      "path",
      "slabs",
      "paving",
      "garden",
      "weathered"
    ]
  },
  {
    "id": "floor_bricks_02",
    "name": "Floor Bricks 02",
    "group": "Brick & Flooring",
    "description": "A brick floor surface with repeated masonry units, worn edges and tonal variation across the brick faces. Designed for old interiors, courtyards, industrial floors, workshops and historic architecture.",
    "tags": [
      "brick",
      "floor",
      "masonry",
      "paving",
      "worn",
      "interior",
      "historic"
    ]
  },
  {
    "id": "floor_pattern_01",
    "name": "Floor Pattern 01",
    "group": "Stone & Flooring",
    "description": "A patterned stone floor surface with repeating irregular units and contrasting joints. Useful for decorative paving, historic interiors, courtyards, pathways, plazas and architectural visualisation.",
    "tags": [
      "floor",
      "pattern",
      "stone",
      "paving",
      "decorative",
      "courtyard",
      "architecture"
    ]
  },
  {
    "id": "white_oak_veneer",
    "name": "White Oak Veneer",
    "group": "Wood Veneers",
    "description": "A light white-oak veneer with fine natural grain, subtle pore detail and a clean furniture-grade finish. Suitable for cabinetry, wall panels, furniture, doors, trim and contemporary interior design.",
    "tags": [
      "oak",
      "white oak",
      "veneer",
      "wood",
      "grain",
      "cabinetry",
      "furniture"
    ]
  },
  {
    "id": "smoked_walnut_veneer",
    "name": "Smoked Walnut Veneer",
    "group": "Wood Veneers",
    "description": "A rich smoked-walnut veneer with warm deep-brown colour, fine grain lines and a restrained satin appearance. Useful for premium furniture, cabinetry, feature walls, desk surfaces and high-end interiors.",
    "tags": [
      "walnut",
      "smoked walnut",
      "veneer",
      "wood",
      "brown",
      "furniture",
      "interior"
    ]
  },
  {
    "id": "teak_veneer",
    "name": "Teak Veneer",
    "group": "Wood Veneers",
    "description": "A warm teak veneer with natural grain detail, subtle knots and the golden-brown tonal range of teak timber. Designed for furniture, marine interiors, cabinetry, wall panels, trim and decorative woodwork.",
    "tags": [
      "teak",
      "veneer",
      "wood",
      "timber",
      "grain",
      "furniture",
      "cabinetry"
    ]
  },
  {
    "id": "japanese_cedar_planks",
    "name": "Japanese Cedar Planks",
    "group": "Wood & Timber",
    "description": "A Japanese cedar plank surface with long-grain timber detail, natural tonal variation and a rustic sawn-wood character. Suitable for exterior cladding, timber walls, sheds, traditional architecture and wood props.",
    "tags": [
      "cedar",
      "japanese cedar",
      "wood",
      "planks",
      "timber",
      "cladding",
      "architecture"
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

  console.info('GeneArt Poly Haven texture batch 03:', {
    requested: materials.length,
    added: added,
    duplicateEntriesSkipped: skipped,
    previewFormat: 'WebP',
    previewDimensions: '640 × 640'
  });
})();
