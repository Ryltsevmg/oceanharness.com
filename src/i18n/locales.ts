import { PLUGIN_PAGES, type PluginSlug } from '../content/plugin-pages.ts';

/**
 * Locale registry for the site.
 *
 * Russian pages live at the site root; the eight translated locales live under `/<locale>/`. The routes, `hreflang`
 * codes and language labels below are the published contract: changing one changes live URLs and search-engine
 * alternates, so every edit must keep `sitemap.xml` and the language menu in step.
 */

export const LOCALES = ['ru', 'en', 'zh', 'ja', 'es', 'fr', 'de', 'pt', 'ko'] as const;

export type Locale = (typeof LOCALES)[number];

/** The default locale: its pages carry no path prefix and own `x-default`. */
export const DEFAULT_LOCALE = 'ru' satisfies Locale;

/** Locales other than the default, in the order the language menu and sitemap list them. */
export const PREFIXED_LOCALES = LOCALES.filter((locale): locale is Locale => locale !== DEFAULT_LOCALE);

/** BCP 47 tags used in `<html lang>`, `hreflang` and `Intl` formatting; only two differ from the path segment. */
export const HTML_LANG: Record<Locale, string> = {
  ru: 'ru',
  en: 'en',
  zh: 'zh-CN',
  ja: 'ja',
  es: 'es',
  fr: 'fr',
  de: 'de',
  pt: 'pt-BR',
  ko: 'ko',
};

/** Language names in the language menu are endonyms and are never translated. */
export const LANGUAGE_NAMES: Record<Locale, string> = {
  ru: 'Русский',
  en: 'English',
  zh: '中文',
  ja: '日本語',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  pt: 'Português',
  ko: '한국어',
};

export const SITE_ORIGIN = 'https://oceanharness.com';

/**
 * Site routes in publishing order.
 *
 * `key` names the page in code; `path` is the default-locale URL; `privacyLegacy` marks the Browser Control policy,
 * whose English URL was published before the localized routes and keeps its address without a locale prefix.
 * `locales`, when set, is the subset that is actually built. Templated plugin pages publish Russian and English
 * only; the other seven catalog cards link to the English page.
 */
const CORE_PAGES = [
  { key: 'home', path: '/', privacyLegacy: false },
  { key: 'downloads', path: '/downloads/', privacyLegacy: false },
  { key: 'plugins', path: '/plugins/', privacyLegacy: false },
  { key: 'browser-control', path: '/plugins/browser-control/', privacyLegacy: false },
  { key: 'computer-use', path: '/plugins/computer-use/', privacyLegacy: false },
  { key: 'start', path: '/start/', privacyLegacy: false },
  { key: 'privacy', path: '/privacy/', privacyLegacy: false },
  { key: 'browser-control-privacy', path: '/plugins/browser-control/privacy/', privacyLegacy: true },
] as const;

/** Locales of a templated plugin page. Order follows `LOCALES`. */
const PLUGIN_DETAIL_LOCALES = ['ru', 'en'] as const satisfies readonly Locale[];

export type PageKey = (typeof CORE_PAGES)[number]['key'] | PluginSlug;

export type SitePage = {
  readonly key: PageKey;
  readonly path: string;
  readonly privacyLegacy: boolean;
  readonly locales?: readonly Locale[];
};

export const PAGES: readonly SitePage[] = [
  ...CORE_PAGES,
  ...PLUGIN_PAGES.map(plugin => ({
    key: plugin.slug,
    path: `/plugins/${plugin.slug}/`,
    privacyLegacy: false,
    locales: PLUGIN_DETAIL_LOCALES,
  })),
];

/** The page record for a key. */
export function page(key: PageKey): SitePage {
  const found = PAGES.find(item => item.key === key);
  if (!found) throw new Error(`Unknown page ${key}`);
  return found;
}

/** Locales that have a built HTML file for this page. Omitted `locales` means every published locale. */
export function pageLocales(key: PageKey): readonly Locale[] {
  const limited = page(key).locales;
  if (!limited) return LOCALES;
  return LOCALES.filter(locale => limited.includes(locale));
}

/**
 * Locale a catalog card should open.
 *
 * A card in a locale that has no page of its own opens the English page, which is the stage-1 rule for the seven
 * locales without a translation of the plugin body.
 */
export function publishedLocale(key: PageKey, locale: Locale): Locale {
  const published = pageLocales(key);
  if (published.includes(locale)) return locale;
  if (published.includes('en')) return 'en';
  const fallback = published[0];
  if (!fallback) throw new Error(`Page ${key} has no locale`);
  return fallback;
}

/**
 * Absolute path of a page in a locale.
 *
 * The default locale keeps the bare path. The Browser Control privacy policy is the exception: the published English
 * address is `/plugins/browser-control/privacy/`, so only Russian gets the `/ru/` suffix it was given later.
 */
export function localizedPath(key: PageKey, locale: Locale): string {
  const { path, privacyLegacy } = page(key);
  if (locale === DEFAULT_LOCALE) return privacyLegacy ? `${path}ru/` : path;
  return `/${locale}${path}`;
}

/** Fully qualified URL of a page in a locale, as used by `canonical`, `og:url` and the sitemap. */
export function localizedUrl(key: PageKey, locale: Locale): string {
  return `${SITE_ORIGIN}${localizedPath(key, locale)}`;
}

/** `hreflang` → absolute URL map for one page, including the `x-default` pointer to the Russian source. */
export function hreflangAlternates(key: PageKey): Record<string, string> {
  const alternates: Record<string, string> = {};
  for (const locale of pageLocales(key)) alternates[HTML_LANG[locale]] = localizedUrl(key, locale);
  alternates['x-default'] = localizedUrl(key, DEFAULT_LOCALE);
  return alternates;
}
