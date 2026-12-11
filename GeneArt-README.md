# GeneArt — Marketplace Owner's Guide

This guide explains how to maintain the GeneArt catalogue: add or update assets, choose a category, add preview artwork, show software/platform badges, connect Google Drive or MEGA download links, and provide license information and creator credit.

GeneArt is currently a static HTML/CSS/JavaScript website. The catalogue is edited in `app.js` and deployed through GitHub to Cloudflare Workers Static Assets. There is no connected database or private upload dashboard in this version.

---

## 1. Project files and folders

Keep this structure in the GitHub repository. The files `index.html`, `app.js`, `styles.css` and `wrangler.jsonc` must be at the repository root.

```text
GeneArt/
├── index.html
├── app.js
├── styles.css
├── wrangler.jsonc
├── README.md
├── assets/
│   ├── branding/
│   │   └── geneart-logo.webp
│   ├── categories/
│   │   ├── textures-materials.webp
│   │   ├── 3d-models.webp
│   │   ├── 3d-anime-models.webp
│   │   ├── vroid-vrm.webp
│   │   ├── apps-games.webp
│   │   ├── tools.webp
│   │   ├── art.webp
│   │   ├── music.webp
│   │   ├── sound.webp
│   │   ├── vfx.webp
│   │   ├── animation.webp
│   │   └── ui.webp
│   ├── features/
│   │   ├── geneart-features.webp
│   │   └── cards/
│   │       ├── animato.webp
│   │       ├── converthub.webp
│   │       ├── vtuber-kit.webp
│   │       ├── vibeedit.webp
│   │       └── gtv.webp
│   └── previews/
│       └── (asset preview images)
└── web_icon/
    └── README.txt
```

**Important:** Do not rename files or folders unless you also update every matching path in `app.js` or `index.html`. File names and capitalization must match exactly.

---

## 2. The 12 public asset categories

The category list is near the top of `app.js` in the `CATEGORIES` array. Each category has a name, image path and short fallback mark.

| Exact category name | Suitable content | Useful details to show |
|---|---|---|
| `Textures & Materials` | PBR materials, shaders, textures, surface maps | Resolution, map types (Base Color, Normal, Roughness, Metallic), renderer/engine, texture format |
| `3D Models` | Props, environments, vehicles, objects and general 3D models | File formats, polygon/triangle count, UVs, rigging, scale, units and texture maps |
| `3D Anime Models` | Anime-style characters, outfits, accessories and character models | Rig, expressions, blendshapes, polygon count, texture resolution, formats and permissions for included third-party parts |
| `VRoid / VRM` | VRM avatars, VRoid projects, VTuber character resources | VRM version, supported expressions, hair/physics setup, face tracking support and tested applications |
| `Apps & Games` | Apps, game builds, demos and game-resource bundles | App/game version, operating system, system requirements, install steps and included files |
| `Tools` | Scripts, plugins, utilities and workflow helpers | Supported software version, operating system, dependencies, installation steps and changelog |
| `Art` | Illustrations, concept art, backgrounds and graphic assets | Pixel dimensions, DPI when relevant, color profile and included source formats |
| `Music` | Music tracks, loops, stems and compositions | Duration, BPM, sample rate, bit depth, loop/stem details and formats |
| `Sound` | Sound effects, ambience, interface sounds and audio packs | Duration, sample rate, bit depth, mono/stereo, loop points and formats |
| `VFX` | Particle effects, Niagara/VFX graphs, flipbooks and simulations | Engine/version, simulation settings, dependencies, texture formats and setup instructions |
| `Animation` | Character animation, motion clips and animation projects | Frame rate, duration, skeleton/rig, retargeting notes and file formats |
| `UI` | HUDs, interface kits, icons, buttons and design systems | Figma/source-file availability, dimensions, SVG/PNG formats and supported engine or framework |

Use the exact spelling above for an asset's `category` field. The category filter matches the text exactly.

### Replace a category image

1. Prepare a landscape or square image for the category. WebP or optimized JPG/PNG is recommended.
2. Upload it to `assets/categories/` in GitHub.
3. Open `app.js` and find `const CATEGORIES = [` near the top.
4. Change the matching `image` path. Example:

```js
{ name: 'Textures & Materials', image: 'assets/categories/textures-materials.webp', mark: 'TX' },
```

5. Keep the file path exact. Commit the image and `app.js` together.

The large cinematic category artwork is separate from the small platform marks shown on an asset detail page. You do not need to add tiny category icons for the current category-card design.

### Add a completely new category

Add a new object to `CATEGORIES`, upload its image, and then use the exact same category name in every matching asset object. The search and category filters will use that name. The public category list currently contains the 12 categories above; the age-restricted category is not part of this public build.

---

## 3. Add a new asset listing

All marketplace listings are stored in the `ASSETS` array in `app.js`, directly below `CATEGORIES`.

To add an asset:

1. Open `app.js` in GitHub and choose **Edit**.
2. Find `const ASSETS = [`.
3. Add a new object inside the array. Put a comma after the previous object.
4. Give the new asset a unique `id`.
5. Set `category` to one of the exact category names from section 2.
6. Upload its preview image to `assets/previews/` and set the `image` path.
7. Fill in accurate specifications, compatibility and license details.
8. Add one or more download links only after the files are ready to share.
9. Save and commit the change. Cloudflare will deploy the updated catalogue from GitHub.

### Listing template

Copy this object and replace every example value. This example uses fictional data and a placeholder download URL; it is not a real listing.

```js
{
  id: 'neon-city-pack',
  name: 'Neon City Environment Pack',
  category: '3D Models',
  type: '3d',
  price: 'Free',
  image: 'assets/previews/neon-city-pack.webp',
  description: 'A detailed description of what is included, how it is used and any important limitations.',
  format: 'BLEND · FBX · PNG',
  fileSize: '850 MB',
  compatibility: 'Blender 4.x · Unreal Engine 5.x',
  platforms: [
    { name: 'Blender', icon: 'B' },
    { name: 'Unreal Engine', icon: 'U' },
    { name: 'Unity', icon: '◈' }
  ],
  license: 'Standard License — see included license.txt',
  tags: ['environment', 'city', 'sci-fi', '3D'],
  featured: true,
  date: '2026-12-07',
  downloads: [
    {
      label: 'Download ZIP',
      platform: 'Google Drive',
      icon: 'G',
      url: 'https://drive.google.com/file/d/REPLACE_WITH_REAL_FILE_ID/view'
    }
  ]
}
```

### What each field means

| Field | Purpose and rule |
|---|---|
| `id` | Unique, short identifier. Use lowercase letters, numbers and hyphens. Never reuse an ID for another asset. |
| `name` | Public asset title. |
| `category` | Must exactly match a category name. |
| `type` | Filter value: `3d`, `art`, `audio`, `tool` or `motion`. Choose the closest type. |
| `price` | Use `Free` or `Paid`. This is currently a display label only; payment/checkout is not connected. |
| `image` | Path to the asset's preview image, usually inside `assets/previews/`. |
| `description` | Explain what the visitor gets, intended use, important limitations and included components. |
| `format` | Real included file formats, such as FBX, GLB, BLEND, PNG, SVG, WAV or MP3. |
| `fileSize` | Actual combined or package size, for example `850 MB` or `120 MB ZIP`. |
| `compatibility` | Exact tested software and versions, platforms, engines or operating systems. Do not guess. |
| `platforms` | Array of platform/software badges shown in the detail view. |
| `license` | Exact license name or your own clearly described terms. Do not write “Free” as a license unless that is the actual permission granted. |
| `tags` | Search terms in an array of short strings. |
| `featured` | `true` or `false`; featured assets are prioritized in the default list. |
| `date` | Listing/release date in `YYYY-MM-DD` format. |
| `downloads` | Array of provider links. Leave as `[]` until a working download destination exists. |
| `credit` | Optional attribution object for CC BY 4.0 assets. See section 7. |

**Do not publish demo specifications as real facts.** Test the files, formats, app versions, sizes and URLs first.

---

## 4. Platform badges and symbols

The `platforms` array creates the compatibility badges in the asset detail view. Each badge has a readable `name` and a short `icon` mark.

```js
platforms: [
  { name: 'Blender', icon: 'B' },
  { name: 'Unreal Engine', icon: 'U' },
  { name: 'Unity', icon: '◈' },
  { name: 'Windows', icon: '⊞' }
],
```

The `icon` value is a small text symbol/initial, not an official application logo. Use a short mark that remains readable at small sizes. Add only platforms that you have actually tested or that the original creator explicitly supports.

**Platform badge vs. download provider:** `platforms` tells visitors what software or operating system the asset supports. `downloads` tells visitors where the downloadable file is hosted. For example, an asset can support Blender but be hosted on Google Drive.

---

## 5. Add Google Drive, MEGA or other download links

The asset detail panel displays one download button for every valid item in the `downloads` array. You can provide more than one mirror (for example, Google Drive and MEGA).

Each download item uses these fields:

- `label`: Text shown on the button, such as `Download ZIP` or `Download FBX`.
- `platform`: Hosting provider shown below the label, such as `Google Drive` or `MEGA`.
- `icon`: Short provider mark, such as `G` for Google Drive or `M` for MEGA.
- `url`: The full share URL copied from the provider. The website accepts HTTP/HTTPS links.

### Google Drive

1. Upload the finished asset ZIP or file to Google Drive.
2. Select the file and open **Share**.
3. Under **General access**, choose **Anyone with the link** if the file is intended to be public.
4. Set the role to **Viewer**, not Editor.
5. Copy the link and paste the complete URL into the `url` field.
6. Test the link in a private/incognito browser window where you are not signed in.

Google's sharing options are controlled by the file owner's account and organization settings. Some school/work accounts may restrict public link sharing. See [Google Drive: Share files and folders](https://support.google.com/drive/answer/7166529).

### MEGA

1. Upload the finished file or package to your MEGA account.
2. Use MEGA's own share/link control to create a public share link.
3. Copy the complete generated link exactly as MEGA provides it. Do not remove any part of the link or its key if one is included.
4. Paste the complete URL into the `url` field and test it in a private/incognito browser window.

Do not share a private folder or account link by mistake. Confirm that the public link opens only the intended asset.

### Example with two download mirrors

```js
downloads: [
  {
    label: 'Download ZIP',
    platform: 'Google Drive',
    icon: 'G',
    url: 'https://drive.google.com/file/d/REPLACE_WITH_REAL_FILE_ID/view'
  },
  {
    label: 'Backup download',
    platform: 'MEGA',
    icon: 'M',
    url: 'https://mega.nz/file/REPLACE_WITH_REAL_SHARE_LINK'
  }
]
```

Replace both sample URLs with the exact real share URLs. These examples are not usable download links.

You can use other services too, such as Dropbox, OneDrive, itch.io or a file URL hosted on your own domain. Use the original HTTPS share/download URL supplied by that service.

**Important download behavior:** GeneArt opens the provider link in a new tab. Google Drive, MEGA and other hosts may show a preview, sign-in prompt, transfer prompt or download confirmation. The visitor may need to press the provider's own Download button. GeneArt does not currently proxy files, store uploads, or force an external provider to begin a direct download.

If `downloads: []` or all URLs are blank/invalid, the detail page shows **Download not connected yet** instead of a working download button.

---

## 6. License information: choose the correct terms

The `license` field appears in the asset specifications. Use the exact license that applies to the asset and keep a copy of the creator's permission or license page with your project records.

Examples of clear labels:

```js
license: 'CC BY 4.0',
```

```js
license: 'MIT License — see included LICENSE.txt',
```

```js
license: 'GeneArt Standard License — personal and commercial use; no redistribution of source files',
```

The last example is only a wording example. Do not use it unless those really are the terms you own and intend to grant.

### Before listing anything

- Only upload assets you created, own, or have permission to redistribute.
- A file being publicly visible or having a share link does **not** mean you have permission to upload or resell it.
- Check the original license for every asset, including textures, fonts, models, audio, character bases and bundled third-party components.
- Keep any required notices and included license files inside the downloadable package.
- Do not invent a license or change a creator's license label to make an asset easier to list.

### CC BY 4.0 in particular

CC BY 4.0 means **Creative Commons Attribution 4.0 International**. It permits sharing and adapting the material, including commercially, as long as its attribution conditions are followed. It is not public domain and does not mean “no credit required.” The required credit should identify the creator/attribution parties, link to the material where reasonably practical, link to the license and say whether changes were made. Retain copyright or other notices supplied with the original, and do not imply that the creator endorses GeneArt or the user's project.

Official information: [CC BY 4.0 deed](https://creativecommons.org/licenses/by/4.0/) · [CC BY 4.0 legal code](https://creativecommons.org/licenses/by/4.0/legalcode.en).

**Do not confuse CC BY 4.0 with other Creative Commons variants.** For example, BY-NC adds a non-commercial restriction, BY-SA adds a ShareAlike condition and BY-ND restricts distribution of modified versions. Do not label one variant as another. Read the actual license terms before publishing.

---

## 7. CC BY 4.0 credit and “Copy Credit + License” button

The current GeneArt code includes a **Copy Credit + License** button in an asset's detail view. It appears only when:

1. `license` is marked exactly as `CC BY 4.0` (the code also accepts `CC-BY-4.0`); and
2. the `credit` object contains a creator name and a valid HTTP/HTTPS source URL.

When those fields are present, the button copies a ready-to-use attribution text containing the asset title, creator, source, CC BY 4.0 link and change notice. A supplied copyright notice is included too.

### Add these fields to the asset object

```js
license: 'CC BY 4.0',
credit: {
  creator: 'Creator or rights-holder name',
  title: 'Original title of the work',
  sourceUrl: 'https://original-creator-or-source-page.example/asset',
  copyright: '© 2026 Creator Name',
  changes: 'No changes made'
},
```

Replace all example values with accurate information. `title` and `copyright` are optional in the code; `creator` and `sourceUrl` are required for the button to appear. The `changes` field should always be filled in accurately. Examples:

- Original, unmodified file: `changes: 'No changes made'`
- Converted preview: `changes: 'Preview image converted from PNG to WebP; downloadable original is unchanged'`
- Modified resource: `changes: 'Texture resolution reduced and files repackaged; original creator's work was modified'`

The button copies text similar to this:

```text
"Original title of the work" by Creator or rights-holder name.
© 2026 Creator Name
Source: https://original-creator-or-source-page.example/asset
Licensed under Creative Commons Attribution 4.0 International (CC BY 4.0): https://creativecommons.org/licenses/by/4.0/
Changes: No changes made
This attribution does not imply endorsement by the creator.
```

If the creator or source URL is missing, the detail view displays an attribution reminder and does not show the copy button. If the asset uses another license, this CC BY 4.0 copy control does not appear.

**Important:** Only select CC BY 4.0 if the creator/rightsholder actually released the work under CC BY 4.0 or has given you permission to distribute it under those terms. Do not add CC BY 4.0 to someone else's asset yourself. If a source provides a required credit line, copyright notice or attribution instructions, preserve them and include them in `credit` where applicable. CC BY 4.0 also prohibits adding legal or technical restrictions that prevent recipients from exercising the rights the license grants.

---

## 8. Prepare preview images

1. Use an image you have permission to display.
2. Save the preview under `assets/previews/`.
3. Prefer WebP for photographs/render previews; PNG is useful for transparent previews; SVG is suitable for original vector artwork.
4. Use a consistent landscape crop so the asset grid looks tidy. Keep the main subject centered and visible at card size.
5. Set the exact relative path in the asset's `image` field.
6. Keep the actual downloadable package separate from its preview image. Do not put a huge ZIP into `assets/previews/`.

Example:

```js
image: 'assets/previews/neon-city-pack.webp',
```

The `image` field is the preview displayed in the asset card and detail view. It is not automatically the download file. Downloads are controlled separately by `downloads`.

---

## 9. Update the five Features popup cards

The Features popup uses these image files:

- `assets/features/cards/animato.webp`
- `assets/features/cards/converthub.webp`
- `assets/features/cards/vtuber-kit.webp`
- `assets/features/cards/vibeedit.webp`
- `assets/features/cards/gtv.webp`

The popup data is in `showFeatures()` in `app.js`. To replace a card image, upload the replacement to the same folder and change that item's `image` path. The cards currently show a coming-soon notice; connect each destination inside `showFeatures()` when the corresponding feature is ready.

---

## 10. Test locally before publishing

Open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in your browser. Test at least:

- Every category card filters to the correct category.
- Search, type filter, price filter and sorting work.
- Each asset card opens the correct detail view.
- Preview images load.
- Platform badges show the correct supported software.
- Each download link opens the intended provider page.
- CC BY 4.0 listings show the credit panel and the copy button only when creator/source details are filled in.
- The copied attribution names the correct creator, source, license and changes.
- Non-CC-BY assets do not show the CC BY copy button.
- Mobile navigation, sound toggle, About Us, Features and Support popups still work.

Also test Google Drive/MEGA links in a private/incognito browser window. Do not rely only on a link that works because you are signed into the owner account.

---

## 11. Publish through GitHub and Cloudflare

The repository keeps the website inside `GeneArt-Features-Button-Update/`. A **root-level `wrangler.jsonc`** points Cloudflare to that folder and to its Worker entry point. Do not move the website files or change this asset path unless you update the root Wrangler config too.

1. Connect the GitHub repository's `main` branch to Cloudflare Workers Builds.
2. Keep the Cloudflare root directory blank/default so the root-level `wrangler.jsonc` is used.
3. Leave the build command blank and use `npx wrangler deploy --config wrangler.jsonc` as the deploy command.
4. Confirm the deployment completes successfully, then open the deployed root URL and hard-refresh with `Ctrl + Shift + R`.

The root `wrangler.jsonc` serves static assets from `./GeneArt-Features-Button-Update/` and runs `GeneArt-Features-Button-Update/src/worker.js` for the model proxy. No frontend build step or npm dependency installation is required for this plain HTML/CSS/JavaScript project.

---

## 12. Current limitations and publishing checklist

This project is a static storefront. Editing `app.js` and deploying commits is how listings are added or changed.

Not currently connected:

- Secure owner/admin login or a browser-based listing editor.
- Database or cloud file storage for uploads.
- Customer accounts, shopping cart, checkout or payment processing.
- Automatic file scanning, virus checks or license verification.
- Automatic direct-download conversion for Google Drive/MEGA URLs.
- A moderation/review workflow for submitted assets.

Before a real listing goes live, verify that the file is yours or properly licensed, the preview matches the download, platform compatibility is tested, file size and formats are correct, the license is accurate, attribution is complete where required, and every download link works for a visitor who is not signed into your account.

---

## Official reference links

- [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/)
- [CC BY 4.0 legal code](https://creativecommons.org/licenses/by/4.0/legalcode.en)
- [Google Drive — Share files and folders](https://support.google.com/drive/answer/7166529)
- [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)
