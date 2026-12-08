import type { Locale } from '../i18n/locales.ts';

/**
 * Yandex Metrika for the Russian and English pages.
 *
 * The counter number is the build variable `NEXT_PUBLIC_YM_ID`. Nothing in the source names a counter. A value that
 * is missing or not a run of digits is treated as absent, so a local build and a pull request emit no script and no
 * `mc.yandex.ru` URL. Webvisor stays off. The click listener and the plugin page view both call `ym` only through
 * `metrikaGoalGuard`.
 */

/** Goal names. `docs/analytics.md` is the list the counter reports must match. */
export const METRIKA_GOALS = ['download_click', 'github_click', 'pass_click', 'start_click', 'plugin_page_view'] as const;

/** Locales that load the counter. The other seven stay without it until a consent decision says otherwise. */
export const METRIKA_LOCALES = ['ru', 'en'] as const satisfies readonly Locale[];

/** Whether this locale is one of the two that may load the counter. */
export function metrikaLocale(locale: string): boolean {
  return locale === 'ru' || locale === 'en';
}

/**
 * The counter id baked into this build, or an empty string when the build has none.
 *
 * @returns digits only. Any other value is rejected so it cannot be interpolated into the loader.
 */
export function metrikaCounterId(): string {
  const raw = process.env.NEXT_PUBLIC_YM_ID?.trim() ?? '';
  return /^[0-9]+$/.test(raw) ? raw : '';
}

/** The counter is present for this locale in this build. */
export function metrikaEnabled(locale: string): boolean {
  return metrikaCounterId() !== '' && metrikaLocale(locale);
}

/**
 * The one `reachGoal` guard.
 *
 * Both inline scripts paste this function. It calls `ym` only when the build embedded an id and `window.ym` is
 * already a function; otherwise the call is skipped. `cfg` is the argument of the surrounding function.
 */
export function metrikaGoalGuard(): string {
  return `function goal(name,params){if(!cfg.id||typeof window.ym!=='function')return false;window.ym(Number(cfg.id),'reachGoal',name,params);return true;}`;
}

/**
 * The Metrika loader passed to `next/script`.
 *
 * @param id digits of `NEXT_PUBLIC_YM_ID`.
 * @returns the official stub plus `init`. Click map, link tracking and accurate bounce are on. Webvisor is off.
 */
export function metrikaLoaderScript(id: string): string {
  if (!/^[0-9]+$/.test(id)) throw new Error('Metrika counter id must be digits');
  return `(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r)return;}k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a);})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=${id}','ym');ym(${id},'init',{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:false});`;
}

/**
 * Click listener for `data-ym-goal`.
 *
 * Reads `data-ym-slug`, `data-ym-platform` and `data-ym-arch` into the goal params. A click that happens before the
 * counter stub exists is kept and sent once `window.ym` appears. This script does not load the counter.
 *
 * @param id digits of `NEXT_PUBLIC_YM_ID`.
 */
export function metrikaGoalsScript(id: string): string {
  if (!/^[0-9]+$/.test(id)) throw new Error('Metrika counter id must be digits');
  const config = JSON.stringify({ id }).replace(/</g, '\\u003c');
  return `(function(cfg){${metrikaGoalGuard()}if(!cfg.id)return;var pending=[];function flush(){if(typeof window.ym!=='function')return;while(pending.length){var item=pending.shift();goal(item.name,item.params);}}function track(name,params){if(!goal(name,params))pending.push({name:name,params:params});}document.addEventListener('click',function(event){var node=event.target&&event.target.closest&&event.target.closest('[data-ym-goal]');if(!node)return;var name=node.getAttribute('data-ym-goal');if(!name)return;var params={};['slug','platform','arch'].forEach(function(key){var value=node.getAttribute('data-ym-'+key);if(value)params[key]=value;});track(name,params);});flush();var tries=0;var timer=setInterval(function(){tries+=1;flush();if(typeof window.ym==='function'||tries>50)clearInterval(timer);},200);})(${config});`;
}
