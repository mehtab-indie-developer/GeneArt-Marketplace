# GeneArt — Prism Marketplace

A responsive digital-asset marketplace starter built with plain HTML, CSS and JavaScript. The visual identity uses a black foundation with purple, electric blue and red lighting, moving reflection effects, glossy cards and a detailed asset information view.

## Main features

- GeneArt logo, favicon and loading screen with an independent failsafe.
- Large cinematic hero slideshow featuring character models, animation, 3D models, environments, materials and UI artwork, with manual controls, auto-rotation and animated light reflections.
- Responsive navigation, animated hero, marketplace highlights, collections and About Us.
- Twelve public categories: Textures & Materials, 3D Models, 3D Anime Models, VRoid / VRM, Apps & Games, Tools, Art, Music, Sound, VFX, Animation and UI.
- Twelve original cinematic category images with full-card artwork, dark gradient labels and animated purple / blue / red reflection sweeps.
- Search, type and price filters, sorting, featured/free/saved filters.
- Entire asset card opens the detailed asset view when clicked or keyboard activated. There is no separate View Details button.
- Detail view includes a large preview, description, category, price, formats, file size, license, release date, platform tags, search tags and download options.
- Platform tags use compact symbolic marks plus readable platform names.
- Download actions are disabled until a real URL is added, so demo items never pretend to contain a file.
- Saved assets stored in the visitor's browser.
- Optional synthesized interface sounds for clicks and scrolling, with a mute control. No audio files and no sound autoplay before visitor interaction.
- Full-screen About Us story panel and Support GeneArt popup.
- Purple / blue / red moving reflection sweep and animated edge lighting on cards and detail previews.
- Cloudflare Workers Static Assets configuration. No frontend build command or framework required.

## Important demo-content notice

The current assets in `app.js` are sample listings for layout and interaction testing. Platform compatibility and formats are marked as examples and must be checked before publishing. No real downloadable files, paid checkout, customer accounts, cloud uploads, database or server-side creator administration are connected. Add real asset details, licenses and file URLs before making listings public.

The age-restricted category is not included in this public starter.

## Project files

- `index.html` — website structure, About Us overlay and page loader failsafe.
- `styles.css` — layout, colors, responsive rules, reflections and detail view.
- `app.js` — category list, sample catalogue, filters, saved items, sound and modals.
- `assets/branding/geneart-logo.webp` — supplied GeneArt logo.
- `assets/previews/` — SVG sample artwork used in sample assets.
- `assets/categories/` — generated category artworks, also used as full-size hero slideshow slides.
- `assets/categories/` — twelve generated WebP category artworks used directly by the category tiles.
- `web_icon/` — optional folder retained for any future custom icon assets; the cinematic category tiles use `assets/categories/`.
- `wrangler.jsonc` — Cloudflare static assets configuration.

## Category artwork

The category section uses twelve included images from `assets/categories/`. These are full-card images rather than small text-symbol icons. To replace one, upload a new image to `assets/categories/` and change the matching `image` path in the `CATEGORIES` array near the top of `app.js`. Keep the filename and path exact, including capitalization.

| Category | Included image |
|---|---|
| Textures & Materials | `textures-materials.webp` |
| 3D Models | `3d-models.webp` |
| 3D Anime Models | `3d-anime-models.webp` |
| VRoid / VRM | `vroid-vrm.webp` |
| Apps & Games | `apps-games.webp` |
| Tools | `tools.webp` |
| Art | `art.webp` |
| Music | `music.webp` |
| Sound | `sound.webp` |
| VFX | `vfx.webp` |
| Animation | `animation.webp` |
| UI | `ui.webp` |

## Edit an asset listing

Open `app.js` and find the `ASSETS` array. Each item has fields for `id`, `name`, `category`, `type`, `price`, `image`, `description`, `format`, `fileSize`, `compatibility`, `platforms`, `license`, `tags`, `featured`, `date` and `downloads`.

To enable an actual download, replace the empty `downloads: []` with one or more entries. Example:

```js
 downloads: [
   { label: 'Download ZIP', platform: 'Windows', icon: '⊞', url: 'assets/downloads/example-pack.zip' },
   { label: 'Download project', platform: 'Blender', icon: 'B', url: 'https://example.com/your-file.zip' }
 ]
```

Use only URLs that point to files you own or are authorized to distribute. Keep the format, platform compatibility, size and license information accurate. The example URLs above are placeholders, not working downloads.

To add a supported application or OS badge, edit the `platforms` array for the asset:

```js
platforms: [
  { name: 'Blender', icon: 'B' },
  { name: 'Unreal Engine', icon: 'U' }
]
```

## Test before publishing

You can open `index.html` in a browser. For a local server, run this command in the project folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## GitHub and Cloudflare Workers

1. Extract this ZIP.
2. Create a new empty GitHub repository, or replace the contents of the repository you intend to use.
3. Upload the *contents* of this folder directly to the repository root. `index.html`, `app.js`, `styles.css` and `wrangler.jsonc` should be visible on the repository homepage. Do not upload an extra enclosing folder.
4. Commit to `main`.
5. In Cloudflare Workers Builds, set the repository root directory to `GeneArt-Features-Button-Update` (this is where `wrangler.jsonc` lives), leave the build command blank, and use `npx wrangler deploy` as the deploy command.
6. After deployment completes, hard-refresh the site with `Ctrl + Shift + R`.

The repository keeps the deployable website inside `GeneArt-Features-Button-Update/`. The Wrangler configuration in that folder points `assets.directory` to `./`, which contains `index.html`, `styles.css`, `app.js`, the `artora/` image and UI design workspace, the `background-remover/` processing module and the `assets/` folder.


## Features popup
- A **Features** button is available in desktop and mobile navigation.
- It opens six GeneArt application entries: Artora, ConvertHub, VTuber Kit, VibeEdit, GTV and 3D Clone Studio.
- Individual feature artworks are stored in `assets/features/cards/`.
- Artora opens the Photoshop-inspired image, UI and creator design workspace at `artora/`. Its workspace includes Image, UI Design and dedicated YouTube Thumbnail modes; original free templates for social/video/print/marketing, UI/UX and YouTube; and a draggable UI component palette.
- Artora includes a Signature Studio for mouse/touch-drawn or typed signatures, plus a Tick Library of decorative Blue, CCO, Golden, Creator, Official, Partner, Premium, Staff and other creator badge designs. These are editable artwork elements and do not provide platform verification.
- The background-removal engine is retained as a planned Artora capability; it will be integrated into the image-editing workspace rather than listed as a separate GeneArt feature.
- VibeEdit opens a browser-based single-clip video editor starter with three creator presets, trim points, title/subtitle overlays, aspect ratios, colour looks and WebM export where supported.
- The popup can be closed with the close control, backdrop click, or Escape.


## App submissions and feature downloads

- The Apps & Games creator submission form accepts one app icon and 2–8 genuine screenshots (PNG, JPG or WebP), previews the selected images, allows screenshots to be removed and includes a required feature list in the generated details file.
- Image selection is local to the browser. After the details file is prepared, creators still need to upload the original image files and app package to the linked GeneArt upload destination.
- Feature detail pages show verified feature lists for Artora, ConvertHub and VibeEdit. Apps without a connected working preview are labelled as in development.
- VibeEdit includes a standalone source ZIP download. The ZIP is source code, not a native Windows installer.


## GTV — GeneArt Video Theatre

- GTV's current stage is the main home-page shell, styled in white and gold with a YouTube-inspired layout.
- The GTV feature tile reuses the existing GTV logo and opens `gtv/index.html`.
- The top bar contains the GTV brand, search field and a single **Submit video** button.
- A collapsible left navigation shows Home, Shorts, Create (+), Subscriptions, My profile and Create account.
- Creator registration collects a creator name, email, optional bio and up to four social profile URLs. Profile pages show clickable social icons rather than URL text.
- Each registration receives a random G-Code. My profile asks for that code and loads the matching profile from the common profile object.
- Creator records are keyed by G-Code and follow the schema in gtv/data/creators.json.
- Current registration data is saved in the visitor's browser local storage. It is not yet a shared multi-device database and is not automatically written into Git. Clearing browser storage can remove saved records; a server-side database/API is required before launch. These are visual navigation placeholders; their behaviours will be implemented after the product requirements are supplied.
- The home feed and GeneArt feature preview intentionally contain no sample videos, thumbnails or placeholder video cards.
- The Submit video control currently displays a "coming in the next stage" notice. The actual submission form, data storage, creator profiles, moderation and public video feed are future work.
