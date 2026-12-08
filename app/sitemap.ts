import type { MetadataRoute } from 'next';
import { PAGES, localizedUrl, pageLocales, SITE_ORIGIN } from '../src/i18n/locales.ts';

/**
 * `sitemap.xml` for the whole site.
 *
 * Every built page, plus the pre-localization English policy address that stays published. A page with a locale
 * subset (templated plugin pages) is listed only in those locales. The list is derived from the route registry.
 */
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];
  for (const item of PAGES) {
    for (const locale of pageLocales(item.key)) entries.push({ url: localizedUrl(item.key, locale), lastModified });
    if (item.privacyLegacy) entries.push({ url: `${SITE_ORIGIN}${item.path}`, lastModified });
  }
  return entries;
}
