import type { Viewport } from 'next';
import type { ReactNode } from 'react';
import { DocumentShell } from '../../../src/components/document-shell.tsx';
import type { Locale } from '../../../src/i18n/locales.ts';

/**
 * Locale shell for the eight prefixed locales.
 *
 * This layout does not export `generateStaticParams`. Each page under it returns its own locales. A layout-level
 * list would be crossed with every child slug, and the templated plugin pages publish English only.
 */

/** The browser chrome colour the published pages declare. */
export const viewport: Viewport = { themeColor: '#0b111c' };

export default async function IntlLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return <DocumentShell locale={locale}>{children}</DocumentShell>;
}
