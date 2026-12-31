import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.BASE_URL || 'http://127.0.0.1:18783';
const sizes = [[320,568],[360,800],[390,844],[430,932],[768,1024],[820,1180],[1024,768],[1024,600],[1280,720],[1280,800],[1366,768],[1440,900],[1536,864],[1920,1080],[2560,1440],[3840,2160],[844,390]];
async function test() {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    page.setDefaultTimeout(8000);
    await page.route('**/*', route => route.request().url().startsWith(base + '/') ? route.continue() : route.abort());
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    async function matrix(name) {
      for (const [width, height] of sizes) {
        await page.setViewportSize({ width, height });
        for (const zoom of [100,200]) {
          const layout = await page.evaluate(async scale => {
            document.documentElement.style.fontSize = scale + '%';
            // Aguarda a atualização dos componentes responsivos após trocar o viewport.
            await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
            const containers = [document.documentElement, ...document.querySelectorAll('dialog[open],dialog[open] ul')];
            return containers.map(el => el.scrollWidth - el.clientWidth);
          }, zoom);
          assert(layout.every(n => n <= 1), JSON.stringify({name,width,height,zoom,layout}));
          if (process.env.QA_SCREEN_DIR && zoom === 100 && [390,1280].includes(width))
            await page.screenshot({ path: process.env.QA_SCREEN_DIR + '/' + name + width + '.png'});
        }
      }
      await page.evaluate(() => document.documentElement.style.fontSize = '');
      await page.setViewportSize({width:1280,height:800});
    }
    await page.goto(base + '/work');
    await page.locator('.pf-find-open').click();
    const input = page.locator('.pf-find input');
    const buttons = page.locator('#find-list button');
    await page.getByRole('button',{name:'Recomendar projetos'}).click();
    await input.fill('Quero projetos de segurança e automação');
    assert(await page.locator('.pf-reason').count() > 0);
    await input.fill('nadaencontrado4567');
    assert.equal(await buttons.count(),0);
    await page.getByRole('button',{name:'Voltar à busca'}).click();
    await input.fill('edy suite');
    await buttons.first().click();
    await input.fill('cr fitness');
    await buttons.first().click();
    const link = await page.locator('.pf-picks a').getAttribute('href');
    assert.equal(link, '/work?selecao=edy-suite,cr-fitness');
    await page.locator('.pf-picks button').last().click();
    assert.equal(await buttons.count(),2);
    await matrix('busca');
    await page.locator('.pf-picks button').last().click();
    for (let i=0;i<4;i++) await page.locator('#find-list button[aria-pressed="false"]').first().click();
    assert(await page.locator('#find-list button[aria-pressed="false"]').first().isDisabled());
    await page.locator('#find-list button[aria-pressed="true"]').first().click();
    assert(await page.locator('#find-list button[aria-pressed="false"]').first().isEnabled());
    await page.keyboard.press('Escape');
    assert(await page.locator('.pf-find').isHidden());
    await page.goto(base + link + ',edy-suite,nao-existe');
    const cards = page.locator('.pf-selection .project-link');
    await cards.first().waitFor();
    assert.deepEqual(await cards.evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href'))),['/work/edy-suite','/work/cr-fitness']);
    await matrix('selecao');
    await page.goto(base + '/work?selecao=inexistente');
    await page.getByText('Nenhum dos projetos', {exact:false}).waitFor();
    assert.deepEqual(errors,[]);
    console.log('OK seleção, limites, filtros, links, duplicatas, projetos ausentes e', 4*sizes.length, 'verificações de layout');
  } finally { await browser.close(); }
}
test().catch(e=>{console.error(e); process.exitCode=1});
