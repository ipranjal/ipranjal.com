import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import sharp from 'sharp';

const base = 'https://d8j0ntlcm91z4.cloudfront.net/user_3IBcqhZ6vyuJuM1RRt1XwgPlpMX/';
const images = {
  taskflo: 'hf_20261214_185022_0d44032c-482a-4f3f-9a9a-6ae959a4b13a.png',
  'insurance-document-extraction': 'hf_20261214_185149_361b792a-e9b2-4e27-bdad-bd329368f799.png',
  travelbaba: 'hf_20261214_185149_b421e743-9c81-4d93-93a6-b6e7cd53b1d1.png',
  '2xcrypto': 'hf_20261214_185148_71035d17-b8a1-4151-8e31-688caf7b04c1.png',
  bakbak: 'hf_20261214_185148_a41556dc-5881-48ef-a924-b6f4bd04289f.png',
  ordercoro: 'hf_20261214_185147_29f9703d-5033-4e5a-9f8c-317cee061469.png',
  'clinical-study-portal': 'hf_20261214_185147_24b99a15-04a1-4bc8-853a-b8a09ce86847.png',
  'insurance-ai-workflows': 'hf_20261214_185148_d7891922-4b56-4d48-a078-278d3eeec116.png',
  'metro-home': 'hf_20261214_185222_15c69147-35a4-4991-b984-4e25f2cd4908.png',
  'on-wheels': 'hf_20261214_185022_ab54422c-5241-4197-b59d-6f75cd9bf328.png',
  scrawler: 'hf_20261214_185221_f77a1cf9-177b-4428-85c5-00f473607b6c.png',
};

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const downloads = [];
  for (const [slug, filename] of Object.entries(images)) {
    const response = await page.request.get(base + filename);
    if (!response.ok()) throw new Error(`${slug}: HTTP ${response.status()}`);
    const body = await response.body();
    const metadata = await sharp(body).metadata();
    if (metadata.format !== 'png' || metadata.width !== 2688 || metadata.height !== 1520) {
      throw new Error(`${slug}: expected a 2688x1520 PNG`);
    }
    downloads.push({ path: new URL(`../src/assets/work/${slug}/cover.png`, import.meta.url), body });
  }
  const doodles = await page.request.get(base + 'hf_20261214_185331_2e53751f-10e2-4208-a3e7-a29b15bc1578.svg');
  if (!doodles.ok()) throw new Error(`doodles: HTTP ${doodles.status()}`);
  const svg = await doodles.text();
  if (!svg.includes('<svg')) throw new Error('doodles: response is not SVG');
  downloads.push({ path: new URL('../src/assets/doodles/doodles.svg', import.meta.url), body: svg });
  for (const { path, body } of downloads) {
    await mkdir(new URL('.', path), { recursive: true });
    await writeFile(path, body);
    console.log(path.pathname);
  }
} finally {
  await browser.close();
}
