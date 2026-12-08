/**
 * Templated plugin pages.
 *
 * Source checks run without a build. The HTML checks read `out/` after `next build`, the same way `site.test.mjs`
 * does: a missing export fails the run instead of skipping.
 */
import { strict as assert } from 'node:assert';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'out');
const CYRILLIC = /[А-Яа-яЁё]/;
const SLUGS = [
  'subagent-codex',
  'subagent-claude-code',
  'cc-safety-net',
  'semgrep',
  'snyk',
  'sonarqube',
  'clerk',
  'auth0',
  'aegis',
  'brooks-lint',
  'archify',
  'answer-me-with-html',
  'dsh-context',
  'dsh-vision-toolkit',
  'modlens',
  'github',
  'gitlab',
  'sourcecraft',
  'sourcegraph',
  'vercel',
  'netlify',
  'railway',
  'render',
  'cloudflare',
  'digitalocean',
  'timeweb-cloud',
  'aws',
  'azure',
  'supabase',
  'firebase',
  'convex',
  'neon',
  'planetscale',
  'prisma',
  'mongodb',
  'clickhouse',
  'upstash',
  'pinecone',
  'sentry',
  'grafana',
  'datadog',
  'pagerduty',
  'langfuse',
  'circleci',
  'n8n',
  'postman',
  'docker',
  'twilio',
  'resend',
  'rea',
  'ocean-pen',
  'next-ai-drawio',
  'dsh-blender',
  'figma',
  'framer',
  'webflow',
  'wix',
  'tilda',
  'wordpress',
  'sanity',
  'contentful',
  'canva',
  'fal',
  'replicate',
  'stability',
  'runway',
  'heygen',
  'elevenlabs',
  'openmotion',
  'huggingface',
  'firecrawl',
];
const FORBIDDEN = ['ocean-plugins', 'один клик', 'one click', 'из каталога', 'from the catalog', '+25', 'встроен в Ocean', 'built into Ocean'];

function fileFor(path) {
  return join(OUT, `${path.replace(/^\//, '').replace(/\/$/, '')}/index.html`);
}

function read(path) {
  const file = fileFor(path);
  assert.ok(existsSync(file), `missing built page ${path}`);
  return readFileSync(file, 'utf8');
}

function bodyText(copy) {
  return copy.blocks.flatMap(block => [block.heading, ...(block.paragraphs ?? []), ...(block.items ?? [])]).join('\n');
}

test('plugin pages are the published slugs and nothing reserved', async () => {
  const { PLUGIN_PAGES } = await import('../src/content/plugin-pages.ts');
  assert.deepEqual(PLUGIN_PAGES.map(plugin => plugin.slug), SLUGS);
  for (const slug of ['browser-control', 'computer-use']) {
    assert.equal(PLUGIN_PAGES.some(plugin => plugin.slug === slug), false, slug);
  }
});

test('card copy, meta descriptions and bodies stay inside the published facts', async () => {
  const { PLUGIN_PAGES } = await import('../src/content/plugin-pages.ts');
  const { PLUGINS } = await import('../src/content/plugins.ts');
  const { PAGES, pageLocales } = await import('../src/i18n/locales.ts');
  for (const plugin of PLUGIN_PAGES) {
    for (const locale of ['ru', 'en']) {
      const description = plugin.copy[locale].metaDescription;
      assert.ok(description.length >= 150 && description.length <= 160, `${plugin.slug} ${locale} meta is ${description.length}`);
      assert.ok(bodyText(plugin.copy[locale]).length >= 400, `${plugin.slug} ${locale} body`);
    }
    assert.equal(CYRILLIC.test(bodyText(plugin.copy.en)), false, `${plugin.slug} english body`);
    assert.equal(CYRILLIC.test(plugin.copy.en.metaDescription), false);
    assert.ok(plugin.sourceUrl.startsWith('https://github.com/Ryltsevmg/Ocean/'), plugin.sourceUrl);
    assert.equal(plugin.sourceUrl.includes('ocean-plugins'), false);
    const card = PLUGINS.find(item => item.id === plugin.slug);
    assert.ok(card, plugin.slug);
    assert.equal(card.guide, plugin.slug);
    assert.equal(card.product, plugin.product);
    const page = PAGES.find(item => item.key === plugin.slug);
    assert.ok(page, plugin.slug);
    assert.deepEqual(pageLocales(plugin.slug), ['ru', 'en']);
    const blob = JSON.stringify(plugin);
    for (const phrase of FORBIDDEN) assert.equal(blob.includes(phrase), false, `${plugin.slug} contains ${phrase}`);
  }
  const source = ['src/content/plugin-pages.ts', 'src/views/plugin-detail.tsx']
    .map(path => readFileSync(join(ROOT, path), 'utf8')).join('\n');
  assert.equal(source.includes('ocean-plugins'), false);
});

test('ru and en plugin pages are built, unknown slugs are not', () => {
  assert.ok(existsSync(OUT), 'run `next build` before `node --test tests/`');
  for (const slug of SLUGS) {
    assert.ok(existsSync(fileFor(`/plugins/${slug}/`)), slug);
    assert.ok(existsSync(fileFor(`/en/plugins/${slug}/`)), `en ${slug}`);
    for (const locale of ['zh', 'ja', 'es', 'fr', 'de', 'pt', 'ko']) {
      assert.equal(existsSync(fileFor(`/${locale}/plugins/${slug}/`)), false, `${locale} ${slug}`);
    }
  }
  assert.equal(existsSync(fileFor('/plugins/not-a-plugin/')), false);
  assert.equal(existsSync(fileFor('/en/plugins/not-a-plugin/')), false);
  assert.equal(existsSync(fileFor('/plugins/super-agent/')), false);
});

test('each plugin page has one h1, canonical, ru/en hreflang and JSON-LD, and no Ocean Pass', () => {
  const xml = readFileSync(join(OUT, 'sitemap.xml'), 'utf8');
  for (const slug of SLUGS) {
    for (const [locale, path] of [['ru', `/plugins/${slug}/`], ['en', `/en/plugins/${slug}/`]]) {
      const html = read(path);
      const url = `https://oceanharness.com${path}`;
      assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${path} h1`);
      assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1], url, `${path} canonical`);
      assert.match(html, new RegExp(`<meta property="og:url" content="${url.replaceAll('/', '\\/')}"`));
      const alternates = new Map([...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/g)].map(([, code, href]) => [code, href]));
      assert.equal(alternates.size, 3, `${path} hreflang count`);
      assert.equal(alternates.get('ru'), `https://oceanharness.com/plugins/${slug}/`);
      assert.equal(alternates.get('en'), `https://oceanharness.com/en/plugins/${slug}/`);
      assert.equal(alternates.get('x-default'), `https://oceanharness.com/plugins/${slug}/`);
      assert.equal(alternates.has('zh-CN'), false);
      const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(([, json]) => JSON.parse(json));
      const crumb = blocks.find(block => block['@type'] === 'BreadcrumbList');
      const app = blocks.find(block => block['@type'] === 'SoftwareApplication');
      assert.ok(crumb, `${path} breadcrumb`);
      assert.equal(crumb.itemListElement.length, 3);
      assert.equal(crumb.itemListElement[2].item, url);
      assert.ok(app, `${path} application`);
      assert.equal(app.url, url);
      assert.equal(app.applicationCategory, 'DeveloperApplication');
      assert.equal(typeof app.sameAs, 'string');
      assert.equal(JSON.stringify(app).includes('aggregateRating'), false);
      assert.equal(JSON.stringify(app).includes('ratingValue'), false);
      // The whole file, including the inlined 404 payload, must not mention Ocean Pass.
      assert.equal(html.includes('oceanpass.ru'), false, `${path} links to oceanpass.ru`);
      assert.equal(html.includes('plugin-pass'), false, `${path} has a Pass block`);
      assert.equal(html.includes('Ocean Pass'), false, `${path} names Ocean Pass`);
      assert.equal(html.includes('pass_click'), false, `${path} has a Pass goal`);
      assert.match(html, new RegExp(`data-ym-goal="download_click"[^>]*data-ym-slug="${slug}"`));
      if (locale === 'ru' && (slug === 'subagent-codex' || slug === 'subagent-claude-code')) {
        const steps = html.indexOf('Официальная запись');
        const after = html.indexOf('Выключение снимает');
        assert.ok(steps !== -1 && after !== -1 && steps < after, `${path} enable steps precede the switch-off note`);
      }
      assert.match(html, /plugin_page_view/);
      assert.match(html, /download_click/);
      const visible = html.replace(/<script[\s\S]*?<\/script>/g, '');
      for (const phrase of FORBIDDEN) assert.equal(visible.includes(phrase), false, `${path} ${phrase}`);
      if (locale === 'en') {
        const text = visible.replace(/<details class="language-picker"[\s\S]*?<\/details>/g, '').replace(/<[^>]*>/g, ' ');
        assert.equal(CYRILLIC.test(text), false, path);
      }
    }
    assert.match(xml, new RegExp(`<loc>https://oceanharness.com/plugins/${slug}/</loc>`));
    assert.match(xml, new RegExp(`<loc>https://oceanharness.com/en/plugins/${slug}/</loc>`));
    assert.equal(xml.includes(`https://oceanharness.com/de/plugins/${slug}/`), false);
  }
});

test('the home page keeps its Ocean Pass link', () => {
  assert.match(read('/'), /https:\/\/oceanpass\.ru/);
  assert.match(read('/en/'), /https:\/\/oceanpass\.ru/);
});

test('catalog cards in other locales open the English plugin page', () => {
  const german = read('/de/plugins/');
  const russian = read('/plugins/');
  for (const slug of SLUGS) {
    assert.match(german, new RegExp(`href="/en/plugins/${slug}/"`));
    assert.equal(german.includes(`href="/plugins/${slug}/"`), false, `german card for ${slug}`);
    assert.equal(german.includes(`href="/de/plugins/${slug}/"`), false);
    assert.match(russian, new RegExp(`href="/plugins/${slug}/"`));
  }
  assert.match(german, /Codex-Subagent/);
  assert.match(german, /Claude Code-Subagent/);
});
