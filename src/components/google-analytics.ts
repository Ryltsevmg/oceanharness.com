import { metrikaLocale } from './metrika.ts';

/**
 * Google Analytics 4 for the Russian and English pages.
 *
 * The measurement id is public and fixed. `DocumentShell` passes the script to `next/script` with
 * `afterInteractive`, the same slot as the Yandex Metrika loader, so the tag is part of the served page and the
 * client runs it after hydration. A client-side navigation that keeps this shell mounted does not insert a second
 * tag; GA4 records later history changes when enhanced measurement is on. The id is written once and the loader
 * URL is built from it.
 *
 * The other seven locales stay without the tag, for the same reason they stay without Metrika: the privacy copy
 * says those pages have no third-party counter until a consent decision says otherwise. The standalone 404
 * document is not this shell, so it does not load the tag either.
 */

/** Measurement id of the oceanharness.com GA4 stream. */
export const GA_MEASUREMENT_ID = 'G-W36WG5MHW2';

/** The tag is present for this locale. Same two locales as Yandex Metrika. */
export function googleAnalyticsEnabled(locale: string): boolean {
  return metrikaLocale(locale);
}

/**
 * The standard Google tag, as one inline script.
 *
 * Defines `dataLayer` and `gtag`, sends the page view, then inserts the async `gtag.js` loader. The measurement
 * id is the single argument, so the served page names it once.
 *
 * @param id measurement id, `G-` plus letters and digits.
 */
export function googleAnalyticsScript(id: string = GA_MEASUREMENT_ID): string {
  if (!/^G-[A-Z0-9]+$/.test(id)) throw new Error('Google Analytics measurement id is invalid');
  return `(function(id){window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};window.gtag('js',new Date());window.gtag('config',id);var src='https://www.googletagmanager.com/gtag/js?id='+id;for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===src)return;}var s=document.createElement('script');s.async=1;s.src=src;document.head.appendChild(s);})('${id}');`;
}
