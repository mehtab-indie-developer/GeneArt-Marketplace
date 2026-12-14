const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = 'http://127.0.0.1:8787';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    const noJsPage=await browser.newPage({viewport:{width:390,height:844},javaScriptEnabled:false});
    const initialRequests=[];
    noJsPage.on('request',request=>initialRequests.push(new URL(request.url()).pathname));
    const noJsResponse=await noJsPage.goto(BASE+'/upload.html',{waitUntil:'domcontentloaded',timeout:15000});
    assert(noJsResponse&&noJsResponse.ok(),'Upload HTML must display without waiting for page JavaScript');
    assert.equal(await noJsPage.locator('#gaCategorySelector [data-category]').count(),10,'All ten category buttons must be present in the initial HTML');
    assert(await noJsPage.locator('#gaCategorySelector').isVisible(),'Category bar must appear before JavaScript starts');
    assert(!initialRequests.includes('/styles.css'),'Upload page must not download the full marketplace stylesheet');
    assert(!initialRequests.includes('/ads.js'),'Upload page must not wait for the advertising script');
    await noJsPage.close();

    for (const viewport of [{width:1440,height:960},{width:390,height:844}]) {
      const page = await browser.newPage({ viewport });
      page.on('pageerror', error => errors.push(error.message));
      const response = await page.goto(BASE + '/upload.html', { waitUntil: 'networkidle', timeout: 60000 });
      assert(response && response.ok(), 'Upload page failed to load at ' + viewport.width + 'px');
      const buttons=page.locator('#gaCategorySelector [data-category]');
      await buttons.first().waitFor({state:'visible'});
      assert.equal(await buttons.count(),10,'All ten category buttons must be present');
      assert.equal(await page.locator('#gaCategorySelector').evaluate(el=>getComputedStyle(el).display),'flex','Category selector must be a single horizontal row');
      assert.equal(await page.locator('.ga-category-panel').evaluate(el=>getComputedStyle(el).position),'sticky','Category dock must stay at the top');

      await page.locator('#gaCategorySelector [data-category="UI"]').click();
      await page.locator('#gaCreatorUploadForm').waitFor({state:'visible'});
      assert.equal(await page.locator('#gaCategoryFields .ga-category-field').count(),14,'UI form should show only its 14 UI-specific fields');

      await page.locator('#gaCategoryFieldsSection').evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));
      await page.waitForTimeout(100);
      const dock=await page.locator('.ga-category-panel').boundingBox();
      const fields=await page.locator('#gaCategoryFieldsSection').boundingBox();
      assert(dock && dock.y<=2,'Category dock should remain pinned after scroll');
      assert(fields && fields.y>=dock.y+dock.height-2,'Category fields must not be covered by the dock');

      const coverInput=page.locator('#gaCoverImage');
      await coverInput.setInputFiles({name:'cover.webp',mimeType:'image/webp',buffer:Buffer.from('cover-image')});
      const gallery=page.locator('#gaPreviewImages');
      const accept=await gallery.getAttribute('accept');
      assert(accept.includes('image/webp')&&accept.includes('image/png')&&accept.includes('image/jpeg'),'Additional preview gallery must accept WEBP, PNG and JPG');
      await gallery.setInputFiles(Array.from({length:5},(_,i)=>({name:'extra-'+i+'.png',mimeType:'image/png',buffer:Buffer.from('image-'+i)})));
      assert.equal(await page.locator('#gaPreviewImageGrid .ga-preview-image-card').count(),4,'Only four additional images may be added after the cover');
      assert((await page.locator('#gaPreviewImageCount').innerText()).includes('5 / 5'),'Preview count must include the main cover');
      await page.locator('[data-provider="google-drive"]').click();
      await page.locator('#gaStorageLinkUrl').fill('https://drive.google.com/file/d/1AbcDEF_123456789/view?usp=sharing');
      await page.locator('#gaAddStorageLink').click();
      const driveUrl=await page.locator('.ga-storage-link-card-copy a').first().getAttribute('href');
      assert.equal(driveUrl,'https://drive.google.com/uc?export=download&id=1AbcDEF_123456789','Google Drive share links must be converted to download URLs');
      assert.equal(await page.locator('#gaStorageLinksList .ga-storage-link-card').count(),1,'Prepared download link must appear in the list');
      const workerUpload=await page.evaluate(async()=>{
        const data=new FormData();
        data.append('category','UI');
        data.append('assetName','Smoke Test');
        data.append('files',new Blob(['not a real image'],{type:'image/png'}),'smoke.png');
        const response=await fetch('/api/preview-upload',{method:'POST',body:data});
        return {status:response.status,result:await response.json()};
      });
      assert.equal(workerUpload.status,503,'Worker must fail closed if the GitHub preview token is missing');
      assert.equal(workerUpload.result.code,'preview-upload-not-configured','Worker must return a clear missing-token response');

      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
      assert(overflow<=1,'Page must not have horizontal overflow at '+viewport.width+'px');

      if(viewport.width<500){
        const scroller=page.locator('#gaCategorySelector');
        await scroller.evaluate(el=>{el.scrollLeft=el.scrollWidth;});
        const last=await page.locator('#gaCategorySelector [data-category="UI"]').boundingBox();
        const rail=await scroller.boundingBox();
        assert(last&&rail&&last.x<rail.x+rail.width,'Last category must be reachable by horizontal scrolling');
        const close=await page.locator('.ga-upload-close').boundingBox();
        const brand=await page.locator('.ga-upload-home-brand').boundingBox();
        assert(close&&brand&&(close.x>=brand.x+brand.width||close.y>=brand.y+brand.height),'Home close control must not overlap the brand');
      }
      await page.close();
    }
    assert.deepEqual(errors,[],'Upload page produced browser errors: '+errors.join('; '));
    process.stdout.write('GeneArt upload layout smoke tests passed on desktop and mobile.\\n');
  } finally { await browser.close(); }
})();