/* GeneArt Marketplace — additional Apps & Games catalogue (2026-12-16).
   Third-party app/game files are downloaded from their publishers; GeneArt does not repackage them. */
(function () {
  'use strict';
  if (typeof ASSETS === 'undefined' || typeof showAppGameAsset !== 'function') {
    console.error('GeneArt: base catalogue unavailable; Apps & Games extension was not applied.');
    return;
  }

  const make = (type, d) => ({
    id:d.id, name:d.name, category:'Apps & Games', type, price:'Free', featured:false, date:'2026-12-16',
    image:d.image, developer:d.developer, creatorName:d.publisher || d.developer,
    creatorUrl:d.profile || d.website, developerDescription:d.publisherAbout,
    websiteUrl:d.website, supportUrl:d.support, packageUrl:d.downloadUrl,
    appVersion:d.version, version:d.version, releaseDate:d.releaseDate, updatedDate:d.releaseDate,
    shortDescription:d.short, description:d.description, subcategories:d.categories,
    features:d.features, platforms:d.platforms.map(name=>({name,icon:'•'})),
    systemRequirements:d.requirements, format:d.format, fileSize:d.size,
    compatibility:d.compatibility || d.platforms.join(' · '), license:d.license,
    licenseNotes:d.licenseNotes, screenshots:d.screenshots || [],
    previewSourceNote:d.previewNote || '',
    releaseNotes:d.releaseNotes || '',
    tags:d.tags, downloads:[{label:'Official download · '+d.name+' '+d.version,format:d.format,platform:d.platforms.join(' · '),size:d.size,url:d.downloadUrl}]
  });

  const newApps = [
    make('app',{
      id:'app-libreoffice-26-8-3',name:'LibreOffice',image:'assets/apps/logos/libreoffice.svg',
      developer:'The Document Foundation',publisherAbout:'The Document Foundation coordinates the LibreOffice open-source office suite and its worldwide contributor community.',
      website:'https://www.libreoffice.org/',support:'https://help.libreoffice.org/',downloadUrl:'https://www.libreoffice.org/download/',
      version:'26.8.3',releaseDate:'November 12, 2026',
      short:'A complete free office suite for documents, spreadsheets, presentations, drawings and databases.',
      description:'LibreOffice is a cross-platform office suite for creating and editing text documents, spreadsheets, presentations, vector drawings and databases. Writer, Calc, Impress, Draw, Base and Math work together in one desktop installation. It supports OpenDocument formats, common Microsoft Office files, PDF export, templates and extensions. Version 26.8.3 is the November 2026 maintenance release in the 26.8 branch.',
      categories:['Office Suite','Documents','Spreadsheets','Presentations','PDF'],
      features:['Writer for letters, reports and long documents','Calc for formulas, charts, pivot tables and spreadsheet analysis','Impress for slide decks and presentations','Draw for diagrams, illustrations and page layouts','Base database front end and Math formula editor','OpenDocument support plus DOCX, XLSX and PPTX compatibility','Extensions, templates and configurable interfaces'],
      platforms:['Windows 10 / 11 · 64-bit','macOS · Intel / Apple Silicon','Linux · DEB / RPM / Flatpak / distribution packages'],
      requirements:['Windows: current 64-bit Windows desktop release; use the current supported version.','macOS: select the Intel or Apple Silicon build from the official download page.','Linux: choose the DEB, RPM, Flatpak or distribution package matching your system.','Large documents, embedded media, fonts and extensions increase memory and storage needs.'],
      format:'Windows installer · macOS DMG · Linux DEB / RPM / Flatpak',size:'Varies by operating system, language pack and installation method.',
      license:'MPL 2.0 and LGPL 3.0-or-later components',
      licenseNotes:'LibreOffice is free and open source. Components and bundled libraries can carry compatible licence notices; consult the project notices before redistributing modified builds.',
      screenshots:['https://www.it-administrator.de/sites/default/files/LibreOffice26_8-b00.jpg'],
      previewNote:'Interface reference image hosted by IT-Administrator; it illustrates LibreOffice 26.8 modules and is not a GeneArt screenshot.',
      releaseNotes:'LibreOffice 26.8.3 is the third bug-fix update in the 26.8 branch. The 26.8 line adds RTL writing improvements and refinements across Writer, Calc, Impress and Draw.',
      tags:['LibreOffice','Office','Writer','Calc','Impress','PDF','OpenDocument','Free','Open Source','Windows','macOS','Linux']
    }),
    make('app',{
      id:'app-freecad-26-3',name:'FreeCAD',image:'assets/apps/logos/freecad.svg',
      developer:'FreeCAD Project',publisherAbout:'FreeCAD is developed by an open community of contributors building parametric 3D CAD and engineering tools.',
      website:'https://www.freecad.org/',support:'https://wiki.freecad.org/',downloadUrl:'https://www.freecad.org/download/',
      version:'26.3',releaseDate:'December 3, 2026',
      short:'A parametric 3D CAD application for mechanical design, assemblies, architecture, BIM and engineering workflows.',
      description:'FreeCAD is a parametric 3D computer-aided design application. Build parts from sketches and constraints, create assemblies, prepare technical drawings, explore finite-element analysis, and use CAM and BIM workbenches. A parametric model keeps its design history editable, so dimensions and features can be changed later. Release 26.3 is the first release in the project’s new calendar-based release schedule.',
      categories:['3D CAD','Parametric Modelling','Mechanical Design','BIM','CAM','Engineering'],
      features:['Sketcher for constrained 2D profiles and dimensions','Part Design and Part workbenches for solid modelling','Assembly tools for positioning components','TechDraw for technical drawings and dimensioned sheets','BIM and Draft tools for architectural workflows','FEM and CAM workbenches for analysis and manufacturing','Python console, macros, addons and automation'],
      platforms:['Windows 10+ · x64 / ARM64','macOS 12+ · Intel / Apple Silicon','GNU/Linux · x86-64 / AArch64 AppImage'],
      requirements:['Windows: Windows 10 or newer; 64-bit installer and portable builds, plus ARM64 portable build.','macOS: macOS 12 Monterey or newer; Intel and Apple Silicon packages.','GNU/Linux: x86 and AArch64 AppImages are provided for 26.3.','3D performance depends on graphics drivers, GPU, model complexity and available memory; large assemblies and FEM jobs need more resources.'],
      format:'Windows installer / portable · macOS DMG · Linux AppImage',size:'26.3 packages: about 344–431 MB Windows, 578–611 MB macOS and 665–732 MB Linux.',
      license:'GNU LGPL 2.0-or-later',
      licenseNotes:'The FreeCAD project identifies the application as LGPL-2.0-or-later. Bundled dependencies and community workbenches can have separate licences.',
      screenshots:['https://pbs.twimg.com/media/GITxYAzXEAAvxhP.jpg'],
      previewNote:'Community reference screenshot of the FreeCAD Part Design workbench; it shows an earlier interface, not the 26.3 release.',
      releaseNotes:'FreeCAD 26.3 adds background and atomic recomputes, a Mass Properties panel, more pattern tools, parametric defeaturing, Sketcher improvements, assembly snapshots and new CAM operations.',
      tags:['FreeCAD','CAD','3D CAD','Parametric','Engineering','Mechanical Design','BIM','CAM','Open Source']
    }),
    make('app',{
      id:'app-7zip-26-06',name:'7-Zip',image:'assets/apps/logos/7zip.svg',
      developer:'Igor Pavlov',publisher:'7-Zip Project',publisherAbout:'7-Zip is maintained by Igor Pavlov as a compact, open-source file archiver for Windows.',
      website:'https://www.7-zip.org/',support:'https://www.7-zip.org/faq.html',downloadUrl:'https://www.7-zip.org/download.html',
      version:'26.06',releaseDate:'November 6, 2026',
      short:'A lightweight file archiver and file manager for creating, opening, testing and encrypting compressed archives.',
      description:'7-Zip is a file archiver for Windows. It creates 7z and ZIP archives, extracts many common archive types, tests archive integrity and integrates compression actions into Windows Explorer. The 7z format supports AES-256 encryption and LZMA/LZMA2 compression. Select the x64, ARM64 or x86 build that matches your Windows system.',
      categories:['File Compression','Archive Manager','ZIP','7z','Encryption'],
      features:['Create and extract 7z, ZIP, TAR, GZIP, BZIP2 and XZ archives','Extract RAR, ISO, CAB, MSI and many other formats','LZMA and LZMA2 compression for 7z archives','AES-256 encryption for 7z and ZIP archives','File manager with archive testing and checksum support','Windows Explorer context-menu integration','Command-line version for scripted archive tasks'],
      platforms:['Windows · x64','Windows · ARM64','Windows · x86 32-bit'],
      requirements:['Windows desktop operating system; select the x64, ARM64 or 32-bit x86 package that matches your device.','The official project publishes separate architecture-specific installers and portable packages.','No separate GPU requirement; required disk space depends on archives and extracted files.'],
      format:'Windows EXE installer · portable / command-line utilities',size:'Varies by CPU architecture and installer package.',
      license:'GNU LGPL with unRAR source-code restriction',
      licenseNotes:'7-Zip is open source. The unRAR source-code licence restriction applies to certain extraction code; read the complete licence on the official website before redistributing.',
      screenshots:['https://s3.softexpo.com/posts/2025-12/thumbs/d9cfc6057c_7-zip-main-menu.webp'],
      previewNote:'Third-party reference screenshot of the 7-Zip File Manager. It is provided for identification, not as a GeneArt capture.',
      tags:['7-Zip','Archive','ZIP','7z','Compression','AES-256','File Manager','Windows','Open Source']
    }),
    make('app',{
      id:'app-keepassxc-2-8-0',name:'KeePassXC',image:'assets/apps/logos/keepassxc.svg',
      developer:'KeePassXC Team',publisherAbout:'KeePassXC is developed by a volunteer community maintaining a cross-platform, offline-first password manager.',
      website:'https://keepassxc.org/',support:'https://keepassxc.org/docs/',downloadUrl:'https://keepassxc.org/download/',
      version:'2.8.0',releaseDate:'October 21, 2026',
      short:'An offline-first password manager that stores logins, passkeys, secure notes and attachments in an encrypted vault.',
      description:'KeePassXC is a cross-platform password manager built around encrypted KeePass databases. Store passwords, usernames, website addresses, secure notes and attachments in a local vault protected by a master password and optional key file. Browser integration can fill supported login forms, while Auto-Type enters credentials into desktop applications. Your vault remains under your control; synchronisation is handled using your own chosen file or cloud workflow.',
      categories:['Password Manager','Security','Encrypted Vault','Privacy'],
      features:['Encrypted KDBX password databases','Password generator, strength analysis and database search','Auto-Type for desktop applications','Browser integration for supported browsers','TOTP one-time codes, passkeys and secure attachments','KeePass database compatibility and key-file support','Vault files can be backed up or synchronised by the user'],
      platforms:['Windows 10 / 11 · x64 / ARM64','macOS 12+ · Intel / Apple Silicon','Linux · Flatpak / AppImage / distribution packages'],
      requirements:['Windows: Windows 10 or newer; x64 and native ARM64 packages.','macOS: macOS 12 or newer; Intel and Apple Silicon packages.','Linux: official AppImage, Flatpak or supported distribution package.','Keep a secure backup of the KDBX database and any key file. Losing both the master password and recovery material can make the vault unrecoverable.'],
      format:'Windows installer · macOS DMG · Linux Flatpak / AppImage',size:'Varies by operating system and package.',
      license:'GNU GPL 3.0-or-later',
      licenseNotes:'KeePassXC is free and open source under GPL-3.0-or-later. Use the official download and verify release signatures/checksums where provided.',
      screenshots:['https://www.uni-giessen.de/de/fbz/svc/hrz/svc/sicherheit/bilder/0-overview-box-2023-07-14_10-49.jpg/@@images/image-600-2a7699692c98bf1c9234a2811cece8e6.jpeg'],
      previewNote:'Third-party reference image showing the KeePassXC vault interface; do not use a screenshot as a substitute for checking your own security settings.',
      tags:['KeePassXC','Password Manager','Password Vault','Privacy','Security','Encryption','KDBX','Open Source']
    }),
    make('app',{
      id:'app-firefox-162-0-1',name:'Mozilla Firefox',image:'https://cdn.simpleicons.org/firefox/FF7139',
      developer:'Mozilla',publisherAbout:'Mozilla is a non-profit-backed technology organisation that develops Firefox and advocates for an open, accessible internet.',
      website:'https://www.firefox.com/',support:'https://support.mozilla.org/products/firefox',downloadUrl:'https://www.firefox.com/download/',
      version:'162.0.1',releaseDate:'December 15, 2026',
      short:'A privacy-focused web browser with tracking protection, tab management, extensions and cross-device sync.',
      description:'Mozilla Firefox is a standards-based web browser for everyday browsing, research and web development. It includes Enhanced Tracking Protection, private browsing, tab and sidebar tools, password management, screenshot capture, extensions and optional Mozilla account sync. Firefox 162.0 was released on December 8, 2026; version 162.0.1 addresses a startup issue reported by some Windows users.',
      categories:['Web Browser','Privacy','Web Standards','Extensions'],
      features:['Enhanced Tracking Protection and private browsing','Tab management, bookmarks, history and reader tools','Extensions and themes from Firefox Add-ons','Cross-device sync for bookmarks, passwords and open tabs','Built-in page screenshot capture and PDF viewing','Developer Tools for inspecting and debugging web pages','Optional Firefox account and device synchronisation'],
      platforms:['Windows 10 / 11 · x64 / ARM64','macOS · Intel / Apple Silicon','Linux · x86-64','Android','iOS / iPadOS'],
      requirements:['Desktop: install the supported Windows, macOS or Linux build from Mozilla.','Windows 7, 8 and 8.1 are not supported by current standard releases; those systems are limited to the older ESR line.','Mobile editions are distributed separately through the official Android and Apple app stores.','Hardware acceleration and video playback depend on the operating system, graphics driver and supported codec.'],
      format:'Windows installer · macOS DMG · Linux package · Android / iOS app',size:'Varies by operating system and CPU architecture.',
      license:'Mozilla Public License 2.0',
      licenseNotes:'Firefox source code is distributed under MPL 2.0 with some files under other compatible licences. Mozilla trademarks are subject to the organisation’s trademark policy.',
      screenshots:['https://assets-prod.sumo.prod.webservices.mozgcp.net/media/uploads/gallery/images/2025-07-01-04-28-04-ee481b.png','https://www.firefox.com/media/img/firefox/releasenotes/note-images/fx157_nova_800.png'],
      previewNote:'Reference images from Mozilla Support and Firefox release notes. They show browser UI; new-tab content can change by region and release.',
      releaseNotes:'Firefox 162.0 was released on December 8, 2026. The 162.0.1 maintenance update addresses a Windows startup regression reported after 162.0.',
      tags:['Firefox','Mozilla','Web Browser','Privacy','Tracking Protection','Extensions','Open Web','Windows','macOS','Linux','Android','iOS']
    }),
    make('app',{
      id:'app-thunderbird-162-0',name:'Mozilla Thunderbird',image:'assets/apps/logos/thunderbird.svg',
      developer:'MZLA Technologies Corporation · Mozilla',publisher:'Thunderbird Project',
      publisherAbout:'The Thunderbird project builds an open-source communications application for email, calendars, contacts and tasks.',
      website:'https://www.thunderbird.net/',support:'https://support.mozilla.org/products/thunderbird',downloadUrl:'https://www.thunderbird.net/download/',
      version:'162.0',releaseDate:'December 8, 2026',
      short:'A desktop email and productivity client with account management, calendars, contacts, tasks and add-ons.',
      description:'Mozilla Thunderbird is a desktop email client for managing multiple mail accounts in one place. It supports common IMAP and POP providers, message search, filters, address books, calendars, tasks, encryption features and extensions. Email hosting is provided by your chosen mail provider, not by GeneArt.',
      categories:['Email Client','Calendar','Contacts','Productivity','Communication'],
      features:['Manage multiple IMAP and POP mail accounts','Unified inbox, message filters, tags and search','Address book and contact management','Calendar, events, invitations and task lists','Extensions and interface customisation','OpenPGP support and message security options','Import tools for supported email clients and profiles'],
      platforms:['Windows 10 / 11 · 64-bit','macOS · Intel / Apple Silicon','Linux · 64-bit packages'],
      requirements:['Windows: use the current 64-bit installer from the official Thunderbird download page.','macOS: choose the package matching your Mac architecture.','Linux: official builds and distribution packages are available; timing differs by distribution.','A working email account and network connection are required to synchronise mail; local folders can be used offline.'],
      format:'Windows installer · macOS DMG · Linux archive / distribution packages',size:'Varies by operating system and language package.',
      license:'Mozilla Public License 2.0',
      licenseNotes:'Thunderbird source code is available under MPL 2.0, with other component licences where applicable.',
      screenshots:['https://www.debugpoint.com/wp-content/uploads/2019/06/Thunderbird.png'],
      previewNote:'Third-party reference screenshot of the Thunderbird desktop mail interface; the screenshot may show an earlier UI release.',
      tags:['Thunderbird','Email','Mail Client','Calendar','Contacts','Tasks','Open Source','Windows','macOS','Linux']
    }),
    make('app',{
      id:'app-filezilla-3-72-1',name:'FileZilla Client',image:'assets/apps/logos/filezilla.svg',
      developer:'Tim Kosse · FileZilla Project',publisher:'FileZilla Project',
      publisherAbout:'The FileZilla Project maintains the FileZilla file-transfer client and related open-source server tools.',
      website:'https://filezilla-project.org/',support:'https://wiki.filezilla-project.org/',downloadUrl:'https://filezilla-project.org/download.php?type=client',
      version:'3.72.1',releaseDate:'November 16, 2026',
      short:'A cross-platform file-transfer client for FTP, FTPS and SFTP with a dual-pane file browser and transfer queue.',
      description:'FileZilla Client transfers files between your computer and remote servers. Its dual-pane interface displays local and remote files side by side, while Site Manager stores connection profiles and transfer queues help manage uploads and downloads. It supports FTP, FTP over TLS (FTPS) and SFTP. FileZilla Client is distinct from FileZilla Pro, a separate paid edition with additional integrations.',
      categories:['FTP Client','SFTP','FTPS','File Transfer','Server Tools'],
      features:['FTP, FTP over TLS (FTPS) and SFTP connections','Side-by-side local and remote directory browsers','Site Manager for saved server connection profiles','Transfer queue with pause, resume and retry controls','Bookmarks, directory comparison and filename filters','Transfer limits and configurable network settings','Drag-and-drop file transfers'],
      platforms:['Windows · 64-bit','macOS · Intel / Apple Silicon packages','Linux · Flatpak / distribution packages'],
      requirements:['Windows: use the current 64-bit client installer or portable ZIP from the official site.','macOS: choose the current package for your Mac.','Linux: use the official or distribution-supported package; package timing can differ.','To connect, you need the host, protocol, port and authorised credentials. SFTP uses SSH and has different settings from FTP/FTPS.'],
      format:'Windows installer / ZIP · macOS package · Linux Flatpak / packages',size:'Varies by platform; Windows package is roughly 12–18 MB.',
      license:'GNU GPL 3.0-or-later',
      licenseNotes:'FileZilla Client is open source. The free standard client is separate from FileZilla Pro; download only from the project website.',
      screenshots:['https://api.devtutorial.io/uploads/2023-12-02/656ad6c54e523.png'],
      previewNote:'Third-party reference screenshot of FileZilla Client; connection fields are illustrative. Never reuse another person’s credentials.',
      releaseNotes:'Version 3.72.1 is a stable maintenance release dated November 16, 2026. Its release notes include a macOS toolbar sizing fix.',
      tags:['FileZilla','FTP','FTPS','SFTP','File Transfer','Client','Server','Open Source','Windows','macOS','Linux']
    }),
    make('app',{
      id:'app-sharex-22-5-0',name:'ShareX',image:'assets/apps/logos/sharex.svg',
      developer:'ShareX Team',publisherAbout:'ShareX is an open-source Windows capture and productivity tool maintained by its community of contributors.',
      website:'https://getsharex.com/',support:'https://getsharex.com/docs',downloadUrl:'https://getsharex.com/downloads',
      version:'22.5.0',releaseDate:'November 26, 2026',
      short:'A Windows screen capture, screen recording, OCR and workflow automation tool with editing and sharing options.',
      description:'ShareX is a Windows utility for capturing screenshots, recording screen activity and automating post-capture tasks. Capture a region, window, monitor, scrolling page or GIF; annotate and edit the result; then save locally or send it to a configured destination. ShareX includes OCR, colour tools, image editing, hotkeys and custom workflows. Upload destinations are configurable, so captures can remain local or use services you choose.',
      categories:['Screenshot Tool','Screen Recording','OCR','Image Annotation','Productivity'],
      features:['Full-screen, window, monitor, region and scrolling capture','Screen recording and animated GIF capture','Annotation and image editing tools','OCR text extraction and searchable capture history','Hotkeys, workflows and after-capture automation','Configurable file, clipboard and upload destinations','Colour picker, QR tools and image utilities'],
      platforms:['Windows 10 / 11 · x64','Windows · ARM64 package availability varies'],
      requirements:['ShareX is a Windows desktop application; use Windows 10 or Windows 11.','Some capture and recording features depend on graphics drivers, Windows components and permissions.','OCR language data may need to be downloaded or configured.','Upload workflows require credentials for the chosen destination; local saving does not need an upload account.'],
      format:'Windows installer · Microsoft Store package · portable ZIP',size:'Varies by installer and distribution channel.',
      license:'GNU GPL 3.0-or-later',
      licenseNotes:'ShareX is open source. Integrations with third-party upload destinations are subject to those services’ terms.',
      screenshots:['https://getsharex.com/img/screenshots/main-window-capture-menu.png'],
      previewNote:'ShareX official website screenshot of its capture menu.',
      releaseNotes:'Version 22.5.0 (November 26, 2026) updates local OCR, text-region preview and searchable history, alongside image-editor improvements.',
      tags:['ShareX','Screenshot','Screen Recording','OCR','GIF','Image Editor','Windows','Open Source']
    }),
    make('app',{
      id:'app-powertoys-0-102-3290',name:'Microsoft PowerToys',image:'assets/apps/logos/powertoys.svg',
      developer:'Microsoft · PowerToys Team',publisherAbout:'Microsoft PowerToys is an open-source collection of Windows utilities maintained by Microsoft and community contributors.',
      website:'https://learn.microsoft.com/en-us/windows/powertoys/',profile:'https://github.com/microsoft/PowerToys',
      support:'https://learn.microsoft.com/en-us/windows/powertoys/',downloadUrl:'https://github.com/microsoft/PowerToys/releases/tag/v0.102.3290.0',
      version:'0.102.3290.0 · Stable',releaseDate:'December 1, 2026',
      short:'A collection of advanced Windows utilities for window management, shortcuts, search, file operations and productivity.',
      description:'Microsoft PowerToys is a suite of optional utilities that adds advanced workflows to Windows. Depending on the modules enabled, it can provide FancyZones window layouts, PowerToys Run quick search, Keyboard Manager, PowerRename, Color Picker, File Locksmith, Always On Top, Peek and other tools. This listing follows the stable 0.102 release channel; preview builds are separate and may be less reliable.',
      categories:['Windows Utilities','Productivity','Window Management','Keyboard Tools','File Tools'],
      features:['FancyZones for custom window layouts','PowerToys Run for fast application and file search','Keyboard Manager for remapping keys and shortcuts','PowerRename for bulk file renaming','Color Picker, Always On Top, Peek and File Locksmith','Mouse utilities, text extraction and advanced paste tools','Enable or disable individual modules from the dashboard'],
      platforms:['Windows 11 · x64','Windows 11 · ARM64','Windows 10 · supported builds'],
      requirements:['Windows 11 or a supported Windows 10 build; current release provides x64 and ARM64 installers.','Some utilities require elevated privileges or Windows features to be enabled.','Individual modules have their own requirements; consult official documentation for module-specific compatibility.','PowerToys is not a macOS or Linux desktop application.'],
      format:'Windows installer · per-user / machine-wide EXE',size:'Installer size varies by architecture and release.',
      license:'MIT License',
      licenseNotes:'PowerToys is an open-source project under the MIT License. Some bundled components and dependencies may have their own licence notices.',
      screenshots:['https://cdn.mos.cms.futurecdn.net/hR9GAwnSk4disDnDPaHYCi.jpg'],
      previewNote:'Third-party reference screenshot of the PowerToys dashboard; included modules and dashboard layout can change between versions.',
      releaseNotes:'Stable v0.102.3290.0 (December 1, 2026) includes installer-upgrade reliability fixes, Mouse Without Borders IP-mapping corrections and safer diagnostic reports.',
      tags:['PowerToys','Microsoft','Windows Utilities','FancyZones','PowerRename','Keyboard Manager','Productivity','MIT']
    }),
    make('app',{
      id:'app-vscode-1-151',name:'Visual Studio Code',image:'assets/apps/logos/vscode.svg',
      developer:'Microsoft',publisherAbout:'The Visual Studio Code team at Microsoft develops the cross-platform code editor and its extension ecosystem.',
      website:'https://code.visualstudio.com/',support:'https://code.visualstudio.com/docs',downloadUrl:'https://code.visualstudio.com/Download',
      version:'1.151',releaseDate:'December 15, 2026',
      short:'A cross-platform source-code editor with debugging, Git integration, extensions, terminals and language tooling.',
      description:'Visual Studio Code is a source-code editor for web, desktop, cloud and systems development. It includes syntax highlighting, IntelliSense, debugging, integrated terminals, source control, remote development and a large extension marketplace. It supports many languages and project types, while extensions add frameworks, linters, formatters and language servers. The Microsoft-distributed VS Code build includes Microsoft-specific services and telemetry controls; the Code - OSS source repository is separately licensed.',
      categories:['Code Editor','Programming','Web Development','Debugging','Git'],
      features:['IntelliSense, syntax highlighting and code navigation','Integrated debugger and terminal','Git source control, diffs and merge workflows','Extensions for languages, frameworks and developer tools','Remote development through supported extensions','Workspace settings, tasks, snippets and profiles','Built-in editing support for HTML, CSS, JavaScript, TypeScript, JSON and Markdown'],
      platforms:['Windows 10 / 11 · x64 / ARM64','macOS · Intel / Apple Silicon','Linux · DEB / RPM / TAR / Snap'],
      requirements:['Windows: current x64 and ARM64 packages are available for supported Windows desktop releases.','macOS: Universal builds support Intel and Apple Silicon Macs.','Linux: DEB, RPM, TAR and Snap packages are provided; check current glibc and distribution requirements.','Large workspaces, language servers, remote sessions and debugging benefit from additional CPU and RAM.'],
      format:'Windows installer / ZIP · macOS Universal · Linux DEB / RPM / TAR / Snap',size:'Varies by operating system and architecture.',
      license:'Microsoft product licence; Code - OSS source is MIT-licensed',
      licenseNotes:'The Microsoft-distributed Visual Studio Code binary is governed by Microsoft Software License Terms. The underlying Code - OSS source is published under the MIT License; the two distributions do not have identical terms.',
      screenshots:['https://cdn.sanity.io/images/r115idoc/production/adee506e3181b674ae69ce0359aac367163803c0-1200x796.png?auto=format&fit=clip&q=75&w=3840'],
      previewNote:'Third-party reference screenshot of the VS Code editor; extensions and panel layouts vary by user configuration.',
      releaseNotes:'Version 1.151 was released on December 15, 2026. Consult the official update page for release-specific editor, language tooling and extension-platform changes.',
      tags:['Visual Studio Code','VS Code','Code Editor','Programming','JavaScript','TypeScript','Python','Git','Debugging','Extensions']
    })
  ];

  const newGames = [
    make('game',{
      id:'game-0ad-release-28',name:'0 A.D. — Empires Ascendant',
      image:'https://wildfiregames.com/forum/uploads/monthly_2026_01/screenshot0011.thumb.png.50d0e74bb637ddf2191fe5ad88241f75.png',
      developer:'Wildfire Games',publisherAbout:'Wildfire Games is an international volunteer development team creating the historical real-time strategy game 0 A.D.',
      website:'https://play0ad.com/',support:'https://play0ad.com/community/',downloadUrl:'https://play0ad.com/download/',
      version:'Release 28 · Boiorix',releaseDate:'February 18, 2026',
      short:'A free historical real-time strategy game about building an ancient civilisation, managing resources and commanding armies.',
      description:'0 A.D. is a historical real-time strategy game in which players choose an ancient civilisation, establish settlements, gather resources, research technologies, train armies and fight across land and sea. The project emphasises historical references for buildings, units and cultures. Release 28, named Boiorix, adds the Germanic faction, new setup options, lobby improvements, engine updates and balance changes.',
      categories:['Real-Time Strategy','Historical','Ancient Civilisations','Base Building','Multiplayer'],
      features:['Choose among historically inspired ancient civilisations','Gather food, wood, stone and metal to grow an economy','Construct settlements, civic buildings, defences and wonders','Research technologies and train specialised land and naval units','Play skirmish, scenarios, campaigns and multiplayer matches','Create custom scenarios and maps using editor tools','Release 28 adds the Germanic faction and lobby improvements'],
      platforms:['Windows 10 / 11 · 64-bit','macOS 10.15 Intel / macOS 11 Apple Silicon','Linux and BSD · AppImage / packages'],
      requirements:['Windows: Windows 10 or 11; 64-bit and 32-bit installers are published for Release 28.','macOS: macOS 10.15 or newer on Intel, or macOS 11 or newer on Apple Silicon.','Linux and BSD: AppImage and distribution packages are provided.','Official installers are about 1.5–1.7 GB depending on platform. A modern multi-core CPU and dedicated graphics help with large battles; no universal minimum GPU is stated.'],
      format:'Windows installer · macOS package · Linux AppImage / package',size:'About 1.5–1.7 GB depending on platform.',
      license:'GPL 2.0 for code · CC BY-SA 3.0 for artwork',
      licenseNotes:'The project states that code is GPL v2 and artwork is CC BY-SA 3.0. Preserve required attribution and share-alike notices when redistributing artwork or modified versions.',
      screenshots:['https://wildfiregames.com/forum/uploads/monthly_2026_01/screenshot0011.thumb.png.50d0e74bb637ddf2191fe5ad88241f75.png','https://media.indiedb.com/images/articles/1/345/344109/auto/1559080screenshot0013.thumb.png'],
      previewNote:'Gameplay reference images for 0 A.D. Release 28. Use the official press kit for image-reuse and attribution terms.',
      releaseNotes:'Release 28: Boiorix (February 18, 2026) adds updated civilian models, direct font rendering, new game setup options, lobby improvements and a new Germanic faction.',
      tags:['0 A.D.','Empires Ascendant','RTS','Real-Time Strategy','Ancient History','Civilisation','Strategy','Wildfire Games']
    }),
    make('game',{
      id:'game-supertuxkart-1-5',name:'SuperTuxKart',
      image:'https://2.bp.blogspot.com/-wBKsB0IXSJI/UMakVWsZ4eI/AAAAAAAAAH4/u-xcJqM7pPQ/s1600/sshot_island.jpg',
      developer:'SuperTuxKart Team',publisherAbout:'The SuperTuxKart community develops a free kart-racing game with original tracks, characters, cups and online play.',
      website:'https://supertuxkart.net/',support:'https://supertuxkart.net/FAQ',downloadUrl:'https://supertuxkart.net/Download.html',
      version:'1.5',releaseDate:'October 20, 2025',
      short:'A colourful 3D kart racer with cups, battle arenas, time trials, local multiplayer and online races.',
      description:'SuperTuxKart is a free 3D arcade kart-racing game. Choose a character, race through themed circuits, collect power-ups and compete in Grand Prix cups, time trials and battle modes. It supports local split-screen play and online multiplayer, with tracks and karts that can be extended through community add-ons. Version 1.5 is the stable release.',
      categories:['Racing','Kart Racing','Arcade','Local Multiplayer','Online Multiplayer'],
      features:['3D kart races with drifting, jumps and power-ups','Grand Prix cups, single races, time trials and battle modes','Local split-screen multiplayer and online racing','Multiple tracks, arenas, characters and karts','Story mode and challenge progression','Track and kart add-ons from the community','Controller, keyboard and configurable input options'],
      platforms:['Windows · 64-bit','macOS','Linux','Android'],
      requirements:['A modern 64-bit desktop system is recommended for the full 3D experience.','Windows, macOS and Linux downloads are provided by the official project; Android builds are separate.','Graphics performance depends on GPU and driver support; reduce resolution and effects on older hardware.','Network access is required for online races and add-ons; local modes can be played offline.'],
      format:'Windows installer · macOS package · Linux packages · Android build',size:'Varies by platform and package.',
      license:'GNU GPL 3.0-or-later; artwork and add-ons may have separate terms',
      licenseNotes:'The game engine is free software. Some artwork, music and community add-ons can have distinct notices; consult project credits before reusing assets.',
      screenshots:['https://2.bp.blogspot.com/-wBKsB0IXSJI/UMakVWsZ4eI/AAAAAAAAAH4/u-xcJqM7pPQ/s1600/sshot_island.jpg'],
      previewNote:'Older SuperTuxKart gameplay reference image; it shows the kart-racing style, not the exact appearance of release 1.5.',
      tags:['SuperTuxKart','Kart','Racing','3D','Multiplayer','Split Screen','Open Source','Arcade']
    }),
    make('game',{
      id:'game-openttd-15-3',name:'OpenTTD',
      image:'https://cdn.appmus.com/images/c68ce1e2ea16e8a130aef955235d4628.jpg',
      developer:'OpenTTD Team',publisherAbout:'OpenTTD is maintained by an open-source community extending the classic transport and logistics simulation formula.',
      website:'https://www.openttd.org/',support:'https://wiki.openttd.org/',downloadUrl:'https://www.openttd.org/downloads/openttd-releases/latest.html',
      version:'15.3 · Stable',releaseDate:'April 4, 2026',
      short:'A transport-company simulation in which you build rail, road, air and shipping networks to move passengers and cargo.',
      description:'OpenTTD is an open-source transport simulation inspired by Transport Tycoon Deluxe. Build a company and connect towns, industries and cities with railways, roads, ships and aircraft. Plan routes, balance timetables, invest in vehicles, expand stations and compete with other transport operators. The game supports single-player, multiplayer and extensive community content packs. This listing uses stable 15.3 rather than the separate 16.0 release-candidate builds.',
      categories:['Transport Simulation','Management','Economy','Trains','Sandbox'],
      features:['Build rail, road, air and water transport networks','Move passengers, mail and industrial cargo','Design junctions, stations, depots and timetables','Manage company finances, vehicles and network growth','Play solo or host multiplayer games','Large configurable maps and scenario editor','Support for community graphics, sounds and NewGRF modifications'],
      platforms:['Windows · 64-bit','macOS','Linux · packages / Flatpak','Android · separate community build'],
      requirements:['Desktop: choose the current Windows, macOS or Linux package.','The base game has modest hardware needs; very large maps and extensive vehicle sets increase CPU and memory use.','NewGRF and content packs can have separate requirements and licences.','Internet access is required for online multiplayer and community content.'],
      format:'Windows installer / ZIP · macOS package · Linux packages · Android community build',size:'Small base-game download; varies by platform and optional content.',
      license:'GNU GPL 2.0-or-later',
      licenseNotes:'OpenTTD code is GPL-licensed. Graphics, music, NewGRF sets and scenarios can have different licences; check each package before redistribution.',
      screenshots:['https://cdn.appmus.com/images/c68ce1e2ea16e8a130aef955235d4628.jpg'],
      previewNote:'Third-party OpenTTD gameplay reference image showing a transport network and port. Community NewGRF graphics may change the visual style.',
      releaseNotes:'15.3 is the stable release selected for this catalogue. The 16.0 release-candidate/testing channel is separate; use stable unless you specifically want pre-release software.',
      tags:['OpenTTD','Transport Tycoon','Simulation','Trains','Railway','Logistics','Economy','Multiplayer','Open Source']
    }),
    make('game',{
      id:'game-wesnoth-1-18-8',name:'The Battle for Wesnoth',
      image:'https://www.niklas-meinzer.de/img/Wesnoth/Wesnoth_gameplay.jpg',
      developer:'The Battle for Wesnoth Project',publisherAbout:'The Battle for Wesnoth is maintained by a community of game developers, artists, writers, translators and scenario designers.',
      website:'https://www.wesnoth.org/',support:'https://wiki.wesnoth.org/',downloadUrl:'https://wiki.wesnoth.org/Download',
      version:'1.18.8 · Stable',releaseDate:'August 18, 2026',
      short:'A turn-based fantasy strategy game with tactical hex-grid battles, story campaigns and online multiplayer.',
      description:'The Battle for Wesnoth is a turn-based fantasy strategy game set in the world of Irdya. Recruit and level units, use terrain and time-of-day modifiers, capture villages for income and complete objectives across story campaigns. The game includes a map editor, user-made campaigns and multiplayer maps. Version 1.18.8 is the stable branch release; 1.19.x is the development/beta series.',
      categories:['Turn-Based Strategy','Fantasy','Tactical Combat','Campaign','Multiplayer'],
      features:['Hex-grid tactical combat with terrain and time-of-day effects','Recruit units and develop veterans across campaign scenarios','Multiple single-player story campaigns','Online multiplayer maps and configurable matches','Capture villages to generate gold and support your army','Map editor and campaign creation tools','Large community add-on library'],
      platforms:['Windows 10 1903+ · 64-bit','macOS 10.12+','GNU/Linux · distribution packages'],
      requirements:['Windows: Windows 10 build 1903 or later, 64-bit.','macOS: macOS 10.12 or later for the stable 1.18 branch.','Linux: packages are available for multiple distributions; package versions can vary.','The 2D game has modest graphical demands; large scenarios and add-on collections need additional storage.'],
      format:'Windows installer · macOS package · Linux packages · source code',size:'Current stable Windows/macOS packages are approximately 466–492 MB.',
      license:'GNU GPL 2.0-or-later; individual assets may carry other licences',
      licenseNotes:'The project is open source. Game artwork, music and campaign content can carry individual attribution and licence requirements; check credits and add-on notices.',
      screenshots:['https://www.niklas-meinzer.de/img/Wesnoth/Wesnoth_gameplay.jpg'],
      previewNote:'Gameplay reference screenshot from an independent Wesnoth article; it illustrates the hex-grid tactical interface and may not match the latest theme.',
      releaseNotes:'Stable version 1.18.8 was published in August 2026. The 1.19.x series is the development line toward the next stable branch.',
      tags:['Battle for Wesnoth','Wesnoth','Fantasy','Strategy','Turn-Based','Tactics','Hex Grid','Campaign','Open Source']
    }),
    make('game',{
      id:'game-xonotic-0-8-6',name:'Xonotic',
      image:'https://i0.wp.com/www.omgubuntu.co.uk/wp-content/uploads/2022/07/1200px-Xonotic_0.8.2_rocket.jpg?fit=1200%2C675&ssl=1',
      developer:'Xonotic Project',publisherAbout:'Xonotic is developed by an open community maintaining a fast, free and modifiable arena first-person shooter.',
      website:'https://xonotic.org/',support:'https://xonotic.org/faq/',downloadUrl:'https://xonotic.org/download/',
      version:'0.8.6',releaseDate:'June 20, 2023',
      short:'A fast arena first-person shooter with movement-focused combat, multiple weapons and multiplayer modes.',
      description:'Xonotic is a free arena-style first-person shooter built around fast movement, precise aim and competitive multiplayer. It includes weapons with primary and secondary fire, multiple game modes, bot matches, maps and server-based play. The project is intentionally modifiable and does not require a paid licence or subscription. Version 0.8.6 is the published stable release; use the official downloads page for current builds and mirrors.',
      categories:['First-Person Shooter','Arena Shooter','Multiplayer','Competitive','Open Source'],
      features:['Fast movement and arena-style combat','Weapon selection with primary and secondary firing modes','Multiple multiplayer game types and maps','Bots for offline practice and matches','Server browser and community-run servers','Configurable controls, HUD and game settings','Open content and modding workflows'],
      platforms:['Windows · x86 / x64','Linux · x86-64','macOS · Intel builds'],
      requirements:['Windows: Windows 7 or newer; choose the correct 32-bit or 64-bit package.','Linux: 64-bit distribution with glibc 2.29 or newer for current official packages.','Graphics: OpenGL 2.1 or newer; older hardware may need reduced settings.','The project lists 4 GB RAM as a baseline. Online multiplayer requires a network connection.'],
      format:'Portable ZIP / package · Linux Flatpak or distribution packages',size:'Varies by platform and mirror; use official download page.',
      license:'GNU GPL 3.0-or-later',
      licenseNotes:'Xonotic is free software under GPL-3.0-or-later. The project also publishes asset and contribution information; review credits when reusing content.',
      screenshots:['https://i0.wp.com/www.omgubuntu.co.uk/wp-content/uploads/2022/07/1200px-Xonotic_0.8.2_rocket.jpg?fit=1200%2C675&ssl=1'],
      previewNote:'Third-party gameplay reference image from an earlier Xonotic build. The current stable release is 0.8.6; visuals and HUD configuration can differ.',
      tags:['Xonotic','FPS','Arena Shooter','First Person Shooter','Multiplayer','Competitive','GPL','Open Source']
    }),
    make('game',{
      id:'game-veloren-0-18-0',name:'Veloren',
      image:'https://www.gamingonlinux.com/uploads/articles/tagline_images/2010932101id28307gol.jpg',
      developer:'Veloren Community',publisherAbout:'Veloren is a community-developed, open-source multiplayer voxel RPG built by contributors around the world.',
      website:'https://veloren.net/',support:'https://book.veloren.net/',downloadUrl:'https://veloren.net/download/',
      version:'0.18.0',releaseDate:'January 23, 2026',
      short:'An open-world voxel action RPG with exploration, combat, crafting, dungeons and multiplayer adventuring.',
      description:'Veloren is a multiplayer voxel RPG focused on exploration, character progression, crafting and cooperative adventure. Travel through procedurally generated landscapes, explore towns and dungeons, fight enemies, collect resources and develop your character. The project is actively developed and distributed through its Airshipper launcher, which manages installation and updates. Version 0.18.0 is the latest numbered stable release listed in the project changelog.',
      categories:['Action RPG','Voxel','Open World','Multiplayer','Exploration','Crafting'],
      features:['Explore a large voxel world with varied biomes and towns','Action combat, equipment and character progression','Dungeons, NPC interactions and quest-like activities','Gather resources, craft items and develop professions','Play with other users in multiplayer worlds','Use Airshipper to install and update game builds','Open-source development and community contribution'],
      platforms:['Windows 10 / 11 · 64-bit','macOS · 64-bit','Linux · 64-bit'],
      requirements:['64-bit operating system and CPU.','The project lists 4 GB RAM as a baseline requirement.','Graphics support: DirectX 12, Vulkan or Metal depending on platform.','Allow approximately 2 GB of free storage for launcher and game files; updates may need extra temporary space.','Airshipper requires internet access to download and update game content.'],
      format:'Airshipper launcher · managed game installation',size:'Approximately 2 GB free storage recommended.',
      license:'GNU GPL 3.0-or-later for code; game content may have separate notices',
      licenseNotes:'The source code is open source. Textures, artwork, music and other assets may have their own contributor licence notices; check the repository before reusing content.',
      screenshots:['https://www.gamingonlinux.com/uploads/articles/tagline_images/2010932101id28307gol.jpg'],
      previewNote:'Third-party gameplay reference image from an earlier Veloren release. The current 0.18.0 build can look different.',
      releaseNotes:'Veloren 0.18.0 (January 23, 2026) includes new NPC conversations, hireable NPCs, airship routes, wall-jumping, town and music additions, and improvements to controls and world systems.',
      tags:['Veloren','Voxel RPG','Action RPG','Open World','Multiplayer','Crafting','Exploration','Open Source']
    }),
    make('game',{
      id:'game-warzone-2100-4-7-0',name:'Warzone 2100',
      image:'https://gaming.hwupgrade.it/articoli/videogames/4111/warzone2.jpg',
      developer:'Warzone 2100 Project',publisherAbout:'The Warzone 2100 Project maintains the open-source real-time strategy game and its engine, assets and community multiplayer.',
      website:'https://wz2100.net/',support:'https://wz2100.net/support/',downloadUrl:'https://github.com/Warzone2100/warzone2100/releases/tag/4.7.0',
      version:'4.7.0',releaseDate:'April 7, 2026',
      short:'A post-apocalyptic real-time strategy game built around base construction, research and customisable combat vehicles.',
      description:'Warzone 2100 is a real-time strategy game set after a global catastrophe. Build a base, gather resources, research technologies and design combat vehicles by combining bodies, propulsion systems and weapon systems. Campaign missions, skirmish and network multiplayer provide different ways to play. Version 4.7.0 is published for Windows and macOS, with Linux packages and source builds available from the project.',
      categories:['Real-Time Strategy','Post-Apocalyptic','Base Building','Vehicle Design','Campaign','Multiplayer'],
      features:['Build and defend a mobile headquarters and base','Research technologies and unlock new combat systems','Design vehicles by combining chassis, propulsion and weapons','Campaign, skirmish and multiplayer game modes','Tactical unit groups, orders and battlefield control','Custom maps and community game content','Open-source engine and game project'],
      platforms:['Windows 7–11 · x64','macOS 10.14+','Linux · Ubuntu packages / source','BSD · source build'],
      requirements:['Windows: official installer supports Windows 7 through Windows 11.','macOS: universal package for macOS 10.14 or newer.','Linux: Ubuntu 22.04 and 24.04 packages are provided; source builds support other systems.','Windows builds may require Microsoft Visual C++ Redistributable runtime libraries.','A network connection is required for online multiplayer; campaign play can be offline.'],
      format:'Windows installer · macOS universal ZIP · Linux DEB / Snap / source archive',size:'Windows archive about 1.2 GB; macOS about 1 GB; other packages vary.',
      license:'GNU GPL 2.0-or-later; media assets have additional notices',
      licenseNotes:'The project is open source. Consult the repository and individual media notices for exact reuse terms before redistributing artwork, audio or other assets.',
      screenshots:['https://gaming.hwupgrade.it/articoli/videogames/4111/warzone2.jpg'],
      previewNote:'Third-party gameplay reference image of the 3D RTS battlefield; it is not a capture from the 4.7.0 build.',
      releaseNotes:'Version 4.7.0 was published on April 7, 2026. The official release page provides Windows, macOS and Linux package information.',
      tags:['Warzone 2100','RTS','Real-Time Strategy','Post-Apocalyptic','Base Building','Vehicle Design','Multiplayer','Open Source']
    }),
    make('game',{
      id:'game-endless-sky-0-11-4',name:'Endless Sky',
      image:'https://endless-sky.github.io/images/screenshots/battle.jpg',
      developer:'Endless Sky Contributors',publisherAbout:'Endless Sky is developed by an open-source community creating a space exploration, trading and combat game.',
      website:'https://endless-sky.github.io/',support:'https://github.com/endless-sky/endless-sky/wiki',downloadUrl:'https://github.com/endless-sky/endless-sky/releases',
      version:'0.11.4',releaseDate:'October 31, 2026',
      short:'A 2D space exploration and trading game where you pilot ships, take missions, trade goods and shape your own career.',
      description:'Endless Sky is a 2D space exploration game built around travel, trading, ship customisation and combat. Begin with a small ship, take jobs, transport cargo, explore star systems and improve your vessel as you earn money and reputation. The game includes branching missions, shipyards, outfitting, faction relationships and an open-ended sandbox. The 0.11.4 stable release was published on October 31, 2026.',
      categories:['Space Simulation','Trading','Exploration','Combat','Sandbox','2D'],
      features:['Explore a large star map and visit planetary systems','Trade goods and complete transport, escort and story missions','Fight pirates and hostile ships or avoid combat','Purchase, upgrade and outfit spacecraft','Build a fleet and manage weapons, engines and cargo','Branching storylines and faction relationships','Community plugins and modding support'],
      platforms:['Windows · 64-bit','macOS','Linux · packages / Flatpak'],
      requirements:['Desktop releases are available for Windows, macOS and Linux.','The 2D game has modest graphics requirements; check the releases page for current OS and package details.','Community plugins and mods may need additional storage or dependencies.','Internet access is needed to download the game or update plugins; single-player gameplay can be offline.'],
      format:'Windows installer / package · macOS package · Linux package / Flatpak',size:'Varies by operating system and release package.',
      license:'GNU GPL 3.0-or-later; art and music may have separate licences',
      licenseNotes:'The game code is free software. Individual artwork, music, plugins and community assets can carry separate notices; check their source and licence before reuse.',
      screenshots:['https://endless-sky.github.io/images/screenshots/battle.jpg','https://endless-sky.github.io/images/screenshots/boarding.jpg','https://endless-sky.github.io/images/screenshots/earth.jpg','https://endless-sky.github.io/images/screenshots/hail.jpg'],
      previewNote:'Official Endless Sky screenshot gallery images hosted by the project website.',
      releaseNotes:'Endless Sky 0.11.4 was released on October 31, 2026. See the official blog and GitHub release for the full change list.',
      tags:['Endless Sky','Space','Space Trading','Exploration','Simulation','Combat','2D','Sandbox','Open Source']
    }),
    make('game',{
      id:'game-supertux-0-7-0-1',name:'SuperTux',
      image:'https://www.supertux.org/images/0_7_0/07-1.png',
      developer:'SuperTux Team',publisherAbout:'The SuperTux Team creates and maintains the open-source 2D platform game starring Tux, the Linux penguin mascot.',
      website:'https://www.supertux.org/',support:'https://github.com/SuperTux/supertux/wiki',downloadUrl:'https://www.supertux.org/download',
      version:'0.7.0.1',releaseDate:'November 22, 2026',
      short:'A free 2D side-scrolling platformer starring Tux, with story levels, secrets, enemies and classic run-and-jump gameplay.',
      description:'SuperTux is a free 2D platform game starring Tux. Run, jump and slide through themed worlds, defeat enemies, collect items and solve platforming challenges. Version 0.7.0 refreshes player abilities, sprites, backgrounds and story levels. Version 0.7.0.1 is a security and bug-fix update and is the current stable package listed by the project.',
      categories:['2D Platformer','Side-Scroller','Adventure','Single Player'],
      features:['Classic run-and-jump platforming across themed worlds','Tux abilities include sliding, butt-jumping, rolling and crawling','Story Mode, bonus areas and level challenges','Collectibles, power-ups, enemies and boss encounters','Updated sprites, backgrounds, tile sets and level design','Community levels and add-on content','Browser-playable build linked by the official project'],
      platforms:['Windows · 64-bit / 32-bit','macOS · Intel / Apple Silicon','Linux · AppImage / Flatpak','Android · APK builds','WebAssembly · browser build'],
      requirements:['Windows: 64-bit and 32-bit MSI installers are published for the stable release.','macOS: separate Apple Silicon ARM64 and Intel x86-64 DMG packages.','Linux: AppImage and Flatpak packages.','Android: APK builds are available from the project; it is not currently distributed through Google Play.','A keyboard or controller is supported; graphics demands are modest compared with modern 3D games.'],
      format:'Windows MSI · macOS DMG · Linux AppImage / Flatpak · Android APK',size:'Varies by platform; Android packages are approximately 281–282 MB.',
      license:'GNU GPL 2.0-or-later; artwork and music have separate notices',
      licenseNotes:'SuperTux is open source. Art, music, add-ons and community levels can carry individual notices and licence conditions; consult project credits before reuse.',
      screenshots:['https://www.supertux.org/images/0_7_0/07-1.png'],
      previewNote:'Official SuperTux 0.7.0 gameplay screenshot hosted by the project website.',
      releaseNotes:'Version 0.7.0.1 (November 22, 2026) is a security and bug-fix update. The 0.7.0 release added movement abilities, updated sprites and a substantial story-mode refresh.',
      tags:['SuperTux','Platformer','2D','Tux','Adventure','Side Scroller','Open Source','Linux','Windows','macOS']
    }),
    make('game',{
      id:'game-freeciv-3-2-7',name:'Freeciv',
      image:'https://www.fileeagle.com/data/2016/02/Screenshot_2_Freeciv.jpg',
      developer:'Freeciv Project',publisherAbout:'Freeciv is maintained by an open-source project building a turn-based empire strategy game inspired by the history of civilisation.',
      website:'https://freeciv.org/',support:'https://freeciv.org/documentation/',downloadUrl:'https://freeciv.org/download.html',
      version:'3.2.7 · Stable',releaseDate:'November 6, 2026',
      short:'A turn-based empire-building strategy game in which players expand cities, research technologies, manage diplomacy and compete for victory.',
      description:'Freeciv is a free, open-source turn-based strategy game inspired by the history of human civilisation. Start with a small settlement, explore the map, found cities, develop technologies, manage resources and diplomacy, and build an empire through the ages. Players can compete against computer opponents or take part in multiplayer games. Version 3.2.7 is the stable release; the separate 3.3.0 series is in beta.',
      categories:['Turn-Based Strategy','4X','Empire Building','Civilisation','Multiplayer'],
      features:['Found cities and expand territory across a map','Research technologies and progress through historical eras','Manage food, production, trade, science and tax resources','Negotiate diplomacy, alliances and conflict with other nations','Command military, naval and civilian units','Play single-player against AI or online multiplayer','Custom rulesets, scenarios and map generation'],
      platforms:['Windows','macOS','Linux · distribution packages','Freeciv-web · separate browser client'],
      requirements:['Desktop packages are published for Windows, macOS and Linux; select the package matching your system.','The 2D strategy client has modest graphics requirements and runs on many desktop systems.','Online multiplayer requires internet; single-player games against AI can be played offline.','Freeciv-web is a separate browser service and can differ from the desktop client.'],
      format:'Windows installer · macOS package · Linux packages · separate browser client',size:'Varies by operating system and package.',
      license:'GNU GPL 2.0-or-later for desktop client; Freeciv-web has a separate AGPL licence',
      licenseNotes:'The Freeciv project states that the desktop game is GPL-licensed. Freeciv-web is a separate project under AGPL; graphics, audio and other data can have individual notices.',
      screenshots:['https://www.fileeagle.com/data/2016/02/Screenshot_2_Freeciv.jpg'],
      previewNote:'Third-party reference screenshot from an older Freeciv 3.2.x build; it illustrates the strategy-map interface, not a 3.2.7-specific feature.',
      releaseNotes:'Stable version 3.2.7 was released on November 6, 2026 as a bug-fix update. Version 3.3.0-beta1 was announced on December 4, 2026 and is a separate pre-release branch.',
      tags:['Freeciv','4X','Turn Based','Strategy','Empire Building','Civilisation','Multiplayer','Open Source','GPL']
    })
  ];

  const expectedApps = newApps.length;
  const expectedGames = newGames.length;
  const seen = new Set(ASSETS.map(item=>item && item.id).filter(Boolean));
  let addedApps = 0;
  let addedGames = 0;
  newApps.forEach(item=>{ if(!seen.has(item.id)){ASSETS.push(item);seen.add(item.id);addedApps++;} });
  newGames.forEach(item=>{ if(!seen.has(item.id)){ASSETS.push(item);seen.add(item.id);addedGames++;} });

  // app.js may initialise before this deferred extension runs; refresh the current catalogue now.
  if (typeof renderCategories === 'function') renderCategories();
  if (typeof renderAssets === 'function') renderAssets();

  const style = document.createElement('style');
  style.id = 'ga-app-game-publisher-profile-style';
  style.textContent = [
    '.ga-developer-profile{position:relative;display:grid;grid-template-columns:76px minmax(0,1fr) auto;gap:18px;align-items:center;margin:22px 0 24px;padding:21px 22px;border:1px solid rgba(113,190,220,.24);border-radius:18px;background:linear-gradient(125deg,rgba(22,51,72,.94),rgba(8,20,34,.96) 62%,rgba(17,39,56,.93));box-shadow:0 15px 44px rgba(0,0,0,.19);overflow:hidden}',
    '.ga-developer-profile:before{content:"";position:absolute;inset:0 auto 0 0;width:3px;background:linear-gradient(180deg,#66e0e0,#6d96ff)}',
    '.ga-developer-profile-logo{width:76px;height:76px;display:grid;place-items:center;overflow:hidden;border:1px solid rgba(143,211,238,.28);border-radius:16px;background:#071422;color:#e9faff;font-size:24px;font-weight:900;letter-spacing:-.05em}',
    '.ga-developer-profile-logo img{width:100%;height:100%;object-fit:contain;padding:10px}',
    '.ga-developer-profile-copy{min-width:0}.ga-developer-profile-kicker{display:block;margin:0 0 7px;color:#83ddec;font-size:9px;font-weight:900;letter-spacing:.16em;text-transform:uppercase}',
    '.ga-developer-profile-copy h2{margin:0;color:#f2f8ff;font-size:20px;line-height:1.2;font-weight:850}.ga-developer-profile-copy p{max-width:760px;margin:7px 0 0;color:#adbed0;font-size:12px;line-height:1.65}',
    '.ga-developer-profile-meta{display:flex;flex-wrap:wrap;gap:7px;margin-top:11px}.ga-developer-profile-meta span{display:inline-flex;align-items:center;min-height:24px;padding:4px 9px;border:1px solid rgba(144,190,220,.17);border-radius:999px;background:rgba(3,12,22,.35);color:#c8dae8;font-size:9px;font-weight:750}',
    '.ga-developer-profile-actions{display:flex;flex-direction:column;gap:8px;min-width:150px}.ga-developer-profile-actions a{display:flex;align-items:center;justify-content:center;gap:8px;min-height:39px;padding:9px 13px;border:1px solid rgba(112,211,230,.34);border-radius:10px;background:linear-gradient(105deg,#1a566b,#244b78);color:#f4fbff;text-align:center;text-decoration:none;font-size:10px;font-weight:900;letter-spacing:.07em;transition:transform .18s ease,border-color .18s ease,filter .18s ease}',
    '.ga-developer-profile-actions a:hover{transform:translateY(-2px);border-color:#87e8f2;filter:brightness(1.12)}.ga-developer-profile-actions a.secondary{background:rgba(6,16,28,.45);border-color:rgba(158,190,214,.2);color:#c8d9e8}',
    '.ga-developer-profile-footnote{grid-column:2/4;margin:-2px 0 0;color:#8098ad;font-size:9px;line-height:1.5}.ga-play-developer{color:#83ddec!important;text-decoration:none!important}.ga-play-developer:hover{text-decoration:underline!important}.ga-play-preview-note{margin:10px 0 0;color:#8199ad;font-size:10px;line-height:1.6}',
    '@media(max-width:760px){.ga-developer-profile{grid-template-columns:60px minmax(0,1fr);gap:13px;padding:16px}.ga-developer-profile-logo{width:60px;height:60px}.ga-developer-profile-copy h2{font-size:17px}.ga-developer-profile-actions{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;min-width:0}.ga-developer-profile-footnote{grid-column:1/-1;margin:0}}',
    '@media(max-width:420px){.ga-developer-profile-actions{grid-template-columns:1fr}.ga-developer-profile-meta span{font-size:8px}}'
  ].join('\n');
  if (!document.getElementById(style.id)) document.head.appendChild(style);

  const originalShowAppGameAsset = showAppGameAsset;
  showAppGameAsset = function(asset) {
    originalShowAppGameAsset(asset);
    const page = document.querySelector('#modalContent .ga-app-store-page');
    const content = page && page.querySelector('.ga-play-page-content');
    const head = content && content.querySelector('.ga-play-app-head');
    if (!page || !content || !head || !asset) return;
    const safeLink = value => typeof safeDownloadURL === 'function' ? safeDownloadURL(value || '') : '';
    const esc = value => typeof escapeHTML === 'function' ? escapeHTML(String(value == null ? '' : value)) : String(value == null ? '' : value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const developer = String(asset.developer || asset.creatorName || 'Publisher');
    const profileUrl = safeLink(asset.creatorUrl || asset.websiteUrl || asset.packageUrl);
    const websiteUrl = safeLink(asset.websiteUrl || asset.creatorUrl);
    const supportUrl = safeLink(asset.supportUrl);
    const logo = asset.image && typeof geneArtResolveAssetUrl === 'function' ? geneArtResolveAssetUrl(asset.image) : '';
    const initials = developer.replace(/[^A-Za-z0-9 ]/g,' ').trim().split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase() || 'DEV';
    const platforms = (Array.isArray(asset.platforms) ? asset.platforms : []).map(p=>p && p.name).filter(Boolean);
    const metadata = [
      asset.type === 'game' ? 'GAME DEVELOPER' : 'APPLICATION PUBLISHER',
      asset.appVersion || asset.version ? 'VERSION ' + (asset.appVersion || asset.version) : '',
      platforms.length ? platforms.slice(0,3).join(' · ') : '',
      asset.license || ''
    ].filter(Boolean).slice(0,4);
    const panel = document.createElement('section');
    panel.className = 'ga-developer-profile';
    panel.setAttribute('aria-label','Official developer and publisher profile');
    panel.innerHTML =
      '<div class="ga-developer-profile-logo">' +
        (logo ? '<img src="' + esc(logo) + '" alt="' + esc(developer) + ' logo" loading="lazy" onerror="this.remove();this.parentElement.textContent=\'' + esc(initials) + '\'">' : esc(initials)) +
      '</div><div class="ga-developer-profile-copy">' +
        '<span class="ga-developer-profile-kicker">OFFICIAL ' + (asset.type === 'game' ? 'GAME DEVELOPER' : 'APPLICATION PUBLISHER') + '</span>' +
        '<h2>' + esc(developer) + '</h2><p>' + esc(asset.developerDescription || 'Publisher information and official support links are provided below. Visit the project website for current product information and release notices.') + '</p>' +
        '<div class="ga-developer-profile-meta">' + metadata.map(v=>'<span>' + esc(v) + '</span>').join('') + '</div></div>' +
      '<div class="ga-developer-profile-actions">' +
        (profileUrl ? '<a href="' + esc(profileUrl) + '" target="_blank" rel="noopener noreferrer">VIEW PROFILE <span aria-hidden="true">↗</span></a>' : '') +
        (websiteUrl ? '<a class="secondary" href="' + esc(websiteUrl) + '" target="_blank" rel="noopener noreferrer">OFFICIAL WEBSITE <span aria-hidden="true">↗</span></a>' : '') +
        (supportUrl ? '<a class="secondary" href="' + esc(supportUrl) + '" target="_blank" rel="noopener noreferrer">SUPPORT &amp; DOCS <span aria-hidden="true">↗</span></a>' : '') +
      '</div><p class="ga-developer-profile-footnote">This opens the publisher’s official website or project profile. GeneArt is an independent catalogue and is not the software developer.</p>';
    head.insertAdjacentElement('afterend',panel);

    const developerLink = page.querySelector('.ga-play-developer');
    if (developerLink && profileUrl) {
      developerLink.href = profileUrl;
      developerLink.target = '_blank';
      developerLink.rel = 'noopener noreferrer';
      developerLink.setAttribute('aria-label','Open official developer profile for ' + developer);
    }
    const grid = page.querySelector('.ga-play-info-grid');
    if (grid && asset.releaseDate && !Array.from(grid.children).some(n=>/release date/i.test(n.textContent))) {
      const row = document.createElement('div');
      row.innerHTML = '<span>Release date</span><strong>' + esc(asset.releaseDate) + '</strong>';
      grid.appendChild(row);
    }
    const previews = page.querySelector('.ga-play-screenshots');
    if (previews && asset.previewSourceNote) {
      const note = document.createElement('p');
      note.className = 'ga-play-preview-note';
      note.textContent = asset.previewSourceNote;
      previews.appendChild(note);
    }
  };

  console.info('GeneArt Apps & Games extension:', {newApps:expectedApps, newGames:expectedGames, appendedApps:addedApps, appendedGames:addedGames});
})();