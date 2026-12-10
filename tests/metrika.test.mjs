/**
 * Yandex Metrika gate, goal names and the `/privacy/` copy that describes them.
 *
 * These checks read the source and the script builders. They do not need `out/`: the built HTML contract, including
 * a build with no counter id, lives in `tests/site.test.mjs`.
 */
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { footerLinks, navLinks } from '../src/components/chrome.ts';
import {
  METRIKA_GOALS,
  METRIKA_LOCALES,
  metrikaCounterId,
  metrikaEnabled,
  metrikaGoalGuard,
  metrikaGoalsScript,
  metrikaLoaderScript,
  metrikaLocale,
} from '../src/components/metrika.ts';
import { pluginMetricsScript } from '../src/components/plugin-metrics.ts';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function withCounter(id, fn) {
  const previous = process.env.NEXT_PUBLIC_YM_ID;
  if (id === undefined) delete process.env.NEXT_PUBLIC_YM_ID;
  else process.env.NEXT_PUBLIC_YM_ID = id;
  try {
    return fn();
  } finally {
    if (previous === undefined) delete process.env.NEXT_PUBLIC_YM_ID;
    else process.env.NEXT_PUBLIC_YM_ID = previous;
  }
}

test('the counter id comes only from NEXT_PUBLIC_YM_ID and must be digits', () => {
  withCounter(undefined, () => {
    assert.equal(metrikaCounterId(), '');
    assert.equal(metrikaEnabled('ru'), false);
    assert.equal(metrikaEnabled('en'), false);
  });
  withCounter('', () => assert.equal(metrikaCounterId(), ''));
  withCounter('  ', () => assert.equal(metrikaCounterId(), ''));
  withCounter('12345abc', () => assert.equal(metrikaCounterId(), ''));
  withCounter('https://mc.yandex.ru/watch/1', () => assert.equal(metrikaCounterId(), ''));
  withCounter(' 99887766 ', () => {
    assert.equal(metrikaCounterId(), '99887766');
    assert.equal(metrikaEnabled('ru'), true);
    assert.equal(metrikaEnabled('en'), true);
    for (const locale of ['zh', 'ja', 'es', 'fr', 'de', 'pt', 'ko']) {
      assert.equal(metrikaEnabled(locale), false, locale);
    }
  });
});

test('the loader is the afterInteractive counter and leaves Webvisor off', () => {
  const script = metrikaLoaderScript('99887766');
  assert.match(script, /https:\/\/mc\.yandex\.ru\/metrika\/tag\.js\?id=99887766/);
  assert.match(script, /ym\(99887766,'init',\{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:false\}\)/);
  assert.equal(script.includes('webvisor:true'), false);
  assert.equal(script.includes('99887765'), false);
  assert.throws(() => metrikaLoaderScript('not-a-number'), /digits/);
  assert.match(metrikaGoalGuard(), /!cfg\.id\|\|typeof window\.ym!=='function'/);
  const goals = metrikaGoalsScript('99887766');
  assert.match(goals, /!cfg\.id\|\|typeof window\.ym!=='function'/);
  assert.match(goals, /window\.ym\(Number\(cfg\.id\),'reachGoal',name,params\)/);
  assert.match(goals, /data-ym-goal/);
  assert.equal(goals.includes('mc.yandex.ru'), false, 'the click listener is not a second counter');
});

test('plugin page views reuse the same guard and do not listen for clicks', () => {
  withCounter('99887766', () => {
    const script = pluginMetricsScript('subagent-codex');
    assert.match(script, /!cfg\.id\|\|typeof window\.ym!=='function'/);
    assert.match(script, /plugin_page_view/);
    assert.match(script, /subagent-codex/);
    assert.equal(script.includes('99887766'), true);
    assert.equal(script.includes('addEventListener'), false);
    assert.equal(script.includes('mc.yandex.ru'), false);
  });
  withCounter(undefined, () => {
    const script = pluginMetricsScript('subagent-codex');
    assert.match(script, /"id":""/);
    assert.equal(script.includes('mc.yandex.ru'), false);
  });
});

test('goal names are fixed in docs and on the links that send them', () => {
  const docs = readFileSync(join(ROOT, 'docs/analytics.md'), 'utf8');
  for (const goal of METRIKA_GOALS) assert.match(docs, new RegExp(`\`${goal}\``));
  assert.match(docs, /NEXT_PUBLIC_YM_ID/);
  assert.match(docs, /webvisor/i);
  assert.deepEqual([...METRIKA_LOCALES], ['ru', 'en']);
  const ui = (source) => source;
  const nav = navLinks('ru', ui, 'home');
  assert.equal(nav.find(link => link.href === 'https://github.com/Ryltsevmg/Ocean').goal, 'github_click');
  const footer = footerLinks('ru', ui);
  assert.equal(footer.find(link => link.href === 'https://github.com/Ryltsevmg/Ocean').goal, 'github_click');
  assert.equal(footer.find(link => link.href === 'https://oceanpass.ru').goal, 'pass_click');
  assert.equal(footer.find(link => link.href === '/start/').goal, 'start_click');
  assert.equal(footerLinks('ru', ui, { pass: false }).some(link => link.href === 'https://oceanpass.ru'), false);
  assert.equal(metrikaLocale('ru'), true);
  assert.equal(metrikaLocale('en'), true);
  assert.equal(metrikaLocale('de'), false);
});

test('the image declares the counter id as a build argument and does not bake one in', () => {
  const dockerfile = readFileSync(join(ROOT, 'Dockerfile'), 'utf8');
  assert.match(dockerfile, /^ARG NEXT_PUBLIC_YM_ID$/m);
  assert.match(dockerfile, /^ENV NEXT_PUBLIC_YM_ID=\$NEXT_PUBLIC_YM_ID$/m);
  assert.equal(dockerfile.includes('mc.yandex.ru'), false);
  assert.equal(/\b\d{5,}\b/.test(dockerfile), false);
});

test('Russian and English privacy name Metrika and Railway, and the other locales keep the no-counter sentence', () => {
  const source = readFileSync(join(ROOT, 'src/views/privacy.tsx'), 'utf8');
  assert.match(source, /Яндекс Метрика/);
  assert.match(source, /Сайт размещён на Railway\. При обращении к сайту Railway получает обычные данные сетевого запроса/);
  assert.match(source, /https:\/\/railway\.com\/legal\/privacy/);
  assert.match(source, /При переходе на GitHub и другие внешние ссылки/);
  assert.match(source, /https:\/\/yandex\.ru\/legal\/confidential\//);
  assert.match(source, /https:\/\/yandex\.com\/legal\/confidential\//);
  assert.equal(source.includes('Сайт размещён на GitHub Pages'), false);
  assert.equal(source.includes('Правила GitHub описаны'), false);
  assert.match(source, /metrikaLocale\(locale\)/);
  assert.match(source, /встроенных сторонних счётчиков/);
  assert.match(source, /Google Analytics/);
  assert.match(source, /На тех же страницах подключается Google Analytics/);
});
