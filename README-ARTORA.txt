ARTORA SOURCE PACKAGE
=====================

A source download for the Artora image and creator-design workspace.

CONTENTS
- artora/index.html — editor interface
- artora/artora.css — editor styling
- artora/artora.js — editor interaction and tools
- artora/artora-ai.js — in-browser background-removal pipeline
- artora/templates/ — original starter SVG designs
- assets/features/ — Artora artwork and preview images

RUN LOCALLY
1. Extract this ZIP.
2. Open a terminal in the extracted folder. It contains the artora/ and assets/ folders.
3. Run: python -m http.server 8000
4. Open: http://localhost:8000/artora/index.html

The editor should be served over HTTP rather than opened as a file:// URL.
AI background removal requires an internet connection the first time so the browser can download the Transformers.js runtime and model files.
This is a web application source package, not a native Windows or macOS installer.


BACKGROUND REMOVER STUDIO
- Full-screen three-column workspace with source and cutout comparison.
- Subject refinement: edge softness, expand/contract, edge contrast.
- Manual Erase and Restore brush with brush size, undo and reset.
- Background preview choices: transparent checker, dark, light, green, solid colour or custom image.
- Exports: transparent PNG, composited PNG and JPEG, plus Edit in Artora.


OFFLINE / INSTALLABLE APP
- Open Artora once while connected to the internet using its HTTPS address.
- The welcome screen installs the Artora service worker and caches the editor shell, splash painting, logo and starter templates.
- In Chrome or Edge, use Install Artora on the welcome screen when the browser offers it, or use the browser menu > Install this site as an app.
- After a successful first cache, the editor and local editing tools can reopen without an internet connection.
- AI background removal downloads its runtime and model separately and may still need internet access. Quick Local Cutout remains available offline for plain-colour backgrounds.
- This ZIP is source code, not a native Windows installer. Serve the Artora folder over localhost; service workers cannot run from file:// URLs.
