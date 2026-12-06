# GeneArt — Prism Marketplace

A responsive digital-asset marketplace starter built with plain HTML, CSS and JavaScript. The visual identity uses a black foundation with purple, electric blue and red lighting, moving reflection effects, glossy cards and a detailed asset information view.

## Main features

- GeneArt logo, favicon and loading screen with an independent failsafe.
- Responsive navigation, animated hero, marketplace highlights, collections and About Us.
- Twelve public categories: Textures & Materials, 3D Models, 3D Anime Models, VRoid / VRM, Apps & Games, Tools, Art, Music, Sound, VFX, Animation and UI.
- Category PNG support with clean text fallbacks if an icon image is not present.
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
- `assets/previews/` — SVG sample artwork used in the hero and sample assets.
- `web_icon/` — category PNG folder.
- `wrangler.jsonc` — Cloudflare static assets configuration.

## Add your category PNG files

Upload your PNGs to the root `web_icon/` folder. The default names are:

| Category | Filename |
|---|---|
| Textures & Materials | `textures.png` |
| 3D Models | `3d-models.png` |
| 3D Anime Models | `anime.png` |
| VRoid / VRM | `vrm.png` |
| Apps & Games | `games.png` |
| Tools | `tools.png` |
| Art | `art.png` |
| Music | `music.png` |
| Sound | `sound.png` |
| VFX | `vfx.png` |
| Animation | `animation.png` |
| UI | `ui.png` |

If your PNG filenames differ, edit the `image` value for the matching category in the `CATEGORIES` array near the top of `app.js`. The layout displays a fallback mark automatically if an image is missing.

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
5. In Cloudflare Workers Builds, set the repository root directory to the default / blank, leave the build command blank, and use `npx wrangler deploy` as the deploy command.
6. After deployment completes, hard-refresh the site with `Ctrl + Shift + R`.

The Wrangler configuration points `assets.directory` to `./`, which is the directory containing `index.html`, `styles.css`, `app.js` and the `assets/` folder.
