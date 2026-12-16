(function () {
  'use strict';

  // Creator-hosted packs are catalogued with source previews and license notes.
  // Their source ZIPs remain hosted by the publishers/CDNs; GeneArt does not
  // claim ownership of these third-party files.
  if (typeof ASSETS === 'undefined' || !Array.isArray(ASSETS)) return;

  const sourcePacks = [
    {
      id: 'kenney-ui-pack-430',
      name: 'Kenney UI Pack — 430+ Elements',
      category: 'UI',
      type: 'ui',
      price: 'Free',
      image: 'https://cdn.codexve.cn/oga-ui-pack/preview-1247.png',
      previewImages: [
        'https://cdn.codexve.cn/oga-ui-pack/preview-1247.png',
        'https://cdn.codexve.cn/oga-ui-pack/sample-126.png'
      ],
      description: 'A broad, colourful game-interface set with more than 430 UI elements: buttons, panels, sliders, icons and interface controls. Includes PNG and vector resources plus bonus fonts and UI sound effects. The primary source is Kenney; the direct ZIP option is a third-party CDN mirror, so use the official source link to verify the current release and licence.',
      format: '430+ elements · PNG · SVG · TTF fonts · OGG interface sounds',
      fileSize: 'About 1.2 MB ZIP',
      compatibility: 'Unity · Godot · GameMaker · Figma · Inkscape · Illustrator · Web',
      creatorName: 'Kenney',
      creatorUrl: 'https://kenney.nl/assets/ui-pack',
      license: 'Creative Commons CC0 1.0 Universal — free personal and commercial use; attribution is not required. Check the source page for current terms.',
      downloads: [
        {
          label: 'Free download on itch.io',
          platform: '1.1 MB ZIP · choose the $0 option',
          url: 'https://kenney-assets.itch.io/ui-pack'
        },
        {
          label: 'Official Kenney source & licence',
          platform: 'Kenney.nl · CC0',
          url: 'https://kenney.nl/assets/ui-pack'
        },
        {
          label: 'Direct ZIP mirror (optional)',
          platform: 'About 1.2 MB · third-party CDN mirror',
          url: 'https://cdn.codexve.cn/oga-ui-pack/kenney-ui-pack.zip'
        }
      ],
      tags: ['kenney', 'ui', 'game ui', 'buttons', 'panels', 'sliders', 'icons', '2d', 'cc0', 'unity', 'godot', 'gamemaker'],
      featured: true,
      date: '2026-12-16'
    },
    {
      id: 'annomotion-dark-fantasy-ui-hud',
      name: 'AnnoMotion — Dark Fantasy UI & HUD Kit',
      category: 'UI',
      type: 'ui',
      price: 'Free',
      image: 'https://annomotion.studio/public/packs/dark-fantasy-ui-hud-kit/media/thumb',
      previewImages: [
        'https://annomotion.studio/public/packs/dark-fantasy-ui-hud-kit/media/thumb'
      ],
      description: 'Forty transparent dark-fantasy interface pieces: carved stone and iron buttons in idle, hover, pressed and disabled states, parchment dialogue panels, portrait frames, status bars, inventory tiles, sliders and HUD glyphs. The creator states that the pack is CC0 and may be used, modified and redistributed commercially without attribution.',
      format: '40 transparent UI pieces · buttons · panels · portrait frames · status bars · inventory · sliders',
      fileSize: '8.6 MB · 2 files',
      compatibility: 'Unity · Godot · Unreal Engine · Figma · Photoshop · any PNG editor',
      creatorName: 'AnnoMotion / ArcadeOn Studios',
      creatorUrl: 'https://annomotion.studio/public/packs/dark-fantasy-ui-hud-kit',
      license: 'CC0 1.0 Universal — creator states commercial use, modification and redistribution are allowed without attribution.',
      downloads: [
        {
          label: 'Direct download from creator',
          platform: '8.6 MB · ZIP',
          url: 'https://annomotion.studio/public/packs/dark-fantasy-ui-hud-kit/download'
        },
        {
          label: 'Creator page & full licence',
          platform: 'AnnoMotion · CC0',
          url: 'https://annomotion.studio/public/packs/dark-fantasy-ui-hud-kit'
        }
      ],
      tags: ['annomotion', 'dark fantasy', 'fantasy', 'rpg', 'hud', 'ui', 'buttons', 'panels', 'inventory', 'health bar', 'mana bar', 'cc0', 'unity', 'godot', 'unreal'],
      featured: true,
      date: '2026-12-16'
    },
    {
      id: 'amompharetus-classic-dark-fantasy-rpg-ui',
      name: 'Classic Dark Fantasy RPG UI Kit',
      category: 'UI',
      type: 'ui',
      price: 'Free',
      image: 'https://img.itch.zone/aW1nLzMyNDMxNjc1LnBuZw==/original/KmvseL.png',
      previewImages: [
        'https://img.itch.zone/aW1nLzMyNDMxNjc1LnBuZw==/original/KmvseL.png'
      ],
      description: 'A detailed RPG interface collection with 114 transparent 32-bit PNG assets, 98 editable SVG vectors, a Godot 4 theme, a 1920×1080 demo HUD scene, nine-slice measurements and two font families. Includes inventory slots and rarity borders, equipment slots, skill-tree nodes, health and resource bars, minimap frames, buttons, tabs, sliders and cursors.',
      format: '114 PNG · 98 editable SVG · Godot 4 theme · demo HUD · nine-slice data · 2 font families',
      fileSize: '6.7 MB ZIP',
      compatibility: 'Godot 4 · Unity · Unreal Engine · Figma · Inkscape · Illustrator · Affinity Designer',
      creatorName: 'Amompharetus',
      creatorUrl: 'https://amompharetus.itch.io/classic-dark-fantasy-rpg-ui-kit',
      license: 'CC0 1.0 for UI graphics, SVGs, nine-slice metadata and Godot theme; bundled fonts use SIL Open Font License 1.1.',
      downloads: [
        {
          label: 'Get free ZIP on itch.io',
          platform: '6.7 MB · creator download page',
          url: 'https://amompharetus.itch.io/classic-dark-fantasy-rpg-ui-kit'
        },
        {
          label: 'Creator page & licence details',
          platform: 'Amompharetus · CC0',
          url: 'https://amompharetus.itch.io/classic-dark-fantasy-rpg-ui-kit'
        }
      ],
      tags: ['amompharetus', 'dark fantasy', 'rpg', 'medieval', 'hud', 'ui', 'inventory', 'skill tree', 'minimap', 'nine slice', 'svg', 'godot', 'unity', 'unreal', 'cc0'],
      featured: true,
      date: '2026-12-16'
    }
  ];

  const knownIds = new Set(ASSETS.filter(Boolean).map(asset => asset.id));
  sourcePacks.forEach(pack => {
    if (!knownIds.has(pack.id)) {
      ASSETS.push(pack);
      knownIds.add(pack.id);
    }
  });

  window.GENEART_FREE_UI_SOURCE_PACKS = sourcePacks.map(pack => ({
    id: pack.id,
    name: pack.name,
    creator: pack.creatorName,
    source: pack.creatorUrl,
    license: pack.license
  }));
})();
