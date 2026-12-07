/**
 * Yandex Metrika goals for a plugin page.
 *
 * The counter script itself is not injected here: it is added only when `NEXT_PUBLIC_YM_ID` is set and the locale
 * is Russian or English (site task 4.1). Until that script exists, `window.ym` is missing and these calls do
 * nothing. Goal names on a plugin page are `plugin_page_view` on load and `download_click` from the download
 * link, both with `{ slug }`. There is no Pass goal: plugin pages do not link to Ocean Pass.
 */

/** Inline script that reports the two plugin-page goals when the counter is present. */
export function pluginMetricsScript(slug: string): string {
  const config = JSON.stringify({ id: process.env.NEXT_PUBLIC_YM_ID ?? '', slug }).replace(/</g, '\\u003c');
  return `(function(cfg){function goal(name,params){if(!cfg.id||typeof window.ym!=='function')return;window.ym(Number(cfg.id),'reachGoal',name,params);}goal('plugin_page_view',{slug:cfg.slug});document.addEventListener('click',function(event){var node=event.target&&event.target.closest&&event.target.closest('[data-ym-goal]');if(!node)return;var name=node.getAttribute('data-ym-goal');if(name)goal(name,{slug:cfg.slug});});})(${config});`;
}
