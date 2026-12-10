import type { ReactNode } from 'react';
import Script from 'next/script';
import { HTML_LANG, type Locale } from '../i18n/locales.ts';
import { googleAnalyticsEnabled, googleAnalyticsScript } from './google-analytics.ts';
import { metrikaCounterId, metrikaEnabled, metrikaGoalsScript, metrikaLoaderScript } from './metrika.ts';

/**
 * The `<html>` element of one locale, rendered by the layout of that route group.
 *
 * Yandex Metrika and Google Analytics are added here because every page shares this element. Both loaders use
 * `next/script` with `afterInteractive`. Metrika is omitted unless this build has `NEXT_PUBLIC_YM_ID` and the
 * locale is Russian or English. Google Analytics uses that same locale gate and a fixed measurement id, so a
 * build without the Metrika variable still loads the Google tag on those pages.
 */
export function DocumentShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const id = metrikaCounterId();
  const metrika = metrikaEnabled(locale);
  const ga = googleAnalyticsEnabled(locale);
  return (
    <html lang={HTML_LANG[locale]}>
      <body>
        {children}
        {metrika ? (
          <>
            <Script id="yandex-metrika" strategy="afterInteractive">{metrikaLoaderScript(id)}</Script>
            <script dangerouslySetInnerHTML={{ __html: metrikaGoalsScript(id) }} />
            <noscript>
              <div><img src={`https://mc.yandex.ru/watch/${id}`} style={{ position: 'absolute', left: '-9999px' }} alt="" /></div>
            </noscript>
          </>
        ) : null}
        {ga ? <Script id="google-analytics" strategy="afterInteractive">{googleAnalyticsScript()}</Script> : null}
      </body>
    </html>
  );
}
