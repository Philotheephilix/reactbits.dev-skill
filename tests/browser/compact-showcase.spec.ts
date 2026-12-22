import {test,expect} from '@playwright/test';

test('compact showcase fits a viewport with rounded frosted surfaces',async({page})=>{
  for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
    await page.setViewportSize(viewport);
    await page.goto('./#choices');
    await page.evaluate(()=>document.fonts.ready);
    for(const name of ['Music release','Creative workspace','Event ticket']){
      await page.getByRole('button',{name:new RegExp(name,'i')}).first().click();
      const section=page.locator('#choices');
      expect(await section.evaluate(el=>el.getBoundingClientRect().height),name).toBeLessThanOrEqual(viewport.height);
      const stage=page.locator('.crafted-stage');
      expect(await stage.evaluate(el=>parseFloat(getComputedStyle(el).borderRadius))).toBeGreaterThanOrEqual(20);
      expect(await stage.evaluate(el=>getComputedStyle(el).backdropFilter)).not.toBe('none');
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
    }
  }
});
