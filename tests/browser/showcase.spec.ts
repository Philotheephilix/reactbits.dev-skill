import { test, expect } from '@playwright/test';
test('cinematic showcase stays usable across scenes and preferences',async({page,context},testInfo)=>{
  const errors:string[]=[];
  page.on('pageerror',error=>errors.push(error.message));
  await context.grantPermissions(['clipboard-read','clipboard-write']);
  await page.goto('./');
   await expect(page.getByRole('heading',{level:1})).toHaveText('React Bits skill');
  await expect(page.locator('.landing')).toHaveAttribute('data-paused',testInfo.project.name==='reduced-motion'?'true':'false');
   await page.getByRole('button',{name:'Creative workspace',exact:true}).click();
   await expect(page.getByRole('heading',{name:'Room for good work.'})).toBeVisible();
   await page.getByRole('button',{name:'Event ticket',exact:true}).click();
   const light=page.getByRole('button',{name:'Save this event'});
  await light.click();
   await expect(page.getByRole('button',{name:'Event saved'})).toHaveAttribute('aria-pressed','true');
   await page.getByRole('button',{name:'Event saved'}).focus();
   await expect.poll(()=>page.locator('.save-event').evaluate(button=>{
    const inner=button.parentElement!;
    return new DOMMatrix(getComputedStyle(inner).transform).m41;
  })).toBe(0);
  await page.keyboard.press('Space');
  await expect(light).toHaveAttribute('aria-pressed','false');
   await page.getByRole('button',{name:'Music release',exact:true}).click();
  await page.getByRole('button',{name:'Copy command'}).first().click();
  await expect(page.getByText('Copied',{exact:true})).toBeVisible();
   expect(await page.evaluate(()=>navigator.clipboard.readText())).toContain('npx skills add https://github.com/philotheephilix/reactbits.dev-skill --skill react-bits');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  expect(errors).toEqual([]);
  await page.evaluate(()=>{(document.activeElement as HTMLElement)?.blur();window.scrollTo({top:0,behavior:'instant'});});
  await page.waitForTimeout(1800);
  await page.screenshot({path:`test-results/${testInfo.project.name}-showcase.png`,fullPage:true});
});
test('motion preference updates and static fallback remain usable',async({page})=>{
  await page.goto('./');
   const project=page.getByRole('button',{name:/Glasshouse/});
  await project.focus();
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(project).toBeFocused();
  await expect(page.locator('.landing')).toHaveAttribute('data-paused','true');
  await expect(page.locator('.living-field')).toHaveCount(0);
  await expect(page.getByRole('button',{name:'Reduced motion'})).toBeDisabled();
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.getByRole('button',{name:'Pause atmosphere'}).click();
  await expect(page.locator('.living-field')).toHaveCount(0);
  await page.getByRole('button',{name:'Play atmosphere'}).click();
  await expect(page.locator('.living-field')).toHaveCount(1);
});
test('page remains readable when canvas is unavailable',async({page})=>{
  await page.addInitScript(()=>{
    const original=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(this:HTMLCanvasElement,type:string,...args:unknown[]){
      if(type==='webgl2'||type==='2d')return null;
      return original.apply(this,[type,...args] as Parameters<typeof original>);
    } as typeof original;
  });
  const failures:string[]=[];
  page.on('response',response=>{if(response.url().includes('/assets/')&&response.status()>=400)failures.push(response.url());});
  page.on('pageerror',error=>failures.push(error.message));
  await page.goto('./');
  await expect(page.getByRole('heading',{level:1})).toBeVisible();
  await expect(page.getByRole('link',{name:'Install React Bits skill',exact:true})).toBeVisible();
  const notices=await page.request.get('THIRD_PARTY_NOTICES.md');
  expect(notices.ok()).toBe(true);
  expect(await notices.text()).toContain('Permission is hereby granted');
  expect(failures).toEqual([]);
});
test('page has visible choreography rather than only a canvas',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('./');
  await expect.poll(()=>page.evaluate(()=>document.getAnimations().filter(animation=>animation.playState==='running').length)).toBeGreaterThan(2);
   await page.getByRole('button',{name:'Creative workspace',exact:true}).click();
   await expect(page.locator('.crafted-stage')).toHaveAttribute('data-scene','workspace');
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect.poll(()=>page.evaluate(()=>document.getAnimations().filter(animation=>animation.playState==='running').length)).toBe(0);
});
