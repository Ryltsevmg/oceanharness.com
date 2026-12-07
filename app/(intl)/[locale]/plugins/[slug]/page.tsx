import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PLUGIN_PAGES, pluginPage } from '../../../../../src/content/plugin-pages.ts';
import type { Locale } from '../../../../../src/i18n/locales.ts';
import { PluginDetailPage, pluginDetailMetadata } from '../../../../../src/views/plugin-detail.tsx';

export const dynamicParams = false;

/**
 * English plugin pages.
 *
 * The `[locale]` layout does not list locales itself, so this function returns the full pair. Only `en` is
 * published: the other seven locales link here from the catalog card.
 */
export function generateStaticParams() {
  return PLUGIN_PAGES.map(plugin => ({ locale: 'en', slug: plugin.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const plugin = pluginPage(slug);
  if (locale !== 'en' || !plugin) return {};
  return pluginDetailMetadata(plugin, 'en');
}

export default async function Page({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const plugin = pluginPage(slug);
  if (locale !== 'en' || !plugin) notFound();
  return <PluginDetailPage plugin={plugin} locale="en" />;
}
