/**
 * Google Analytics tag: one measurement id, the same locales as Yandex Metrika.
 */
import { strict as assert } from 'node:assert';
import test from 'node:test';
import { GA_MEASUREMENT_ID, googleAnalyticsEnabled, googleAnalyticsScript } from '../src/components/google-analytics.ts';

test('the tag names G-W36WG5MHW2 once and loads gtag.js from it', () => {
  assert.equal(GA_MEASUREMENT_ID, 'G-W36WG5MHW2');
  const script = googleAnalyticsScript();
  assert.equal(script.split(GA_MEASUREMENT_ID).length - 1, 1);
  assert.match(script, /window\.dataLayer=window\.dataLayer\|\|\[];window\.gtag=window\.gtag\|\|function\(\)\{window\.dataLayer\.push\(arguments\);\}/);
  assert.match(script, /window\.gtag\('js',new Date\(\)\);window\.gtag\('config',id\)/);
  assert.match(script, /https:\/\/www\.googletagmanager\.com\/gtag\/js\?id='\+id/);
  assert.match(script, /s\.async=1/);
  assert.throws(() => googleAnalyticsScript('G-W36WG5MHW2;alert(1)'), /invalid/);
  assert.throws(() => googleAnalyticsScript('114960639'), /invalid/);
});

test('Google Analytics follows the Metrika locales', () => {
  assert.equal(googleAnalyticsEnabled('ru'), true);
  assert.equal(googleAnalyticsEnabled('en'), true);
  for (const locale of ['zh', 'ja', 'es', 'fr', 'de', 'pt', 'ko']) {
    assert.equal(googleAnalyticsEnabled(locale), false, locale);
  }
});
