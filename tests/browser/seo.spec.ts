import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('landing has no automated WCAG A/AA violations',async({page})=>{
  await page.goto('./');
  const pause=page.getByRole('button',{name:'Pause atmosphere'});
  if(await pause.count())await pause.click();
  const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
  expect(results.violations).toEqual([]);
});

test('finished comparison and all specimen scenes pass scoped accessibility checks',async({page})=>{
  await page.goto('./#design-story');
  await page.locator('#selection-region').evaluate(el=>el.setAttribute('data-visible','true'));
  const good=page.getByRole('button',{name:'Show good design',exact:true});
  if(await good.isVisible())await good.click();
  await page.locator('#design-story').scrollIntoViewIfNeeded();
  expect((await new AxeBuilder({page}).include('#design-story').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()).violations).toEqual([]);
  for(const name of ['Music release','Creative workspace','Event ticket']){
    await page.getByRole('button',{name:new RegExp(name,'i')}).first().click();
    await page.locator('#choices').scrollIntoViewIfNeeded();
    await expect.poll(()=>page.locator('.crafted-stage>div:not([hidden])').evaluate(el=>getComputedStyle(el).opacity)).toBe('1');
    expect((await new AxeBuilder({page}).include('#choices').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()).violations).toEqual([]);
  }
});

test('JavaScript-disabled visitors can read and install the skill',async({browser})=>{
  const context=await browser.newContext({javaScriptEnabled:false});
  const page=await context.newPage();
  await page.goto('http://127.0.0.1:4173/reactbits.dev-skill/');
  await expect(page.getByRole('heading',{level:1})).toHaveText('React Bits skill');
  await page.getByRole('link',{name:'Install React Bits skill',exact:true}).click();
  await expect(page.getByText('npx skills add https://github.com/philotheephilix/reactbits.dev-skill --skill react-bits',{exact:false}).first()).toBeVisible();
  await context.close();
});

test('initial HTML exposes product, installation and credible links without JavaScript', async ({ page }) => {
  const response=await page.request.get('./');
  const html=await response.text();
  expect(html).toContain('id="landing-title"');
  expect(html).toContain('npx skills add https://github.com/philotheephilix/reactbits.dev-skill --skill react-bits');
  expect(html).toContain('https://skills.sh/philotheephilix/reactbits.dev-skill/react-bits');
  expect(html).toContain('https://philotheephilix.in');
  expect(html).toContain('https://modelcontextprotocol.io');
  expect(html).toContain('application/ld+json');
  const structured=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)![1]);
  expect(structured['@graph'].map((node:{'@type':string})=>node['@type'])).toContain('SoftwareSourceCode');
  const social=await page.request.get('social-card.png');
  expect(social.ok()).toBe(true);
  expect(social.headers()['content-type']).toContain('image/png');
  const canonical=html.match(/rel="canonical" href="([^"]+)"/);
  expect(canonical?.[1]).toBe('https://philotheephilix.github.io/reactbits.dev-skill/');
});

test('agent discovery documents and sitemap expose real resources', async ({ page }) => {
  for(const file of ['robots.txt','sitemap.xml','llms.txt','llms-full.txt','react-bits/SKILL.md','react-bits/references/setup.md']){
    const response=await page.request.get(file);
    expect(response.ok(),file).toBe(true);
    expect(await response.text()).not.toContain('<!doctype html>');
  }
  const llms=await (await page.request.get('llms.txt')).text();
  expect(llms).toContain('react-bits/SKILL.md');
  const sitemap=await (await page.request.get('sitemap.xml')).text();
  expect(sitemap).toContain('https://philotheephilix.github.io/reactbits.dev-skill/');
});

test('document landmarks and public resources stay accessible', async ({page})=>{
  await page.goto('./');
  await expect(page.getByRole('main')).toHaveCount(1);
  await expect(page.getByRole('heading',{level:1})).toHaveText('React Bits skill');
  await expect(page.getByRole('link',{name:'By Philotheephilix — creator website'})).toHaveAttribute('href','https://philotheephilix.in/');
  await expect(page.getByRole('link',{name:'Model Context Protocol documentation'})).toHaveAttribute('href','https://modelcontextprotocol.io/');
  await expect(page.getByRole('link',{name:'Agent-readable guide'})).toHaveAttribute('href','/reactbits.dev-skill/llms.txt');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link',{name:'Skip to content'})).toBeFocused();
});
