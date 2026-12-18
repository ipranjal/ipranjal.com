import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');

const root = resolve('dist');
const mime = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.avif': 'image/avif', '.webp': 'image/webp', '.png': 'image/png',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.svg': 'image/svg+xml',
};
let server;
let browser;
let origin;

before(async () => {
  server = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    let path = resolve(root, `.${decodeURIComponent(url.pathname)}`);
    if (path !== root && !path.startsWith(root + sep)) {
      res.writeHead(403).end();
      return;
    }
    if (url.pathname.endsWith('/')) path = resolve(path, 'index.html');
    try {
      const body = await readFile(path);
      res.writeHead(200, { 'Content-Type': mime[extname(path)] ?? 'application/octet-stream' }).end(body);
    } catch (error) {
      if (error.code !== 'ENOENT') console.error(error);
      res.writeHead(error.code === 'ENOENT' ? 404 : 500).end();
    }
  });
  await new Promise(resolveListen => server.listen(0, '127.0.0.1', resolveListen));
  origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  if (server) await new Promise((resolveClose, reject) => server.close(error => error ? reject(error) : resolveClose()));
});

async function pageAt(width, path = '/') {
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  await page.goto(`${origin}${path}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return page;
}

async function assertFilledRows(page, selector) {
  const result = await page.locator(selector).evaluate(grid => {
    const bounds = grid.getBoundingClientRect();
    const gap = parseFloat(getComputedStyle(grid).columnGap);
    const rows = new Map();
    for (const card of grid.querySelectorAll('.work-card:not([hidden])')) {
      const rect = card.getBoundingClientRect();
      const key = Math.round(rect.top);
      rows.set(key, [...(rows.get(key) ?? []), { left: rect.left, right: rect.right, width: rect.width }]);
    }
    return { width: bounds.width, gap, rows: [...rows.values()] };
  });
  assert(result.rows.length > 0);
  for (const row of result.rows) {
    const width = row.reduce((sum, card) => sum + card.width, 0) + result.gap * (row.length - 1);
    assert(Math.abs(width - result.width) < 2, `row width ${width} differs from grid ${result.width}`);
    for (let i = 1; i < row.length; i++) assert(Math.abs(row[i].left - row[i - 1].right - result.gap) < 2);
  }
}

test('hero stays within viewport and Home work rows have no holes', async () => {
  for (const width of [375, 768, 1024, 1280, 1366, 1440]) {
    const page = await pageAt(width);
    try {
      const overflow = await page.locator('.signal-hero').evaluate(hero => [...hero.querySelectorAll('*')]
        .map(el => ({ tag: el.tagName, class: el.getAttribute('class'), left: el.getBoundingClientRect().left, right: el.getBoundingClientRect().right }))
        .filter(rect => rect.right > rect.left && (rect.left < -0.5 || rect.right > innerWidth + 0.5)));
      assert.deepEqual(overflow, [], `${width}px hero overflow`);
      const circle = await page.locator('.hero-loop').boundingBox();
      const phrase = await page.locator('.hero-accent').boundingBox();
      const subline = await page.locator('.signal-hero-sub').boundingBox();
      assert(circle.width > phrase.width, 'loop must surround phrase');
      assert(circle.y + circle.height < subline.y, `${width}px loop bottom ${circle.y + circle.height} must be above subline ${subline.y}`);
      assert.equal(await page.locator('.signal-hero .actions a.button').count(), 1);
      assert.equal(await page.locator('.signal-hero .actions a:not(.button)').count(), 1);
      assert.equal(await page.locator('.signal-method').count(), 0);
      const clippedWords = await page.locator('.hero-word').evaluateAll(words => words.filter(word => getComputedStyle(word).overflow !== 'visible').length);
      assert.equal(clippedWords, 0, 'hero words must not clip');
      if (width >= 1024) {
        const lines = await page.locator('.hero-word').evaluateAll(words => words.map(word => Math.round(word.getBoundingClientRect().top)));
        assert.equal(new Set(lines.slice(0, 4)).size, 1, 'first headline line must stay together');
        assert.equal(new Set(lines.slice(4, 6)).size, 1, 'second headline line must stay together');
      }
      const stickerOverlap = await page.evaluate(() => {
        const photo = document.querySelector('.portrait-frame').getBoundingClientRect();
        const middle = { left: photo.left + photo.width * .2, right: photo.right - photo.width * .2, top: photo.top + photo.height * .2, bottom: photo.bottom - photo.height * .2 };
        return [...document.querySelectorAll('.orbit-card')].some(card => {
          const r = card.getBoundingClientRect();
          return r.left < middle.right && r.right > middle.left && r.top < middle.bottom && r.bottom > middle.top;
        });
      });
      assert.equal(stickerOverlap, false, 'stickers must not cover the middle of the portrait');
      const marquee = await page.locator('.signal-marquee').boundingBox();
      assert(Math.abs(marquee.x) < 1 && Math.abs(marquee.width - width) < 1, `${width}px marquee must be full bleed`);
      if (width >= 700) await assertFilledRows(page, '.selected-work-grid');
      const titles = await page.locator('.selected-work .work-card-title').evaluateAll(elements => elements.map(el => ({
        title: el.textContent.trim(), height: el.clientHeight, scroll: el.scrollHeight,
      })));
      for (const title of titles) assert(title.scroll <= title.height + 3, `${width}px title truncated: ${title.title}`);
    } finally {
      await page.close();
    }
  }
});

test('Home and Work retain visible content without JavaScript', async () => {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(`${origin}/`);
    assert(await page.locator('.signal-hero h1').isVisible());
    assert.equal(await page.locator('.selected-work .work-card:visible').count(), 6);
    await page.goto(`${origin}/work/`);
    assert.equal(await page.locator('.work-card:visible').count(), 12);
  } finally {
    await context.close();
  }
});

test('Home frame aligns and bento rows use the requested arrangement', async () => {
  for (const width of [768, 1280, 1440]) {
    const page = await pageAt(width);
    try {
      const layout = await page.evaluate(() => {
        const x = selector => document.querySelector(selector).getBoundingClientRect().left;
        const selectors = [
          '.signal-hero h1', '.signal-companies h2', '.company-grid > :first-child',
          '.signal-doors h2', '.signal-door-grid > :first-child',
          '.selected-work h2', '.selected-work-grid > :first-child',
          '.signal-notes h2', '.signal-note-list > :first-child',
          '.signal-story h2', '.signal-story-track > :first-child',
        ];
        const rows = new Map();
        for (const card of document.querySelectorAll('.selected-work-grid > .work-card')) {
          const top = Math.round(card.getBoundingClientRect().top);
          rows.set(top, (rows.get(top) ?? 0) + 1);
        }
        return { brand: x('.site-header .brand'), edges: selectors.map(selector => [selector, x(selector)]), rows: [...rows.values()] };
      });
      if (width >= 1280) for (const [selector, edge] of layout.edges) {
        assert(Math.abs(edge - layout.brand) <= 1, `${width}px ${selector} does not align with header`);
      }
      assert.deepEqual(layout.rows, width >= 1024 ? [1, 2, 3] : [1, 2, 2, 1]);
      assert.equal(await page.locator('[data-sweep]').count(), 0);
      const pseudoContent = await page.locator('h1, h2, h3').evaluateAll(headings => headings.flatMap(heading =>
        ['::before', '::after'].map(pseudo => getComputedStyle(heading, pseudo).content)
          .filter(content => !['none', 'normal', '""', "''"].includes(content))));
      assert.deepEqual(pseudoContent, []);
      await assertFilledRows(page, '.selected-work-grid');
    } finally { await page.close(); }
  }
});

test('scrolling does not hide cards and hover still lifts them', async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'no-preference' });
  try {
    await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
    const card = page.locator('.selected-work-grid .work-card').first();
    await card.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
    await card.evaluate(element => {
      window.revealMutations = 0;
      new MutationObserver(() => { window.revealMutations++; }).observe(element, { attributes: true, attributeFilter: ['style'] });
    });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await card.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    assert.equal(await page.evaluate(() => window.revealMutations), 0);
    await card.hover();
    assert.notEqual(await card.evaluate(element => getComputedStyle(element).transform), 'none', 'card still lifts after its reveal');
  } finally { await page.close(); }
});

test('card media and text never overlap during load at requested widths', async () => {
  for (const width of [375, 700, 768, 900, 1024, 1100, 1180, 1280, 1366, 1440, 1680]) {
    for (const route of ['/', '/work/']) {
      const page = await browser.newPage({ viewport: { width, height: 800 }, reducedMotion: 'no-preference' });
      try {
        await page.goto(`${origin}${route}`, { waitUntil: 'domcontentloaded' });
        const samples = await page.evaluate(async () => {
          const started = performance.now();
          const results = [];
          for (const time of [0, 300, 1000, 2000]) {
            await new Promise(resolve => setTimeout(resolve, Math.max(0, started + time - performance.now())));
            const issues = [];
            for (const card of document.querySelectorAll('.work-card:not([hidden])')) {
              const media = card.querySelector('.work-card-media').getBoundingClientRect();
              for (const text of card.querySelectorAll('.work-card-copy h3, .work-card-copy p, .work-card-copy a, .work-card-copy .role-chip')) {
                const rect = text.getBoundingClientRect();
                if (rect.width && rect.height && rect.left < media.right && rect.right > media.left && rect.top < media.bottom && rect.bottom > media.top) {
                  issues.push(`overlap: ${card.dataset.project} ${text.textContent.trim()}`);
                }
              }
            }
            if (time === 1000) {
              const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
              while (walker.nextNode()) {
                const node = walker.currentNode;
                if (!node.textContent.trim()) continue;
                const element = node.parentElement;
                if (!element || element.closest('[aria-hidden="true"], script, style') || !element.checkVisibility({ checkVisibilityCSS: true })) continue;
                for (let ancestor = element; ancestor; ancestor = ancestor.parentElement) {
                  if (Number(getComputedStyle(ancestor).opacity) < 1) {
                    issues.push(`opacity: ${node.textContent.trim().slice(0, 40)}`);
                    break;
                  }
                }
              }
            }
            results.push({ time, issues });
          }
          return results;
        });
        for (const sample of samples) assert.deepEqual(sample.issues, [], `${route} ${width}px at ${sample.time}ms`);
        const images = await page.locator('.work-card img').evaluateAll(elements => elements.map(image => ({
          loading: image.loading, sizes: image.sizes, ratio: image.closest('.work-card-media').getBoundingClientRect().width / image.closest('.work-card-media').getBoundingClientRect().height,
        })));
        images.forEach((image, index) => {
          assert.equal(image.loading, index < 3 ? 'eager' : 'lazy');
          assert(!image.sizes.startsWith('auto'));
          assert(Math.abs(image.ratio / (2688 / 1520) - 1) < .01);
        });
      } finally { await page.close(); }
    }
  }
});

test('hero failsafe reveals words and loop if motion module fails', async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'no-preference' });
  try {
    await page.route('**/*.js', route => route.abort());
    await page.goto(`${origin}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1400);
    const state = await page.evaluate(() => ({
      motion: document.documentElement.classList.contains('motion'),
      words: [...document.querySelectorAll('.hero-word')].map(word => getComputedStyle(word).opacity),
      offset: getComputedStyle(document.querySelector('.hero-loop path')).strokeDashoffset,
    }));
    assert.equal(state.motion, true);
    assert(state.words.every(opacity => Number(opacity) === 1));
    assert.equal(parseFloat(state.offset), 0);
  } finally { await page.close(); }
});

test('contact forms pass notes to Cal.com and email copy reports success', async () => {
  for (const [route, selector] of [['/', '#connect'], ['/connect/', 'main'], ['/work-with-me/', '.booking-section']]) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await context.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: async text => { window.copiedEmail = text; } } });
    });
    const page = await context.newPage();
    try {
      await page.goto(`${origin}${route}`, { waitUntil: 'networkidle' });
      const section = page.locator(selector);
      await section.getByLabel('Copy email address').click();
      assert.equal(await page.evaluate(() => window.copiedEmail), 'hello@ipranjal.com');
      assert.equal(await section.locator('.connect-copy-status').textContent(), 'Copied');
      await section.locator('textarea').fill('A private workflow');
      await section.getByRole('button', { name: 'AI agents', exact: true }).click();
      const form = await section.locator('form').evaluate(el => ({
        action: el.action, method: el.method, notes: new FormData(el).get('notes'),
      }));
      assert.deepEqual(form, { action: 'https://cal.com/ipranjal/intro', method: 'get', notes: 'A private workflow\nAI agents' });
      assert.equal(await section.locator('a[href="mailto:hello@ipranjal.com"]').count(), 1);
      assert.equal(await section.locator('a[href="https://www.linkedin.com/in/its-pranjalpandey"][target="_blank"][rel~="noopener"]').count(), 1);
    } finally { await context.close(); }
  }
});

test('cards and timeline remain legible across requested viewports', async () => {
  for (const width of [375, 768, 1024, 1280, 1366, 1440]) {
    for (const route of ['/', '/work/', '/work/taskflo/']) {
      const page = await pageAt(width, route);
      try {
        const issues = await page.evaluate(() => {
          const problems = [];
          for (const card of document.querySelectorAll('.work-card, .signal-note, .method-card, .signal-story-track li')) {
            for (const el of card.querySelectorAll('h3, p, time, a, .role-chip, .note-read')) {
              const style = getComputedStyle(el);
              if ((el.scrollHeight > el.clientHeight + 2 && style.overflow !== 'visible') || style.textOverflow === 'ellipsis' || !['none', ''].includes(style.webkitLineClamp)) {
                problems.push(`${el.textContent.trim()}: clipped or clamped`);
              }
            }
          }
          for (const image of document.querySelectorAll('.work-card img')) {
            const rect = image.getBoundingClientRect();
            if (getComputedStyle(image).objectFit !== 'cover' || Math.abs(rect.width / rect.height / (2688 / 1520) - 1) > 0.01) problems.push('work image framing is incorrect');
          }
          const entries = [...document.querySelectorAll('.signal-story-track li')];
          const widths = entries.map(el => el.getBoundingClientRect().width);
          const years = entries.map(el => getComputedStyle(el.querySelector('time')).fontSize);
          if (widths.length && Math.max(...widths) - Math.min(...widths) > 1) problems.push('unequal timeline widths');
          if (new Set(years).size > 1) problems.push('unequal timeline year sizes');
          if (innerWidth >= 1024 && entries.length) {
            const titleTops = entries.map(el => el.querySelector('h3').getBoundingClientRect().top);
            if (Math.max(...titleTops) - Math.min(...titleTops) > 1) problems.push('timeline years wrap out of alignment');
          }
          const sections = [...document.querySelectorAll('.signal-home > section')];
          for (let i = 1; i < sections.length; i++) {
            const gap = sections[i].getBoundingClientRect().top - sections[i - 1].getBoundingClientRect().bottom;
            if (gap > 200) problems.push(`section gap ${gap}px`);
          }
          return problems;
        });
        assert.deepEqual(issues, [], `${route} at ${width}px`);
      } finally {
        await page.close();
      }
    }
  }
});

test('filtered Work rows stay filled and DPR 2 cards receive sharp images', async () => {
  for (const width of [768, 1280, 1440]) {
    const page = await pageAt(width, '/work/');
    try {
      await page.locator('.work-filter button[aria-pressed]').first().waitFor();
      await assertFilledRows(page, '.work-grid');
      const card = page.locator('.work-card-compact').first();
      await card.scrollIntoViewIfNeeded();
      await card.locator('img').evaluate(img => img.decode());
      const image = await card.locator('img').evaluate(img => ({ src: img.currentSrc, width: img.getBoundingClientRect().width }));
      const file = resolve(root, `.${new URL(image.src).pathname}`);
      const metadata = await sharp(file).metadata();
      assert(metadata.width >= image.width * 2, `image ${metadata.width}px is too small for ${image.width}px at DPR 2`);
      const filters = page.locator('.work-filter button[aria-pressed]');
      for (let i = 0; i < await filters.count(); i++) {
        await filters.nth(i).click();
        await assertFilledRows(page, '.work-grid');
      }
    } finally { await page.close(); }
  }
});

test('inner pages align, reflow and load without runtime errors', async () => {
  const routes = [
    '/work/', '/work/taskflo/', '/work/corpusvision/', '/work/insurance-document-extraction/',
    '/work/insurance-ai-workflows/', '/work/travelbaba/', '/work/2xcrypto/', '/work/bakbak/',
    '/work/ordercoro/', '/work/metro-home/', '/work/on-wheels/', '/work/clinical-study-portal/',
    '/work/scrawler/', '/about/', '/work-with-me/', '/notes/', '/notes/why-ai-pilots-fail/',
    '/research/', '/connect/', '/agents/', '/privacy/', '/404.html',
  ];
  for (const width of [375, 768, 1280, 1440]) {
    for (const route of routes) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
      try {
        await page.goto(`${origin}${route}`, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        const geometry = await page.evaluate(() => ({
          overflow: document.documentElement.scrollWidth - innerWidth,
          heading: document.querySelector('h1')?.getBoundingClientRect().left,
          logo: document.querySelector('.brand')?.getBoundingClientRect().left,
          headingCount: document.querySelectorAll('h1').length,
        }));
        assert.equal(geometry.headingCount, 1, `${route} heading count`);
        assert(geometry.overflow <= 1, `${route} overflows ${geometry.overflow}px at ${width}`);
        if (width === 1280) assert(Math.abs(geometry.heading - geometry.logo) <= 1, `${route} heading does not align with logo`);
        assert.deepEqual(errors, [], `${route} console errors at ${width}`);
      } finally { await page.close(); }
    }
  }
});

test('Work filters reflect URL and browser history', async () => {
  const page = await pageAt(1280, '/work/?tag=AI');
  try {
    const ai = page.getByRole('button', { name: 'AI', exact: true });
    await ai.waitFor();
    assert.equal(await ai.getAttribute('aria-pressed'), 'true');
    assert(await page.locator('.work-card:not([hidden])').count() > 0);
    assert.equal(await page.locator('.work-card:not([hidden]):not([data-category="AI"])').count(), 0);
    await page.getByRole('button', { name: 'Fintech', exact: true }).click();
    assert.equal(new URL(page.url()).searchParams.get('tag'), 'Fintech');
    await page.goBack();
    assert.equal(await ai.getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('.work-card:not([hidden]):not([data-category="AI"])').count(), 0);
  } finally { await page.close(); }
});

test('Need picker adds the selected need to the booking note', async () => {
  const page = await pageAt(1280, '/work-with-me/');
  try {
    const picker = page.getByRole('combobox', { name: 'What do you need?' });
    await page.locator('#need-title').scrollIntoViewIfNeeded();
    await picker.waitFor();
    await picker.click();
    await page.getByRole('option', { name: 'AI products & MVPs' }).click();
    assert.match(await page.locator('#connect-notes').inputValue(), /AI products & MVPs/);
  } finally { await page.close(); }
});

test('FAQ accordion opens by keyboard and shows its state', async () => {
  const page = await pageAt(1280, '/work-with-me/');
  try {
    await page.locator('#faq-title').scrollIntoViewIfNeeded();
    const trigger = page.getByRole('button', { name: 'Where are you?' });
    await trigger.waitFor();
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false');
    assert.equal(await trigger.evaluate(element => getComputedStyle(element, '::after').content), '"+"');
    assert.equal(await trigger.evaluate(element => getComputedStyle(element, '::after').backgroundColor), 'rgba(0, 0, 0, 0)');
    await trigger.focus();
    await page.keyboard.press('Enter');
    assert.equal(await trigger.getAttribute('aria-expanded'), 'true');
    assert.equal(await trigger.evaluate(element => getComputedStyle(element, '::after').content), '"−"');
  } finally { await page.close(); }
});

test('demo videos load YouTube only after an explicit click', async () => {
  for (const slug of ['metro-home', 'on-wheels']) {
    const page = await browser.newPage();
    const requests = [];
    page.on('request', request => { if (/youtube|ytimg/i.test(request.url())) requests.push(request.url()); });
    try {
      await page.goto(`${origin}/work/${slug}/`, { waitUntil: 'networkidle' });
      assert.deepEqual(requests, []);
      assert.equal(await page.locator('iframe').count(), 0);
      await page.locator('[data-demo-load]').click();
      assert.match(await page.locator('iframe').getAttribute('src'), /^https:\/\/www\.youtube-nocookie\.com\/embed\//);
    } finally { await page.close(); }
  }
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(`${origin}/work/metro-home/`);
    assert.match(await page.locator('[data-demo-load]').getAttribute('href'), /^https:\/\/www\.youtube\.com\/shorts\//);
    assert.equal(await page.locator('iframe').count(), 0);
  } finally { await context.close(); }
});

test('page templates have no serious or critical axe violations', async () => {
  const routes = ['/', '/work/', '/work/taskflo/', '/work/metro-home/', '/about/', '/work-with-me/', '/notes/', '/notes/why-ai-pilots-fail/', '/research/', '/connect/', '/agents/', '/privacy/', '/404.html'];
  const issues = [];
  for (const route of routes) {
    const page = await pageAt(375, route);
    try {
      await page.addScriptTag({ path: axePath });
      const violations = await page.evaluate(async () => {
        const result = await window.axe.run(document);
        return result.violations.filter(item => ['serious', 'critical'].includes(item.impact)).map(item => ({ id: item.id, nodes: item.nodes.map(node => node.target) }));
      });
      if (violations.length) issues.push({ route, violations });
    } finally { await page.close(); }
  }
  assert.deepEqual(issues, [], 'Accessibility violations');
});
