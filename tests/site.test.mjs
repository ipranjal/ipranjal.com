import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { featuredProjectHasHero, internalHrefHasTrailingSlash, localTarget, verifyBuild } from '../scripts/verify-build.mjs';

const workSlugs = [
  'taskflo', 'travelbaba', '2xcrypto', 'bakbak', 'ordercoro',
  'clinical-study-portal', 'insurance-ai-workflows', 'insurance-document-extraction', 'corpusvision',
  'metro-home', 'on-wheels', 'scrawler',
];
const noteSlugs = ['optimising-token-usage', 'which-tasks-to-automate-with-ai', 'why-ai-pilots-fail'];
const draftNoteSlugs = [
  'document-intelligence-on-azure',
  'running-ai-agents-inside-your-own-aws-account',
  'the-same-agent-on-azure',
  'agentic-workflows-that-pass-security-review',
];

async function output(path) {
  return readFile(`dist/${path}`, 'utf8');
}

test('build excludes removed legacy assets and Syne 800', async () => {
  await assert.rejects(access('dist/motion.js'));
  const files = await readdir('dist', { recursive: true });
  const removed = [
    'motion.js', 'home.ts', 'reveal.ts', 'DeviceFrame.astro', 'Illustration.astro',
    'Method.astro', 'TaskfloShowcase.astro', 'inline-svg.ts',
    'choose-business.svg', 'cta-flow.svg', 'hero.svg', 'research.svg', 'taskflo.svg',
    'method-build.svg', 'method-decide.svg',
    'method-diagnose.svg', 'problem-habit.svg', 'problem-ideas.svg',
    'problem-permissions.svg', 'taskflo-flow.svg',
  ];
  assert(!files.some(file => /syne-latin-800/i.test(file)));
  assert(!files.some(file => removed.some(name => file.endsWith(name))));
  for (const file of files.filter(file => /\.(?:html|css|js)$/.test(file))) {
    const source = await output(file);
    for (const name of removed) assert(!source.includes(name), `${file} references removed ${name}`);
    assert(!/syne-latin-800/i.test(source), `${file} references Syne 800`);
  }
});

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

test('internal page hrefs require trailing slashes while files and external URLs do not', () => {
  assert.equal(internalHrefHasTrailingSlash('/work', '/'), false);
  assert.equal(internalHrefHasTrailingSlash('/work/taskflo?ref=home', '/'), false);
  assert.equal(internalHrefHasTrailingSlash('/work/taskflo/#details', '/'), true);
  assert.equal(internalHrefHasTrailingSlash('/work.md', '/'), true);
  assert.equal(internalHrefHasTrailingSlash('https://example.com/work', '/'), true);
});

test('build verifier requires hero frontmatter for featured projects', () => {
  assert.equal(featuredProjectHasHero('---\nfeatured: true\n---\n'), false);
  assert.equal(featuredProjectHasHero('---\nfeatured: true\nhero:\n---\n'), false);
  assert.equal(featuredProjectHasHero('---\nfeatured: true\nhero:\n  alt: Missing image\n---\n'), false);
  assert.equal(featuredProjectHasHero('---\nfeatured: true\nhero:\n  image: image.png\n---\n'), true);
  assert.equal(featuredProjectHasHero('---\nfeatured: true\nhero: { image: image.png }\n---\n'), true);
  assert.equal(featuredProjectHasHero('---\nfeatured: false\n---\n'), true);
});

test('new projects appear in order without unconfirmed roles or years', async () => {
  const index = await output('work/index.html');
  const expected = [
    'Taskflo AI', 'Corpusvision Technologies', 'Insurance document AI',
    'Insurance AI workflows', 'TravelBaba', '2xCrypto',
    'BakBak', 'CORO (Ordercoro)', 'Metro Home', 'On Wheels',
    'Clinical study portal', 'Scrawler',
  ];
  const cards = [...index.matchAll(/<article\b[^>]*data-work-card[\s\S]*?<\/article>/g)].map(([card]) => visibleText(card));
  assert.equal(cards.length, expected.length);
  expected.forEach((title, index) => assert(cards[index].includes(title), `Unexpected project at ${index + 1}`));
  for (const slug of ['metro-home', 'on-wheels']) {
    const markdown = await output(`work/${slug}.md`);
    assert(!markdown.includes('**Role:**'));
    assert(!markdown.includes('**Years:**'));
    assert.match(markdown, /https:\/\/www\.youtube\.com\/shorts\//);
  }
});

test('every work project declares a maker shot with the approved alt text', async () => {
  const guide = await readFile('docs/v5/IMAGES.md', 'utf8');
  const approvedAlts = new Map([...guide.matchAll(/^\| `([^`]+)` \| [^|]+ \| [^|]+ \| (.+) \|$/gm)]
    .map(([, slug, alt]) => [slug, alt]));
  const names = [
    'taskflo', 'travelbaba', '2xcrypto', 'bakbak', 'ordercoro',
    'clinical-study-portal', 'insurance-ai-workflows', 'insurance-document-extraction', 'corpusvision',
    'metro-home', 'on-wheels', 'scrawler',
  ];
  for (const name of names) {
    const source = await readFile(`src/content/work/${name}.md`, 'utf8');
    assert.match(source, /hero:\s*\n\s+image: \.\.\/\.\.\/assets\/work\/[^/]+\/cover\.png/);
    assert.doesNotMatch(source, /^\s+(?:framed|device):/m);
    const heroBlock = source.match(/^hero:\s*\n((?:\s+.*\n)*)/m)?.[1] ?? '';
    const imageSlug = heroBlock.match(/image: \.\.\/\.\.\/assets\/work\/([^/]+)\/cover\.png/)?.[1];
    const alt = heroBlock.match(/^\s+alt: "(.*)"$/m)?.[1]?.replace(/\\"/g, '"');
    assert(imageSlug && approvedAlts.has(imageSlug), `Missing approved alt text in IMAGES.md: ${name}`);
    assert.equal(alt, approvedAlts.get(imageSlug), `Hero alt differs from IMAGES.md: ${name}`);
  }
});

test('all case studies have complete sections and captions, while new notes stay review-only', async () => {
  const workIndex = await output('work/index.html');
  assert.equal((workIndex.match(/work-card-feature/g) ?? []).length, 1);
  assert.equal((workIndex.match(/work-card-compact/g) ?? []).length, workSlugs.length - 1);

  const home = await output('index.html');
  assert.equal((home.match(/data-writing-card/g) ?? []).length, 3);
  const homeCards = [...home.matchAll(/<article\b[^>]*data-work-card[\s\S]*?<\/article>/g)].map(([card]) => card);
  assert.equal(homeCards.length, 7);
  for (const [index, card] of homeCards.entries()) {
    assert.equal(card.includes('fetchpriority="high"'), index === 0, `Unexpected priority image on home card ${index + 1}`);
    assert.equal(card.includes('loading="eager"'), index === 0, `Unexpected eager image on home card ${index + 1}`);
  }

  for (const slug of workSlugs) {
    const html = await output(`work/${slug}/index.html`);
    const markers = ['overview-title', 'work-done-title', 'next-project-title'];
    if (!['metro-home', 'on-wheels', 'scrawler'].includes(slug)) markers.push('features-title', 'architecture-title');
    for (const marker of markers) {
      assert(html.includes(`id="${marker}"`), `Missing ${marker} in ${slug}`);
    }
    if (!['metro-home', 'on-wheels', 'scrawler'].includes(slug)) {
      assert.match(html, /<figcaption class="architecture-caption">[^<]+<\/figcaption>/, `Missing diagram caption in ${slug}`);
    }
  }
  assert(!(await output('work/2xcrypto/index.html')).includes('https://2xcrypto.com'));

  const archive = await output('notes/index.html');
  const sitemap = await output('sitemap.xml');
  const llms = await output('llms.txt');
  for (const slug of [...noteSlugs, ...draftNoteSlugs]) {
    const source = await readFile(`src/content/writing/${slug}.md`, 'utf8');
    assert.match(source, /^topics:\s*\[/m, `Missing topics: ${slug}`);
    assert.match(source, /^cloud:\s*(?:aws|azure|both|none)$/m, `Missing cloud: ${slug}`);
    assert.match(source, /^problem:\s*.+$/m, `Missing problem: ${slug}`);
    assert.match(source, /^diagram:\s*$/m, `Missing diagram: ${slug}`);
    assert.match(source, /^cover:\s*$/m, `Missing banner: ${slug}`);
  }
  for (const slug of draftNoteSlugs) {
    const source = await readFile(`src/content/writing/${slug}.md`, 'utf8');
    const body = source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
    assert.match(source, /^draft:\s*true$/m, `Draft is not review-only: ${slug}`);
    assert(!source.includes('\u2014'), `Em dash in draft note: ${slug}`);
    assert(wordCount(body) >= 800 && wordCount(body) <= 1400, `${slug} has ${wordCount(body)} words`);
    assert(!archive.includes(slug), `Draft note listed in archive: ${slug}`);
    assert(!sitemap.includes(`/notes/${slug}/`), `Draft note in sitemap: ${slug}`);
    assert(!llms.includes(`/notes/${slug}.md`), `Draft note in agent index: ${slug}`);
    await assert.rejects(output(`notes/${slug}/index.html`), `Draft note was built: ${slug}`);
  }
});

test('LinkedIn drafts cover every note with a diagram and alternating cloud focus', async () => {
  const postSlugs = [
    'document-intelligence-on-azure',
    'running-ai-agents-inside-your-own-aws-account',
    'the-same-agent-on-azure',
    'agentic-workflows-that-pass-security-review',
    'which-tasks-to-automate-with-ai',
    'why-ai-pilots-fail',
    'optimising-token-usage',
  ];
  const readme = await readFile('docs/v4/posts/README.md', 'utf8');
  const cloudSequence = [...readme.matchAll(/^\| \d+ \| (Azure|AWS) \|/gm)].map(([, cloud]) => cloud);
  assert.deepEqual(cloudSequence, ['Azure', 'AWS', 'Azure', 'AWS', 'Azure', 'AWS', 'Azure']);

  for (const slug of postSlugs) {
    const post = await readFile(`docs/v4/posts/${slug}.md`, 'utf8');
    const copyBeforeImage = post.split('![', 1)[0];
    const copyLines = copyBeforeImage.split(/\r?\n/).filter(line => line.trim() && !line.startsWith('#'));
    const imagePath = post.match(/!\[[^\]]+\]\(([^)]+)\)/)?.[1];
    assert(copyLines.length >= 6 && copyLines.length <= 9, `Unexpected post length: ${slug}`);
    assert(imagePath, `Missing diagram image: ${slug}`);
    await readFile(`docs/v4/posts/${imagePath}`, 'utf8');
    assert(post.includes(`https://ipranjal.com/notes/${slug}/?utm_source=linkedin`), `Missing note link: ${slug}`);
    assert(!post.includes('\u2014'), `Em dash in post: ${slug}`);
    assert((post.match(/#/g) ?? []).length <= 3, `Too many hashtags: ${slug}`);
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
    if (path === 'work-with-me/index.html') {
      assert.match(html, /<section\b[^>]*class="[^"]*\bbooking-section\b[^"]*"[\s\S]*?<form\b[^>]*action="https:\/\/cal\.com\/ipranjal\/intro"/, `Missing booking form: ${path}`);
    } else {
      assert.match(html, /class="[^"]*\bglobal-cta\b/, `Missing global CTA: ${path}`);
    }
  }
  for (const path of [
    'index.html', 'work/index.html', 'work-with-me/index.html', 'about/index.html',
    'research/index.html', 'agents/index.html',
    ...workSlugs.map(slug => `work/${slug}/index.html`),
    ...noteSlugs.map(slug => `notes/${slug}/index.html`),
  ]) assert((await output(path)).includes('type="text/markdown"'), `Missing Markdown alternate: ${path}`);
  assert((await output('index.html')).includes('Connect with me'));
  assert((await output('call/index.html')).includes('0;url=/connect/'));
  assert((await output('connect/index.html')).includes('https://cal.com/ipranjal/intro'));
});

test('contact labels and destinations are consistent across generated pages', async () => {
  const files = await readdir('dist', { recursive: true });
  for (const file of files.filter(file => file.endsWith('.html'))) {
    const html = await output(file);
    assert(!/book a free intro call/i.test(html), `Old contact label in ${file}`);
    for (const [, href] of html.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>\s*Connect with me\b/gi)) {
      assert(['/connect/', '#connect'].includes(href), `${file} links Connect with me to ${href}`);
    }
  }
});

test('home, case studies, Work with me and About stay within copy budgets', async () => {
  let home = await output('index.html');
  home = home.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
  home = home
    .replace(/<article\b[^>]*class="[^"]*(?:work-card|company-card)[^"]*"[^>]*>[\s\S]*?<\/article>/g, ' ')
    .replace(/<a\b[^>]*class="[^"]*signal-door(?:\s|")[^>]*>[\s\S]*?<\/a>/g, ' ')
    .replace(/<section\b[^>]*class="[^"]*global-cta[^"]*"[\s\S]*?<\/section>/g, ' ');
  assert(paragraphWordCount(home) <= 150, `Home prose exceeds 150 words: ${paragraphWordCount(home)}`);

  for (const slug of workSlugs) {
    const html = await output(`work/${slug}/index.html`);
    const article = html.match(/<article class="wrap section-frame case-study">([\s\S]*?)<\/article>/)?.[1] ?? '';
    assert(article, `Missing case study article: ${slug}`);
    assert(wordCount(article) <= 520, `${slug} copy exceeds 520 words: ${wordCount(article)}`);
  }

  let workWithMe = await output('work-with-me/index.html');
  workWithMe = workWithMe.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
  workWithMe = workWithMe.replace(/<section\b[^>]*class="[^"]*global-cta[^"]*"[\s\S]*?<\/section>/g, ' ');
  assert(paragraphWordCount(workWithMe) <= 400, `Work with me prose exceeds 400 words: ${paragraphWordCount(workWithMe)}`);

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
  for (const slug of workSlugs) assert(llms.includes(`/work/${slug}.md`), `Missing work in llms: ${slug}`);
  for (const slug of noteSlugs) assert(llms.includes(`/notes/${slug}.md`), `Missing public note in llms: ${slug}`);
  for (const slug of draftNoteSlugs) assert(!llms.includes(`/notes/${slug}.md`), `Draft note in llms: ${slug}`);
  const full = await output('llms-full.txt');
  assert(full.includes('# Pranjal Pandey'));
  assert(full.includes('# Work'));
  assert(full.includes('# For AI agents'));
  for (const slug of workSlugs) assert(full.includes(`/work/${slug}.md`), `Missing work in llms-full: ${slug}`);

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
