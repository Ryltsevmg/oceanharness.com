import type { Locale } from '../i18n/locales.ts';
import type { LocalizedText, PluginIcon } from './plugins.ts';
import { DEC21_PAGES } from './plugin-pages-dec21.ts';
import { JAN_PAGES } from './plugin-pages-jan.ts';
import { JAN04_PAGES } from './plugin-pages-jan04.ts';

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
/** Public Ocean repository. These plugins are not in that tree, so the page does not link any deeper. */
const OCEAN_REPO = 'https://github.com/Ryltsevmg/Ocean/';

const PUBLISHED_PLUGIN_PAGES = [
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
  {
    slug: 'cc-safety-net',
    product: 'CC Safety Net',
    icon: 'shield-check',
    sourceUrl: OCEAN_REPO,
    title: {
      ru: 'CC Safety Net',
      en: 'CC Safety Net',
      zh: 'CC Safety Net',
      ja: 'CC Safety Net',
      es: 'CC Safety Net',
      fr: 'CC Safety Net',
      de: 'CC Safety Net',
      pt: 'CC Safety Net',
      ko: 'CC Safety Net',
    },
    description: {
      ru: 'Страж перед выполнением: блокирует разрушительные команды оболочки и чтение файлов с секретами, ведёт журнал решений и умеет разово разрешить заблокированную команду.',
      en: 'A pre-execute guard that blocks destructive shell commands and secret-file reads, logs every decision, and can approve one blocked command at a time.',
      zh: '执行前的守卫：阻止破坏性的 shell 命令和读取含密钥的文件，记录每次决定，并可以一次批准一条被阻止的命令。',
      ja: '実行前のガードです。破壊的なシェルコマンドと秘密ファイルの読み取りを止め、判断を記録し、止めたコマンドを一度に一つ許可できます。',
      es: 'Un guardián previo a la ejecución: bloquea comandos de shell destructivos y la lectura de archivos con secretos, registra cada decisión y puede permitir un comando bloqueado a la vez.',
      fr: 'Un garde avant l’exécution : il bloque les commandes shell destructrices et la lecture de fichiers secrets, consigne chaque décision et peut autoriser une commande bloquée à la fois.',
      de: 'Eine Prüfung vor der Ausführung: blockiert zerstörerische Shell-Befehle und das Lesen von Dateien mit Geheimnissen, protokolliert jede Entscheidung und kann einen blockierten Befehl einzeln freigeben.',
      pt: 'Uma proteção antes da execução: bloqueia comandos de shell destrutivos e a leitura de arquivos com segredos, registra cada decisão e pode liberar um comando bloqueado de cada vez.',
      ko: '실행 전 가드입니다. 파괴적인 셸 명령과 비밀 파일 읽기를 막고, 모든 결정을 기록하며, 막힌 명령을 한 번에 하나씩 허용할 수 있습니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Страж перед выполнением: блокирует разрушительные команды оболочки и чтение файлов с секретами, ведёт журнал и разово разрешает заблокированную команду.',
        blocks: [
          {
            heading: 'Что делает плагин',
            items: [
              'Плагин читает команду до запуска и решает: разрешить, запретить или спросить.',
              'Он останавливает разрушительные команды оболочки, опасные операции git, удаление файлов и чтение файлов с секретами.',
              'Каждое решение записывается в журнал. Заблокированную команду можно разрешить по одной.',
            ],
          },
          {
            heading: 'Как включить',
            items: [
              'Плагин есть в каталоге Ocean. Включите его на странице «Плагины», в профиле.',
              'После включения он следит за каждой командой bash.',
              'На странице настроек выбирается пресет: standard, strict или paranoid.',
            ],
          },
          {
            heading: 'Границы',
            items: [
              'Это предохранитель, а не песочница.',
              'Команду, собранную на лету через eval, плагин не видит.',
              'Для изоляции нужны песочница операционной системы и политика разрешений.',
              'Просьба удалить папку вне проекта не запускает команду: агент получает причину и безопасную альтернативу. Команды ls и git status проходят.',
            ],
          },
        ],
      },
      en: {
        metaDescription: 'An Ocean pre-execute guard that blocks destructive shell commands and secret-file reads, logs every decision, and can approve one blocked command at a time.',
        blocks: [
          {
            heading: 'What the plugin does',
            items: [
              'The plugin reads a command before it runs and decides to allow it, deny it, or ask.',
              'It stops destructive shell commands, dangerous git operations, file deletion and reads of files that hold secrets.',
              'Every decision is written to a log. A blocked command can be approved one at a time.',
            ],
          },
          {
            heading: 'How to enable it',
            items: [
              'The plugin is in the Ocean catalog. Enable it on the Plugins page, in the profile.',
              'Once enabled, it watches every bash command.',
              'The settings page offers a preset: standard, strict or paranoid.',
            ],
          },
          {
            heading: 'Limits',
            items: [
              'This is a guard, not a sandbox.',
              'It does not see a command assembled at runtime through eval.',
              'Isolation needs an operating-system sandbox and a permission policy.',
              'Asking the agent to delete a folder outside the project does not run the command: the agent gets a reason and a safe alternative. ls and git status go through.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'semgrep',
    product: 'Semgrep',
    icon: 'shield-check',
    sourceUrl: OCEAN_REPO,
    title: {
      ru: 'Semgrep', en: 'Semgrep', zh: 'Semgrep', ja: 'Semgrep', es: 'Semgrep', fr: 'Semgrep', de: 'Semgrep', pt: 'Semgrep', ko: 'Semgrep',
    },
    description: {
      ru: 'Официальный Semgrep MCP в Ocean: findings из AppSec Platform через OAuth или API-токен либо локальный скан одной директории через semgrep mcp; только чтение, ограниченный вывод.',
      en: 'Official Semgrep MCP in Ocean: hosted AppSec Platform findings through OAuth or an API token, or a local semgrep mcp scan of one directory; reads only, bounded output.',
      zh: 'Ocean 中的官方 Semgrep MCP：通过 OAuth 或 API 令牌读取 AppSec Platform 的 findings，或用 semgrep mcp 对一个目录做本地扫描；只读，输出有上限。',
      ja: 'Ocean の公式 Semgrep MCP。OAuth または API トークンで AppSec Platform の findings を読むか、semgrep mcp で一つのディレクトリをローカルにスキャンします。読み取り専用で、出力は制限されます。',
      es: 'Semgrep MCP oficial en Ocean: hallazgos de AppSec Platform mediante OAuth o un token de API, o un escaneo local de un directorio con semgrep mcp; solo lectura y salida acotada.',
      fr: 'Semgrep MCP officiel dans Ocean : résultats AppSec Platform via OAuth ou un jeton d’API, ou un scan local d’un répertoire avec semgrep mcp ; lecture seule, sortie bornée.',
      de: 'Offizielles Semgrep MCP in Ocean: Findings der AppSec Platform über OAuth oder ein API-Token, oder ein lokaler Scan eines Verzeichnisses mit semgrep mcp; nur Lesen, begrenzte Ausgabe.',
      pt: 'Semgrep MCP oficial no Ocean: achados da AppSec Platform via OAuth ou token de API, ou uma varredura local de um diretório com semgrep mcp; somente leitura, saída limitada.',
      ko: 'Ocean의 공식 Semgrep MCP입니다. OAuth 또는 API 토큰으로 AppSec Platform findings를 읽거나, semgrep mcp로 디렉터리 하나를 로컬에서 스캔합니다. 읽기 전용이며 출력은 제한됩니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Официальный Semgrep MCP в Ocean: findings AppSec Platform через OAuth или API-токен, либо локальный скан одной папки через semgrep mcp. Только чтение.',
        blocks: [
          {
            heading: 'Что делает плагин',
            items: [
              'Плагин подключает Ocean к официальному серверу Semgrep. Агент ищет уязвимости в коде по готовым правилам или по вашему правилу.',
              'Облачный режим читает findings из AppSec Platform.',
              'Локальный режим сканирует одну директорию через semgrep mcp.',
              'Оба режима только читают, вывод ограничен.',
            ],
          },
          {
            heading: 'Как включить',
            items: [
              'Плагин есть в каталоге Ocean. Включите его на странице «Плагины».',
              'В облачном режиме войдите через OAuth или вставьте токен Web API либо токен только для чтения.',
              'В локальном режиме нужен установленный semgrep: укажите папку и подключите её.',
            ],
          },
          {
            heading: 'Границы',
            items: [
              'Облачный режим идёт через адрес только для чтения: сервер сам скрывает запись.',
              'Локальный режим работает без токена и читает только указанную папку.',
            ],
          },
        ],
      },
      en: {
        metaDescription: 'Official Semgrep MCP in Ocean: AppSec Platform findings via OAuth or an API token, or a local semgrep mcp scan of one directory. Read-only, bounded output.',
        blocks: [
          {
            heading: 'What the plugin does',
            items: [
              'The plugin connects Ocean to the official Semgrep server. The agent looks for vulnerabilities in code with ready-made rules or with a rule of your own.',
              'The hosted mode reads findings from the AppSec Platform.',
              'The local mode scans one directory through semgrep mcp.',
              'Both modes only read, and the output is bounded.',
            ],
          },
          {
            heading: 'How to enable it',
            items: [
              'The plugin is in the Ocean catalog. Enable it on the Plugins page.',
              'In the hosted mode, sign in with OAuth or paste a Web API token or a read-only token.',
              'In the local mode, semgrep has to be installed: name a folder and connect it.',
            ],
          },
          {
            heading: 'Limits',
            items: [
              'The hosted mode uses a read-only address: the server hides writes itself.',
              'The local mode works without a token and reads only the folder you name.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'snyk',
    product: 'Snyk',
    icon: 'wrench',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'Snyk', en: 'Snyk', zh: 'Snyk', ja: 'Snyk', es: 'Snyk', fr: 'Snyk', de: 'Snyk', pt: 'Snyk', ko: 'Snyk' },
    description: {
      ru: 'Сканы зависимостей, кода, контейнеров, IaC, SBOM и секретов через официальный MCP-сервер Snyk CLI.',
      en: 'Snyk dependency, code, container, IaC, SBOM, and secret scans in Ocean through the official Snyk CLI MCP server.',
      zh: '通过官方 Snyk CLI MCP 服务器，在 Ocean 中扫描依赖、代码、容器、IaC、SBOM 和密钥。',
      ja: '公式の Snyk CLI MCP サーバーを通じて、依存関係、コード、コンテナ、IaC、SBOM、秘密情報をスキャンします。',
      es: 'Escaneos de dependencias, código, contenedores, IaC, SBOM y secretos en Ocean a través del servidor MCP oficial de Snyk CLI.',
      fr: 'Analyses de dépendances, de code, de conteneurs, d’IaC, de SBOM et de secrets dans Ocean via le serveur MCP officiel de Snyk CLI.',
      de: 'Scans von Abhängigkeiten, Code, Containern, IaC, SBOM und Geheimnissen in Ocean über den offiziellen MCP-Server der Snyk CLI.',
      pt: 'Varreduras de dependências, código, contêineres, IaC, SBOM e segredos no Ocean pelo servidor MCP oficial da Snyk CLI.',
      ko: '공식 Snyk CLI MCP 서버를 통해 의존성, 코드, 컨테이너, IaC, SBOM, 비밀을 스캔합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Сканы зависимостей, кода, контейнеров, IaC, SBOM и секретов через официальный MCP-сервер Snyk CLI. По умолчанию только чтение, CLI ставят заранее перед сканом.',
        blocks: [
          {
            heading: 'Что делает плагин',
            items: [
              'Плагин даёт агенту официальный MCP-сервер Snyk CLI.',
              'Через него доступны проверки зависимостей, лицензий и кода.',
              'В полном профиле добавляются контейнеры, инфраструктура, SBOM и секреты.',
            ],
          },
          {
            heading: 'Как включить',
            items: [
              'Плагин есть в каталоге Ocean. Включите его на странице «Плагины».',
              'Сервер работает внутри Snyk CLI, его нужно установить заранее.',
              'Затем вставьте токен на странице плагина или выполните snyk auth в терминале.',
            ],
          },
          {
            heading: 'Границы',
            items: [
              'По умолчанию только чтение: войти в аккаунт и отправить отзыв нельзя.',
              'Перед первым сканированием плагин спрашивает, доверяете ли вы папке: файлы уходят в Snyk.',
            ],
          },
        ],
      },
      en: {
        metaDescription: 'Snyk dependency, code, container, IaC, SBOM and secret scans through the official Snyk CLI MCP server in Ocean. The default mode only reads. Snyk CLI required.',
        blocks: [
          {
            heading: 'What the plugin does',
            items: [
              'The plugin gives the agent the official Snyk CLI MCP server.',
              'That covers checks of dependencies, licenses and code.',
              'The full profile also adds containers, infrastructure, SBOM and secrets.',
            ],
          },
          {
            heading: 'How to enable it',
            items: [
              'The plugin is in the Ocean catalog. Enable it on the Plugins page.',
              'The server runs inside the Snyk CLI, which has to be installed first.',
              'Then paste a token on the plugin page, or run snyk auth in a terminal.',
            ],
          },
          {
            heading: 'Limits',
            items: [
              'The default is read-only: signing in to the account and sending feedback are not available.',
              'Before the first scan the plugin asks whether you trust the folder: the files go to Snyk.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'sonarqube',
    product: 'SonarQube',
    icon: 'shield-check',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'SonarQube', en: 'SonarQube', zh: 'SonarQube', ja: 'SonarQube', es: 'SonarQube', fr: 'SonarQube', de: 'SonarQube', pt: 'SonarQube', ko: 'SonarQube' },
    description: {
      ru: 'Чтение проектов, статусов quality gate, issues и coverage из SonarQube через официальный SonarQube MCP.',
      en: 'Read SonarQube projects, quality gate status, issues, and coverage through the official SonarQube MCP server.',
      zh: '通过官方 SonarQube MCP 读取项目、quality gate 状态、issues 和 coverage。',
      ja: '公式の SonarQube MCP サーバーを通じて、プロジェクト、quality gate の状態、issues、coverage を読み取ります。',
      es: 'Lectura de proyectos, estado del quality gate, issues y coverage de SonarQube a través del servidor MCP oficial.',
      fr: 'Lecture des projets, de l’état du quality gate, des issues et de la couverture SonarQube via le serveur MCP officiel.',
      de: 'Liest Projekte, Quality-Gate-Status, Issues und Coverage aus SonarQube über den offiziellen SonarQube-MCP.',
      pt: 'Leitura de projetos, status do quality gate, issues e coverage do SonarQube pelo servidor MCP oficial.',
      ko: '공식 SonarQube MCP로 프로젝트, quality gate 상태, issues, coverage를 읽습니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Чтение проектов, статусов quality gate, issues и coverage из SonarQube через официальный MCP, из Cloud или своего Server. Нужен пользовательский токен.',
        blocks: [
          {
            heading: 'Что делает плагин',
            items: [
              'Плагин подключает Ocean к официальному серверу SonarQube.',
              'Агент читает проекты, статус quality gate, проблемы и покрытие.',
              'Источник может быть SonarQube Cloud или ваш SonarQube Server.',
            ],
          },
          {
            heading: 'Как включить',
            items: [
              'Плагин есть в каталоге Ocean. Включите его на странице «Плагины».',
              'Вход только по пользовательскому токену. Токен для анализа не подойдёт, OAuth недоступен.',
              'Создайте токен в SonarQube и вставьте его на странице плагина. Ocean токен не показывает.',
            ],
          },
          {
            heading: 'Границы',
            items: [
              'По умолчанию только чтение: смена статуса проблемы даже не регистрируется.',
              'Если включить запись, каждое изменение агент согласует с вами.',
            ],
          },
        ],
      },
      en: {
        metaDescription: 'Read SonarQube projects, quality gate status, issues and coverage through the official MCP, from Cloud or your Server. Sign in with a user token. Not OAuth.',
        blocks: [
          {
            heading: 'What the plugin does',
            items: [
              'The plugin connects Ocean to the official SonarQube server.',
              'The agent reads projects, quality gate status, issues and coverage.',
              'The source can be SonarQube Cloud or your own SonarQube Server.',
            ],
          },
          {
            heading: 'How to enable it',
            items: [
              'The plugin is in the Ocean catalog. Enable it on the Plugins page.',
              'Sign-in uses a user token only. An analysis token does not work, and OAuth is not available.',
              'Create the token in SonarQube and paste it on the plugin page. Ocean does not display the token.',
            ],
          },
          {
            heading: 'Limits',
            items: [
              'The default is read-only: changing an issue status is not even registered.',
              'If you turn writes on, the agent confirms each change with you.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'clerk',
    product: 'Clerk',
    icon: 'key',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'Clerk', en: 'Clerk', zh: 'Clerk', ja: 'Clerk', es: 'Clerk', fr: 'Clerk', de: 'Clerk', pt: 'Clerk', ko: 'Clerk' },
    description: {
      ru: 'Приложения, конфигурация инстансов и чтение пользователей Clerk в Ocean через официальный MCP.',
      en: 'Clerk applications, instance configuration, and user reads in Ocean through the official MCP server.',
      zh: '通过官方 MCP，在 Ocean 中查看 Clerk 应用、实例配置并读取用户。',
      ja: '公式 MCP を通じて、Clerk のアプリケーション、インスタンス設定、ユーザーの読み取りを Ocean で行います。',
      es: 'Aplicaciones de Clerk, configuración de instancias y lectura de usuarios en Ocean a través del MCP oficial.',
      fr: 'Applications Clerk, configuration des instances et lecture des utilisateurs dans Ocean via le serveur MCP officiel.',
      de: 'Clerk-Anwendungen, Instanzkonfiguration und das Lesen von Benutzern in Ocean über den offiziellen MCP.',
      pt: 'Aplicativos Clerk, configuração de instâncias e leitura de usuários no Ocean pelo MCP oficial.',
      ko: '공식 MCP를 통해 Ocean에서 Clerk 애플리케이션, 인스턴스 구성, 사용자 읽기를 합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Приложения, конфигурация инстансов и чтение пользователей Clerk в Ocean через официальный MCP. Вход по OAuth в браузере. По умолчанию только чтение данных.',
        blocks: [
          {
            heading: 'Что делает плагин',
            items: [
              'Плагин подключает Ocean к официальному MCP-серверу Clerk.',
              'Агент показывает приложения, конфигурацию инстанса и находит пользователя по идентификатору.',
            ],
          },
          {
            heading: 'Как включить',
            items: [
              'Плагин есть в каталоге Ocean. Включите его на странице «Плагины».',
              'На странице плагина нажмите «Войти»: OAuth откроет браузер, и вы выберете рабочее пространство.',
              'Статус показывает, подключено ли.',
            ],
          },
          {
            heading: 'Границы',
            items: [
              'По умолчанию плагин только читает.',
              'Создать или изменить пользователя агент может только с вашего разрешения.',
              'Для записи выключите режим только чтения и войдите заново. Каждое изменение проходит через карточку.',
              'Пользователя лучше искать по идентификатору: список возвращает настоящие имена и адреса электронной почты.',
            ],
          },
        ],
      },
      en: {
        metaDescription: 'Clerk applications, instance configuration and user reads in Ocean through the official MCP. OAuth sign-in in the browser. The default mode only reads.',
        blocks: [
          {
            heading: 'What the plugin does',
            items: [
              'The plugin connects Ocean to the official Clerk MCP server.',
              'The agent shows applications, instance configuration and finds a user by identifier.',
            ],
          },
          {
            heading: 'How to enable it',
            items: [
              'The plugin is in the Ocean catalog. Enable it on the Plugins page.',
              'On the plugin page, choose Sign in: OAuth opens the browser, and you pick a workspace.',
              'The status shows whether the connection is up.',
            ],
          },
          {
            heading: 'Limits',
            items: [
              'By default the plugin only reads.',
              'The agent can create or change a user only with your permission.',
              'For writes, turn off read-only mode and sign in again. Each change goes through a card.',
              'Look a user up by identifier: the list returns real names and email addresses.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'auth0',
    product: 'Auth0',
    icon: 'key',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'Auth0', en: 'Auth0', zh: 'Auth0', ja: 'Auth0', es: 'Auth0', fr: 'Auth0', de: 'Auth0', pt: 'Auth0', ko: 'Auth0' },
    description: {
      ru: 'Приложения, API, actions и формы одного тенанта Auth0 в Ocean через официальный Auth0 MCP server.',
      en: 'Applications, APIs, actions and forms of one Auth0 tenant in Ocean through the official Auth0 MCP server.',
      zh: '通过官方 Auth0 MCP 服务器，在 Ocean 中查看一个租户的应用、API、actions 和表单。',
      ja: '公式の Auth0 MCP サーバーを通じて、一つのテナントのアプリケーション、API、actions、フォームを Ocean で扱います。',
      es: 'Aplicaciones, API, actions y formularios de un tenant de Auth0 en Ocean a través del servidor MCP oficial de Auth0.',
      fr: 'Applications, API, actions et formulaires d’un tenant Auth0 dans Ocean via le serveur MCP officiel d’Auth0.',
      de: 'Anwendungen, APIs, Actions und Formulare eines Auth0-Tenants in Ocean über den offiziellen Auth0-MCP-Server.',
      pt: 'Aplicativos, APIs, actions e formulários de um tenant Auth0 no Ocean pelo servidor MCP oficial do Auth0.',
      ko: '공식 Auth0 MCP 서버를 통해 Ocean에서 테넌트 하나의 애플리케이션, API, actions, forms를 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Приложения, API, actions и формы одного тенанта Auth0 через официальный MCP. Вход по токену Management API, сервер запускается на вашей машине. Нужен Node.js.',
        blocks: [
          {
            heading: 'Что делает плагин',
            items: [
              'Плагин запускает официальный сервер Auth0 на вашей машине.',
              'Агент показывает приложения, API со scopes, actions и forms одного тенанта.',
            ],
          },
          {
            heading: 'Как включить',
            items: [
              'Плагин есть в каталоге Ocean. Включите его на странице «Плагины».',
              'Вход по токену Management API, не через браузер.',
              'Укажите домен тенанта, вставьте токен на странице плагина и сохраните.',
              'Чтобы запустить сервер, нужен Node.js.',
            ],
          },
          {
            heading: 'Границы',
            items: [
              'По умолчанию сервер работает только на чтение, токен привязан к тенанту.',
              'Создать приложение или развернуть action агент может только после вашего подтверждения.',
              'Удалить что-либо или прочитать логи здесь нельзя.',
            ],
          },
        ],
      },
      en: {
        metaDescription: 'Applications, APIs, actions and forms of one Auth0 tenant through the official MCP. A Management API token signs in, and the server runs on your machine.',
        blocks: [
          {
            heading: 'What the plugin does',
            items: [
              'The plugin runs the official Auth0 server on your machine.',
              'The agent shows applications, APIs with scopes, actions and forms of one tenant.',
            ],
          },
          {
            heading: 'How to enable it',
            items: [
              'The plugin is in the Ocean catalog. Enable it on the Plugins page.',
              'Sign-in uses a Management API token, not the browser.',
              'Enter the tenant domain, paste the token on the plugin page and save.',
              'Starting the server needs Node.js.',
            ],
          },
          {
            heading: 'Limits',
            items: [
              'By default the server is read-only, and the token is bound to the tenant.',
              'The agent can create an application or deploy an action only after you confirm.',
              'Deleting anything, or reading logs, is not available here.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'aegis',
    product: 'Aegis',
    icon: 'grid',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'Aegis', en: 'Aegis', zh: 'Aegis', ja: 'Aegis', es: 'Aegis', fr: 'Aegis', de: 'Aegis', pt: 'Aegis', ko: 'Aegis' },
    description: {
      ru: 'Aegis Method Pack: 23 навыка, которые заставляют агента сверяться с реальной базой проекта, доказывать завершение свежими доказательствами и не усложнять простые задачи. Плюс Python-помощники установки и рабочего пространства.',
      en: 'Aegis Method Pack: 23 skills that make an agent plan against the real baseline, prove completion with fresh evidence and leave simple tasks alone, plus the Python install and workspace helpers.',
      zh: 'Aegis Method Pack：23 个技能，让智能体对照真实项目基线来计划，用新的证据证明完成，并放过简单任务。另有 Python 安装和工作区助手。',
      ja: 'Aegis Method Pack。23 のスキルが、エージェントに実際のベースラインとの照合、新しい証拠による完了の証明、単純なタスクを複雑にしないことを求めます。加えて Python のインストールとワークスペースの補助があります。',
      es: 'Aegis Method Pack: 23 habilidades que hacen que el agente se ajuste a la base real del proyecto, demuestre el cierre con pruebas recientes y no complique las tareas simples. Además, ayudantes de Python para la instalación y el espacio de trabajo.',
      fr: 'Aegis Method Pack : 23 skills qui font vérifier l’agent contre la base réelle du projet, prouver l’achèvement par des preuves fraîches et laisser les tâches simples simples. Plus des aides Python pour l’installation et l’espace de travail.',
      de: 'Aegis Method Pack: 23 Skills, die den Agenten an der realen Projektbasis ausrichten, den Abschluss mit frischen Belegen nachweisen und einfache Aufgaben nicht verkomplizieren. Dazu Python-Helfer für Installation und Arbeitsbereich.',
      pt: 'Aegis Method Pack: 23 habilidades que fazem o agente conferir a base real do projeto, provar a conclusão com evidências recentes e não complicar tarefas simples. Mais ajudantes em Python para instalação e espaço de trabalho.',
      ko: 'Aegis Method Pack: 에이전트가 실제 프로젝트 기준과 맞추고, 새 증거로 완료를 증명하며, 단순한 작업을 복잡하게 만들지 않게 하는 스킬 23개입니다. Python 설치와 작업 공간 도우미도 있습니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Aegis Method Pack: 23 навыка. Агент сверяется с базой проекта, доказывает завершение свежими доказательствами и не усложняет простые задачи. Это не принуждение.',
        blocks: [
          {
            heading: 'Что делает плагин',
            items: [
              'Aegis Method Pack меняет не то, что агент знает, а то, как он работает с кодом.',
              'В пакете 23 навыка. Сначала агент смотрит, кто владеет кодом и где границы, и только потом правит.',
              'Готовой задачу он называет только со свежей проверкой.',
              'В комплекте есть Python-помощники установки и рабочего пространства.',
            ],
          },
          {
            heading: 'Как включить',
            items: [
              'Плагин есть в каталоге Ocean. Включите его на странице «Плагины», и навыки появятся у агента.',
              'Маршрутизатор using-aegis сам подбирает навык под фазу задачи.',
            ],
          },
          {
            heading: 'Границы',
            items: [
              'Архитектурные решения записываются, ревью — отдельная роль.',
              'Это инструкция, а не принуждение: шаг всё ещё можно пропустить.',
            ],
          },
        ],
      },
      en: {
        metaDescription: 'Aegis Method Pack: 23 skills. The agent checks the real project baseline, proves completion with fresh evidence, and leaves simple tasks alone. It is guidance.',
        blocks: [
          {
            heading: 'What the plugin does',
            items: [
              'Aegis Method Pack changes how the agent works with code, not what the agent knows.',
              'The pack has 23 skills. The agent looks at who owns the code and where the boundaries are before it edits.',
              'It calls a task done only with a fresh check.',
              'Python helpers for install and the workspace are included.',
            ],
          },
          {
            heading: 'How to enable it',
            items: [
              'The plugin is in the Ocean catalog. Enable it on the Plugins page, and the skills show up for the agent.',
              'The using-aegis router picks a skill for the phase of the task.',
            ],
          },
          {
            heading: 'Limits',
            items: [
              'Architecture decisions are recorded, and review is a separate role.',
              'This is guidance, not enforcement: a step can still be skipped.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'brooks-lint',
    product: 'brooks-lint',
    icon: 'grid',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'brooks-lint', en: 'brooks-lint', zh: 'brooks-lint', ja: 'brooks-lint', es: 'brooks-lint', fr: 'brooks-lint', de: 'brooks-lint', pt: 'brooks-lint', ko: 'brooks-lint' },
    description: {
      ru: 'Шесть рабочих процессов качества кода: ревью, аудит архитектуры, техдолг, качество тестов, сводная панель здоровья и ограниченный sweep. Диагноз ставит агент; файлы меняет только sweep.',
      en: 'Six code-quality workflows — review, architecture audit, tech debt, test quality, health dashboard and bounded sweep — grounded in twelve engineering books. Diagnosis is done by the agent; only sweep writes files.',
      zh: '六项代码质量流程：评审、架构审计、技术债、测试质量、健康面板和有限的 sweep。诊断由智能体完成；只有 sweep 会改文件。',
      ja: '六つのコード品質ワークフロー。レビュー、アーキテクチャ監査、技術的負債、テスト品質、健全性ダッシュボード、範囲を限った sweep。診断はエージェントが行い、ファイルを変えるのは sweep だけです。',
      es: 'Seis flujos de calidad del código: revisión, auditoría de arquitectura, deuda técnica, calidad de las pruebas, panel de salud y un sweep acotado. El diagnóstico lo hace el agente; solo sweep modifica archivos.',
      fr: 'Six processus de qualité du code : revue, audit d’architecture, dette technique, qualité des tests, tableau de santé et sweep borné. Le diagnostic est fait par l’agent ; seul sweep modifie des fichiers.',
      de: 'Sechs Arbeitsabläufe für Codequalität: Review, Architektur-Audit, technische Schulden, Testqualität, Gesundheitsübersicht und ein begrenzter Sweep. Die Diagnose stellt der Agent; Dateien ändert nur der Sweep.',
      pt: 'Seis fluxos de qualidade de código: revisão, auditoria de arquitetura, dívida técnica, qualidade dos testes, painel de saúde e um sweep limitado. O diagnóstico é do agente; só o sweep altera arquivos.',
      ko: '여섯 가지 코드 품질 작업입니다. 리뷰, 아키텍처 감사, 기술 부채, 테스트 품질, 상태 패널, 제한된 sweep. 진단은 에이전트가 하고, 파일을 바꾸는 것은 sweep뿐입니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Шесть процессов качества кода по двенадцати книгам: ревью, аудит, техдолг, тесты, здоровье и ограниченный sweep. Файлы меняет только sweep. Автофикс выключен.',
        blocks: [
          {
            heading: 'Что делает плагин',
            items: [
              'Плагин даёт агенту шесть рабочих процессов на основе двенадцати книг: ревью, аудит архитектуры, техдолг, тесты, здоровье и ремонт.',
              'Навыки называются brooks-review, brooks-audit и далее по тому же ряду.',
              'Каждая находка идёт по схеме: симптом, источник, последствия, лечение.',
              'Диагноз ставит агент. Файлы меняет только sweep.',
            ],
          },
          {
            heading: 'Как включить',
            items: [
              'Плагин есть в каталоге Ocean. Включите его на странице «Плагины».',
              'После включения можно попросить разобрать дифф и получить отчёт.',
            ],
          },
          {
            heading: 'Границы',
            items: [
              'Автофикс выключен: пять процессов только читают.',
              'Ремонт делает один brooks-sweep, не больше трёх кругов.',
              'Это методика, а не статический анализатор: дефект можно пропустить.',
            ],
          },
        ],
      },
      en: {
        metaDescription: 'Six code-quality workflows from twelve engineering books: review, audit, tech debt, tests, health and a bounded sweep. Only that sweep writes files in Ocean.',
        blocks: [
          {
            heading: 'What the plugin does',
            items: [
              'The plugin gives the agent six workflows grounded in twelve engineering books: review, architecture audit, tech debt, tests, health and repair.',
              'The skills are brooks-review, brooks-audit and the rest of that set.',
              'Each finding follows one shape: symptom, source, consequences, treatment.',
              'The agent makes the diagnosis. Only sweep writes files.',
            ],
          },
          {
            heading: 'How to enable it',
            items: [
              'The plugin is in the Ocean catalog. Enable it on the Plugins page.',
              'Once it is on, you can ask for a reading of a diff and get a report.',
            ],
          },
          {
            heading: 'Limits',
            items: [
              'Autofix is off: five workflows only read.',
              'Repair is brooks-sweep alone, and it stops after three rounds.',
              'This is a method, not a static analyzer: a defect can be missed.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'archify',
    product: 'Archify',
    icon: 'grid',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'Archify', en: 'Archify', zh: 'Archify', ja: 'Archify', es: 'Archify', fr: 'Archify', de: 'Archify', pt: 'Archify', ko: 'Archify' },
    description: {
      ru: 'Схемы архитектуры, потоков, последовательностей, ERD и таймлайнов как самостоятельные HTML-страницы; проверка архитектуры репозитория.',
      en: 'Architecture, workflow, sequence, ERD and timeline diagrams as standalone HTML, plus repository architecture health inspection.',
      zh: '把架构、流程、时序、ERD 和时间线画成独立的 HTML 页面，并检查仓库的架构状况。',
      ja: 'アーキテクチャ、フロー、シーケンス、ERD、タイムラインを独立した HTML ページにし、リポジトリのアーキテクチャも点検します。',
      es: 'Diagramas de arquitectura, flujos, secuencias, ERD y líneas de tiempo como páginas HTML independientes, más una revisión de la arquitectura del repositorio.',
      fr: 'Schémas d’architecture, de flux, de séquence, ERD et chronologies en pages HTML autonomes, plus un contrôle de l’architecture du dépôt.',
      de: 'Architektur-, Ablauf-, Sequenz-, ERD- und Zeitachsen-Diagramme als eigene HTML-Seiten, plus eine Prüfung der Architektur des Repositorys.',
      pt: 'Diagramas de arquitetura, fluxos, sequência, ERD e linhas do tempo como páginas HTML independentes, além da inspeção da arquitetura do repositório.',
      ko: '아키텍처, 흐름, 시퀀스, ERD, 타임라인을 독립 HTML 페이지로 만들고, 저장소 아키텍처 상태도 검사합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Схемы архитектуры, потоков, последовательностей, ERD и таймлайнов отдельными HTML-страницами, плюс проверка архитектуры репозитория. Ключи и настройки не нужны.',
        blocks: [
          {
            heading: 'Что делает плагин',
            items: [
              'Плагин даёт агенту навык. По описанию системы или по репозиторию он строит проверенную схему и отдаёт одну HTML-страницу.',
              'Каталог называет схемы архитектуры, потоков, последовательностей, ERD и таймлайнов, а также проверку архитектуры репозитория.',
              'В ролике названы десять типов, от архитектуры и процессов до ERD, классов и таймлайна. Отдельный режим смотрит код и показывает здоровье архитектуры.',
            ],
          },
          {
            heading: 'Как включить',
            items: [
              'Плагин есть в каталоге Ocean. Включите его на странице «Плагины».',
              'Настроек и ключей не нужно. Опишите систему.',
              'Агент выбирает тип, проверяет схему и после подтверждения команды сохраняет HTML в папку проекта.',
            ],
          },
        ],
      },
      en: {
        metaDescription: 'Architecture, workflow, sequence, ERD and timeline diagrams as standalone HTML pages, plus a health check of the repository\'s architecture. No keys required.',
        blocks: [
          {
            heading: 'What the plugin does',
            items: [
              'The plugin gives the agent a skill. From a description of a system, or from a repository, it builds a checked diagram and returns one HTML page.',
              'The catalog names architecture, workflow, sequence, ERD and timeline diagrams, plus a check of the repository architecture.',
              'The reel names ten types, from architecture and processes to ERD, classes and a timeline. A separate mode reads the code and shows architecture health.',
            ],
          },
          {
            heading: 'How to enable it',
            items: [
              'The plugin is in the Ocean catalog. Enable it on the Plugins page.',
              'No settings and no keys. Describe the system.',
              'The agent picks a type, checks the diagram and, after you confirm the command, saves the HTML into the project folder.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'answer-me-with-html',
    product: 'Answer me with HTML',
    icon: 'type',
    sourceUrl: OCEAN_REPO,
    title: {
      ru: 'Ответ одной HTML-страницей',
      en: 'Answer me with HTML',
      zh: '用一页 HTML 作答',
      ja: '一枚の HTML ページで答える',
      es: 'Respuesta en una página HTML',
      fr: 'Réponse en une page HTML',
      de: 'Antwort auf einer HTML-Seite',
      pt: 'Resposta em uma página HTML',
      ko: 'HTML 한 페이지로 답하기',
    },
    description: {
      ru: 'Превращает ответ в наглядную одностраничную HTML-страницу: модель пишет короткий черновик в Markdown, а встроенный CLI am собирает страницу со схемами, графиками, таблицами и тёмной темой.',
      en: 'Turns an answer into a one-page visual HTML explainer: the model writes a short Markdown draft and the bundled am CLI builds the page with diagrams, charts, tables and dark mode.',
      zh: '把回答变成一页直观的 HTML：模型先写一段短的 Markdown 草稿，随附的 am CLI 再生成带示意图、图表、表格和深色主题的页面。',
      ja: '回答を一枚の見やすい HTML にします。モデルが短い Markdown の下書きを書き、同梱の am CLI が図、グラフ、表、ダークテーマ付きのページを組み立てます。',
      es: 'Convierte la respuesta en una página HTML visual: el modelo escribe un borrador breve en Markdown y el CLI am incluido arma la página con diagramas, gráficos, tablas y tema oscuro.',
      fr: 'Transforme la réponse en une page HTML lisible : le modèle écrit un court brouillon Markdown et le CLI am fourni assemble la page avec schémas, graphiques, tableaux et thème sombre.',
      de: 'Macht aus der Antwort eine anschauliche HTML-Seite: Das Modell schreibt einen kurzen Markdown-Entwurf, und das mitgelieferte CLI am baut die Seite mit Diagrammen, Grafiken, Tabellen und dunklem Thema.',
      pt: 'Transforma a resposta em uma página HTML visual: o modelo escreve um rascunho curto em Markdown e o CLI am incluído monta a página com diagramas, gráficos, tabelas e tema escuro.',
      ko: '답을 한 장의 HTML 페이지로 바꿉니다. 모델이 짧은 Markdown 초안을 쓰고, 함께 제공되는 am CLI가 도식, 차트, 표, 어두운 테마가 있는 페이지를 만듭니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Превращает ответ в одну HTML-страницу. Модель пишет короткий черновик в Markdown, а CLI am собирает схемы, графики, таблицы и тёмную тему. Без ключа и аккаунта.',
        blocks: [
          {
            heading: 'Что делает плагин',
            items: [
              'Плагин превращает ответ в одну HTML-страницу: схемы, таблицы, сравнения и тёмная тема. Это один файл.',
              'Модель пишет короткий черновик в Markdown, а команда am собирает страницу: раскладку, цвета и координаты схем.',
              'HTML руками не пишется.',
            ],
          },
          {
            heading: 'Как включить',
            items: [
              'Плагин есть в каталоге Ocean. Включите его на странице «Плагины», и навык появится у агента.',
              'Ключ и аккаунт не нужны.',
              'Нужен Node.js 20 или новее.',
            ],
          },
        ],
      },
      en: {
        metaDescription: 'Turns an answer into one visual HTML page. The model writes a short Markdown draft, and the bundled am CLI adds diagrams, charts, tables and dark mode.',
        blocks: [
          {
            heading: 'What the plugin does',
            items: [
              'The plugin turns an answer into one HTML page: diagrams, tables, comparisons and a dark theme. It is one file.',
              'The model writes a short Markdown draft, and the am command builds the page: layout, colors and diagram coordinates.',
              'The HTML is not written by hand.',
            ],
          },
          {
            heading: 'How to enable it',
            items: [
              'The plugin is in the Ocean catalog. Enable it on the Plugins page, and the skill shows up for the agent.',
              'No key and no account.',
              'It needs Node.js 20 or newer.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'dsh-context',
    product: 'Context',
    icon: 'type',
    sourceUrl: OCEAN_REPO,
    title: {
      ru: 'Контекст',
      en: 'Context',
      zh: '上下文',
      ja: 'コンテキスト',
      es: 'Contexto',
      fr: 'Contexte',
      de: 'Kontext',
      pt: 'Contexto',
      ko: '컨텍스트',
    },
    description: {
      ru: 'Что модель несёт в следующий запрос — системные промпты, схемы инструментов и сообщения — и насколько это близко к окну.',
      en: 'What the model carries into the next request — system prompts, tool schemas, and messages — and how close it is to the window.',
      zh: '模型带入下一次请求的内容——系统提示、工具 schema 和消息——以及离上下文窗口还有多近。',
      ja: 'モデルが次のリクエストに持ち込むもの。システムプロンプト、ツールのスキーマ、メッセージ。そしてウィンドウにどれだけ近いか。',
      es: 'Lo que el modelo lleva a la siguiente solicitud —prompts de sistema, esquemas de herramientas y mensajes— y cuánto se acerca a la ventana.',
      fr: 'Ce que le modèle emporte dans la requête suivante — prompts système, schémas d’outils et messages — et à quelle distance se trouve la fenêtre.',
      de: 'Was das Modell in die nächste Anfrage mitnimmt — Systemprompts, Tool-Schemata und Nachrichten — und wie nah das am Fenster ist.',
      pt: 'O que o modelo leva para o próximo pedido — prompts de sistema, esquemas de ferramentas e mensagens — e quão perto isso está da janela.',
      ko: '모델이 다음 요청에 가져가는 것, 시스템 프롬프트, 도구 스키마, 메시지, 그리고 창에 얼마나 가까운지입니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Что модель несёт в следующий запрос: системные промпты, схемы инструментов и сообщения, и насколько эта нагрузка близка к окну контекста. Панель только читает.',
        blocks: [
          {
            heading: 'Что делает плагин',
            items: [
              'Панель Context показывает, что модель понесёт в следующий запрос: системные промпты, схемы инструментов и сообщения, и насколько это близко к окну.',
              'Сначала общий счёт. Потом крупнейшие блоки: обычно один вставленный файл или длинный результат инструмента занимает больше всего.',
              'Процент и цвет показывают давление. За три четверти скоро сжатие, за девять десятых следующий длинный результат его вызовет.',
            ],
          },
          {
            heading: 'Как включить',
            items: [
              'Плагин есть в каталоге Ocean. Включите его на странице «Плагины».',
              'Настроек нет.',
            ],
          },
          {
            heading: 'Границы',
            items: [
              'Панель только читает.',
              'Агент её не видит.',
              'Если окно заполняется, не вставляйте огромный файл.',
            ],
          },
        ],
      },
      en: {
        metaDescription: 'What the model carries into the next request: system prompts, tool schemas and messages, and how close that load sits to the context window. No settings.',
        blocks: [
          {
            heading: 'What the plugin does',
            items: [
              'The Context panel shows what the model will carry into the next request: system prompts, tool schemas and messages, and how close that is to the window.',
              'First the overall count. Then the largest blocks: usually one pasted file or a long tool result takes the most.',
              'A percent and a color show the pressure. Past three quarters, compression is close. Past nine tenths, the next long result triggers it.',
            ],
          },
          {
            heading: 'How to enable it',
            items: [
              'The plugin is in the Ocean catalog. Enable it on the Plugins page.',
              'There are no settings.',
            ],
          },
          {
            heading: 'Limits',
            items: [
              'The panel only reads.',
              'The agent does not see it.',
              'When the window is filling up, do not paste a huge file.',
            ],
          },
        ],
      },
    },
  },
] as const satisfies readonly PluginPage[];

export const PLUGIN_PAGES = [...PUBLISHED_PLUGIN_PAGES, ...DEC21_PAGES, ...JAN_PAGES, ...JAN04_PAGES] as const satisfies readonly PluginPage[];

export type PluginSlug = (typeof PLUGIN_PAGES)[number]['slug'];

/** The record for a slug, or `undefined` when the site has no such page. */
export function pluginPage(slug: string): (typeof PLUGIN_PAGES)[number] | undefined {
  return PLUGIN_PAGES.find(plugin => plugin.slug === slug);
}

/** Locales a templated plugin page publishes. Other locales link to English. */
export function pluginPageLocales(): readonly Locale[] {
  return ['ru', 'en'] as const;
}
