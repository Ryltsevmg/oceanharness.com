import { strict as assert } from 'node:assert';
import test from 'node:test';
import { existsSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { ProductGallery } from '../src/components/product-gallery.tsx';

test('selecting a scenario switches both screen sizes and the full-size link', async () => {
  const { window } = new JSDOM('<div id="root"></div>');
  globalThis.window = window;
  globalThis.document = window.document;
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  const host = document.getElementById('root');
  const root = createRoot(host);
  const click = async (label) => {
    const button = [...host.querySelectorAll('button')].find((el) => el.textContent.endsWith(label));
    assert.ok(button, label);
    await act(() => button.click());
  };
  try {
    const labels = ['Dev', 'Team', 'Business', 'Design', 'Automation'];
    await act(() => root.render(createElement(ProductGallery, {
      language: 'ru', labels, descriptions: labels, caption: 'Sample', enlarge: 'Open',
    })));
    assert.equal(host.querySelector('[aria-pressed=true]').textContent, 'Dev');
    assert.equal(host.querySelector('img').src, '/assets/screens/ru/development.webp');
    for (const [i, file] of ['development', 'board', 'business', 'design', 'automation'].entries()) {
      for (const language of ['ru', 'en']) {
        for (const suffix of ['', '-mobile']) {
          const asset = new URL('../public/assets/screens/' + language + '/' + file + suffix + '.webp', import.meta.url);
          assert.ok(existsSync(asset), asset.pathname);
        }
      }
      await click(labels[i]);
      assert.equal(host.querySelector('[aria-pressed=true]').textContent, labels[i]);
      assert.equal(host.querySelector('img').alt, labels[i]);
      assert.equal(host.querySelector('img').src, '/assets/screens/ru/' + file + '.webp');
      assert.equal(host.querySelector('a').href, host.querySelector('img').src);
      assert.equal(host.querySelector('source').srcset, '/assets/screens/ru/' + file + '-mobile.webp');
    }
  } finally {
    await act(() => root.unmount());
    window.close();
  }
});
