// Downloads the Higgsfield-generated showcase images into src/assets/work/<slug>/hero.png
// Run once on your machine: node scripts/fetch-work-images.mjs
import { mkdir, writeFile } from 'node:fs/promises';

const base = 'https://d8j0ntlcm91z4.cloudfront.net/user_3IBcqhZ6vyuJuM1RRt1XwgPlpMX/';
const images = {
  taskflo: 'hf_20261213_171248_aeb36925-0cb4-4571-97ca-9862ddd6e99e.png',
  travelbaba: 'hf_20261213_171247_78ad82e9-c4fb-4400-aa25-ac42334f62ff.png',
  ordercoro: 'hf_20261213_171245_fc6f4064-d82b-4840-b703-be3faf4e11db.png',
  bakbak: 'hf_20261213_171244_28f6b77b-5d25-473b-8364-4231296d213a.png',
  "2xcrypto": 'hf_20261213_171247_0031603e-3399-48f8-9e1a-2258f05d8e2f.png',
  umotif: 'hf_20261213_171244_1a26a85d-3f2d-4da5-869d-ae63ea20ef6e.png',
  "insurance-ai-workflows": 'hf_20261213_171243_e3570dfe-2c32-4045-9ecd-0cc5bb1cb939.png',
  "insurance-document-extraction": 'hf_20261213_171245_a726d41f-26bc-4885-b292-77e31f446bdf.png',
  corpusvision: 'hf_20261213_171616_08f3c280-c747-41b9-9662-a8e2c30c3f16.png',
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
