import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PLUGIN_PAGES, pluginPage } from '../../../../src/content/plugin-pages.ts';
import { PluginDetailPage, pluginDetailMetadata } from '../../../../src/views/plugin-detail.tsx';

export const dynamicParams = false;

/** Russian plugin pages. Unknown slugs are not exported, so they stay 404. */
export function generateStaticParams() {
  return PLUGIN_PAGES.map(plugin => ({ slug: plugin.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const plugin = pluginPage(slug);
  if (!plugin) return {};
  return pluginDetailMetadata(plugin, 'ru');
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const plugin = pluginPage(slug);
  if (!plugin) notFound();
  return <PluginDetailPage plugin={plugin} locale="ru" />;
}
