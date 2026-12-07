import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import '../styles/plugins.css';
import '../styles/start.css';
import { pluginMetricsScript } from '../components/plugin-metrics.ts';
import { PluginSymbol } from '../components/icons.tsx';
import { PageShell } from '../components/page-shell.tsx';
import { OCEAN_PASS_BASE_URL, OCEAN_PASS_COPY, oceanPassUrl } from '../content/ocean-pass.ts';
import { PLUGIN_PAGES } from '../content/plugin-pages.ts';
import { localizedPath, localizedUrl } from '../i18n/locales.ts';
import { messages } from '../i18n/messages.ts';
import { pageMetadata } from '../i18n/metadata.ts';

type PluginRecord = (typeof PLUGIN_PAGES)[number];
type PluginLocale = 'ru' | 'en';

/**
 * `/plugins/<slug>/` for a templated plugin.
 *
 * Russian and English only. The page is one h1, the product name, the card description, the body from the public
 * package notes, links back to the catalog, to the download and to the public source, then a single Ocean Pass block.
 * Browser Control and Computer Use do not use this view.
 */

function jsonLd(data: unknown): ReactNode {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

function passParagraph(text: string): ReactNode {
  const parts = text.split(OCEAN_PASS_BASE_URL);
  if (parts.length === 1) return text;
  return parts.flatMap((part, index) => index === 0
    ? [part]
    : [<code key={index}>{OCEAN_PASS_BASE_URL}</code>, part]);
}

/**
 * Metadata of one templated plugin page.
 *
 * hreflang is whatever `pageMetadata` emits for the page key. Plugin keys publish Russian, English and `x-default`.
 */
export function pluginDetailMetadata(plugin: PluginRecord, locale: PluginLocale): Metadata {
  const copy = plugin.copy[locale];
  return pageMetadata({
    page: plugin.slug,
    locale,
    title: `${plugin.title[locale]} — Ocean`,
    description: copy.metaDescription,
  });
}

/**
 * The plugin page in one of the two published locales.
 *
 * @param plugin the record from `PLUGIN_PAGES`.
 * @param locale `ru` or `en`. Other locales are not built.
 */
export function PluginDetailPage({ plugin, locale }: { plugin: PluginRecord; locale: PluginLocale }) {
  const ui = messages(locale);
  const copy = plugin.copy[locale];
  const pageUrl = localizedUrl(plugin.slug, locale);
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: ui('Главная'), item: localizedUrl('home', locale) },
      { '@type': 'ListItem', position: 2, name: ui('Плагины'), item: localizedUrl('plugins', locale) },
      { '@type': 'ListItem', position: 3, name: plugin.title[locale], item: pageUrl },
    ],
  };
  const application = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: plugin.title[locale],
    description: copy.metaDescription,
    url: pageUrl,
    applicationCategory: 'DeveloperApplication',
    sameAs: plugin.sourceUrl,
  };
  return (
    <PageShell locale={locale} ui={ui} page={plugin.slug} current="plugins" className="plugin-page guide-page plugin-detail wrap">
      <a className="plugin-back" href={localizedPath('plugins', locale)}>
        <span aria-hidden="true">←</span> {ui('Все плагины')}
      </a>
      <section className="plugin-intro" aria-labelledby="plugin-title">
        <PluginSymbol icon={plugin.icon} />
        <p className="eyebrow">{plugin.product}</p>
        <h1 id="plugin-title">{plugin.title[locale]}</h1>
        <p className="plugin-lead">{plugin.description[locale]}</p>
      </section>
      {copy.blocks.map((block, index) => (
        <section className="guide-section" key={block.heading} id={`${plugin.slug}-${index}`} aria-labelledby={`${plugin.slug}-h-${index}`}>
          <div className="guide-heading">
            <h2 id={`${plugin.slug}-h-${index}`}>{block.heading}</h2>
          </div>
          <div className="guide-panel">
            {'items' in block ? (
              <ul className="plugin-detail-list">
                {block.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            ) : null}
            {'paragraphs' in block ? block.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>) : null}
          </div>
        </section>
      ))}
      <div className="plugin-actions">
        <a
          className="button primary"
          href={localizedPath('downloads', locale)}
          data-ym-goal="download_click"
          data-ym-slug={plugin.slug}
        >
          {ui('Скачать Ocean')} <span aria-hidden="true">↓</span>
        </a>
        <a className="text-link" href={plugin.sourceUrl} data-ym-goal="github_click" data-ym-slug={plugin.slug}>GitHub <span aria-hidden="true">↗</span></a>
      </div>
      <section className="plugin-pass" aria-labelledby="ocean-pass-title">
        <h2 id="ocean-pass-title">{ui('Ocean Pass')}</h2>
        <p>{passParagraph(OCEAN_PASS_COPY[locale])}</p>
        <a className="button primary" href={oceanPassUrl(plugin.slug)} data-ym-goal="pass_click" data-ym-slug={plugin.slug}>
          {ui('Открыть Ocean Pass')} <span aria-hidden="true">↗</span>
        </a>
      </section>
      {jsonLd(breadcrumb)}
      {jsonLd(application)}
      <script dangerouslySetInnerHTML={{ __html: pluginMetricsScript(plugin.slug) }} />
    </PageShell>
  );
}
