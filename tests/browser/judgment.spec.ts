import { test, expect } from '@playwright/test';

test('judgment can be scrubbed directly and article selection is reactive', async ({ page }) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('./#design-story');
  const stage = page.locator('.judgment-live');
  await page.getByRole('button', { name:'Show good design', exact:true }).click();
  await expect(page.locator('#design-story')).toHaveAttribute('data-design','good');
  await expect(page.locator('.landing')).toHaveAttribute('data-tone','green');
  await stage.getByRole('button',{name:/Everyday, reconsidered/}).click();
  await expect(stage.getByRole('heading',{name:'Everyday, reconsidered'})).toBeVisible();
  await stage.getByRole('button',{name:'Read the featured story'}).click();
  await expect(stage.getByText('Three everyday objects, examined through material, proportion and use.')).toBeVisible();
  await page.getByRole('slider',{name:'Design intention'}).focus();
  await page.keyboard.press('Home');
  await expect(page.locator('#design-story')).toHaveAttribute('data-design','bad');
  await page.getByRole('button',{name:'Show good design',exact:true}).click();
  await page.waitForTimeout(250);
  await page.evaluate(()=>{const el=document.querySelector('#design-story')!;const r=el.getBoundingClientRect();scrollTo({top:scrollY+r.top+(r.height-innerHeight)*.1,behavior:'instant'});});
  await expect(page.locator('#design-story')).toHaveAttribute('data-design','bad');
});

test('narrow and landscape screens show complete comparison states in flow', async ({page})=>{
  for(const viewport of [{width:320,height:844},{width:667,height:375}]){
    await page.setViewportSize(viewport);
    await page.goto('./#design-story');
    await expect(page.locator('.judgment-live')).toBeHidden();
    await expect(page.locator('.static-good .journal')).toBeVisible();
    await expect(page.locator('.static-bad .journal')).toBeVisible();
    expect(await page.locator('.judgment-sticky').evaluate(el=>getComputedStyle(el).position)).toBe('relative');
  }
});

test('pointer changes the finished artwork without moving controls', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name==='mobile','Pointer artwork is desktop-only; touch selection is covered separately.');
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.setViewportSize({width:1440,height:1000});
  await page.goto('./#design-story');
  await page.getByRole('button',{name:'Show good design',exact:true}).click();
  const art=page.locator('.judgment-live .journal-main-art');
  const before=await art.evaluate(el=>getComputedStyle(el).transform);
  await art.hover({position:{x:25,y:25}});
  await expect.poll(()=>art.evaluate(el=>getComputedStyle(el).transform)).not.toBe(before);
  await page.getByRole('button',{name:'Show bad design',exact:true}).click();
  await expect(page.locator('#design-story')).toHaveAttribute('data-design','bad');
});
