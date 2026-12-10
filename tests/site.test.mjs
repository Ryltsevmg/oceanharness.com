/**
 * Checks over the built export.
 *
 * Runs against `out/` after `next build`: the published contract is what a crawler and a browser receive, so the
 * assertions read the emitted HTML rather than the source. A missing `out/` fails the run instead of skipping.
 */
import { strict as assert } from 'node:assert';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { HTML_LANG, LOCALES, PAGES, localizedPath, localizedUrl, pageLocales } from '../src/i18n/locales.ts';


const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'out');

function fileFor(path) {
  return join(OUT, path === '/' ? 'index.html' : `${path.replace(/^\//, '').replace(/\/$/, '')}/index.html`);
}

function read(path) {
  const file = fileFor(path);
  assert.ok(existsSync(file), `missing built page ${path} (${file})`);
  return readFileSync(file, 'utf8');
}

function attribute(html, pattern) {
  return html.match(pattern)?.[1] ?? null;
}

function languageMenu(html) {
  return html.slice(html.indexOf('<details class="language-picker"'), html.indexOf('</details>'));
}

test('every page is built for every locale plus the legacy English policy', () => {
  assert.ok(existsSync(OUT), 'run `next build` before `node --test tests/`');
  for (const page of PAGES) {
    for (const locale of pageLocales(page.key)) assert.ok(existsSync(fileFor(localizedPath(page.key, locale))), `${page.key} ${locale}`);
  }
  assert.ok(existsSync(fileFor('/plugins/browser-control/privacy/')), 'legacy English policy address');
  assert.equal(existsSync(join(OUT, 'CNAME')), true, 'CNAME for the custom domain');
  assert.equal(existsSync(join(OUT, 'robots.txt')), true, 'robots.txt');
  assert.equal(existsSync(join(OUT, 'sitemap.xml')), true, 'sitemap.xml');
});

test('each page declares its own language, canonical and description', () => {
  for (const page of PAGES) {
    for (const locale of pageLocales(page.key)) {
      const path = localizedPath(page.key, locale);
      const html = read(path);
      assert.equal(attribute(html, /<html lang="([^"]+)"/), HTML_LANG[locale], `lang of ${path}`);
      assert.equal(attribute(html, /<link rel="canonical" href="([^"]+)"/), `https://oceanharness.com${path}`, `canonical of ${path}`);
      assert.match(html, /<meta name="description" content="[^"]+"/, `description of ${path}`);
      assert.match(html, /<meta name="theme-color" content="#0b111c"/, `theme color of ${path}`);
      assert.match(html, /<meta property="og:image" content="https:\/\/oceanharness\.com\/assets\/ocean-social\.jpg"/, `og image of ${path}`);
      assert.match(html, /<meta name="twitter:card" content="summary_large_image"/, `twitter card of ${path}`);
    }
  }
});

test('the legacy policy address serves English and canonicalizes to the English route', () => {
  const html = read('/plugins/browser-control/privacy/');
  assert.equal(attribute(html, /<html lang="([^"]+)"/), 'en');
  assert.equal(attribute(html, /<link rel="canonical" href="([^"]+)"/), 'https://oceanharness.com/en/plugins/browser-control/privacy/');
});

test('alternates cover the published locales and point at distinct addresses', () => {
  for (const page of PAGES) {
    const html = read(localizedPath(page.key, 'ru'));
    const alternates = [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/g)];
    const map = new Map(alternates.map(([, code, url]) => [code, url]));
    const locales = pageLocales(page.key);
    for (const locale of locales) {
      assert.equal(map.get(HTML_LANG[locale]), localizedUrl(page.key, locale), `${page.key} ${locale} alternate`);
    }
    assert.equal(map.get('x-default'), localizedUrl(page.key, 'ru'), `${page.key} x-default`);
    // `x-default` repeats the Russian address, so the URL count is one less than the link count.
    assert.equal(map.size, locales.length + 1, `${page.key} alternate count`);
    assert.equal(new Set(map.values()).size, locales.length, `${page.key} alternate URLs are unique`);
  }
});

test('translated pages carry no Russian text outside the language menu', () => {
  for (const page of PAGES) {
    for (const locale of pageLocales(page.key).filter(code => code !== 'ru')) {
      const path = localizedPath(page.key, locale);
      const html = read(path);
      const stripped = html.replace(/<details class="language-picker"[\s\S]*?<\/details>/g, '').replace(/<script[\s\S]*?<\/script>/g, '');
      const body = stripped.slice(stripped.indexOf('<body'));
      const text = body.replace(/<[^>]*>/g, ' ');
      const hits = text.match(/[А-Яа-яЁё][^<]{0,60}/g) ?? [];
      assert.deepEqual(hits, [], `untranslated copy in ${path}: ${hits.slice(0, 3).join(' | ')}`);
    }
  }
});

test('the language menu offers every published locale of the current page', () => {
  for (const page of PAGES) {
    for (const locale of pageLocales(page.key)) {
      const path = localizedPath(page.key, locale);
      const menu = languageMenu(read(path));
      const locales = pageLocales(page.key);
      const links = [...menu.matchAll(/<a href="([^"]+)" lang="([^"]+)" hrefLang="([^"]+)"( aria-current="page")?>/g)];
      assert.equal(links.length, locales.length, `menu links on ${path}`);
      assert.deepEqual(links.map(([, , code]) => code), locales.map(code => HTML_LANG[code]), `menu order on ${path}`);
      const targets = links.map(([, href]) => href);
      assert.deepEqual(targets, locales.map(code => localizedPath(page.key, code)), `menu targets on ${path}`);
      assert.equal(links.filter(([, , , , current]) => current).length, 1, `one current entry on ${path}`);
      assert.equal(links.findIndex(([, , , , current]) => current), locales.indexOf(locale), `current is the page locale on ${path}`);
    }
  }
});

test('every internal link and asset resolves to a built file', () => {
  const files = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else files.push(path);
    }
  };
  walk(OUT);
  const onDisk = new Set(files.map(path => '/' + path.slice(OUT.length + 1).split('\\').join('/')));
  for (const page of PAGES) {
    for (const locale of pageLocales(page.key)) {
      const path = localizedPath(page.key, locale);
      for (const html of [read(path)]) {
        for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"]*?)"/g)) {
          const target = href.split('#')[0];
          if (!target) continue;
          const candidates = [target, `${target}index.html`, `${target.replace(/\/$/, '')}/index.html`];
          assert.ok(candidates.some(candidate => onDisk.has(candidate)), `${path} links to missing ${target}`);
        }
      }
    }
  }
});

test('the sitemap lists every published address once', () => {
  const xml = readFileSync(join(OUT, 'sitemap.xml'), 'utf8');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url.replace('https://oceanharness.com', ''));
  const expected = [];
  for (const page of PAGES) {
    for (const locale of pageLocales(page.key)) expected.push(localizedPath(page.key, locale));
    if (page.privacyLegacy) expected.push(page.path);
  }
  assert.deepEqual(new Set(urls).size, urls.length, 'sitemap has duplicates');
  assert.deepEqual(urls.slice().sort(), expected.slice().sort(), 'sitemap coverage');
});

test('Yandex Metrika is emitted only for Russian and English, and only when the build embedded a counter', () => {
  const files = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else files.push(path);
    }
  };
  walk(OUT);
  const hits = [];
  for (const file of files) {
    if (!file.endsWith('.html') && !file.endsWith('.js')) continue;
    const text = readFileSync(file, 'utf8');
    if (text.includes('mc.yandex.ru')) hits.push(file.slice(OUT.length));
  }
  const counted = hits.length > 0;
  for (const locale of LOCALES) {
    const path = localizedPath('home', locale);
    const html = read(path);
    const expectCounter = counted && (locale === 'ru' || locale === 'en');
    assert.equal(html.includes('mc.yandex.ru'), expectCounter, `${path} counter`);
    if (expectCounter) {
      assert.match(html, /yandex-metrika/);
      assert.match(html, /https:\/\/mc\.yandex\.ru\/metrika\/tag\.js\?id=\d+/);
      assert.match(html, /https:\/\/mc\.yandex\.ru\/watch\/\d+/);
      assert.match(html, /clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:false/);
      assert.equal(html.includes('webvisor:true'), false);
      assert.match(html, /data-ym-goal/);
      assert.match(html, /!cfg\.id\|\|typeof window\.ym!=='function'/);
    }
  }
  if (!counted) {
    const blob = files.filter(file => file.endsWith('.html') || file.endsWith('.js')).map(file => readFileSync(file, 'utf8')).join('\n');
    assert.equal(blob.includes('mc.yandex.ru'), false);
  } else {
    assert.ok(hits.some(file => file === '/index.html' || file.endsWith('/index.html')), 'the counter is in a built page');
    const dePlugin = join(OUT, 'de/plugins/subagent-codex/index.html');
    assert.equal(existsSync(dePlugin), false);
  }
});

test('privacy pages name the host Railway, and only counted locales name Yandex Metrika', () => {
  const denied = 'встроенных сторонних счётчиков';
  for (const locale of LOCALES) {
    const html = read(localizedPath('privacy', locale));
    assert.equal(html.includes('GitHub Pages'), false, `${locale} still names GitHub Pages`);
    assert.match(html, /https:\/\/railway\.com\/legal\/privacy/, `${locale} links to the Railway privacy policy`);
    assert.equal(html.includes('docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement'), false, `${locale} still points the host paragraph at GitHub`);
  }
  const ru = read('/privacy/');
  const en = read('/en/privacy/');
  const de = read('/de/privacy/');
  assert.equal(ru.includes(denied), false);
  assert.match(ru, /Яндекс Метрика/);
  assert.match(ru, /https:\/\/yandex\.ru\/legal\/confidential\//);
  assert.match(ru, /На тех же страницах подключается Google Analytics\. На остальных языках он не подключается\./);
  assert.match(ru, /Обновлено 10 декабря 2026\./);
  assert.equal(en.includes('embedded third-party analytics'), false);
  assert.match(en, /Yandex Metrica/);
  assert.match(en, /https:\/\/yandex\.com\/legal\/confidential\//);
  assert.match(en, /Google Analytics is added on the same pages\. It is not added on the other languages\./);
  assert.match(en, /Updated December 10, 2026\./);
  assert.match(de, /keine Registrierungsformulare, Werbetracker oder eingebetteten Analysedienste/);
  assert.equal(de.includes('Yandex Metrica'), false);
  assert.equal(de.includes('Яндекс Метрика'), false);
  assert.equal(de.includes('Google Analytics'), false);
});

test('Google Analytics is on the Russian and English pages once, and absent elsewhere', () => {
  const id = 'G-W36WG5MHW2';
  const without = new Set(['zh', 'ja', 'es', 'fr', 'de', 'pt', 'ko']);
  const files = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name.endsWith('.html')) files.push(path);
    }
  };
  walk(OUT);
  assert.ok(files.length > 0, 'the export has HTML pages');
  for (const file of files) {
    const rel = file.slice(OUT.length);
    const top = rel.replace(/^\//, '').split('/')[0];
    // The not-found document renders its own `<html>` and is not `DocumentShell`, so it has no tag.
    // Next writes it three times: `/404.html` (what Caddy serves), `/404/index.html` and `/_not-found/index.html`.
    const notFound = rel === '/404.html' || rel.startsWith('/404/') || rel.startsWith('/_not-found/');
    const expectTag = !notFound && !without.has(top);
    const html = readFileSync(file, 'utf8');
    const count = html.split(id).length - 1;
    assert.equal(count, expectTag ? 1 : 0, `${rel} measurement id count`);
    if (expectTag) {
      assert.equal(html.split('google-analytics').length - 1, 1, `${rel} tag`);
      assert.match(html, /window\.gtag=window\.gtag\|\|function\(\)\{window\.dataLayer\.push\(arguments\);\}/);
      assert.match(html, /window\.gtag\('js',new Date\(\)\);window\.gtag\('config',id\)/);
      assert.match(html, /https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=/);
    } else {
      assert.equal(html.includes('googletagmanager.com'), false, rel);
      assert.equal(html.includes('google-analytics'), false, rel);
    }
  }
});

test('download, GitHub, Ocean Pass and first-run links carry the Metrika goals', () => {
  const home = read('/');
  assert.match(home, /data-ym-goal="github_click"/);
  assert.match(home, /data-ym-goal="pass_click"[^>]*href="https:\/\/oceanpass\.ru"|href="https:\/\/oceanpass\.ru"[^>]*data-ym-goal="pass_click"/);
  assert.match(home, /data-ym-goal="start_click"/);
  const downloads = read('/downloads/');
  assert.match(downloads, /data-ym-goal="download_click"/);
  assert.match(downloads, /data-ym-platform="mac"/);
  assert.match(downloads, /data-ym-arch="arm64"/);
  assert.match(downloads, /data-ym-goal="github_click"/);
  assert.match(downloads, /data-ym-goal="start_click"/);
  const plugin = read('/plugins/subagent-codex/');
  const pluginDocument = plugin.replace(/<script[\s\S]*?<\/script>/g, '');
  assert.match(pluginDocument, /data-ym-goal="github_click"/);
  assert.equal(pluginDocument.includes('pass_click'), false, 'plugin pages do not send pass_click');
  assert.equal(pluginDocument.includes('oceanpass.ru'), false, 'plugin pages do not link to Ocean Pass');
  assert.match(pluginDocument, /data-ym-goal="download_click"[^>]*data-ym-slug="subagent-codex"/);
});

test('robots.txt allows the site and does not declare a Host', () => {
  const robots = readFileSync(join(OUT, 'robots.txt'), 'utf8');
  assert.match(robots, /^Allow: \/$/m);
  assert.match(robots, /^Sitemap: https:\/\/oceanharness\.com\/sitemap\.xml$/m);
  assert.equal(/^\s*Host:/im.test(robots), false);
});

test('the sitemap gives every address a lastmod', () => {
  const xml = readFileSync(join(OUT, 'sitemap.xml'), 'utf8');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)];
  const dates = [...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)];
  assert.equal(dates.length, urls.length);
  for (const [, date] of dates) assert.match(date, /^\d{4}-\d{2}-\d{2}/);
});

test('a translated page never links at the Russian route of another page', () => {
  // Internal links must carry the locale prefix. A bare `/plugins/` on `/de/` would still resolve to a built file,
  // so the link check cannot see it: the visitor would silently land on the Russian page.
  const russianRoutes = new Set(PAGES.map(page => localizedPath(page.key, 'ru')));
  for (const page of PAGES) {
    for (const locale of pageLocales(page.key).filter(code => code !== 'ru')) {
      const path = localizedPath(page.key, locale);
      // The language menu is allowed to reach every locale, Russian included.
      const html = read(path).replace(/<details class="language-picker"[\s\S]*?<\/details>/g, '');
      const offenders = [...html.matchAll(/(?:href|src)="(\/[^"#]*?)"/g)]
        .map(([, href]) => href)
        .filter(href => russianRoutes.has(href.endsWith('/') ? href : `${href}/`) && !href.startsWith('/assets/'));
      assert.deepEqual(offenders, [], `${path} links to Russian routes: ${offenders.join(' ')}`);
    }
  }
});

test('favicon files are published and linked from the home page', () => {
  const ico = readFileSync(join(OUT, 'favicon.ico'));
  const png = readFileSync(join(OUT, 'apple-touch-icon.png'));
  const svg = readFileSync(join(OUT, 'icon.svg'), 'utf8');
  assert.equal(ico.readUInt16LE(0), 0, 'ico reserved');
  assert.equal(ico.readUInt16LE(2), 1, 'ico type');
  assert.equal(ico[6], 32, 'favicon width');
  assert.equal(ico[7], 32, 'favicon height');
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'apple touch png');
  assert.equal(png.readUInt32BE(16), 180, 'apple touch width');
  assert.equal(png.readUInt32BE(20), 180, 'apple touch height');
  assert.match(svg, /<svg\b/);
  const home = read('/');
  assert.match(home, /<link rel="icon" href="\/favicon\.ico" sizes="32x32"/);
  assert.match(home, /<link rel="icon" href="\/icon\.svg" type="image\/svg\+xml"/);
  assert.match(home, /<link rel="apple-touch-icon" href="\/apple-touch-icon\.png"/);
});

function passSection(path) {
  const html = read(path);
  const start = html.indexOf('id="ocean-pass"');
  assert.notEqual(start, -1, `${path} has no Ocean Pass block`);
  const open = html.lastIndexOf('<section', start);
  const close = html.indexOf('</section>', start);
  assert.ok(open !== -1 && close !== -1, `${path} Ocean Pass section is incomplete`);
  return html.slice(open, close + '</section>'.length);
}

test('the home page explains Ocean Pass as a separate paid service', () => {
  const utm = String.raw`utm_source=oceanharness(?:&amp;|&)utm_medium=site(?:&amp;|&)utm_campaign=home`;
  const forbidden = [
    /встроен/i,
    /из коробки/i,
    /в один клик/i,
    /уже подключ/i,
    /Настройки/,
    /Settings/,
    /Claude/i,
    /Gemini/i,
    /\+25/,
    /₽/,
    /дешевле/i,
    /cheaper/i,
    /out of the box/i,
    /built-?in/i,
    /one[- ]click/i,
    /already connected/i,
    /\b20\d{2}\b/,
  ];
  for (const path of ['/', '/en/']) {
    const block = passSection(path);
    assert.match(block, new RegExp(`href="https://oceanpass\\.ru/\\?${utm}"`), `${path} home link`);
    assert.match(block, new RegExp(`href="https://oceanpass\\.ru/models\\?${utm}"`), `${path} models link`);
    assert.match(block, /<code>https:\/\/oceanpass\.ru\/v1<\/code>/, `${path} base URL`);
    assert.doesNotMatch(block, /oceanpass\.ru\/v1\?/, `${path} base URL stays free of a campaign`);
    for (const pattern of forbidden) assert.doesNotMatch(block, pattern, `${path} matches ${pattern}`);
  }
  const ru = passSection('/');
  assert.match(ru, /Ключ к ведущим моделям/);
  assert.match(ru, /с оплатой в рублях\./);
  assert.match(ru, /список на <a href="[^"]*oceanpass\.ru\/models\?[^"]*">oceanpass\.ru\/models<\/a>/);
  assert.match(ru, /Ocean Pass — отдельный платный сервис автора Ocean\./);
  assert.match(ru, /Ocean работает с Ocean Pass, как с любым OpenAI-совместимым провайдером: добавьте адрес <code>https:\/\/oceanpass\.ru\/v1<\/code> и свой ключ\./);
  const en = passSection('/en/');
  assert.match(en, /A key to the leading models/);
  assert.match(en, /with payment in rubles\./);
  assert.match(en, /list on <a href="[^"]*oceanpass\.ru\/models\?[^"]*">oceanpass\.ru\/models<\/a>/);
  assert.match(en, /Ocean Pass is a separate paid service by the author of Ocean\./);
  assert.match(en, /Ocean works with Ocean Pass the way it works with any OpenAI-compatible provider: add the address <code>https:\/\/oceanpass\.ru\/v1<\/code> and your own key\./);
});
