import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';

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
  for (const width of [375, 768, 1440]) {
    const page = await pageAt(width);
    try {
      const overflow = await page.locator('.signal-hero').evaluate(hero => [...hero.querySelectorAll('*')]
        .map(el => ({ tag: el.tagName, class: el.getAttribute('class'), left: el.getBoundingClientRect().left, right: el.getBoundingClientRect().right }))
        .filter(rect => rect.left < -0.5 || rect.right > innerWidth + 0.5));
      assert.deepEqual(overflow, [], `${width}px hero overflow`);
      const circle = await page.locator('.hero-circle').boundingBox();
      const phrase = await page.locator('.hero-accent').boundingBox();
      assert(circle.width <= phrase.width + 48.5, 'circle must stay within phrase plus 48px');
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
    assert.equal(await page.locator('.selected-work .work-card:visible').count(), 7);
    await page.goto(`${origin}/work/`);
    assert.equal(await page.locator('.work-card:visible').count(), 12);
  } finally {
    await context.close();
  }
});

test('filtered Work rows stay filled and DPR 2 cards receive sharp images', async () => {
  const page = await pageAt(1440, '/work/');
  try {
    await page.locator('.work-filter [role=tab]').first().waitFor();
    await assertFilledRows(page, '.work-grid');
    const card = page.locator('.work-card-compact').first();
    await card.scrollIntoViewIfNeeded();
    await card.locator('img').evaluate(img => img.decode());
    const image = await card.locator('img').evaluate(img => ({ src: img.currentSrc, width: img.getBoundingClientRect().width }));
    const file = resolve(root, `.${new URL(image.src).pathname}`);
    const metadata = await sharp(file).metadata();
    assert(metadata.width >= image.width * 2, `image ${metadata.width}px is too small for ${image.width}px at DPR 2`);
    const tabs = page.locator('.work-filter [role=tab]');
    for (let i = 0; i < await tabs.count(); i++) {
      await tabs.nth(i).click();
      await assertFilledRows(page, '.work-grid');
    }
  } finally {
    await page.close();
  }
});
