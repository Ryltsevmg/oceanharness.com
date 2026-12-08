import { metrikaCounterId, metrikaGoalGuard } from './metrika.ts';

/**
 * Yandex Metrika page view for a plugin page.
 *
 * The counter script is not injected here. `DocumentShell` adds it with `next/script` only when `NEXT_PUBLIC_YM_ID`
 * is set and the locale is Russian or English. This script reports `plugin_page_view` with `{ slug }` through the
 * same guard as every other goal: no id, or `window.ym` not loaded yet, and the call is skipped. It waits briefly
 * for the counter stub, because that stub is inserted after hydration. Clicks are not listened for here; the shell
 * sends `data-ym-goal` once. There is no Pass goal: plugin pages do not link to Ocean Pass.
 */

/** Inline script that reports `plugin_page_view` when the counter is present. */
export function pluginMetricsScript(slug: string): string {
  const config = JSON.stringify({ id: metrikaCounterId(), slug }).replace(/</g, '\\u003c');
  return `(function(cfg){${metrikaGoalGuard()}if(!cfg.id)return;function send(){return goal('plugin_page_view',{slug:cfg.slug});}if(send())return;var tries=0;var timer=setInterval(function(){tries+=1;if(send()||tries>50)clearInterval(timer);},200);})(${config});`;
}
