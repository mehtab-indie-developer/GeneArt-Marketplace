# VibeEdit — GeneArt Video Editor

VibeEdit is a free, browser-based, offline-ready editing workspace starter. It is built without a paid cloud API or remote media-processing service.

## First screen

When VibeEdit opens, choose **Import from device** to select video, photo and audio files, or choose **Start with a free template**. The included templates are stored in the app code and do not require a template download.

## Included foundation

- Import multiple local video, image and audio assets.
- Timeline with separate video, overlay, text and audio tracks.
- Reposition clips by dragging; select, split, duplicate and delete.
- Trim source in-points, set clip duration and timeline position.
- Preview playback, scrub/playhead, and multiple clip compositing.
- Canvas formats: 16:9, 9:16, 1:1 and 4:3.
- Fit or fill/crop, scale, pan offsets, opacity, brightness, contrast and saturation.
- Basic green-screen chroma key with selectable key colour and tolerance.
- Text overlays with title, subtitle, font size, colour, position and outline.
- Clip speed, fade in/out, per-clip volume and mute controls.
- Background selection from a solid colour or an imported image/video.
- Free starting templates: Cinematic Trailer, Social Reel, Product Showcase, Tutorial, Podcast Clip and Travel Diary.
- Local project metadata and imported media storage via IndexedDB.
- Installable PWA with a service worker cache for the editor shell.

## Long-video note

The timeline does not impose a 30-minute duration cap. Long source videos can be added and positioned using their metadata and browser-native media playback; the source file is not decoded fully into RAM by the editor code.

Video export currently uses the browser's MediaRecorder and canvas capture in real time. Where the browser supports the File System Access API, VibeEdit requests a direct-to-file save so encoded chunks can be written progressively. On browsers without that API, export falls back to collecting chunks for a final browser download, which can use significant memory. For 30-minute or larger projects, use a plugged-in desktop/laptop, choose a moderate export size/bitrate, keep the editor tab foregrounded and do not lock the device. A low-memory phone may fail during a long export. Source codecs and MP4/WebM output support depend on the browser/device.

## Offline use

Open VibeEdit online once so the service worker can cache the app shell. After the first successful load, the editor UI can be reopened offline from the same browser/app installation. Imported media and saved project metadata are stored locally in IndexedDB. Browser storage can still be cleared by the user, OS or browser; export important original media and keep backups.

## Current limitations

This is a working editing foundation, not feature parity with a native professional NLE. It does not yet provide full keyframe animation, motion tracking, AI background removal, advanced colour grading/LUT management, multi-camera editing, proxy generation, frame-accurate codec-level cutting, auto captions, collaboration/cloud sync or a guaranteed 4K/H.264 export on every device. The current chroma-key control is a basic colour key, not an AI background selector. Transition, title animation, proxy and advanced audio facilities are planned follow-up engineering.

## Files

- \`index.html\` — first screen and editor UI
- \`vibeedit.css\` — responsive desktop/tablet/mobile layout
- \`vibeedit.js\` — local media, timeline, inspector, preview and export
- \`manifest.webmanifest\` — installable app metadata
- \`sw.js\` — offline app-shell caching
- \`icon.svg\` — app icon
