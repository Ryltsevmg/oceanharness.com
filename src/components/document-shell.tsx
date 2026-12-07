import type { ReactNode } from 'react';
import Script from 'next/script';
import { HTML_LANG, type Locale } from '../i18n/locales.ts';
import { metrikaCounterId, metrikaEnabled, metrikaGoalsScript, metrikaLoaderScript } from './metrika.ts';

/**
 * The `<html>` element of one locale, rendered by the layout of that route group.
 *
 * Yandex Metrika is added here because every page shares this element. The loader uses `next/script` with
 * `afterInteractive`. It is omitted unless this build has `NEXT_PUBLIC_YM_ID` and the locale is Russian or English.
 */
export function DocumentShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const id = metrikaCounterId();
  const enabled = metrikaEnabled(locale);
  return (
    <html lang={HTML_LANG[locale]}>
      <body>
        {children}
        {enabled ? (
          <>
            <Script id="yandex-metrika" strategy="afterInteractive">{metrikaLoaderScript(id)}</Script>
            <script dangerouslySetInnerHTML={{ __html: metrikaGoalsScript(id) }} />
            <noscript>
              <div><img src={`https://mc.yandex.ru/watch/${id}`} style={{ position: 'absolute', left: '-9999px' }} alt="" /></div>
            </noscript>
          </>
        ) : null}
      </body>
    </html>
  );
}
