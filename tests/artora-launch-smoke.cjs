const { chromium } = require('playwright');
const assert = require('node:assert/strict');

const BASE = 'http://127.0.0.1:8787';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const failedRequests = [];
  const splashChunkRequests = [];
  let aiModuleRequests = 0;
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
    await page.route('**/artora-ai.js*', route => route.fulfill({
      status: 200,
      contentType: 'text/javascript',
      body: "window.ArtoraAIError=null;window.ArtoraAI={async removeBackground(){throw new Error('AI model intentionally disabled in launch smoke test');}};"
    }));
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => {
      const url=new URL(request.url());
      if(url.pathname.includes('/assets/splash-image/part-'))splashChunkRequests.push(url.href);
      if(url.pathname.endsWith('/artora-ai.js'))aiModuleRequests++;
    });
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('requestfailed', request => {
      const reason=request.failure()?.errorText||'failed';
      // Browser cancels old stylesheet/script/logo requests during normal document navigation.
      // These are not broken assets; retain genuine network errors for the final assertion.
      if(reason==='net::ERR_ABORTED')return;
      failedRequests.push(request.url() + ' :: ' + reason);
    });

    const home = await page.goto(BASE + '/', { waitUntil: 'domcontentloaded', timeout: 30000 });
    assert(home && home.ok(), 'GeneArt homepage did not return HTTP success');
    await page.locator('#featuresButton').waitFor({ state: 'visible', timeout: 15000 });
    await page.locator('#featuresButton').click();
    await page.locator('#modalBackdrop:not([hidden])').waitFor({ state: 'visible', timeout: 10000 });
    await page.locator('[data-feature-id="artora"]').click();

    const paintLaunch=page.locator('#modalContent [data-launch-artora-paint]');
    await paintLaunch.waitFor({state:'visible',timeout:10000});
    assert.equal(await paintLaunch.getAttribute('href'),'/artora/?launch=1&mode=paint',
      'The GeneArt Features button must expose a direct Paint Mode launch.');

    const launch = page.locator('#modalContent [data-launch-artora]');
    await launch.waitFor({ state: 'visible', timeout: 10000 });
    const launchHref = await launch.getAttribute('href');
    assert(launchHref === '/artora/',
      'GeneArt Open Editor must show the splash screen before the editor: ' + launchHref);

    const startedAt = Date.now();
    await launch.click();
    await page.waitForURL(url =>
      url.pathname === '/artora/welcome' || url.pathname === '/artora/welcome.html',
      { timeout: 10000 });
    await page.locator('#artoraSplash').waitFor({ state: 'visible', timeout: 10000 });
    const splashShownAt = Date.now();
    const splash = await page.evaluate(async () => {
      const artwork = document.querySelector('#splashArtwork');
      await artwork.decode();
      return {
      logo: document.querySelector('.splash-logo')?.getAttribute('src') || '',
      artwork: artwork?.currentSrc || artwork?.src || '',
      imageWidth: artwork?.naturalWidth || 0,
      imageHeight: artwork?.naturalHeight || 0,
      imageFilter: getComputedStyle(artwork).filter,
      brandBackdrop: getComputedStyle(document.querySelector('.splash-brand')).backdropFilter,
      messageBackdrop: getComputedStyle(document.querySelector('.splash-message')).backdropFilter,
      creditBackdrop: getComputedStyle(document.querySelector('.splash-studio-credit')).backdropFilter,
      credit: document.querySelector('.splash-studio-credit')?.textContent?.trim() || '',
      fullScreen: Math.abs((document.querySelector('#artoraSplash')?.getBoundingClientRect().height || 0) - innerHeight) <= 2
      };
    });    assert.match(splash.logo, /assets\/features\/cards\/artora\.svg/,
      'The splash does not use the official Artora logo');
    assert.match(splash.artwork, /assets\/artora-handpainted-splash\.svg/,
      'The fast-loading built-in Artora splash artwork is missing');
    assert.equal(splash.credit, 'Made ZGene Network Studio',
      'The studio credit is missing or incorrect');
    assert(splash.fullScreen, 'The splash screen must fill the viewport');
    assert.equal(splash.imageWidth, 1600, 'The built-in splash image width is incorrect');
    assert.equal(splash.imageHeight, 900, 'The built-in splash image height is incorrect');
    assert.equal(splash.imageFilter, 'none', 'The hand-painted image must not be blurred');
    assert.equal(splash.brandBackdrop, 'none', 'The Artora logo area must not use backdrop blur');
    assert.equal(splash.messageBackdrop, 'none', 'The loading message must not use backdrop blur');
    assert.equal(splash.creditBackdrop, 'none', 'The studio credit must not use backdrop blur');
    await page.waitForURL(url =>
      (url.pathname === '/artora/' || url.pathname === '/artora' || url.pathname === '/artora/index.html') &&
      url.searchParams.get('launch') === '1',
      { timeout: 15000 });
    const splashDurationMs=Date.now()-splashShownAt;
    assert(splashDurationMs<2500,'Artora splash blocked startup for too long: '+splashDurationMs+'ms');
    assert.equal(splashChunkRequests.length,0,'Artora should not download splash image chunks before opening the editor.');
    await page.locator('#artboard').waitFor({ state: 'visible', timeout: 10000 });
    await page.locator('#selectionOverlay').waitFor({ state: 'attached', timeout: 10000 });
    assert.equal(aiModuleRequests,0,'The AI runtime should not load during normal Artora startup.');

    const state = await page.evaluate(() => {
      const stage = document.querySelector('#canvasStage');
      const canvas = document.querySelector('#artboard');
      const start = document.querySelector('#startScreen');
      const workspace = document.querySelector('.workspace');
      const dock = document.querySelector('.right-colour-dock');
      const dockRect = dock?.getBoundingClientRect();
      const stageRect = stage?.getBoundingClientRect();
      return {
        path: location.pathname,
        query: location.search,
        splashPresent: !!document.querySelector('#artoraSplash'),
        startScreenPresent: !!start,
        selectionOverlayPresent: !!document.querySelector('#selectionOverlay'),
        colourDockTogglePresent: !!document.querySelector('#toggleColourDock'),
        colourDockInRightSidebar: !!dock?.closest('.inspector'),
        colourDockOutsideCanvas: !!dockRect && !!stageRect && dockRect.left >= stageRect.right - 1,
        canvasVisible: !!canvas && canvas.getBoundingClientRect().width > 100 && canvas.getBoundingClientRect().height > 100,
        canvasPixels: { width: canvas?.width, height: canvas?.height },
        stageHeight: Math.round(stage?.getBoundingClientRect().height || 0),
        workspaceHeight: Math.round(workspace?.getBoundingClientRect().height || 0),
        brushPresent: !!document.querySelector('.tool-button[data-tool="brush"]'),
      paintModeTogglePresent: !!document.querySelector('#paintModeToggle'),
      brushPresetCount: document.querySelectorAll('#brushPresetGrid [data-brush-preset-value]').length,
        undoPresent: !!document.querySelector('#undoAction'),
        cssLoaded: Array.from(document.styleSheets).some(sheet => sheet.href && sheet.href.includes('artora.css')),
        aiModuleNotLoaded: !document.querySelector('#artoraAiModule')
      };
    });

    const total = Date.now() - startedAt;
    assert(state.path.startsWith('/artora'), 'Editor URL is not under /artora: ' + JSON.stringify(state));
    assert(!state.startScreenPresent, 'The removed Artora start screen is still present: ' + JSON.stringify(state));
    assert(state.selectionOverlayPresent, 'Artora selection overlay canvas is missing: ' + JSON.stringify(state));
    assert(state.colourDockTogglePresent, 'Artora colour dock is missing its Hide/Show control: ' + JSON.stringify(state));
    assert(state.colourDockInRightSidebar, 'Artora colour dock is not in the right inspector: ' + JSON.stringify(state));
    assert(state.colourDockOutsideCanvas, 'Artora colour dock is overlapping the central canvas: ' + JSON.stringify(state));
    assert(state.canvasVisible, 'Artora canvas is missing or collapsed: ' + JSON.stringify(state));
    assert(state.stageHeight > 300, 'Artora canvas stage is too short: ' + JSON.stringify(state));
    assert(state.brushPresent && state.undoPresent, 'Artora core toolbar controls are missing: ' + JSON.stringify(state));
    assert(state.cssLoaded, 'Artora stylesheet was not loaded');
    assert(state.aiModuleNotLoaded,'The AI module should be deferred until Background Remover is used.');
    assert.equal(aiModuleRequests,0,'The AI module was requested during normal editor startup.');
    assert(total < 10000, 'Artora direct launch took too long: ' + total + 'ms');
    const colourToggle=page.locator('#toggleColourDock');
    const colourContents=page.locator('#colourDockContents');
    await colourToggle.click();
    assert.equal(await colourContents.isVisible(),false,'Colour wheel contents did not hide when Hide was clicked');
    assert.equal(await colourToggle.getAttribute('aria-expanded'),'false','Colour dock Hide state was not announced');
    await colourToggle.click();
    assert.equal(await colourContents.isVisible(),true,'Colour wheel contents did not return when Show was clicked');
    assert.equal(await colourToggle.getAttribute('aria-expanded'),'true','Colour dock Show state was not announced');

    const artboardBox=await page.locator('#artboard').boundingBox();
    assert(artboardBox,'Artora canvas has no measurable drawing area');
    await page.locator('.tool-button[data-tool="select-rect"]').click();
    await page.mouse.move(artboardBox.x+artboardBox.width*.20,artboardBox.y+artboardBox.height*.20);
    await page.mouse.down();
    await page.mouse.move(artboardBox.x+artboardBox.width*.72,artboardBox.y+artboardBox.height*.72,{steps:8});
    const marqueeState=await page.locator('#selectionMarquee').evaluate(element=>({
      visible:!element.hidden&&getComputedStyle(element).display!=='none',
      background:getComputedStyle(element).backgroundColor,
      width:element.getBoundingClientRect().width,
      height:element.getBoundingClientRect().height
    }));
    assert(marqueeState.visible&&marqueeState.width>100&&marqueeState.height>100,
      'Windows-style blue selection marquee was not visible during drag: '+JSON.stringify(marqueeState));
    assert(marqueeState.background.includes('0, 120, 215'),'Live selection marquee does not have a blue fill: '+marqueeState.background);
    await page.mouse.up();
    assert.equal(await page.locator('#selectionMarquee').isVisible(),false,'Selection marquee did not hide after pointer-up.');
    const selectionFeedback=await page.locator('#selectionOverlay').evaluate(overlay=>{
      const context=overlay.getContext('2d');
      const pixel=context.getImageData(Math.floor(overlay.width*.45),Math.floor(overlay.height*.45),1,1).data;
      return {rgba:Array.from(pixel),pointerEvents:getComputedStyle(overlay).pointerEvents};
    });
    assert(selectionFeedback.rgba[3]>20&&selectionFeedback.rgba[2]>selectionFeedback.rgba[0],
      'The selected region did not show blue shading: '+JSON.stringify(selectionFeedback));
    assert.equal(selectionFeedback.pointerEvents,'none','Selection overlay is blocking pointer input to the canvas');

    // Ellipse selection keeps its oval geometry during drag and after release.
    const ellipseSelectBox=await page.locator('#artboard').boundingBox();
    await page.locator('.tool-button[data-tool="select-ellipse"]').click();
    await page.mouse.move(ellipseSelectBox.x+ellipseSelectBox.width*.18,ellipseSelectBox.y+ellipseSelectBox.height*.18);
    await page.mouse.down();
    await page.mouse.move(ellipseSelectBox.x+ellipseSelectBox.width*.72,ellipseSelectBox.y+ellipseSelectBox.height*.72,{steps:8});
    const ellipsePreview=await page.locator('#selectionOverlay').evaluate(overlay=>{
      const ctx=overlay.getContext('2d');
      return {
        inside:Array.from(ctx.getImageData(Math.floor(overlay.width*.45),Math.floor(overlay.height*.45),1,1).data),
        outside:Array.from(ctx.getImageData(Math.floor(overlay.width*.20),Math.floor(overlay.height*.20),1,1).data),
        marqueeVisible:!document.querySelector('#selectionMarquee').hidden
      };
    });
    assert(ellipsePreview.inside[3]>20&&ellipsePreview.inside[2]>ellipsePreview.inside[0],
      'Ellipse preview did not show blue inside its oval: '+JSON.stringify(ellipsePreview));
    assert.equal(ellipsePreview.outside[3],0,'Ellipse preview was incorrectly drawn as a rectangle.');
    assert.equal(ellipsePreview.marqueeVisible,false,'Ellipse selection should not display a rectangular marquee.');
    await page.mouse.up();
    const ellipseFinal=await page.locator('#selectionOverlay').evaluate(overlay=>{
      const ctx=overlay.getContext('2d');
      return {
        inside:Array.from(ctx.getImageData(Math.floor(overlay.width*.45),Math.floor(overlay.height*.45),1,1).data),
        outside:Array.from(ctx.getImageData(Math.floor(overlay.width*.20),Math.floor(overlay.height*.20),1,1).data)
      };
    });
    assert(ellipseFinal.inside[3]>20&&ellipseFinal.outside[3]===0,
      'Completed ellipse selection mask is not elliptical: '+JSON.stringify(ellipseFinal));
    await page.locator('#clearSelection').click();

    // All major drawing and selection icons must activate their respective tools.
    for(const tool of ['select','select-rect','select-ellipse','lasso','brush','eraser','text','shape','crop','pencil','line','ellipse','gradient','wand','fill','picker','clone','recolor','zoom']){
      const button=page.locator('.tool-button[data-tool="'+tool+'"]');
      await button.click();
      assert((await button.getAttribute('class')).includes('active'),'Tool icon did not activate: '+tool);
    }
    await page.locator('.tool-button[data-tool="select"]').click();

    // Background Remover tool must open its own workspace panel cleanly.
    await page.locator('.tool-button[data-tool="background"]').click();
    await page.locator('#backgroundModal:not([hidden])').waitFor({state:'visible'});
    assert.equal(aiModuleRequests,0,'Opening the Background Remover panel alone should not download the AI runtime.');
    await page.locator('#backgroundFile').setInputFiles({
      name:'artora-lazy-ai-test.svg',
      mimeType:'image/svg+xml',
      buffer:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="60"><rect width="80" height="60" fill="#36a4d8"/></svg>')
    });
    await page.locator('#bgFailureGuide').waitFor({state:'visible',timeout:10000});
    assert.equal(aiModuleRequests,1,'Using AI background removal should load the AI runtime on demand.');
    await page.locator('#backgroundModal [data-close-modal="backgroundModal"]').click();
    await page.locator('.tool-button[data-tool="select"]').click();

    // Lasso selection should preserve a freeform triangular path.
    const lassoBox=await page.locator('#artboard').boundingBox();
    await page.locator('.tool-button[data-tool="lasso"]').click();
    await page.mouse.move(lassoBox.x+lassoBox.width*.30,lassoBox.y+lassoBox.height*.30);
    await page.mouse.down();
    await page.mouse.move(lassoBox.x+lassoBox.width*.70,lassoBox.y+lassoBox.height*.30,{steps:4});
    await page.mouse.move(lassoBox.x+lassoBox.width*.50,lassoBox.y+lassoBox.height*.70,{steps:4});
    await page.mouse.move(lassoBox.x+lassoBox.width*.30,lassoBox.y+lassoBox.height*.30,{steps:4});
    const lassoPreview=await page.locator('#selectionOverlay').evaluate(overlay=>{
      const ctx=overlay.getContext('2d');
      return {
        inside:Array.from(ctx.getImageData(Math.floor(overlay.width*.50),Math.floor(overlay.height*.43),1,1).data),
        outside:Array.from(ctx.getImageData(Math.floor(overlay.width*.68),Math.floor(overlay.height*.66),1,1).data),
        marqueeVisible:!document.querySelector('#selectionMarquee').hidden
      };
    });
    assert(lassoPreview.inside[3]>20&&lassoPreview.inside[2]>lassoPreview.inside[0],
      'Lasso preview did not fill the freeform path: '+JSON.stringify(lassoPreview));
    assert.equal(lassoPreview.outside[3],0,'Lasso preview was incorrectly drawn as a rectangle.');
    assert.equal(lassoPreview.marqueeVisible,false,'Lasso should not display a rectangular marquee.');
    await page.mouse.up();
    const lassoFinal=await page.locator('#selectionOverlay').evaluate(overlay=>{
      const ctx=overlay.getContext('2d');
      return {
        inside:Array.from(ctx.getImageData(Math.floor(overlay.width*.50),Math.floor(overlay.height*.43),1,1).data),
        outside:Array.from(ctx.getImageData(Math.floor(overlay.width*.68),Math.floor(overlay.height*.66),1,1).data)
      };
    });
    assert(lassoFinal.inside[3]>20&&lassoFinal.outside[3]===0,
      'Completed lasso selection mask is not freeform: '+JSON.stringify(lassoFinal));
    await page.locator('#clearSelection').click();

    // Ellipse drawing creates an oval, not a rectangular fill.
    const shapeCanvasBox=await page.locator('#artboard').boundingBox();
    await page.locator('.tool-button[data-tool="ellipse"]').click();
    await page.mouse.move(shapeCanvasBox.x+shapeCanvasBox.width*.18,shapeCanvasBox.y+shapeCanvasBox.height*.18);
    await page.mouse.down();
    await page.mouse.move(shapeCanvasBox.x+shapeCanvasBox.width*.58,shapeCanvasBox.y+shapeCanvasBox.height*.62,{steps:8});
    await page.mouse.up();
    const ellipseShapePixels=await page.locator('#artboard').evaluate(canvas=>{
      const ctx=canvas.getContext('2d');
      return {
        center:Array.from(ctx.getImageData(Math.floor(canvas.width*.38),Math.floor(canvas.height*.40),1,1).data),
        corner:Array.from(ctx.getImageData(Math.floor(canvas.width*.19),Math.floor(canvas.height*.19),1,1).data)
      };
    });
    assert(ellipseShapePixels.center[2]>ellipseShapePixels.center[0]+60,
      'Ellipse tool did not fill its interior: '+JSON.stringify(ellipseShapePixels));
    assert(ellipseShapePixels.corner[0]>180,
      'Ellipse tool drew a rectangular corner outside the oval: '+JSON.stringify(ellipseShapePixels));
    // Rectangle Shape creates its own editable rectangle layer.
    const rectangleLayerCount=await page.locator('#layersPanel .layer-item').count();
    await page.locator('.tool-button[data-tool="shape"]').click();
    await page.mouse.move(shapeCanvasBox.x+shapeCanvasBox.width*.22,shapeCanvasBox.y+shapeCanvasBox.height*.22);
    await page.mouse.down();
    await page.mouse.move(shapeCanvasBox.x+shapeCanvasBox.width*.42,shapeCanvasBox.y+shapeCanvasBox.height*.42,{steps:6});
    await page.mouse.up();
    assert.equal(await page.locator('#layersPanel .layer-item').count(),rectangleLayerCount+1,
      'Rectangle Shape did not create an editable layer.');

    // Line tool draws a stroke between its endpoints.
    const lineBox=await page.locator('#artboard').boundingBox();
    await page.locator('.tool-button[data-tool="line"]').click();
    await page.mouse.move(lineBox.x+lineBox.width*.20,lineBox.y+lineBox.height*.78);
    await page.mouse.down();
    await page.mouse.move(lineBox.x+lineBox.width*.78,lineBox.y+lineBox.height*.22,{steps:8});
    await page.mouse.up();
    const linePixel=await page.locator('#artboard').evaluate(canvas=>Array.from(canvas.getContext('2d').getImageData(Math.floor(canvas.width*.49),Math.floor(canvas.height*.50),1,1).data));
    assert(linePixel[2]>linePixel[0]+40,'Line tool did not paint its diagonal stroke: '+JSON.stringify(linePixel));

    // Gradient tool blends primary into secondary colour across its dragged area.
    const gradientBox=await page.locator('#artboard').boundingBox();
    await page.locator('.tool-button[data-tool="gradient"]').click();
    await page.mouse.move(gradientBox.x+gradientBox.width*.12,gradientBox.y+gradientBox.height*.12);
    await page.mouse.down();
    await page.mouse.move(gradientBox.x+gradientBox.width*.88,gradientBox.y+gradientBox.height*.88,{steps:8});
    await page.mouse.up();
    const gradientPixels=await page.locator('#artboard').evaluate(canvas=>{
      const ctx=canvas.getContext('2d');
      return {
        start:Array.from(ctx.getImageData(Math.floor(canvas.width*.16),Math.floor(canvas.height*.16),1,1).data),
        end:Array.from(ctx.getImageData(Math.floor(canvas.width*.84),Math.floor(canvas.height*.84),1,1).data)
      };
    });
    assert(gradientPixels.start[0]<gradientPixels.end[0]-80,
      'Gradient tool did not interpolate primary and secondary colours: '+JSON.stringify(gradientPixels));
    await page.locator('.tool-button[data-tool="select"]').click();

    // Import an image page, resize its right edge, then add another image layer.
    const imageDataUrl=await page.evaluate(()=>{
      const source=document.createElement('canvas');source.width=320;source.height=220;
      const context=source.getContext('2d');context.fillStyle='#e64b3c';context.fillRect(0,0,320,220);
      context.fillStyle='#214fd1';context.beginPath();context.arc(160,110,48,0,Math.PI*2);context.fill();
      return source.toDataURL('image/png');
    });
    const imageBuffer=Buffer.from(imageDataUrl.split(',')[1],'base64');
    const chooserPromise=page.waitForEvent('filechooser');
    await page.locator('#openImage').click();
    const chooser=await chooserPromise;
    await chooser.setFiles({name:'artora-handle-test.png',mimeType:'image/png',buffer:imageBuffer});
    await page.waitForFunction(()=>{
      const label=document.querySelector('#documentDimensions')?.textContent||'';
      return label.replace(/[^0-9×]/g,'')==='320×220';
    });
    await page.waitForFunction(()=>{
      const canvas=document.querySelector('#artboard');if(!canvas)return false;
      const pixel=canvas.getContext('2d').getImageData(40,40,1,1).data;
      return pixel[0]>180&&pixel[0]>pixel[1]*1.4&&pixel[0]>pixel[2]*1.4;
    },{timeout:10000});
    await page.waitForFunction(()=>!document.querySelector('#propertiesPanel')?.hidden);
    const importedCanvasBox=await page.locator('#artboard').boundingBox();
    assert(importedCanvasBox,'Imported image canvas has no measurable area');
    const widthBefore=Number(await page.locator('#propertiesPanel [data-prop="w"]').inputValue());
    await page.mouse.move(importedCanvasBox.x+importedCanvasBox.width-2,importedCanvasBox.y+importedCanvasBox.height/2);
    assert.equal(await page.locator('#artboard').evaluate(canvas=>getComputedStyle(canvas).cursor),'ew-resize',
      'Hovering the imported image edge did not show its resize grip.');
    await page.mouse.down();
    await page.mouse.move(importedCanvasBox.x+importedCanvasBox.width*.78,importedCanvasBox.y+importedCanvasBox.height/2,{steps:8});
    await page.mouse.up();
    await page.waitForFunction(before=>{
      const field=document.querySelector('#propertiesPanel [data-prop="w"]');
      return field&&Number(field.value)<before-20;
    },widthBefore);
    const widthAfter=Number(await page.locator('#propertiesPanel [data-prop="w"]').inputValue());
    assert(widthAfter<widthBefore-20,'Dragging the imported image edge did not resize the image layer.');

    const overlayDataUrl=await page.evaluate(()=>{
      const source=document.createElement('canvas');source.width=90;source.height=90;
      const context=source.getContext('2d');context.fillStyle='#13c9a5';context.fillRect(0,0,90,90);
      return source.toDataURL('image/png');
    });
    const overlayBuffer=Buffer.from(overlayDataUrl.split(',')[1],'base64');
    const layerCountBefore=await page.locator('#layersPanel .layer-item').count();
    const overlayChooserPromise=page.waitForEvent('filechooser');
    await page.locator('#insertImageLayer').click();
    const overlayChooser=await overlayChooserPromise;
    await overlayChooser.setFiles({name:'artora-overlay-test.png',mimeType:'image/png',buffer:overlayBuffer});
    await page.waitForFunction(before=>document.querySelectorAll('#layersPanel .layer-item').length===before+1,layerCountBefore,{timeout:10000});
    await page.waitForFunction(()=>document.querySelector('#propertiesPanel #imageLayerCrop')!==null);
    const layerCountAfter=await page.locator('#layersPanel .layer-item').count();
    assert.equal(layerCountAfter,layerCountBefore+1,'Insert image did not create a separate layer.');
    await page.waitForFunction(()=>{
      const canvas=document.querySelector('#artboard');if(!canvas)return false;
      const pixel=canvas.getContext('2d').getImageData(160,110,1,1).data;
      return pixel[1]>pixel[0]&&pixel[1]>pixel[2];
    },{timeout:10000});
    const overlayPixel=await page.locator('#artboard').evaluate(canvas=>Array.from(canvas.getContext('2d').getImageData(160,110,1,1).data));
    assert(overlayPixel[1]>overlayPixel[0]&&overlayPixel[1]>overlayPixel[2],
      'Inserted image did not render above the original image: '+JSON.stringify(overlayPixel));

    // Crop only the active image layer, leaving the canvas and underlying image intact.
    const overlayCanvasBox=await page.locator('#artboard').boundingBox();
    await page.locator('.tool-button[data-tool="select-rect"]').click();
    await page.mouse.move(overlayCanvasBox.x+overlayCanvasBox.width*.42,overlayCanvasBox.y+overlayCanvasBox.height*.34);
    await page.mouse.down();
    await page.mouse.move(overlayCanvasBox.x+overlayCanvasBox.width*.58,overlayCanvasBox.y+overlayCanvasBox.height*.66,{steps:8});
    await page.mouse.up();
    const overlayWidthBefore=Number(await page.locator('#propertiesPanel [data-prop="w"]').inputValue());
    await page.locator('#imageLayerCrop').click();
    await page.waitForFunction(before=>{
      const field=document.querySelector('#propertiesPanel [data-prop="w"]');
      return field&&Number(field.value)<before-5;
    },overlayWidthBefore);
    const overlayWidthAfter=Number(await page.locator('#propertiesPanel [data-prop="w"]').inputValue());
    assert(overlayWidthAfter<overlayWidthBefore,'Crop selection did not crop the selected image layer.');
    assert.equal((await page.locator('#documentDimensions').textContent()).replace(/[^0-9×]/g,''),'320×220',
      'Cropping one image layer must not crop the document canvas.');

    // Cut selected pixels into a new independent layer, retaining the underlying image.
    const currentLayerRect=await page.evaluate(()=>{
      const read=id=>Number(document.querySelector('#propertiesPanel [data-prop="'+id+'"]')?.value||0);
      return {x:read('x'),y:read('y'),w:read('w'),h:read('h')};
    });
    const cutCanvasBox=await page.locator('#artboard').boundingBox();
    const screenX=value=>cutCanvasBox.x+value*cutCanvasBox.width/320;
    const screenY=value=>cutCanvasBox.y+value*cutCanvasBox.height/220;
    await page.mouse.move(screenX(currentLayerRect.x+currentLayerRect.w*.2),screenY(currentLayerRect.y+currentLayerRect.h*.2));
    await page.mouse.down();
    await page.mouse.move(screenX(currentLayerRect.x+currentLayerRect.w*.8),screenY(currentLayerRect.y+currentLayerRect.h*.8),{steps:8});
    await page.mouse.up();
    const beforeCut=await page.locator('#layersPanel .layer-item').count();
    await page.locator('#imageLayerCut').click();
    await page.waitForFunction(before=>document.querySelectorAll('#layersPanel .layer-item').length===before+1,beforeCut);
    assert.equal(await page.locator('#layersPanel .layer-item').count(),beforeCut+1,
      'Cut to layer did not create a separate editable overlapping layer.');

    const cropBox=await page.locator('#artboard').boundingBox();
    await page.locator('.tool-button[data-tool="crop"]').click();
    await page.mouse.move(cropBox.x+cropBox.width*.18,cropBox.y+cropBox.height*.18);
    await page.mouse.down();
    await page.mouse.move(cropBox.x+cropBox.width*.82,cropBox.y+cropBox.height*.82,{steps:8});
    const cropPreview=await page.locator('#artboard').evaluate(canvas=>{
      const pixel=canvas.getContext('2d').getImageData(Math.floor(canvas.width*.8),Math.floor(canvas.height*.5),1,1).data;
      return Array.from(pixel);
    });
    assert(cropPreview[2]>cropPreview[1],'Crop region did not show a blue preview while dragging: '+JSON.stringify(cropPreview));
    await page.mouse.up();
    await page.waitForFunction(()=>{const label=document.querySelector('#documentDimensions')?.textContent||'';return label.replace(/[^0-9×]/g,'')!=='320×220';});
    const paintToggle=page.locator('#paintModeToggle');
    await paintToggle.waitFor({state:'visible',timeout:10000});
    await paintToggle.click();
    assert.equal(await paintToggle.getAttribute('aria-pressed'),'true','Paint Mode toggle did not turn on.');
    assert.equal(await page.locator('.app-shell').evaluate(el=>el.classList.contains('paint-mode')),true,'Paint Mode class was not applied to the full editor.');
    const paintWorkspace=await page.locator('.workspace').evaluate(el=>getComputedStyle(el).backgroundColor);
    assert.equal(paintWorkspace,'rgb(237, 240, 242)','Paint Mode workspace is not the requested light grey: '+paintWorkspace);
    assert.equal(await page.locator('#brushPresetGrid [data-brush-preset-value]').count(),16,'Paint Mode must expose sixteen brush presets.');
    assert.equal(await page.locator('#paintBrushWheelOpen').isVisible(),true,'Paint Mode brush-wheel launcher is not visible.');
    await page.locator('#paintBrushWheelOpen').click();
    assert.equal(await page.locator('#paintBrushWheel').isVisible(),true,'Radial brush and colour wheel did not open.');
    const hueRing=page.locator('.paint-wheel-hue-ring');
    await hueRing.evaluate(el=>{
      const r=el.getBoundingClientRect();
      el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,pointerId:1,pointerType:'mouse',clientX:r.right-2,clientY:r.top+r.height/2}));
    });
    const hueColour=await page.locator('#activeColor').inputValue();
    assert.notEqual(hueColour,'#236fce','The hue ring did not change the active paint colour.');
    await page.locator('#paintBrushWheel [data-brush-wheel-value="watercolor"]').click();
    assert.equal(await page.locator('#brushPreset').inputValue(),'watercolor','The radial wheel did not activate Watercolor.');
    assert.match(await page.locator('#paintWheelActiveBrush').textContent(),/Watercolor/i,'The wheel active brush label did not update.');
    assert.equal(await page.locator('#paintBrushWheel').isVisible(),false,'The brush wheel did not close after a brush was selected.');
    for(const value of ['hard','soft','marker','pencil','ink','airbrush','charcoal','chalk','watercolor','oil','pastel','crayon','dry','stipple','calligraphy','flat']){
      await page.locator('#brushPresetGrid [data-brush-preset-value="'+value+'"]').click();
      assert.equal(await page.locator('#brushPreset').inputValue(),value,'Brush preset is not selectable: '+value);
    }
    await paintToggle.click();
    assert.equal(await paintToggle.getAttribute('aria-pressed'),'false','Paint Mode did not exit.');
    assert.equal(await page.locator('.app-shell').evaluate(el=>el.classList.contains('paint-mode')),false,'Standard Artora theme did not return.');

    await page.goto(BASE+'/artora/?launch=1&mode=paint',{waitUntil:'domcontentloaded',timeout:30000});
    await page.locator('#artboard').waitFor({state:'visible',timeout:10000});
    await page.waitForFunction(()=>document.querySelector('.app-shell')?.classList.contains('paint-mode'),undefined,{timeout:10000});
    assert.equal(await page.locator('#paintModeToggle').getAttribute('aria-pressed'),'true','Direct Paint Mode launch did not activate the workspace.');
    assert.equal(errors.length, 0, 'Artora browser errors: ' + errors.join(' | '));
    assert.equal(failedRequests.length, 0, 'Artora failed requests: ' + failedRequests.join(' | '));

    await page.screenshot({ path: 'test-results/artora-launch-smoke.png', fullPage: true });
    console.log('PASS Artora fast launch:', JSON.stringify({ totalMs: total, splashDurationMs, state }));
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
