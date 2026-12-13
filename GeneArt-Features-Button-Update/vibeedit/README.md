# VibeEdit Beta Version Beta Version — GeneArt Video Editor

VibeEdit Beta Version Beta Version is a free, local-first browser editing workspace.


## First editing-foundation upgrade

- Four selectable, persistent workspace themes: Dark, Light, Sky Blue and Green Light. The theme choice is remembered on this browser.
- Timeline markers can be added at the playhead with the Marker button or the M shortcut. Click a marker to jump to its time, double-click to rename it, right-click or select it and press Delete to remove it.
- Markers are stored with local projects and included in undo/redo history. Older projects without marker data continue to open normally.


## Phase 2 — Professional creative tools (first delivery)

- Added editable keyframe animation for video, image and text clips. Supported animated properties are position X/Y, scale, rotation and opacity.
- Keyframes are stored relative to the clip, so moving a clip on the timeline keeps its animation aligned with it.
- Scrub the playhead and use Add / Update Keyframe in Properties. The editor interpolates values between keyframes during preview and export.
- Use Prev / Next, click a keyframe time to jump to it, or remove a keyframe at the playhead. Keyframe diamonds appear on the timeline clip.
- Once keyframes exist, changing an animated transform property at a new playhead position creates a keyframe there. Canvas dragging also edits the keyframed position.
- Keyframe data is part of the clip and is preserved in local project saves and undo/redo history.


## Phase 2 — Graph Editor and custom easing

- Added a visual Bezier Graph Editor for each keyframe segment on image, video and text clips.
- Segment interpolation can be Linear, Ease In, Ease Out, Ease In / Out or Custom Bezier.
- Drag the two on-graph control handles, or use the P1/P2 X/Y sliders for precise curve editing.
- Smooth, Snappy and Linear curve presets are included. Easing is stored on the starting keyframe of each segment and is preserved with clip keyframes in project saves and undo/redo.
- The selected segment's curve is used for interpolation in playback and export.

## Workspace and controls

- A balanced medium-dark slate theme with bright sky-blue accents, high-contrast text and a separate light theme.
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

## Current VibeEdit Beta Version Beta Version editing tools\n\n- Media and Audio tool tabs filter imported local files, with separate video/image/audio import flows.\n- Text presets: main title, subtitle, lower third, quote, chapter title and caption line. Every preset remains editable in the Inspector.\n- Looks: original, cinematic, monochrome, warm, cool, vintage, soft dream, vivid and noir. Looks map to canvas filters and clip colour settings.\n- Fade presets apply to selected visual, text or audio clips. Audio fades adjust playback gain; visual and text fades adjust opacity.\n- Timeline edge handles trim the start/end of clips. The left handle updates the source in-point for audio/video where source duration is known.\n- Timeline supports background scrubbing, clip snapping to nearby clip edges, fit-to-project zoom, split, duplicate and delete.\n- Undo/redo keeps up to 80 recent edit snapshots in the current editor session.\n- Export allows Auto, WebM or MP4 selection only when the current browser reports support for that MediaRecorder format. Resolution and frame-rate choices are device/browser dependent.\n\n## VibeEdit Beta Version Beta Version 11 final cleanup

- Removed a stale reference to a retired launch-screen element so saved-project startup no longer targets an unused node.
- Updated the offline cache revision to v10 after the launch and layout fixes.

## VibeEdit Beta Version Beta Version 10 visual and launch polish

- Replaced the double-artwork intro with a single cinematic full-bleed studio background and a cleaner left-aligned launch hierarchy.
- Moved the intro file input outside the hidden intro section so opening the editor cannot hide the file picker before it opens.
- The five platform choices now remain visible together on mobile, with compact icon-first controls.
- Imported media is sorted by recency after it is added.

## VibeEdit Beta Version Beta Version 9 workspace layout repair

- The desktop Editor uses a dedicated three-panel upper row for the Media Pool, Program monitor and Inspector, with the multi-track timeline spanning the full width beneath it.
- The platform format buttons use a five-column row in the Program monitor and become responsive on smaller screens. The intro changes to a single-column composition on tablet widths to prevent horizontal overflow.
- The launch screen and editor panels use scroll-safe sizing on short viewports.

## VibeEdit Beta Version Beta Version 8 professional workspace

- Added a full-screen cinematic studio backdrop behind the launch screen, with responsive desktop and mobile composition.
- Added an Edit / Color / Audio / Titles / Transitions workspace bar that switches the existing editing tool panels, plus a Deliver / Export shortcut.
- Reworked desktop workspace sizing so the media library, preview, inspector and multi-track timeline fit a large viewport without wasting the central editing area.
- Platform presets now share one evenly sized row on wide screens and become a horizontally scrollable strip on narrow screens.
- Added searchable and sortable project media. The intro import control now uses a dedicated, accessible file-picker bridge, and launch-screen actions are wired before the rest of editor initialization.

## VibeEdit Beta Version Beta Version opening screen\n\n- The opening screen now features original GeneArt studio artwork in `hero-studio.svg`, animated reflections, glass UI details, subtle pointer parallax, animated headline lighting and responsive entrance motion. The start buttons continue to use the local media importer and template library.\n\n## Current engineering limits

VibeEdit Beta Version Beta Version is a browser-based editing foundation inspired by professional NLE workspace patterns, not feature parity with a native professional NLE. Full keyframe animation, motion tracking, AI subject/background removal, masks, advanced transitions, LUT management, waveform editing, noise reduction, auto captions, proxy media, collaboration, and guaranteed universal H.264/H.265 or 4K output are not implemented yet. The green-screen tool is a basic chroma key, not AI removal.

## Files

- `index.html` — start screen, editor layout and separate template browser
- `vibeedit.css` — responsive black/white themes and workspace styling
- `vibeedit.js` — local media, multi-track timeline, preview, inspector and export engine
- `manifest.webmanifest` — installable app metadata
- `sw.js` — offline app-shell caching
- `icon.svg` — app icon


## VibeEdit Beta Version Beta Version professional editing workspace

- Full-width NLE layout with a left tool rail, project media bin, program monitor, Properties inspector and multitrack timeline; black and white editor themes.
- Frame ratios: 4:5, 9:16, 16:9, 1:1, 3:4, 2:3 and 3:2; YouTube, Shorts, Instagram Reels, Instagram portrait posts, TikTok and square feed presets.
- Image/video transform controls include fit/fill crop, scale, position, offsets, rotation and horizontal/vertical flip. Still images default to Fit so the whole image remains visible until Fill/Crop is selected.
- Background source supports a solid colour, imported photo/video, or blurred photo with fit, zoom and blur-strength controls.
- Text layers include selectable system fonts, size, bold/italic/underline, fill, gradient/metallic fill, stroke, highlight, background, shadow, 3D depth, position, spacing, bend, perspective, opacity and entry animations.
- Visual filters FT1–FT69, plus exposure, contrast, saturation, warmth, fade, vignette, shadows and highlights.
- Audio clip Properties include source in-point, clip duration, speed, volume, mute and fades; timeline trim handles remain available.
- Quick actions include crop, resize, replace, split, trim, adjustments, filters, audio, text, stickers and effects. Replacing media keeps the clip's timeline placement.
- Export uses the browser's MediaRecorder support and available codecs; not every browser/device combination supports MP4 or high-resolution output.


## VibeEdit Beta Version Beta Version reference-layout editor

The editing workspace uses a compact header, left tool rail and thumbnail media browser, large centred program monitor, Video/Audio/Text/Adjust Properties tabs, colour-coded Video/Overlay/Audio/Captions timeline tracks, transition markers and a dedicated export dock. The duplicate workspace strip is hidden to give the monitor more height.

Template cards open an adjustment step for format, title, subtitle, accent colour, scene length and transition. Applying a template generates three editable visual scene assets, three editable title/caption layers and transition settings. Text layers can be selected by clicking in the monitor and edited by double-clicking the title. Video/image layers can be selected and repositioned directly in the monitor.

The timeline supports selecting, moving, trimming, splitting and duplicating clips. Incoming visual clips support cross dissolve, wipe, zoom and horizontal slide transitions. Visual clip filters include FT1–FT69 plus individual adjustment controls. The export dock synchronises format, resolution, frame-rate and quality with the browser MediaRecorder export pipeline.


## VibeEdit Beta Version Beta Version creator FX update

- Between adjacent Video/Overlay clips, use the purple `+` to insert an adjustable overlap transition. The incoming clip is shortened/overlapped and its transition type and duration remain editable.
- Creator sticker library: 256 free entries in 12 categories: YouTube, Subscriber Milestones, Channel Badges, Creator, Streaming, Shorts & Reels, Gaming, Social, Emojis, Reactions, Shapes & Arrows, and Sound & Effects, plus importing PNG, WebP, JPEG and SVG sticker artwork.
- Particle FX track: 63 animated particle presets. Each particle clip exposes editable preset, count, speed, size, spread, opacity, colour, direction, blend mode, glow and wind controls.
- Text inspector is split into Text, Style, Animation and Settings tabs, with eight entry animation presets and easing controls.
- Quick adjustment dock includes exposure, contrast, saturation, warmth, fade, vignette, shadows and highlights sliders.
- The uploaded editor screenshot is the app's launch splash; clicking it reveals the existing intro page.


## Phase 2 — Motion Paths

- Select an image, video or text clip and create at least two position keyframes.
- Open **Show Motion Path** in the Keyframe Animation section to display the route on the program monitor.
- Numbered markers represent the saved keyframes in time order. Drag a marker to change that keyframe's position; the route, preview and saved project update together.
- The gold marker shows the interpolated position at the current playhead. Hide the overlay with the same button when you want an unobstructed preview.
- Motion Paths use the existing keyframe data and easing, so they remain compatible with the Graph Editor and project save/reopen.
