/**
 * The medium Ocean Pass paragraph used under a plugin page.
 *
 * Wording is the section 3 text of the site brief: a separate service, an OpenAI-compatible base URL, payment in
 * roubles. The steps "Settings → Models" are the brief's text and still need a check against Ocean 1.1.6. The link
 * carries the placement UTM; the base URL inside the sentence does not, because it is pasted into a provider form.
 */

export const OCEAN_PASS_BASE_URL = 'https://oceanpass.ru/v1';

export const OCEAN_PASS_COPY = {
  ru: 'Нужен ключ к моделям с оплатой в рублях? Ocean Pass даёт один API-ключ, совместимый с OpenAI API. Оплата картой РФ или по счёту, закрывающие документы для ИП и ООО. Это отдельный сервис автора Ocean. Ocean работает с ним, как с любым OpenAI-совместимым провайдером: добавьте адрес https://oceanpass.ru/v1 и свой ключ в «Настройки → Модели».',
  en: 'Need a key to models with payment in roubles? Ocean Pass gives one API key compatible with the OpenAI API. Pay by a Russian card or by invoice, with closing documents for sole proprietors and companies. It is a separate service by the author of Ocean. Ocean works with it as with any OpenAI-compatible provider: add the address https://oceanpass.ru/v1 and your key under Settings → Models.',
} as const;

/** Outbound Ocean Pass URL for one plugin page. `slug` is the page id, not a visitor-supplied string. */
export function oceanPassUrl(slug: string): string {
  return `https://oceanpass.ru/?utm_source=oceanharness&utm_medium=site&utm_campaign=plugin-${encodeURIComponent(slug)}`;
}
