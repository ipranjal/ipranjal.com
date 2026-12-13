import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const source = await readFile('src/components/Analytics.astro', 'utf8');
const script = source.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1];

function runTracking({ pathname = '/', search = '', hostname = 'ipranjal.com', preference = null, storageError = false } = {}) {
  const scripts = [];
  const warnings = [];
  const handlers = {};
  class Element {
    constructor(link) { this.link = link; }
    closest() { return this.link; }
  }
  const location = {
    hostname,
    origin: `https://${hostname}`,
    pathname,
    search,
    href: `https://${hostname}${pathname}${search}`,
  };
  const window = {};
  runInNewContext(script, {
    window,
    location,
    localStorage: { getItem() { if (storageError) throw new Error('Storage unavailable'); return preference; } },
    document: {
      referrer: 'https://example.com/article/?email=private@example.com',
      createElement: () => ({}),
      head: { append: element => scripts.push(element) },
      addEventListener: (name, callback) => { handlers[name] = callback; },
    },
    console: { warn: message => warnings.push(message) },
    URL,
    URLSearchParams,
    Element,
  });
  return {
    window,
    scripts,
    warnings,
    handlers,
    click: href => handlers.click?.({ target: new Element({ href, dataset: {}, closest: () => null }) }),
    clickData: (href, dataset) => handlers.click?.({ target: new Element({ href, dataset }) }),
  };
}

const events = window => window.dataLayer.filter(args => args[0] === 'event');

test('GA4 loads only on the live domain and strips query strings from page metadata', () => {
  const result = runTracking();
  assert.equal(result.scripts.length, 1);
  assert.equal(result.scripts[0].src, 'https://www.googletagmanager.com/gtag/js?id=G-TYBVMJLK06');
  assert.equal(result.scripts[0].async, true);
  const config = result.window.dataLayer.find(args => args[0] === 'config')[2];
  assert.equal(config.page_location, 'https://ipranjal.com/');
  assert.equal(config.page_referrer, 'https://example.com/article/');
  assert(!JSON.stringify(config).includes('private@example.com'));
  assert.equal(runTracking({ hostname: '127.0.0.1' }).scripts.length, 0);
  assert.equal(runTracking({ hostname: 'www.ipranjal.com' }).scripts.length, 1);

  const campaign = runTracking({ search: '?utm_source=linkedin&utm_medium=paid&utm_campaign=launch&email=private@example.com' })
    .window.dataLayer.find(args => args[0] === 'config')[2];
  assert.equal(campaign.campaign_source, 'linkedin');
  assert.equal(campaign.campaign_medium, 'paid');
  assert.equal(campaign.campaign_name, 'launch');
  assert(!JSON.stringify(campaign).includes('private@example.com'));
});

test('saved opt-out and inaccessible storage prevent all tracking', () => {
  assert.equal(runTracking({ preference: 'disabled' }).scripts.length, 0);
  const result = runTracking({ storageError: true });
  assert.equal(result.scripts.length, 0);
  assert.equal(result.warnings.length, 1);
  assert.equal(Object.keys(result.handlers).length, 0);
});

test('only the four requested GA4 events are emitted with required parameters', () => {
  const result = runTracking({ pathname: '/work/taskflo/' });
  result.click('https://ipranjal.com/call/');
  result.click('https://cal.com/ipranjal/intro');
  result.click('mailto:hello@ipranjal.com?subject=Research');
  result.click('https://taskflo.ai/');

  const allEvents = events(result.window);
  assert.deepEqual(Array.from(allEvents, args => args[1]), [
    'case_study_view',
    'call_click',
    'call_click',
    'email_click',
    'taskflo_click',
  ]);
  assert.equal(allEvents[0][2].project, 'taskflo');
  assert.equal(allEvents[1][2].location, '/work/taskflo/');
  assert.equal(allEvents[2][2].location, '/work/taskflo/');
  assert.equal(allEvents[3][2].location, '/work/taskflo/');
  assert.equal(allEvents[4][2].action, 'visit');
  assert.equal(allEvents[4][2].location, '/work/taskflo/');
});

test('case-study event excludes collection index and supports explicit Taskflo actions', () => {
  const index = runTracking({ pathname: '/work/' });
  assert.equal(events(index.window).length, 0);

  const detail = runTracking({ pathname: '/work/travelbaba/' });
  detail.clickData('https://example.com/workflow', {
    taskflo: 'workflow',
    taskfloLocation: 'case-study',
  });
  const allEvents = events(detail.window);
  assert.equal(allEvents[0][1], 'case_study_view');
  assert.equal(allEvents[0][2].project, 'travelbaba');
  assert.equal(allEvents[1][1], 'taskflo_click');
  assert.equal(allEvents[1][2].action, 'workflow');
  assert.equal(allEvents[1][2].location, 'case-study');
});
