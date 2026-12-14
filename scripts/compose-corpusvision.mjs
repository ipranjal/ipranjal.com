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
const windowWidth = 1880;
const windowHeight = 1220;
const chromeHeight = 48;
const frame = Buffer.from(`<svg width="${windowWidth}" height="${windowHeight}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" rx="18" fill="#ffffff"/><path d="M0 48H1880" stroke="#d4d7de"/><circle cx="27" cy="24" r="7" fill="#ef6a62"/><circle cx="51" cy="24" r="7" fill="#f3bd4d"/><circle cx="75" cy="24" r="7" fill="#62c455"/></svg>`);
const image = await sharp(screenshot).resize(windowWidth, windowHeight - chromeHeight, { fit: 'cover', position: 'top' }).png().toBuffer();
const unrotatedWindow = await sharp(frame)
  .composite([{ input: image, top: chromeHeight, left: 0 }])
  .png().toBuffer();
const windowImage = await sharp(unrotatedWindow)
  .rotate(-4, { background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png().toBuffer();
const windowMeta = await sharp(windowImage).metadata();
const left = Math.round((width - windowMeta.width) / 2);
const top = Math.round((height - windowMeta.height) / 2);
const background = Buffer.from(`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="grid" width="72" height="72" patternUnits="userSpaceOnUse"><path d="M72 0H0V72" fill="none" stroke="#ffffff" stroke-opacity=".14" stroke-width="2"/></pattern></defs><rect width="100%" height="100%" fill="#FD6F22"/><rect width="100%" height="100%" fill="url(#grid)"/></svg>`);

function doodle(id, viewBox, outputWidth, outputHeight) {
  const group = doodles.match(new RegExp(`<g id="${id}">[\\s\\S]*?<\\/g>`));
  if (!group) throw new Error(`Missing doodle: ${id}`);
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${outputWidth}" height="${outputHeight}" viewBox="${viewBox}" fill="none" stroke="white" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">${group[0]}</svg>`);
}

const shadow = await sharp(windowImage).modulate({ brightness: 0 }).png().toBuffer();
const result = await sharp(background).composite([
  { input: shadow, left: left + 30, top: top + 32, opacity: 0.35 },
  { input: windowImage, left, top },
  { input: doodle('swoosh-arrow', '295 140 245 170', 250, 174), left: 110, top: 180 },
  { input: doodle('sparkle-burst', '1110 100 210 210', 170, 170), left: 2400, top: 150 },
  { input: doodle('wavy-line', '590 480 290 100', 260, 90), left: 2150, top: 1300 },
]).png().toBuffer();
await writeFile(new URL('../src/assets/work/corpusvision/hero.png', import.meta.url), result);
console.log(`Created Corpusvision maker shot from ${source}`);
