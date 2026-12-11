# VibeEdit — GeneArt Video Editor Starter

VibeEdit is a browser-based single-clip video editing starter inside the GeneArt static website. It uses the browser's native video playback, canvas and MediaRecorder APIs. Source video files are processed locally in the browser and are not uploaded to a GeneArt server.

## Start

Open `vibeedit/index.html` from the deployed GeneArt site, or serve the `GeneArt-Features-Button-Update` folder locally:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/vibeedit/`.

## Included starter features

- Import one local video file supported by the browser.
- Preview playback and volume control.
- Set clip in/out trim points and scrub within the selected range.
- Choose landscape 16:9, portrait 9:16 or square 1:1 output framing.
- Apply Cinematic Intro, Social Reel and Product Story presets.
- Edit a title and subtitle overlay and choose top, center or bottom placement.
- Apply Original, Cinema, Warm or Mono colour looks.
- Export a WebM video using MediaRecorder and canvas capture where supported by the browser. The source audio track is included when the browser exposes it through video capture.

## Current limits

This is a starter editor, not a full professional non-linear editor. It currently supports one video clip and does not include multi-track editing, clip-to-clip transitions, keyframes, advanced audio mixing, AI video generation, stock media, project cloud sync or a server-side render queue. Export format and audio capture depend on browser support. Check that the generated WebM plays correctly in the target device and editing software before publishing it.

## File layout

- `index.html` — editor UI.
- `vibeedit.css` — responsive dark editor layout.
- `vibeedit.js` — clip preview, trim, templates, overlays and WebM export.
- `../assets/features/screenshots/vibeedit-workspace.svg` — feature-popup preview image.
