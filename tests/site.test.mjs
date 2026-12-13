import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { featuredProjectHasHero, localTarget, verifyBuild } from '../scripts/verify-build.mjs';

const workSlugs = ['taskflo', 'travelbaba', '2xcrypto', 'bakbak', 'ordercoro'];
const noteSlugs = ['optimising-token-usage', 'which-tasks-to-automate-with-ai', 'why-ai-pilots-fail'];

async function output(path) {
  return readFile(`dist/${path}`, 'utf8');
}

function visibleText(source) {
  return source
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(?:#\d+|#x[\da-f]+|[a-z]+);/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function wordCount(source) {
  return (visibleText(source).match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) ?? []).length;
}

function paragraphWordCount(source) {
  const paragraphs = [...source.matchAll(/<p\b([^>]*)>([\s\S]*?)<\/p>/gi)]
    .filter(([, attributes]) => !/\bclass="[^"]*(?:eyebrow|mono|stat-label|role-chip|fine-print)[^"]*"/i.test(attributes))
    .map(([, , content]) => content)
    .join(' ');
  return wordCount(paragraphs);
}

test('local URL resolver handles relative links, fragments, entities and external providers', () => {
  assert.deepEqual(localTarget('../about/#story', '/work/'), { path: '/about/', hash: 'story' });
  assert.deepEqual(localTarget('/work/taskflo.md?a=1&amp;b=2', '/'), { path: '/work/taskflo.md', hash: '' });
  assert.deepEqual(localTarget('https://ipranjal.com/work/', '/'), { path: '/work/', hash: '' });
  assert.equal(localTarget('https://cal.com/ipranjal/intro', '/'), null);
  assert.equal(localTarget('mailto:hello@ipranjal.com', '/'), null);
});

test('build verifier requires hero frontmatter for featured projects', () => {
  assert.equal(featuredProjectHasHero('---\nfeatured: true\n---\n'), false);
  assert.equal(featuredProjectHasHero('---\nfeatured: true\nhero:\n---\n'), false);
  assert.equal(featuredProjectHasHero('---\nfeatured: true\nhero:\n  alt: Missing image\n---\n'), false);
  assert.equal(featuredProjectHasHero('---\nfeatured: true\nhero:\n  image: image.png\n---\n'), true);
  assert.equal(featuredProjectHasHero('---\nfeatured: true\nhero: { image: image.png }\n---\n'), true);
  assert.equal(featuredProjectHasHero('---\nfeatured: false\n---\n'), true);
});

test('every work project declares a framed hero with the approved alt text', async () => {
  const names = ['taskflo', 'travelbaba', '2xcrypto', 'bakbak', 'ordercoro', 'umotif', 'insurance-ai-workflows', 'insurance-document-extraction', 'corpusvision'];
  for (const name of names) {
    const source = await readFile(`src/content/work/${name}.md`, 'utf8');
    assert.match(source, /hero:\s*\n\s+image: \.\.\/\.\.\/assets\/work\/[^/]+\/hero\.png/);
    assert.match(source, /framed: true/);
    assert.match(source, /alt: .+/);
  }
});

test('production output has required v4 routes, mirrors and valid page structure', async () => {
  const result = await verifyBuild();
  assert(result.pages >= 30);
  assert(result.links > 100);
});

test('core navigation, calls to action and Markdown alternates are present', async () => {
  const pages = [
    'index.html',
    'work/index.html',
    'work-with-me/index.html',
    'about/index.html',
    'notes/index.html',
    'research/index.html',
    'agents/index.html',
    'privacy/index.html',
  ];
  for (const path of pages) {
    const html = await output(path);
    for (const href of ['/work/', '/work-with-me/', '/about/', '/notes/']) {
      assert(html.includes(`href="${href}"`), `Missing navigation link ${href}: ${path}`);
    }
    assert.match(html, /class="[^"]*\bglobal-cta\b/, `Missing global CTA: ${path}`);
  }
  for (const path of [
    'index.html', 'work/index.html', 'work-with-me/index.html', 'about/index.html',
    'research/index.html', 'agents/index.html',
    ...workSlugs.map(slug => `work/${slug}/index.html`),
    ...noteSlugs.map(slug => `notes/${slug}/index.html`),
  ]) assert((await output(path)).includes('type="text/markdown"'), `Missing Markdown alternate: ${path}`);
  assert((await output('index.html')).includes('Book a free intro call'));
  assert((await output('call/index.html')).includes('https://cal.com/ipranjal/intro'));
});

test('home, case studies, Work with me and About stay within copy budgets', async () => {
  let home = await output('index.html');
  home = home.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
  home = home
    .replace(/<article\b[^>]*class="[^"]*work-card[^"]*"[^>]*>[\s\S]*?<\/article>/g, ' ')
    .replace(/<section\b[^>]*class="[^"]*global-cta[^"]*"[\s\S]*?<\/section>/g, ' ');
  assert(paragraphWordCount(home) <= 150, `Home prose exceeds 150 words: ${paragraphWordCount(home)}`);

  for (const slug of workSlugs) {
    const html = await output(`work/${slug}/index.html`);
    const article = html.match(/<article class="wrap section-frame case-study">([\s\S]*?)<\/article>/)?.[1] ?? '';
    assert(article, `Missing case study article: ${slug}`);
    assert(wordCount(article) <= 180, `${slug} copy exceeds 180 words: ${wordCount(article)}`);
  }

  let workWithMe = await output('work-with-me/index.html');
  workWithMe = workWithMe.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
  workWithMe = workWithMe.replace(/<section\b[^>]*class="[^"]*global-cta[^"]*"[\s\S]*?<\/section>/g, ' ');
  assert(paragraphWordCount(workWithMe) <= 250, `Work with me prose exceeds 250 words: ${paragraphWordCount(workWithMe)}`);

  const about = await output('about/index.html');
  const intro = about.match(/<section class="about-intro"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
  const paragraphs = [...intro.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(match => match[1]).join(' ');
  assert(wordCount(paragraphs) <= 120, `About intro exceeds 120 words: ${wordCount(paragraphs)}`);
});

test('sitemap, robots, LLM files and RSS describe current public routes', async () => {
  const sitemap = await output('sitemap.xml');
  const liveRoutes = [
    '/', '/work/', ...workSlugs.map(slug => `/work/${slug}/`),
    '/work-with-me/', '/about/', '/notes/',
    ...noteSlugs.map(slug => `/notes/${slug}/`),
    '/research/', '/agents/', '/privacy/',
  ];
  for (const route of liveRoutes) {
    assert(sitemap.includes(`<loc>https://ipranjal.com${route}</loc>`), `Missing sitemap route: ${route}`);
  }
  assert(!sitemap.includes('/404.html'));
  for (const route of ['/call/', '/business/', '/guide/', '/kit/', '/writing/']) {
    assert(!sitemap.includes(`<loc>https://ipranjal.com${route}</loc>`), `Redirect in sitemap: ${route}`);
  }
  const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(match => match[1]);
  assert(entries.length >= liveRoutes.length);
  for (const entry of entries) assert.match(entry, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);

  const robots = await output('robots.txt');
  for (const agent of ['*', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended']) {
    assert(robots.includes(`User-agent: ${agent}`), `Missing robots group: ${agent}`);
  }
  assert(robots.includes('Content-Signal: search=yes, ai-input=yes, ai-train=yes'));
  assert(robots.includes('Sitemap: https://ipranjal.com/sitemap.xml'));

  const llms = await output('llms.txt');
  for (const heading of ['# Pranjal Pandey', '## About', '## Work', '## Work with me', '## Contact & booking']) {
    assert(llms.includes(heading), `Missing llms section: ${heading}`);
  }
  for (const path of ['/index.md', '/work.md', '/work-with-me.md', '/about.md', '/research.md']) {
    assert(llms.includes(path), `Missing llms mirror link: ${path}`);
  }
  const full = await output('llms-full.txt');
  assert(full.includes('# Pranjal Pandey'));
  assert(full.includes('# Work'));
  assert(full.includes('# For AI agents'));

  const rss = await output('rss.xml');
  assert(rss.startsWith('<?xml version="1.0"'));
  for (const slug of noteSlugs) assert(rss.includes(`https://ipranjal.com/notes/${slug}/`));
});

test('generated Markdown mirrors match the alternate-link contract', async () => {
  const mirrors = [
    'index.md', 'work.md', 'work-with-me.md', 'about.md', 'agents.md', 'research.md',
    ...workSlugs.map(slug => `work/${slug}.md`),
    ...noteSlugs.map(slug => `notes/${slug}.md`),
  ];
  for (const path of mirrors) {
    const content = await output(path);
    assert(!content.startsWith('<!doctype html>'), `Mirror is HTML: ${path}`);
    assert(content.trim().length > 20, `Empty Markdown mirror: ${path}`);
  }
  for (const slug of workSlugs) {
    const html = await output(`work/${slug}/index.html`);
    assert(html.includes(`href="/work/${slug}.md"`));
  }
  for (const slug of noteSlugs) {
    const html = await output(`notes/${slug}/index.html`);
    assert(html.includes(`href="/notes/${slug}.md"`));
  }
});

test('public HTML and Markdown contain no prices, confirmation markers or retired integrations', async () => {
  const prohibited = /(?:\[CONFIRM|CONFIRM:|\bTODO\b|lorem|₹|\$\s?\d|topmate|kit\.com|insight\.min\.js)/i;
  const files = [
    'index.html', 'work.md', 'about.md', 'agents.md', 'llms.txt', 'llms-full.txt',
    ...workSlugs.map(slug => `work/${slug}.md`),
    ...noteSlugs.map(slug => `notes/${slug}.md`),
  ];
  for (const path of files) assert(!prohibited.test(await output(path)), `Prohibited content: ${path}`);
});
