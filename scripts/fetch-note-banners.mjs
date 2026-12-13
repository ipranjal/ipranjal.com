// Downloads the Higgsfield (Recraft vector) note banners, removes the provenance metadata,
// sets the background to the site's card colour and writes 1536x1024 PNG covers plus the clean SVG source.
// Run once: node scripts/fetch-note-banners.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

// sharp ships with Astro; resolve it from Astro's own dependencies.
const requireFromAstro = createRequire(import.meta.resolve('astro'));
const sharp = requireFromAstro('sharp');

const BASE = 'https://d8j0ntlcm91z4.cloudfront.net/user_3IBcqhZ6vyuJuM1RRt1XwgPlpMX/';
const BACKGROUND = 'rgb(17,24,39)'; // #111827, the site's --surface
const banners = {
  'document-intelligence-on-azure': 'hf_20261213_191013_6306926b-2427-4ab9-af0f-e783e914b6c9.svg',
  'why-ai-pilots-fail': 'hf_20261213_191110_14fa5b67-a92a-4c5f-8aa1-1b851b88adb1.svg',
  'which-tasks-to-automate-with-ai': 'hf_20261213_191111_d436eafa-f976-4115-a258-939ff7592a9b.svg',
  'optimising-token-usage': 'hf_20261213_191111_f6eba1cb-be66-459b-95e7-aefb27a9e37a.svg',
  'agents-on-aws': 'hf_20261213_191111_0c8b7437-b88a-430b-b8c6-2e73495b354f.svg',
  'the-same-agent-on-azure': 'hf_20261213_191112_1f341bff-0652-4a77-9f3a-915f8e276036.svg',
  'agentic-workflows-security-review': 'hf_20261213_191112_d0669dd1-aff0-4628-8145-ee53eed58683.svg',
};

const outDir = new URL('../src/assets/writing/', import.meta.url);
const srcDir = new URL('../src/assets/writing/source/', import.meta.url);
await mkdir(srcDir, { recursive: true });

for (const [name, file] of Object.entries(banners)) {
  const res = await fetch(BASE + file);
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  let svg = await res.text();
  svg = svg
    .replace(/<metadata>[\s\S]*?<\/metadata>/, '')
    .replace(/ xmlns:c2pa="[^"]*"/, '')
    // first full-canvas path is the background rectangle
    .replace(/(<path transform="translate\(0,0\)" fill=")rgb\([^)]*\)(" d="M 0 0 L 2560 0 L 2560 1664 L 0 1664 L 0 0 z"\/>)/, `$1${BACKGROUND}$2`);
  await writeFile(new URL(`${name}.svg`, srcDir), svg);
  const png = await sharp(Buffer.from(svg), { density: 96 })
    .resize(1536, 1024, { fit: 'cover', position: 'centre' })
    .png({ compressionLevel: 9 })
    .toBuffer();
  await writeFile(new URL(`${name}.png`, outDir), png);
  console.log(`✓ ${name}.png (${Math.round(png.length / 1024)} KB)`);
}
