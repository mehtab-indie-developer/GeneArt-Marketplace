# VibeEdit — GeneArt Video Editor

VibeEdit is a free, local-first browser editing workspace.

## Workspace and controls

- High-contrast black and white themes with larger, clearer controls.
- Separate template library opened from the Templates control; templates are not mixed into the media library.
- Platform format shortcuts for YouTube, Shorts, Instagram Reels, TikTok and square social posts. Each shortcut sets an appropriate canvas ratio and starter background.
- Import videos, images and audio; drag media items onto the timeline to choose the track and placement.
- Timeline with video, overlay, text and audio tracks. Move, split, duplicate and delete clips.
- Drag selected images and text directly inside the preview to reposition them, similar to a slide editor.
- Text editing includes font family, size, colour, subtitle colour, alignment, X/Y position, bold, italic, outline and visual text effects.
- Image/video editing includes fit or crop, scale, position, opacity, colour adjustments, monochrome, cinematic, warm, cool and vintage presets, plus a basic chroma key.
- Canvas background can use a solid colour or an imported image/video, with quick neutral and warm colour suggestions.
- Canvas ratios: 16:9, 9:16, 1:1 and 4:3.

## Local projects and offline use

Imported assets and project metadata are saved through IndexedDB. Open the editor online once so the service worker can cache the app shell; the app can then reopen offline in the same browser. Browser storage may still be cleared by the browser or operating system, so keep backups of source media.

## Long-video note

The timeline does not impose a 30-minute duration cap. Browser-based preview and real-time export performance depend on device resources. The current export path uses MediaRecorder and canvas capture; long renders may be slow and can fail on low-memory mobile devices. Use a plugged-in desktop for longer projects and keep the editor tab foregrounded.

## Current engineering limits

VibeEdit is an editing foundation, not feature parity with a native professional NLE. Full keyframe animation, motion tracking, AI subject/background removal, masks, advanced transitions, LUT management, waveform editing, noise reduction, auto captions, proxy media, collaboration, and guaranteed universal H.264/H.265 or 4K output are not implemented yet. The green-screen tool is a basic chroma key, not AI removal.

## Files

- `index.html` — start screen, editor layout and separate template browser
- `vibeedit.css` — responsive black/white themes and workspace styling
- `vibeedit.js` — local media, multi-track timeline, preview, inspector and export engine
- `manifest.webmanifest` — installable app metadata
- `sw.js` — offline app-shell caching
- `icon.svg` — app icon
