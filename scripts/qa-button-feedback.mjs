import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)(
  process.env.PLAYWRIGHT_MODULE || 'playwright',
);
const base = process.env.BASE_URL || 'http://127.0.0.1:4217';
const browser = await chromium.launch({ channel: 'chrome' });
const pages = [
  ['/', ['.lb-action .eg-button']],
  [
    '/work',
    [
      '.pf-orbit-case',
      '.edy-gallery-invite .edy-launch',
      '.edy-launch-row .edy-launch',
      '.edy-list',
      '.pf-find-open',
    ],
  ],
  [
    '/work/pizzaria-do-edy',
    ['.pf-case-links .pf-action', '.edy-project-inquiry'],
  ],
  [
    '/about',
    ['.pf-about-hero .pf-action', '.edy-choice button', '.edy-cover span'],
  ],
  [
    '/capabilities',
    [
      '.edy-application-in a:first-child span',
      '.edy-application-in a:last-child',
      '.edy-example-link',
    ],
  ],
  ['/contact', ['.edy-message-actions a', '.edy-message-actions button']],
];
const errors = [];
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  });
  page.on('pageerror', (err) => errors.push(err.message));
  page.setDefaultTimeout(12000);
  for (const [path, selectors] of pages) {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(base + path, { waitUntil: 'domcontentloaded' });
    await page.locator(selectors[0]).first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    if (path === '/') await page.locator('[data-playback="ready"]').waitFor();
    assert.equal(
      await page
        .locator(
          '.lucide-arrow-up-right,.lucide-arrow-down,.lucide-arrow-up,.lucide-chevron-right,.lucide-rotate-ccw,.pf-orbit-case svg,.edy-project-inquiry svg',
        )
        .count(),
      0,
      path,
    );
    assert(!/[↗↘→↓]/.test(await page.locator('body').innerText()), path);
    const first = page.locator(selectors[0]).first();
    await first.hover();
    assert.equal(
      await first.evaluate((el) => getComputedStyle(el).translate),
      'none',
      path,
    );
    await page.mouse.move(2, 2);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.waitForTimeout(900);
    for (const selector of selectors) {
      const item = page.locator(selector).first();
      await item.evaluate((el) =>
        el.scrollIntoView({ behavior: 'instant', block: 'center' }),
      );
      await page.waitForTimeout(550);
      await item.hover();
      await page.waitForTimeout(260);
      const result = await item.evaluate(
        (el) => getComputedStyle(el).translate,
      );
      if (!result.includes('-'))
        console.log(
          selector,
          await item.evaluate((el) => [
            el.matches(':hover'),
            el.getBoundingClientRect().y,
            getComputedStyle(el).transition,
          ]),
        );
      assert.match(result, /-[23]px/, selector + ' ' + result);
      if (selector === '.pf-orbit-case') {
        const box = await item.boundingBox();
        await page.mouse.move(box.x + box.width / 2, box.y + box.height + 2);
        await page.waitForTimeout(280);
        assert(await item.evaluate((el) => el.matches(':hover')), selector);
        await page.mouse.down();
        await page.waitForTimeout(120);
        assert.equal(
          await item.evaluate((el) => getComputedStyle(el).translate),
          '0px',
          selector,
        );
        await page.mouse.move(2, 2);
        await page.mouse.up();
      }
      await page.mouse.move(2, 2);
    }
    if (path === '/work') {
      await page.locator('.pf-find-open').click();
      await page.locator('.pf-find input').fill('Lúmen');
      await page.keyboard.press('ArrowDown');
      const result = page.locator('#find-list a').first();
      await page.waitForTimeout(250);
      assert.equal(await result.locator('svg').count(), 0);
      assert(await result.evaluate((el) => el.matches(':focus-visible')));
      await page.keyboard.press('Escape');
    }
    console.log('OK', path);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
