# GeneArt — Digital Asset Marketplace

A responsive, dark red-and-black digital marketplace front end built with plain HTML, CSS and JavaScript. It is intentionally simple to edit directly in GitHub: no framework, package installation or build command is required.

## Included

- GeneArt logo, browser icon and animated loading screen.
- Red-and-black visual identity with two animated reflective light sweeps across the page and glossy card-hover reflections.
- Responsive navigation for desktop and mobile.
- Animated hero area, marketplace highlights and category browsing.
- Twelve public categories: Textures & Materials, 3D Models, 3D Anime Models, VRoid / VRM, Apps & Games, Tools, Art, Music, Sound, VFX, Animation and UI.
- Category PNG support through the root `web_icon/` folder, with designed fallback marks.
- Search, type and price filters, sorting and saved assets.
- Demonstration product cards and asset detail popups.
- Collections / discovery feature and a dedicated About Us section.
- Community support popup with the existing GeneArt support destinations.
- Responsive footer and Cloudflare static-assets configuration.

## Important: sample catalogue

The asset entries in `app.js` are demonstration listings for layout and interaction testing. They do not include real downloadable files or verified licenses. Payment checkout, accounts, persistent server-side saved lists, file delivery and secure administration are not connected. Those require a backend, database, secure storage and payment integration.

The age-restricted `18+ Arts` category is intentionally not included in this public starter.

## Add your category PNGs

Copy your PNG images into the root `web_icon/` folder. Default names are:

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

If your image filenames differ, edit the `image` property for the relevant entry in `CATEGORIES` near the top of `app.js`. Missing images automatically display the built-in fallback mark.

## Main files

- `index.html` — page structure and text.
- `styles.css` — colors, layout, responsive behavior and reflection animations.
- `app.js` — categories, sample listings, search, filters, saved assets and popups.
- `assets/branding/geneart-logo.webp` — your supplied logo.
- `assets/previews/` — local SVG sample artwork used in the cards and hero.
- `web_icon/` — place your category PNG files here.
- `wrangler.jsonc` — Cloudflare Worker static-assets configuration.

## Edit listings

Open `app.js` and find the `ASSETS` array. Each object controls one demo card. Update fields such as `name`, `category`, `price`, `image`, `description`, `format`, `compatibility`, `tags` and `date`. Category names must exactly match the names in `CATEGORIES` for filters to work. Place preview files in `assets/previews/` and update the matching `image` path. Publish only content you own or are authorized to distribute, with accurate licenses and compatibility details.

## Upload to a new GitHub repository

1. Extract this ZIP.
2. Create a new empty GitHub repository. Keep the previous GeneArt repository unchanged.
3. In the new repository, choose **Add file → Upload files**.
4. Upload the contents inside the extracted `GeneArt-Marketplace` folder, including `index.html`, `styles.css`, `app.js`, `assets`, `web_icon`, and `README.md`.
5. Commit the upload to the `main` branch.

Changes committed to `main` can then be deployed from the new repository through Cloudflare.

## Preview locally

You can open `index.html` in a browser. For a local server, run `python -m http.server 8000` from this folder and open `http://localhost:8000`.

## Cloudflare

This project includes `wrangler.jsonc` for a Worker that serves the repository as static assets, with no build step. Change the Worker name in `wrangler.jsonc` if needed. Alternatively, create a Cloudflare Pages project from this repository, choose no framework, leave the build command blank and set the output directory to `/`. Choose one deployment method for this site.
