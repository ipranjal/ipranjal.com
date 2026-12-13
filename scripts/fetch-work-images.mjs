// Downloads the Higgsfield-generated showcase images into src/assets/work/<slug>/hero.png
// Run once on your machine: node scripts/fetch-work-images.mjs
import { mkdir, writeFile } from 'node:fs/promises';

const base = 'https://d8j0ntlcm91z4.cloudfront.net/user_3IBcqhZ6vyuJuM1RRt1XwgPlpMX/';
const images = {
  taskflo: 'hf_20261213_165410_c5b31d3b-808e-49e8-8c5c-d763ba4c3dd7.png',
  travelbaba: 'hf_20261213_165405_ad2442c1-ecc2-40e1-a460-88f412165b62.png',
  ordercoro: 'hf_20261213_165410_0bd62977-8a8f-460e-8c0a-c57750da162a.png',
  bakbak: 'hf_20261213_165409_2f475f28-b322-47bc-9ca5-0f999376a88c.png',
  '2xcrypto': 'hf_20261213_165411_1fef23f7-27a5-4a0c-8a7d-b1625aa6010c.png',
  umotif: 'hf_20261213_165459_1d78b171-9845-4141-8516-1d9dedbe5202.png',
  'insurance-ai-workflows': 'hf_20261213_165405_137ff439-6f8b-485f-8296-8654e30ffe80.png',
  'insurance-document-extraction': 'hf_20261213_165404_cbdc5786-17b4-477b-b1d3-d32268ea32b0.png',
  corpusvision: 'hf_20261213_165405_895aff5b-c34e-4067-96c9-e4b6583bd33f.png',
};

for (const [slug, file] of Object.entries(images)) {
  const res = await fetch(base + file);
  if (!res.ok) throw new Error(`${slug}: HTTP ${res.status}`);
  const dir = new URL(`../src/assets/work/${slug}/`, import.meta.url);
  await mkdir(dir, { recursive: true });
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(new URL('hero.png', dir), buf);
  console.log(`✓ ${slug}/hero.png (${Math.round(buf.length / 1024)} KB)`);
}
