import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)(
  process.env.PLAYWRIGHT_MODULE || 'playwright',
);
const url = (process.env.BASE_URL || 'http://127.0.0.1:4217') + '/work';
const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];
const sizes = [
  [320, 568],
  [360, 800],
  [390, 844],
  [430, 932],
  [768, 1024],
  [820, 1180],
  [1024, 768],
  [1024, 600],
  [1280, 720],
  [1280, 800],
  [1366, 768],
  [1440, 900],
  [1536, 864],
  [1920, 1080],
  [2560, 1440],
  [3840, 2160],
  [1879, 885],
  [844, 390],
  ...[360, 380, 560, 600, 700, 900, 1050].flatMap((w) => [
    [w - 1, 800],
    [w + 1, 800],
  ]),
];
async function open(options) {
  const page = await browser.newPage(options);
  page.on('pageerror', (e) => errors.push(e.message));
  page.setDefaultTimeout(6000);
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.locator('.pf-orbit-buttons button:enabled').first().waitFor();
  return page;
}

try {
  const page = await open({ reducedMotion: 'reduce' });
  const buttons = page.locator('.pf-orbit-buttons button');
  assert.equal(await buttons.count(), 2);
  const link = page.locator('.pf-orbit-case');
  const first = await link.getAttribute('href');
  await buttons.last().click();
  assert.notEqual(await link.getAttribute('href'), first);
  await buttons.first().click();
  assert.equal(await link.getAttribute('href'), first);
  await page.locator('[data-project-preview="lumen"]').hover();
  await page.waitForTimeout(450);
  assert.equal(
    await page
      .locator('.project-preview-frames, .project-card-preview-video')
      .count(),
    0,
  );

  const problems = [];
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    for (const scale of [100, 200]) {
      const failures = await page.evaluate((percent) => {
        document.documentElement.style.fontSize = percent + '%';
        const controls = [
          ...document.querySelectorAll(
            '.edy-launch-row > :is(a, button), .pf-orbit-buttons button, .pf-orbit-case',
          ),
        ];
        const failures = [];
        if (controls.length !== 6) failures.push('controles ausentes');
        if (document.documentElement.scrollWidth > innerWidth + 1)
          failures.push('documento');
        controls.forEach((el, i) => {
          const r = el.getBoundingClientRect();
          if (
            r.width < 44 ||
            r.height < 44 ||
            r.left < 0 ||
            r.right > innerWidth + 1 ||
            el.scrollWidth > el.clientWidth + 1 ||
            el.scrollHeight > el.clientHeight + 1
          )
            failures.push(el.className || el.ariaLabel);
          for (const other of controls.slice(i + 1)) {
            const b = other.getBoundingClientRect();
            if (
              Math.min(b.right, r.right) > Math.max(b.left, r.left) + 1 &&
              Math.min(b.bottom, r.bottom) > Math.max(b.top, r.top) + 1
            )
              failures.push('sobreposição');
          }
        });
        return failures;
      }, scale);
      if (failures.length) problems.push({ width, scale, failures });
    }
  }
  console.log({ sizes: sizes.length, problems: JSON.stringify(problems) });
  await page.evaluate(() =>
    document.documentElement.style.removeProperty('font-size'),
  );
  await page.locator('.edy-launch-row .edy-launch').click();
  await page.locator('.project-wheel-section').waitFor();
  await page.keyboard.press('Escape');
  await page.locator('.project-wheel-section').waitFor({ state: 'hidden' });
  await page.locator('.edy-list').click();
  await page.waitForURL('**/work#destaques');
  await page.close();

  const desktop = await open({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'no-preference',
  });
  const next = desktop.getByRole('button', {
    name: 'Próximo projeto',
    exact: true,
  });
  await next.focus();
  await next.press('Enter');
  await desktop.waitForTimeout(650);
  assert.equal(
    await desktop.locator('.pf-orbit-selection').getAttribute('aria-live'),
    'polite',
  );
  const selected = await desktop.locator('.pf-orbit-case').getAttribute('href');
  await desktop.waitForTimeout(2350);
  assert.equal(
    await desktop.locator('.pf-orbit-case').getAttribute('href'),
    selected,
  );
  await next.press('Tab');
  await desktop.mouse.move(2, 2);
  await desktop.waitForTimeout(2800);
  assert.notEqual(
    await desktop.locator('.pf-orbit-case').getAttribute('href'),
    selected,
  );

  const cards = desktop.locator('[data-project-preview]');
  const count = await cards.count();
  let videos = 0;
  let sequences = 0;
  for (const art of await cards.all()) {
    const slug = await art.getAttribute('data-project-preview');
    await art.hover();
    await art
      .locator(
        'video[data-playing], .project-preview-frames > [data-loaded] + [data-loaded]',
      )
      .waitFor({ state: 'attached', timeout: 5000 })
      .catch(() => {
        throw new Error('Prévia incompleta em ' + slug);
      });
    assert.equal(
      await desktop
        .locator('.project-preview-frames, .project-card-preview-video')
        .count(),
      1,
      slug,
    );
    if (await art.locator('video').count()) {
      assert(
        await art
          .locator('video')
          .evaluate((v) => v.muted && !v.paused && v.videoWidth > 0),
        slug,
      );
      videos++;
    } else {
      const sources = await art
        .locator('.project-preview-frames img')
        .evaluateAll((imgs) => imgs.map((i) => i.currentSrc));
      assert.equal(new Set(sources).size, 2, slug);
      sequences++;
      if (slug === 'lumen') {
        const frame = art.locator('.project-preview-frames > div').last();
        const opacity = () =>
          frame.evaluate((el) => Number(getComputedStyle(el).opacity));
        assert((await opacity()) < 0.1);
        await desktop.waitForTimeout(2100);
        assert((await opacity()) > 0.9);
      }
    }
    await desktop.mouse.move(1, 1);
    await art
      .locator('.project-preview-frames, video')
      .waitFor({ state: 'detached' });
  }
  console.log({ count, videos, sequences });
  assert(count && videos + sequences === count);
  await desktop.route('**/media/project-previews/edy-crm.mp4*', (route) =>
    route.abort(),
  );
  const crm = desktop.locator('[data-project-preview="edy-crm"]');
  await crm.hover();
  await crm
    .locator('.project-preview-frames > [data-loaded] + [data-loaded]')
    .waitFor();
  await desktop.close();
  const mobile = await open({
    isMobile: true,
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  const lumen = mobile.locator('[data-project-preview="lumen"]');
  await lumen.evaluate((el) =>
    el.scrollIntoView({ block: 'center', behavior: 'instant' }),
  );
  await lumen
    .locator('.project-preview-frames > [data-loaded] + [data-loaded]')
    .waitFor();
  await lumen
    .locator('.project-preview-frames')
    .waitFor({ state: 'detached', timeout: 6500 });
  assert.deepEqual(errors, []);
  assert.deepEqual(problems, []);
  console.log('OK');
} finally {
  await browser.close();
}
