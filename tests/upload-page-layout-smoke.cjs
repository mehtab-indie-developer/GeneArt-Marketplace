const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = 'http://127.0.0.1:8787';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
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

      await page.locator('#gaCategoryFieldsSection').evaluate(el=>el.scrollIntoView({block:'start'}));
      await page.waitForTimeout(100);
      const dock=await page.locator('.ga-category-panel').boundingBox();
      const fields=await page.locator('#gaCategoryFieldsSection').boundingBox();
      assert(dock && dock.y<=2,'Category dock should remain pinned after scroll');
      assert(fields && fields.y>=dock.y+dock.height-2,'Category fields must not be covered by the dock');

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