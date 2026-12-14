import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, relative, extname } from 'node:path';
import { gzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';

const origin = 'https://ipranjal.com';
const workSlugs = [
  'taskflo', 'travelbaba', '2xcrypto', 'bakbak', 'ordercoro',
  'clinical-study-portal', 'insurance-ai-workflows', 'insurance-document-extraction', 'corpusvision',
  'metro-home', 'on-wheels', 'scrawler',
];
const noteSlugs = ['optimising-token-usage', 'which-tasks-to-automate-with-ai', 'why-ai-pilots-fail'];
const markdownPaths = new Set([
  'index.md',
  'work.md',
  'work-with-me.md',
  'about.md',
  'agents.md',
  'research.md',
  ...workSlugs.map(slug => `work/${slug}.md`),
  ...noteSlugs.map(slug => `notes/${slug}.md`),
]);

export function localTarget(value, page, siteOrigin = origin) {
  if (/^(mailto:|tel:|data:|javascript:)/i.test(value)) return null;
  const url = new URL(value.replaceAll('&amp;', '&'), new URL(page, siteOrigin));
  if (url.origin !== siteOrigin) return null;
  return { path: decodeURIComponent(url.pathname), hash: decodeURIComponent(url.hash.slice(1)) };
}

export function internalHrefHasTrailingSlash(value, page) {
  const target = localTarget(value, page);
  return !target || target.path.endsWith('/') || Boolean(extname(target.path));
}

export function featuredProjectHasHero(source) {
  const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1];
  if (!frontmatter) return false;
  const lines = frontmatter.split(/\r?\n/);
  const featured = lines.some(line => /^featured:\s*true\s*$/.test(line));
  const heroIndex = lines.findIndex(line => /^hero:\s*$/.test(line));
  const heroBlock = [];
  if (heroIndex !== -1) {
    for (const line of lines.slice(heroIndex + 1)) {
      if (line.trim() && !/^\s/.test(line)) break;
      heroBlock.push(line);
    }
  }
  const hasHero = lines.some(line => /^hero:\s*\{[^}]*\bimage:\s*\S[^}]*\}\s*$/.test(line))
    || heroBlock.some(line => /^\s+image:\s*\S/.test(line));
  return !featured || hasHero;
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => {
    const path = resolve(directory, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  }))).flat();
}

function outputPath(pathname) {
  const path = pathname.replace(/^\/+/, '');
  if (!path) return 'index.html';
  if (pathname.endsWith('/')) return `${path}index.html`;
  return extname(path) ? path : `${path}/index.html`;
}

export async function verifyBuild(directory = 'dist') {
  const root = resolve(directory);
  for (const entry of await readdir('src/assets/work', { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const files = await readdir(resolve('src/assets/work', entry.name));
    assert(!files.includes('hero.png'), `Stale work image path: src/assets/work/${entry.name}/hero.png`);
  }
  const workSourceDirectory = resolve('src/content/work');
  for (const name of await readdir(workSourceDirectory)) {
    if (!name.endsWith('.md')) continue;
    const source = await readFile(resolve(workSourceDirectory, name), 'utf8');
    assert(featuredProjectHasHero(source), `Featured project has no hero: ${name}`);
  }
  const files = await walk(root);
  const paths = new Set(files.map(file => relative(root, file)));
  const redirects = [
    'business', 'guide', 'kit', 'individuals', 'guides', 'thanks', 'welcome',
    'links', 'press', 'writing',
    ...noteSlugs.map(slug => `writing/${slug}`),
  ];
  const required = [
    'index.html',
    '404.html',
    'work/index.html',
    ...workSlugs.map(slug => `work/${slug}/index.html`),
    'work-with-me/index.html',
    'about/index.html',
    'notes/index.html',
    ...noteSlugs.map(slug => `notes/${slug}/index.html`),
    'research/index.html',
    'agents/index.html',
    'privacy/index.html',
    'call/index.html',
    ...redirects.map(route => `${route}/index.html`),
    'sitemap.xml',
    'robots.txt',
    'llms.txt',
    'llms-full.txt',
    'rss.xml',
    'CNAME',
    '.nojekyll',
    ...markdownPaths,
  ];
  for (const path of required) assert(paths.has(path), `Missing required output: ${path}`);
  for (const name of ['syne', 'ibm-plex-sans', 'ibm-plex-mono', 'gsap-core', 'CSSPlugin', 'ScrollTrigger', 'Observer']) {
    assert(paths.has(`licenses/${name}.txt`), `Missing bundled license: ${name}`);
  }

  for (const path of paths) {
    assert(!/(^|\/)(?:docs|node_modules|\.agents|\.tastemaker)(\/|$)|(?:^|\/)(?:AGENTS|BUILD-PLAN)\.md$/.test(path), `Private source leaked: ${path}`);
    assert(!/\.(?:mp4|heic|ts|astro)$/i.test(path), `Unexpected source/media in output: ${path}`);
    if (/\.md$/i.test(path)) assert(markdownPaths.has(path), `Unexpected Markdown output: ${path}`);
  }

  const html = new Map();
  for (const path of paths) {
    if (path.endsWith('.html')) html.set(path, await readFile(resolve(root, path), 'utf8'));
  }
  let links = 0;
  for (const [path, source] of html) {
    assert.equal((source.match(/<h1\b/g) || []).length, 1, `Expected one h1: ${path}`);
    assert(!source.includes('\u2014'), `Em dash in shipped copy: ${path}`);
    assert(!/href=["']#["']/.test(source), `Dead link: ${path}`);
    const ids = [...source.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, `Duplicate element IDs: ${path}`);

    for (const image of source.matchAll(/<img\b[^>]*>/gi)) {
      const alt = image[0].match(/\balt=(["'])(.*?)\1/i)?.[2];
      assert(alt?.trim(), `Image missing non-empty alt text: ${path}: ${image[0]}`);
    }

    for (const jsonLd of source.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
      assert.doesNotThrow(() => JSON.parse(jsonLd[1]), `Invalid JSON-LD: ${path}`);
    }

    for (const [, href] of source.matchAll(/\bhref="([^"]+)"/g)) {
      assert(internalHrefHasTrailingSlash(href, `/${path.replace(/index\.html$/, '')}`), `Internal href missing trailing slash in ${path}: ${href}`);
    }

    for (const [, value] of source.matchAll(/\b(?:href|src|action)="([^"]+)"/g)) {
      const target = localTarget(value, `/${path.replace(/index\.html$/, '')}`);
      if (!target) continue;
      const file = outputPath(target.path);
      assert(paths.has(file), `Broken local URL in ${path}: ${value}`);
      if (target.hash && html.has(file)) {
        assert(html.get(file).includes(`id="${target.hash}"`), `Missing fragment in ${path}: ${value}`);
      }
      links++;
    }

    for (const [, href] of source.matchAll(/<link\b[^>]*rel="alternate"[^>]*type="text\/markdown"[^>]*href="([^"]+)"/g)) {
      const target = localTarget(href, `/${path.replace(/index\.html$/, '')}`);
      assert(target && paths.has(outputPath(target.path)), `Broken Markdown alternate in ${path}: ${href}`);
    }
  }

  const forbidden = /(?:\[CONFIRM|CONFIRM:|\bTODO\b|lorem|₹|\$\s?\d|topmate|kit\.com|insight\.min\.js)/i;
  const publicTextFiles = [...paths].filter(path => /\.(?:html|md|txt|xml)$/i.test(path));
  for (const path of publicTextFiles) {
    const content = await readFile(resolve(root, path), 'utf8');
    assert(!forbidden.test(content), `Prohibited copy or v3 integration in ${path}`);
  }

  for (const slug of workSlugs) {
    assert(paths.has(`work/${slug}/index.html`), `Featured case study page missing: ${slug}`);
    assert(paths.has(`work/${slug}.md`), `Featured case study mirror missing: ${slug}`);
  }

  let jsGzip = 0;
  for (const path of paths) {
    if (path.endsWith('.js')) jsGzip += gzipSync(await readFile(resolve(root, path))).length;
    if (path.endsWith('.webp') && path.includes('pranjal-theme')) {
      assert((await stat(resolve(root, path))).size <= 180_000, `Portrait exceeds 180 KB: ${path}`);
    }
  }
  assert(jsGzip <= 200_000, `First-party JS exceeds 200 KB gzip: ${jsGzip}`);
  console.log(`Verified ${html.size} HTML pages, ${links} local URLs, Markdown mirrors, metadata and private-source exclusion; JS ${Math.round(jsGzip / 1000)} KB gzip.`);
  return { pages: html.size, links, jsGzip };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) await verifyBuild();
