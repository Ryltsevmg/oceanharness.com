import type { Locale } from '../i18n/locales.ts';
import type { LocalizedText, PluginIcon } from './plugins.ts';

/**
 * Templated plugin pages, one record per URL `/plugins/<slug>/`.
 *
 * Stage 1 publishes Russian and English only. The other seven locales keep a card on `/plugins/` and that card
 * opens the English page. `browser-control` and `computer-use` stay on their own guides: do not add them here.
 *
 * To add the next page, append one record:
 * - `slug` from the catalog table, lowercase, hyphenated;
 * - `product` untranslated (the English product name);
 * - `icon` one of the existing `PluginIcon` names;
 * - `title` and `description` in all nine locales, the same facts as the Russian and English card copy;
 * - `copy.ru` and `copy.en`: a meta description of 150–160 characters and a body taken from the plugin's public
 *   README or DETAIL (what it does, how to enable it, limits). Do not invent scenarios, prices, dates, or a
 *   one-click install. Do not link to a private repository. For `subagent-codex`, `subagent-claude-code` and
 *   `ocean-pen`, do not say the plugin is installed from the published catalog.
 * The card, the route, hreflang, JSON-LD and the sitemap entry follow from this array. A missing slug is not
 * generated and stays a 404.
 */

export type PluginBlock = {
  readonly heading: string;
  /** Rendered before `paragraphs`. Split the block if a sentence must lead the list. */
  readonly items?: readonly string[];
  readonly paragraphs?: readonly string[];
};

export type PluginPageCopy = {
  readonly metaDescription: string;
  readonly blocks: readonly PluginBlock[];
};

export type PluginPage = {
  readonly slug: string;
  readonly product: string;
  readonly icon: PluginIcon;
  readonly title: LocalizedText;
  readonly description: LocalizedText;
  readonly sourceUrl: string;
  readonly copy: { readonly ru: PluginPageCopy; readonly en: PluginPageCopy };
};

const CODEX_SOURCE = 'https://github.com/Ryltsevmg/Ocean/tree/main/packages/subagent/subagent-codex';
const CLAUDE_SOURCE = 'https://github.com/Ryltsevmg/Ocean/tree/main/packages/subagent/subagent-claude-code';

export const PLUGIN_PAGES = [
  {
    slug: 'subagent-codex',
    product: 'Codex subagent',
    icon: 'branch',
    sourceUrl: CODEX_SOURCE,
    title: {
      ru: 'Субагент Codex',
      en: 'Codex subagent',
      zh: 'Codex 子智能体',
      ja: 'Codex サブエージェント',
      es: 'Subagente Codex',
      fr: 'Sous-agent Codex',
      de: 'Codex-Subagent',
      pt: 'Codex subagente',
      ko: 'Codex 하위 에이전트',
    },
    description: {
      ru: 'Делегируйте одну задачу Codex, используя его встроенную аутентификацию и настройки.',
      en: 'Delegate one task to Codex using its native authentication and settings.',
      zh: '使用 Codex 原生认证和设置委派单个任务。',
      ja: 'Codex のネイティブの認証と設定を使用して、単独のタスクを委派します。',
      es: 'Delegue una tarea a Codex utilizando su autenticación y configuración nativas.',
      fr: 'Déléguez une tâche à Codex à l’aide de son authentification et de ses paramètres natifs.',
      de: 'Delegieren Sie eine Aufgabe an Codex, indem Sie dessen native Authentifizierung und Einstellungen verwenden.',
      pt: 'Delegue uma tarefa a Codex usando sua autenticação e configurações nativas.',
      ko: 'Codex의 자체 인증과 설정을 사용해 작업 하나를 Codex에 위임하세요.',
    },
    copy: {
      ru: {
        metaDescription: 'Делегируйте одну задачу Codex, используя его встроенную аутентификацию и настройки. Новая сессия в рабочей папке родительской сессии возвращает выбранный ответ.',
        blocks: [
          {
            heading: 'Что делает плагин',
            paragraphs: [
              'Codex subagent передаёт одну самодостаточную текстовую задачу в новый поток Codex. Поток работает в рабочей папке родительской сессии.',
              'В родительскую сессию приходит выбранный ответ или безопасная диагностика сбоя. Рассуждения, действия инструментов и различия файлов туда не попадают.',
              'Аутентификация и настройки остаются у Codex. Бандл не создаёт аккаунт, не выполняет вход и не переписывает настройки Codex.',
            ],
          },
          {
            heading: 'Как включить',
            items: [
              'Официальная запись есть на странице «Плагины» и видна без сети.',
              'Включение устанавливает бандл для этой установки Ocean и добавляет инструмент subagent_codex.',
              'Codex не запускается, пока агент не передаст задачу.',
              'Если установщик просит перезапуск, перезапустите Ocean.',
            ],
            paragraphs: [
              'Выключение снимает инструмент с работающего приложения и оставляет пакет установленным. Удаление пакета — отдельное действие.',
            ],
          },
          {
            heading: 'Границы',
            items: [
              'Каждый запуск — новый процесс, новый поток и один ход. Продолжения и возобновления нет.',
              'Если сборки для платформы нет или платформа не поддерживается, первое делегирование завершается ошибкой. Запасного запуска через уже установленную команду Codex нет.',
              'Запросы подтверждения человеку не показываются. В режиме по умолчанию never Codex не спрашивает подтверждения, а выполнение остаётся в его песочнице.',
              'Долгую работу отменяет вызывающая сторона. Файлы, изменённые до отмены, не восстанавливаются.',
            ],
          },
        ],
      },
      en: {
        metaDescription: 'Delegate one task to Codex using its native authentication and settings. A fresh Codex session runs in the parent workspace and returns the selected answer.',
        blocks: [
          {
            heading: 'What the plugin does',
            paragraphs: [
              'Codex subagent sends one self-contained text task to a new Codex thread. The thread runs in the parent session\'s workspace.',
              'The parent session receives the selected answer or a safe failure diagnostic. Reasoning, tool activity and file diffs stay out of the parent session.',
              'Authentication and settings stay with Codex. The bundle does not create an account, sign in, or rewrite Codex settings.',
            ],
          },
          {
            heading: 'How to enable it',
            items: [
              'The official entry is on the Plugins page and is visible offline.',
              'Enabling it installs the bundle for this Ocean installation and adds the subagent_codex tool.',
              'Codex does not start until an agent delegates a task.',
              'Restart Ocean if the installer asks for a restart.',
            ],
            paragraphs: [
              'Switching it off removes the tool from the running app and leaves the package installed. Removing the package is a separate step.',
            ],
          },
          {
            heading: 'Limits',
            items: [
              'Each run is a new process, a new thread and one turn. There is no continuation or resume.',
              'If the platform build is missing or the platform is not supported, the first delegation fails. There is no fallback to a Codex command already installed on the computer.',
              'Approval requests are not shown to a person. The default mode, never, does not ask for approval, and execution stays inside the native sandbox.',
              'The caller cancels long work. Files changed before cancellation are not restored.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'subagent-claude-code',
    product: 'Claude Code subagent',
    icon: 'branch',
    sourceUrl: CLAUDE_SOURCE,
    title: {
      ru: 'Субагент Claude Code',
      en: 'Claude Code subagent',
      zh: 'Claude Code 子智能体',
      ja: 'Claude Code サブエージェント',
      es: 'Subagente Claude Code',
      fr: 'Sous-agent Claude Code',
      de: 'Claude Code-Subagent',
      pt: 'Claude Code subagente',
      ko: 'Claude Code 하위 에이전트',
    },
    description: {
      ru: 'Делегируйте одну задачу Claude Code, используя его встроенную аутентификацию и настройки.',
      en: 'Delegate one task to Claude Code using its native authentication and settings.',
      zh: '使用 Claude Code 原生认证和设置委派单个任务。',
      ja: 'Claude Code のネイティブの認証と設定を使用して、単独のタスクを委派します。',
      es: 'Delegue una tarea a Claude Code utilizando su autenticación y configuración nativas.',
      fr: 'Déléguez une tâche à Claude Code à l’aide de son authentification et de ses paramètres natifs.',
      de: 'Delegieren Sie eine Aufgabe an Claude Code, indem Sie dessen native Authentifizierung und Einstellungen verwenden.',
      pt: 'Delegue uma tarefa a Claude Code usando sua autenticação e configurações nativas.',
      ko: 'Claude Code의 자체 인증과 설정을 사용해 작업 하나를 Claude Code에 위임하세요.',
    },
    copy: {
      ru: {
        metaDescription: 'Делегируйте одну задачу Claude Code, используя его встроенную аутентификацию и настройки. В родительскую сессию приходит итоговый ответ, без продолжения.',
        blocks: [
          {
            heading: 'Что делает плагин',
            paragraphs: [
              'Claude Code subagent передаёт одну самодостаточную текстовую задачу в новую сессию Claude Code. Сессия работает в рабочей папке родительской сессии.',
              'В родительскую сессию приходит итоговый ответ или безопасная диагностика сбоя. Рассуждения, действия инструментов и различия файлов туда не попадают.',
              'Аутентификация и настройки остаются у Claude Code. Бандл не создаёт аккаунт, не выполняет вход и не переписывает настройки Claude Code.',
            ],
          },
          {
            heading: 'Как включить',
            items: [
              'Официальная запись есть на странице «Плагины» и видна без сети.',
              'Включение устанавливает бандл для этой установки Ocean и добавляет инструмент subagent_claude_code.',
              'Claude Code не запускается, пока агент не передаст задачу.',
              'Если установщик просит перезапуск, перезапустите Ocean.',
            ],
            paragraphs: [
              'Выключение снимает инструмент с работающего приложения и оставляет пакет установленным. Удаление пакета — отдельное действие.',
            ],
          },
          {
            heading: 'Границы',
            items: [
              'Каждый запуск — новый запрос и новый процесс. Продолжения и возобновления нет.',
              'Если сборки для платформы нет или платформа не поддерживается, первое делегирование завершается ошибкой. Запасного запуска через уже установленную команду claude нет.',
              'Запросы подтверждения человеку не показываются, AskUserQuestion отключён. В режиме по умолчанию dontAsk запрещаются операции, которые ещё не разрешены, вместо запроса.',
              'Долгую работу отменяет вызывающая сторона. Файлы, изменённые до отмены, не восстанавливаются.',
            ],
          },
        ],
      },
      en: {
        metaDescription: 'Delegate one task to Claude Code using its native authentication and settings. A fresh session runs in the parent workspace and returns the final answer.',
        blocks: [
          {
            heading: 'What the plugin does',
            paragraphs: [
              'Claude Code subagent sends one self-contained text task to a new Claude Code session. The session runs in the parent session\'s workspace.',
              'The parent session receives the final answer or a safe failure diagnostic. Reasoning, tool activity and file diffs stay out of the parent session.',
              'Authentication and settings stay with Claude Code. The bundle does not create an account, sign in, or rewrite Claude Code settings.',
            ],
          },
          {
            heading: 'How to enable it',
            items: [
              'The official entry is on the Plugins page and is visible offline.',
              'Enabling it installs the bundle for this Ocean installation and adds the subagent_claude_code tool.',
              'Claude Code does not start until an agent delegates a task.',
              'Restart Ocean if the installer asks for a restart.',
            ],
            paragraphs: [
              'Switching it off removes the tool from the running app and leaves the package installed. Removing the package is a separate step.',
            ],
          },
          {
            heading: 'Limits',
            items: [
              'Each run is a new query and a new process. There is no continuation or resume.',
              'If the platform build is missing or the platform is not supported, the first delegation fails. There is no fallback to a claude command already installed on the computer.',
              'Approval requests are not shown to a person, and AskUserQuestion is disabled. The default mode, dontAsk, denies operations that are not already authorized instead of prompting.',
              'The caller cancels long work. Files changed before cancellation are not restored.',
            ],
          },
        ],
      },
    },
  },
] as const satisfies readonly PluginPage[];

export type PluginSlug = (typeof PLUGIN_PAGES)[number]['slug'];

/** The record for a slug, or `undefined` when the site has no such page. */
export function pluginPage(slug: string): (typeof PLUGIN_PAGES)[number] | undefined {
  return PLUGIN_PAGES.find(plugin => plugin.slug === slug);
}

/** Locales a templated plugin page publishes. Other locales link to English. */
export function pluginPageLocales(): readonly Locale[] {
  return ['ru', 'en'] as const;
}
