import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.BASE_URL || 'http://127.0.0.1:4198';
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  page.setDefaultTimeout(7500);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(base + '/work', { waitUntil: 'networkidle' });
  const field = page.locator('.pf-find input');
  const links = page.locator('#find-list a');
  const open = page.locator('.pf-find-open');
  await open.click();
  await field.waitFor();
  const count = await links.count();
  assert.equal(count, await page.locator('.pf-project-grid a[href^="/work/"]').count());
  for (const [width,height] of [[320,568], [360,800], [390,844], [430,932], [768,1024], [820,1180], [1024,768], [1024,600], [1280,720], [1280,800], [1366,768], [1440,900], [1536,864], [1920,1080], [2560,1440], [3840,2160],[359,780],[361,780],[369,780],[371,780],[379,780],[381,780],[899,780],[901,780],[699,780],[701,780],[1065,1713],[844,390]]) {
    await page.setViewportSize({width,height});
    for (const scale of [100,200]) {
      await page.evaluate(p => { document.documentElement.style.fontSize = p + '%'; }, scale);
      assert(await page.locator('.pf-find').evaluate(el => el.scrollWidth <= el.clientWidth + 1 &&
        [...el.querySelectorAll('ul,li,a')].every(n=>n.scrollWidth<=n.clientWidth+1)),[width,height,scale].join('/'));
    }
  }
  await page.evaluate(()=>document.documentElement.style.removeProperty('font-size'));
  await page.setViewportSize({width:390,height:844});
  await field.fill('naoexiste1234');
  await page.getByText('Nenhum projeto encontrado.',{exact:false}).waitFor();
  assert.equal(await links.count(),0);
  await page.getByRole('button',{name:'Limpar',exact:true}).click();
  assert.equal(await links.count(),count);
  await field.fill('andrea tur');
  assert.equal(await links.count(),1);
  await field.press('ArrowDown');
  assert(await links.evaluate(el=>el===document.activeElement));
  await page.keyboard.press('ArrowUp');
  assert(await field.evaluate(el=>el===document.activeElement));
  await page.keyboard.press('Escape');
  await page.locator('dialog.pf-find').waitFor({state:'hidden'});
  await page.keyboard.press('Control+k');
  await field.fill('typescript');
  assert(await links.count() > 0);
  await field.fill('buscafit');
  await field.press('Enter');
  await page.waitForURL('**/work/buscafit');
  await page.goto(base+'/work?filtro=demo',{waitUntil:'networkidle'});
  await open.click();
  await field.waitFor();
  assert.equal(await links.count(),await page.locator('.pf-project-grid a[href^="/work/"]').count());
  assert(await links.count()<count);
  assert.deepEqual(errors,[]);
  console.log({count,demos:await links.count(),errors});
} finally { await browser.close(); }
