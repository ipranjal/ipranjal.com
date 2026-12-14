import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import sharp from 'sharp';

const source = process.env.CORPUSVISION_URL ?? 'http://127.0.0.1:4321/';
const doodles = await readFile(new URL('../src/assets/doodles/doodles.svg', import.meta.url), 'utf8');
const browser = await chromium.launch();
let screenshot;
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const response = await page.goto(source, { waitUntil: 'networkidle' });
  if (!response?.ok()) throw new Error(`Corpusvision preview: HTTP ${response?.status()}`);
  await page.evaluate(() => document.fonts.ready);
  screenshot = await page.screenshot({ animations: 'disabled' });
} finally {
  await browser.close();
}

const width = 2688;
const height = 1520;
const background = Buffer.from(`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="grid" width="72" height="72" patternUnits="userSpaceOnUse"><path d="M72 0H0V72" fill="none" stroke="#ffffff" stroke-opacity=".14" stroke-width="2"/></pattern></defs><rect width="100%" height="100%" fill="#FD6F22"/><rect width="100%" height="100%" fill="url(#grid)"/></svg>`);
const laptop = Buffer.from(`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <path d="M438 1290H2290L2400 1378H374Z" fill="#9d360c" opacity=".45"/>
  <rect x="430" y="214" width="1828" height="1076" rx="38" fill="#22232d"/>
  <rect x="447" y="231" width="1794" height="1042" rx="25" fill="#080910"/>
  <circle cx="1344" cy="248" r="5" fill="#737887"/>
  <path d="M315 1290H2373L2300 1348H388Z" fill="#cbd0d7"/>
  <path d="M315 1290H2373L2351 1306H337Z" fill="#edf0f3"/>
  <path d="M1150 1290H1538L1515 1305H1173Z" fill="#959da8"/>
  <path d="M388 1348H2300L2284 1360H404Z" fill="#868e99"/>
</svg>`);
const image = await sharp(screenshot).resize(1752, 980, { fit: 'cover', position: 'top' }).png().toBuffer();

function doodle(id, viewBox, outputWidth, outputHeight) {
  const group = doodles.match(new RegExp(`<g id="${id}">[\\s\\S]*?<\\/g>`));
  if (!group) throw new Error(`Missing doodle: ${id}`);
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${outputWidth}" height="${outputHeight}" viewBox="${viewBox}" fill="none" stroke="white" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">${group[0]}</svg>`);
}

const result = await sharp(background).composite([
  { input: laptop, left: 0, top: 0 },
  { input: image, left: 468, top: 278 },
  { input: doodle('swoosh-arrow', '295 140 245 170', 250, 174), left: 110, top: 180 },
  { input: doodle('sparkle-burst', '1110 100 210 210', 170, 170), left: 2400, top: 150 },
  { input: doodle('wavy-line', '590 480 290 100', 260, 90), left: 2150, top: 1300 },
]).png().toBuffer();
await writeFile(new URL('../src/assets/work/corpusvision/cover.png', import.meta.url), result);
console.log(`Created Corpusvision maker shot from ${source}`);
