ARTORA SOURCE PACKAGE
=====================

This package mirrors the current Artora editor in GeneArt-Marketplace main.

CONTENTS
- artora/index.html — editor interface
- artora/artora.css — editor styling and responsive workspace
- artora/artora.js — canvas engine, tools, menus, layers, history, templates and export
- artora/artora-ai.js — optional browser-based AI background removal
- artora/welcome.html and welcome.css — startup screen with an immediate Open editor now action and timed fallback
- artora/sw.js and manifest.webmanifest — installable/offline app shell
- artora/templates/ — original editable starter SVG designs
- artora/assets/artora-showcase.webp — Artora welcome artwork
- assets/features/cards/artora.svg — approved Artora rounded-square app logo

RUN LOCALLY
1. Extract the ZIP.
2. Open a terminal in the extracted folder. It contains the artora/ and assets/ folders.
3. Run: python -m http.server 8000
4. Open: http://localhost:8000/artora/index.html

Serve the editor over HTTP/HTTPS rather than opening it as file://.
AI background removal loads its runtime and model files from their configured online sources on first use. Other browser-based editing tools run locally.
This is a web application source package, not a native Windows or macOS installer.

EDITOR FUNCTIONS
- Image, UI Design and YouTube workspaces
- Move/select, rectangle and ellipse selection, lasso, brush, eraser, pencil, text, shapes, crop, image insert, background remover, line, ellipse, gradient, magic wand, fill, colour picker, clone stamp, recolour and zoom
- Editable layers, properties, history, undo/redo, pages and local autosave
- Starter templates, UI components, Signature Studio and Tick & Badge Library
- PNG, JPEG and WebP image export
- Artora JSON project save and reopen
- Canvas resize, print resolution and measurement units
- Background remover with transparent PNG and composite exports
- Offline editor shell after the first successful online visit; AI model downloads may still require a connection

The Artora editor and downloadable source package are synchronized from the main branch.