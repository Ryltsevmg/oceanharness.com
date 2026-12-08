import type { PluginPage } from './plugin-pages.ts';

/**
 * Plugin pages for reels 63–82, the last twenty of the reel list.
 *
 * Card copy matches `v1/current.json`. The body adds only the checked reel script. Where the reel and the
 * catalog describe different work, the page follows the catalog.
 */

const OCEAN_REPO = 'https://github.com/Ryltsevmg/Ocean/';
const CATALOG_RU = 'Плагин есть в каталоге Ocean. Включите его на странице «Плагины».';
const CATALOG_EN = 'The plugin is in the Ocean catalog. Enable it on the Plugins page.';

const same = (name: string) => ({ ru: name, en: name, zh: name, ja: name, es: name, fr: name, de: name, pt: name, ko: name });

export const JAN04_PAGES = [
  {
    slug: 'next-ai-drawio',
    product: 'Next AI Draw.io',
    icon: 'palette',
    sourceUrl: OCEAN_REPO,
    title: same('Next AI Draw.io'),
    description: {
      ru: 'Диаграммы draw.io на живом холсте прямо из чата: чтение ручных правок, экспорт в .drawio, .png или .svg.',
      en: 'Draw draw.io diagrams on a live canvas from the chat, read hand edits back, and export to .drawio, .png, or .svg.',
      zh: '在聊天里的实时画布上绘制 draw.io 图，读回手工修改，并导出为 .drawio、.png 或 .svg。',
      ja: 'チャットのライブキャンバスで draw.io の図を描き、手直しを読み戻し、.drawio、.png、.svg に書き出します。',
      es: 'Dibuja diagramas draw.io en un lienzo en vivo desde el chat, lee las ediciones a mano y exporta a .drawio, .png o .svg.',
      fr: 'Dessine des diagrammes draw.io sur un canevas en direct depuis le chat, relit les retouches et exporte en .drawio, .png ou .svg.',
      de: 'Zeichnet draw.io-Diagramme auf einer Live-Leinwand aus dem Chat, liest manuelle Änderungen zurück und exportiert nach .drawio, .png oder .svg.',
      pt: 'Desenha diagramas draw.io numa tela ao vivo a partir do chat, lê edições manuais e exporta para .drawio, .png ou .svg.',
      ko: '채팅의 라이브 캔버스에서 draw.io 다이어그램을 그리고, 손으로 고친 내용을 읽으며, .drawio, .png, .svg로 내보냅니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Диаграммы draw.io на живом холсте через официальный MCP. Сервер через npx, без ключей. По умолчанию чтение. Удаление страницы и запись файла спросят разрешения.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин подключает официальный MCP-сервер Next AI Draw.io.', 'Агент рисует на живом холсте, видит ваши правки и проверяет себя скриншотом.', 'Результат экспортируется в PNG, .drawio или .svg.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Сервер стартует через npx, без ключей и без входа.', 'По умолчанию только чтение. Выключите этот режим, и все шестнадцать инструментов появятся сразу.'] },
          { heading: 'Границы', items: ['Рисует агент без вопросов: каждую смену можно отменить.', 'Удалить страницу, вернуть старую версию или записать файл он спросит.'] },
        ],
      },
      en: {
        metaDescription: 'draw.io diagrams on a live canvas through the official MCP. Starts via npx, no keys. Read-only by default. Deleting a page or writing a file asks first.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects the official Next AI Draw.io MCP server.', 'The agent draws on a live canvas, sees your edits, and checks itself with a screenshot.', 'The result exports to PNG, .drawio, or .svg.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'The server starts through npx, with no keys and no sign-in.', 'The default is read-only. Turn that mode off and all sixteen tools appear at once.'] },
          { heading: 'Limits', items: ['The agent draws without asking: each change can be undone.', 'Deleting a page, restoring an old version, or writing a file asks first.'] },
        ],
      },
    },
  },
  {
    slug: 'dsh-blender',
    product: 'DSH Blender',
    icon: 'play',
    sourceUrl: OCEAN_REPO,
    title: same('DSH Blender'),
    description: {
      ru: 'Управление живой сессией Blender из чата: инспекция сцены, Python, кадры и задания рендера или headless через Gateway upstream-пакета.',
      en: 'Drive a real Blender session from the chat: inspect the scene, run Python, capture frames, and submit render or headless jobs through the upstream Gateway.',
      zh: '从聊天驱动真实的 Blender 会话：检查场景、运行 Python、截取画面，并通过上游 Gateway 提交渲染或 headless 任务。',
      ja: 'チャットから実際の Blender セッションを操作します。シーンの確認、Python、フレーム、そして上流の Gateway 経由のレンダーまたは headless ジョブです。',
      es: 'Controla una sesión real de Blender desde el chat: inspecciona la escena, ejecuta Python, captura fotogramas y envía render o trabajos headless por el Gateway del paquete.',
      fr: 'Pilote une session Blender réelle depuis le chat : scène, Python, images, et rendus ou tâches headless via le Gateway du paquet en amont.',
      de: 'Steuert eine echte Blender-Sitzung aus dem Chat: Szene prüfen, Python, Frames und Render- oder Headless-Jobs über das Gateway des Upstream-Pakets.',
      pt: 'Comanda uma sessão real do Blender a partir do chat: inspeciona a cena, roda Python, captura quadros e envia render ou jobs headless pelo Gateway do pacote.',
      ko: '채팅에서 실제 Blender 세션을 다룹니다. 씬 검사, Python, 프레임, 그리고 업스트림 Gateway를 통한 렌더 또는 headless 작업입니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Сессия Blender из чата: сцена, Python и кадр через Gateway. Плагин только клиент. По умолчанию чтение. Код, рендер и удаление объектов спрашивают разрешение.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин даёт агенту шесть инструментов для вашего Blender.', 'Он осмотрит сцену, выполнит Python прямо в окне и снимет кадр с камеры.', 'Рендер или headless-задание уходит через Gateway upstream-пакета.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Плагин — только клиент. Запустите Gateway из пакета dsh-blender-plugin.', 'В Blender установите аддон, включите DSH Blender Bridge и нажмите «Подключить».'] },
          { heading: 'Границы', items: ['По умолчанию только чтение. Запись откроется, только когда выдадите права.', 'Код, рендер и удаление объектов всегда спрашивают разрешение.'] },
        ],
      },
      en: {
        metaDescription: 'A Blender session from chat: scene, Python, and a frame via the Gateway. The plugin is only a client. Read-only by default. Code, render, and delete always ask.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin gives the agent six tools for your Blender.', 'It inspects the scene, runs Python in the window, and captures a frame from the camera.', 'A render or a headless job goes through the upstream package Gateway.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'The plugin is only a client. Start the Gateway from the dsh-blender-plugin package.', 'In Blender, install the add-on, turn on DSH Blender Bridge, and press Connect.'] },
          { heading: 'Limits', items: ['The default is read-only. Writes open only when you grant the rights.', 'Code, a render, and deleting objects always ask permission.'] },
        ],
      },
    },
  },
  {
    slug: 'figma',
    product: 'Figma',
    icon: 'palette',
    sourceUrl: OCEAN_REPO,
    title: same('Figma'),
    description: {
      ru: 'Контекст дизайна, скриншоты, метаданные, переменные и маппинги Code Connect из локального MCP-сервера Figma; только чтение.',
      en: 'Design context, screenshots, metadata, variables, and Code Connect mappings from the local Figma MCP server; read-only.',
      zh: '从本地 Figma MCP 服务器读取设计上下文、截图、元数据、变量和 Code Connect 映射；只读。',
      ja: 'ローカルの Figma MCP サーバーから、デザインの文脈、スクリーンショット、メタデータ、変数、Code Connect の対応を読みます。読み取り専用です。',
      es: 'Contexto de diseño, capturas, metadatos, variables y mapeos de Code Connect del servidor MCP local de Figma; solo lectura.',
      fr: 'Contexte de design, captures, métadonnées, variables et correspondances Code Connect du serveur MCP local de Figma ; lecture seule.',
      de: 'Designkontext, Screenshots, Metadaten, Variablen und Code-Connect-Zuordnungen vom lokalen Figma-MCP-Server; nur Lesen.',
      pt: 'Contexto de design, capturas, metadados, variáveis e mapeamentos do Code Connect do servidor MCP local do Figma; somente leitura.',
      ko: '로컬 Figma MCP 서버에서 디자인 맥락, 스크린샷, 메타데이터, 변수, Code Connect 매핑을 읽습니다. 읽기 전용입니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Макет Figma через десктопный MCP: структура, стили, скриншот и Code Connect. Только чтение, без ключей. Хватит ссылки на фрейм. Чтения у Figma лимитированы.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин даёт агенту прочитать макет: структуру фрейма, стили и переменные, скриншот и Code Connect.', 'Code Connect — карта к вашим компонентам.', 'Файл он не трогает: только чтение.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Работает через десктопный сервер Figma. Удалённый пускает только своих клиентов.', 'Откройте файл, нажмите Shift D и включите десктопный MCP-сервер в правой панели. Без ключей.'] },
          { heading: 'Границы', items: ['Агенту хватит ссылки на фрейм.', 'Чтения у Figma лимитированы, поэтому просите контекст поменьше.'] },
        ],
      },
      en: {
        metaDescription: 'A Figma frame via the desktop MCP: structure, styles, a screenshot, and Code Connect. Read-only, no keys. A frame link is enough. Figma reads are limited.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin lets the agent read a frame: structure, styles and variables, a screenshot, and Code Connect.', 'Code Connect is a map to your components.', 'It does not touch the file. This is read-only.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'It works through the Figma desktop server. The remote server only accepts its own clients.', 'Open the file, press Shift D, and turn on the desktop MCP server in the right panel. No keys.'] },
          { heading: 'Limits', items: ['A link to the frame is enough.', 'Figma limits how much you can read, so ask for less context.'] },
        ],
      },
    },
  },
  {
    slug: 'framer',
    product: 'Framer',
    icon: 'type',
    sourceUrl: OCEAN_REPO,
    title: same('Framer'),
    description: {
      ru: 'Framer MCP через OAuth: документированные read-инструменты для сайтов, страниц и CMS, по умолчанию только чтение, запись с подтверждением.',
      en: 'Framer MCP through OAuth: documented read tools for sites, pages, and CMS, read-only by default, confirmed writes.',
      zh: '通过 OAuth 的 Framer MCP：站点、页面和 CMS 的已文档化读取工具，默认只读，写入需要确认。',
      ja: 'OAuth の Framer MCP。サイト、ページ、CMS の文書化された読み取りツールです。既定は読み取り専用で、書き込みは確認が必要です。',
      es: 'Framer MCP por OAuth: herramientas de lectura documentadas para sitios, páginas y CMS, solo lectura por defecto, escrituras confirmadas.',
      fr: 'Framer MCP via OAuth : outils de lecture documentés pour les sites, les pages et le CMS, lecture seule par défaut, écritures confirmées.',
      de: 'Framer-MCP über OAuth: dokumentierte Lesewerkzeuge für Sites, Seiten und CMS, standardmäßig nur Lesen, Schreiben mit Bestätigung.',
      pt: 'Framer MCP via OAuth: ferramentas de leitura documentadas para sites, páginas e CMS, somente leitura por padrão, escritas confirmadas.',
      ko: 'OAuth의 Framer MCP입니다. 사이트, 페이지, CMS의 문서화된 읽기 도구이며, 기본은 읽기 전용이고 쓰기는 확인이 필요합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Сайт Framer через официальный MCP: анализ, снимок элемента и Framer AI. Вход OAuth, токены не видны. По умолчанию чтение. Публикация и CMS ждут подтверждения.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин подключает Ocean к официальному серверу Framer.', 'Восемь инструментов чтения: анализ и оптимизация сайта, снимок элемента и Framer AI.', 'Это документированные инструменты для сайтов, страниц и CMS.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Вход через OAuth: на странице плагина нажмите «Войти» и войдите в Framer.', 'Токены хранит Ocean, на странице их не видно.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение: пишущие инструменты даже не подключаются.', 'Публикации и правки CMS требуют выключить режим только чтения, и каждая запись просит подтверждение.'] },
        ],
      },
      en: {
        metaDescription: 'A Framer site through the official MCP: analysis, a snapshot, and Framer AI. OAuth, tokens hidden. Read-only by default. Publishing and CMS wait for a yes.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects Ocean to the official Framer server.', 'Eight read tools: site analysis and optimization, an element snapshot, and Framer AI.', 'These are the documented tools for sites, pages, and CMS.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Sign-in is OAuth: on the plugin page press Sign in and sign in to Framer.', 'Ocean stores the tokens. They are not shown on the page.'] },
          { heading: 'Limits', items: ['The default is read-only: write tools are not even connected.', 'Publishing and CMS edits need read-only turned off, and each write asks for confirmation.'] },
        ],
      },
    },
  },
  {
    slug: 'webflow',
    product: 'Webflow',
    icon: 'type',
    sourceUrl: OCEAN_REPO,
    title: same('Webflow'),
    description: {
      ru: 'Webflow MCP через OAuth: документированные read-инструменты для сайтов, страниц и CMS, по умолчанию только чтение, запись с подтверждением.',
      en: 'Webflow MCP through OAuth: documented read tools for sites, pages, and CMS, read-only by default, confirmed writes.',
      zh: '通过 OAuth 的 Webflow MCP：站点、页面和 CMS 的已文档化读取工具，默认只读，写入需要确认。',
      ja: 'OAuth の Webflow MCP。サイト、ページ、CMS の文書化された読み取りツールです。既定は読み取り専用で、書き込みは確認が必要です。',
      es: 'Webflow MCP por OAuth: herramientas de lectura documentadas para sitios, páginas y CMS, solo lectura por defecto, escrituras confirmadas.',
      fr: 'Webflow MCP via OAuth : outils de lecture documentés pour les sites, les pages et le CMS, lecture seule par défaut, écritures confirmées.',
      de: 'Webflow-MCP über OAuth: dokumentierte Lesewerkzeuge für Sites, Seiten und CMS, standardmäßig nur Lesen, Schreiben mit Bestätigung.',
      pt: 'Webflow MCP via OAuth: ferramentas de leitura documentadas para sites, páginas e CMS, somente leitura por padrão, escritas confirmadas.',
      ko: 'OAuth의 Webflow MCP입니다. 사이트, 페이지, CMS의 문서화된 읽기 도구이며, 기본은 읽기 전용이고 쓰기는 확인이 필요합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Сайт Webflow через официальный MCP: структура, ассеты и ответ из гайда. Вход OAuth, токен скрыт. По умолчанию чтение. Каждая запись идёт через карточку.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин подключает официальный MCP-сервер Webflow.', 'Агент снимает структуру элементов, видит ассеты и отвечает словами. Конструктор не открывается.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'На странице «Плагины» включите Webflow и нажмите «Войти». Это OAuth в браузере.', 'Токен сохранится в Ocean и не показывается.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение.', 'Сайты, страницы и CMS откроются, если выключить этот режим.', 'Каждая запись идёт через карточку подтверждения.'] },
        ],
      },
      en: {
        metaDescription: 'A Webflow site through the official MCP: structure, assets, and a guide answer. OAuth, token hidden. Read-only by default. Each write needs a confirmation card.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects the official Webflow MCP server.', 'The agent reads element structure, sees assets, and answers in words. The builder does not open.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'On the Plugins page, enable Webflow and press Sign in. That is OAuth in the browser.', 'The token is stored in Ocean and is not shown.'] },
          { heading: 'Limits', items: ['The default is read-only.', 'Sites, pages, and CMS open if you turn that mode off.', 'Each write goes through a confirmation card.'] },
        ],
      },
    },
  },
  {
    slug: 'wix',
    product: 'Wix',
    icon: 'type',
    sourceUrl: OCEAN_REPO,
    title: same('Wix'),
    description: {
      ru: 'Wix MCP через OAuth: чтение документации и сайтов, по умолчанию только чтение, запись с подтверждением.',
      en: 'Wix MCP through OAuth: documentation and site reads, read-only by default, confirmed writes.',
      zh: '通过 OAuth 的 Wix MCP：读取文档和站点，默认只读，写入需要确认。',
      ja: 'OAuth の Wix MCP。ドキュメントとサイトの読み取りです。既定は読み取り専用で、書き込みは確認が必要です。',
      es: 'Wix MCP por OAuth: lectura de documentación y sitios, solo lectura por defecto, escrituras confirmadas.',
      fr: 'Wix MCP via OAuth : lecture de la documentation et des sites, lecture seule par défaut, écritures confirmées.',
      de: 'Wix-MCP über OAuth: Dokumentation und Sites lesen, standardmäßig nur Lesen, Schreiben mit Bestätigung.',
      pt: 'Wix MCP via OAuth: leitura da documentação e dos sites, somente leitura por padrão, escritas confirmadas.',
      ko: 'OAuth의 Wix MCP입니다. 문서와 사이트를 읽으며, 기본은 읽기 전용이고 쓰기는 확인이 필요합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Сайты и документация Wix через официальный MCP: статьи, REST API и SDK. Вход OAuth, токены скрыты. По умолчанию чтение. Правка сайта ждёт подтверждения.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин подключает официальный MCP-сервер Wix.', 'Агент листает ваши сайты и документацию платформы: статьи, REST API, SDK, headless.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'На странице «Плагины» включите Wix и нажмите «Войти».', 'Вход через OAuth в браузере. Токены хранятся в Ocean и не показываются.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение.', 'Изменить сайт, загрузить картинку или вызвать API можно после включения записи.', 'Каждый вызов спросит разрешение.'] },
        ],
      },
      en: {
        metaDescription: 'Wix sites and docs through the official MCP: articles, REST, and SDK. OAuth, tokens hidden. Read-only by default. A site edit or API call waits for permission.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects the official Wix MCP server.', 'The agent lists your sites and the platform docs: articles, the REST API, the SDK, and headless.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'On the Plugins page, enable Wix and press Sign in.', 'Sign-in is OAuth in the browser. Tokens are stored in Ocean and are not shown.'] },
          { heading: 'Limits', items: ['The default is read-only.', 'Changing a site, uploading an image, or calling the API needs writes turned on.', 'Each call asks permission.'] },
        ],
      },
    },
  },
  {
    slug: 'tilda',
    product: 'Tilda',
    icon: 'type',
    sourceUrl: OCEAN_REPO,
    title: same('Tilda'),
    description: {
      ru: 'Проекты, страницы и контент сайта Tilda через официальный MCP-сервер Tilda; по умолчанию только чтение, публикация — с подтверждением.',
      en: 'Tilda projects, pages, and site content through the official Tilda MCP server; read-only by default, publishing needs confirmation.',
      zh: '通过官方 Tilda MCP 服务器查看项目、页面和站点内容；默认只读，发布需要确认。',
      ja: '公式の Tilda MCP サーバーでプロジェクト、ページ、サイトの内容を読みます。既定は読み取り専用で、公開は確認が必要です。',
      es: 'Proyectos, páginas y contenido del sitio Tilda a través del servidor MCP oficial; solo lectura por defecto, publicar pide confirmación.',
      fr: 'Projets, pages et contenu du site Tilda via le serveur MCP officiel ; lecture seule par défaut, la publication demande une confirmation.',
      de: 'Tilda-Projekte, Seiten und Site-Inhalt über den offiziellen Tilda-MCP; standardmäßig nur Lesen, Veröffentlichen braucht eine Bestätigung.',
      pt: 'Projetos, páginas e conteúdo do site Tilda pelo servidor MCP oficial; somente leitura por padrão, publicar pede confirmação.',
      ko: '공식 Tilda MCP 서버로 프로젝트, 페이지, 사이트 내용을 읽습니다. 기본은 읽기 전용이고, 게시는 확인이 필요합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Проекты и страницы Tilda через официальный MCP. Ключ из профиля дальше не показывается. По умолчанию записей нет. Изменение идёт карточкой: инструмент и проект.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин подключает официальный MCP Tilda.', 'Агент читает проекты, страницы и контент сайта, включая HTML: текст, стили, скрипты.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Вход по ключу. В профиле Tilda откройте раздел MCP-сервер, скопируйте ключ и вставьте его на странице плагина.', 'Дальше ключ не показывается.'] },
          { heading: 'Границы', items: ['По умолчанию записей у агента нет вообще.', 'Если включить запись, каждое изменение, включая публикацию, пройдёт через карточку с инструментом и проектом.'] },
        ],
      },
      en: {
        metaDescription: 'Tilda projects and pages through the official MCP. A profile key, not shown again. No writes by default. A change is a card that names the tool and the project.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects the official Tilda MCP.', 'The agent reads projects, pages, and site content, including the HTML: text, styles, and scripts.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Sign-in is by key. In the Tilda profile, open the MCP server section, copy the key, and paste it on the plugin page.', 'The key is not shown again.'] },
          { heading: 'Limits', items: ['By default the agent has no writes at all.', 'If you turn writes on, each change, including publishing, goes through a card that names the tool and the project.'] },
        ],
      },
    },
  },
  {
    slug: 'wordpress',
    product: 'WordPress',
    icon: 'type',
    sourceUrl: OCEAN_REPO,
    title: same('WordPress'),
    description: {
      ru: 'Сайты, записи, страницы, комментарии, медиа и статистика Jetpack из официального MCP-сервера WordPress.com по OAuth; по умолчанию только чтение, записи с подтверждением.',
      en: 'Sites, posts, pages, comments, media, and Jetpack Stats from the official WordPress.com MCP server over OAuth; read-only by default, confirmed writes.',
      zh: '通过 OAuth，从官方 WordPress.com MCP 服务器读取站点、文章、页面、评论、媒体和 Jetpack 统计；默认只读，写入需要确认。',
      ja: '公式の WordPress.com MCP サーバーから、OAuth でサイト、投稿、ページ、コメント、メディア、Jetpack 統計を読みます。既定は読み取り専用で、書き込みは確認が必要です。',
      es: 'Sitios, entradas, páginas, comentarios, medios y estadísticas de Jetpack del MCP oficial de WordPress.com por OAuth; solo lectura por defecto, escrituras confirmadas.',
      fr: 'Sites, articles, pages, commentaires, médias et statistiques Jetpack du serveur MCP officiel de WordPress.com via OAuth ; lecture seule par défaut, écritures confirmées.',
      de: 'Sites, Beiträge, Seiten, Kommentare, Medien und Jetpack-Statistik vom offiziellen WordPress.com-MCP über OAuth; standardmäßig nur Lesen, Schreiben mit Bestätigung.',
      pt: 'Sites, posts, páginas, comentários, mídia e estatísticas do Jetpack do MCP oficial do WordPress.com via OAuth; somente leitura por padrão, escritas confirmadas.',
      ko: '공식 WordPress.com MCP 서버에서 OAuth로 사이트, 글, 페이지, 댓글, 미디어, Jetpack 통계를 읽습니다. 기본은 읽기 전용이고 쓰기는 확인이 필요합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Посты, комментарии и Jetpack Stats WordPress.com через официальный MCP. Токен прячется после проверки. По умолчанию чтение. Публикация поста ждёт разрешения.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин подключает официальный MCP-сервер WordPress.com.', 'Агент читает сайты, посты, страницы, комментарии, медиа и статистику Jetpack.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Вход по токену доступа WordPress.com. Его выдаёт OAuth.', 'Вставьте токен на странице плагина и сохраните: плагин проверит его и спрячет в хранилище.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение.', 'Создать, отредактировать или опубликовать пост можно, только когда включена запись.', 'Каждый раз агент спросит разрешения.'] },
        ],
      },
      en: {
        metaDescription: 'WordPress.com posts, comments, and Jetpack through the official MCP. The token is hidden after a check. Read-only by default. Publishing waits for permission.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects the official WordPress.com MCP server.', 'The agent reads sites, posts, pages, comments, media, and Jetpack Stats.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Sign-in uses a WordPress.com access token. OAuth issues it.', 'Paste the token on the plugin page and save. The plugin checks it and hides it in storage.'] },
          { heading: 'Limits', items: ['The default is read-only.', 'Creating, editing, or publishing a post is possible only after writes are on.', 'Each time the agent asks permission.'] },
        ],
      },
    },
  },
  {
    slug: 'sanity',
    product: 'Sanity',
    icon: 'grid',
    sourceUrl: OCEAN_REPO,
    title: same('Sanity'),
    description: {
      ru: 'Аккаунт, проекты, схема, GROQ-чтения и документы Sanity через официальный MCP-сервер Sanity; по умолчанию только чтение, изменения — с подтверждением.',
      en: 'Sanity account, projects, schema, GROQ reads, and documents through the official Sanity MCP server; read-only by default, changes need confirmation.',
      zh: '通过官方 Sanity MCP 服务器查看账号、项目、schema、GROQ 读取和文档；默认只读，更改需要确认。',
      ja: '公式の Sanity MCP サーバーでアカウント、プロジェクト、スキーマ、GROQ の読み取り、ドキュメントを扱います。既定は読み取り専用で、変更は確認が必要です。',
      es: 'Cuenta, proyectos, esquema, lecturas GROQ y documentos de Sanity a través del MCP oficial; solo lectura por defecto, los cambios piden confirmación.',
      fr: 'Compte, projets, schéma, lectures GROQ et documents Sanity via le serveur MCP officiel ; lecture seule par défaut, les changements demandent une confirmation.',
      de: 'Sanity-Konto, Projekte, Schema, GROQ-Lesen und Dokumente über den offiziellen Sanity-MCP; standardmäßig nur Lesen, Änderungen brauchen eine Bestätigung.',
      pt: 'Conta, projetos, esquema, leituras GROQ e documentos do Sanity pelo MCP oficial; somente leitura por padrão, mudanças pedem confirmação.',
      ko: '공식 Sanity MCP 서버로 계정, 프로젝트, 스키마, GROQ 읽기, 문서를 다룹니다. 기본은 읽기 전용이고 변경은 확인이 필요합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Проекты, схема и документы Sanity через официальный MCP. Токен не показывается. Один GROQ возвращает до ста строк. По умолчанию документ изменить нельзя.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин подключает официальный MCP-сервер Sanity.', 'Агент видит аккаунт, проекты и схему, читает документы и сам пишет GROQ-запросы.', 'Один запрос возвращает не больше ста строк.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Вход по токену Sanity из OAuth. Вставьте его на странице плагина.', 'Токен хранится в Ocean и не показывается.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение: агент не может изменить ни один документ.', 'Если включить запись, каждое изменение документа агент сначала покажет в карточке.'] },
        ],
      },
      en: {
        metaDescription: 'Sanity projects, schema, and documents through the official MCP. The token is hidden. One GROQ query returns at most one hundred rows. Documents stay read-only.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects the official Sanity MCP server.', 'The agent sees the account, projects, and schema, reads documents, and writes the GROQ queries itself.', 'One query returns at most one hundred rows.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Sign-in uses a Sanity token from OAuth. Paste it on the plugin page.', 'The token is stored in Ocean and is not shown.'] },
          { heading: 'Limits', items: ['The default is read-only: the agent cannot change a document.', 'If you turn writes on, each document change is shown on a card first.'] },
        ],
      },
    },
  },
  {
    slug: 'contentful',
    product: 'Contentful',
    icon: 'grid',
    sourceUrl: OCEAN_REPO,
    title: same('Contentful'),
    description: {
      ru: 'Организации, space\'ы, environment\'ы и локали из официального MCP-сервера Contentful по OAuth; по умолчанию только чтение, create и delete с подтверждением.',
      en: 'Organizations, spaces, environments, and locales from the official Contentful MCP server over OAuth; read-only by default, confirmed create and delete actions.',
      zh: '通过 OAuth，从官方 Contentful MCP 服务器读取组织、space、环境和语言；默认只读，创建和删除需要确认。',
      ja: '公式の Contentful MCP サーバーから、OAuth で組織、space、環境、ロケールを読みます。既定は読み取り専用で、作成と削除は確認が必要です。',
      es: 'Organizaciones, spaces, entornos y locales del servidor MCP oficial de Contentful por OAuth; solo lectura por defecto, crear y borrar se confirman.',
      fr: 'Organisations, spaces, environnements et locales du serveur MCP officiel de Contentful via OAuth ; lecture seule par défaut, création et suppression confirmées.',
      de: 'Organisationen, Spaces, Environments und Locales vom offiziellen Contentful-MCP über OAuth; standardmäßig nur Lesen, Anlegen und Löschen mit Bestätigung.',
      pt: 'Organizações, spaces, ambientes e locales do servidor MCP oficial do Contentful via OAuth; somente leitura por padrão, criar e apagar são confirmados.',
      ko: '공식 Contentful MCP 서버에서 OAuth로 조직, space, 환경, 로케일을 읽습니다. 기본은 읽기 전용이고 만들기와 삭제는 확인이 필요합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Организации, space и локали Contentful через официальный MCP. Регион global или eu и токен. По умолчанию чтение. Новое окружение или удаление ждёт карточку.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин подключает официальный MCP-сервер Contentful.', 'Агент видит организации, space, окружения и локали.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Вход по токену доступа, который выдаёт OAuth Contentful.', 'Выберите регион, global или eu, вставьте токен на странице плагина и сохраните.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение.', 'Создать или удалить окружение и локаль можно только после включения записи.', 'Каждое действие подтвердит карточка.'] },
        ],
      },
      en: {
        metaDescription: 'Contentful organizations, spaces, and locales via the official MCP. Region global or eu, and a token. Read-only by default. A new environment waits for a card.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects the official Contentful MCP server.', 'The agent sees organizations, spaces, environments, and locales.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Sign-in uses an access token that Contentful OAuth issues.', 'Pick a region, global or eu, paste the token on the plugin page, and save.'] },
          { heading: 'Limits', items: ['The default is read-only.', 'Creating or deleting an environment or a locale is possible only after writes are on.', 'Each action is confirmed by a card.'] },
        ],
      },
    },
  },
  {
    slug: 'canva',
    product: 'Canva',
    icon: 'palette',
    sourceUrl: OCEAN_REPO,
    title: same('Canva'),
    description: {
      ru: 'Дизайны, папки, брендкиты, комментарии и ассеты из официального MCP-сервера Canva по OAuth; по умолчанию только чтение, записи с подтверждением.',
      en: 'Designs, folders, brand kits, comments, and assets from the official Canva MCP server over OAuth; read-only by default, confirmed writes.',
      zh: '通过 OAuth，从官方 Canva MCP 服务器读取设计、文件夹、品牌套件、评论和素材；默认只读，写入需要确认。',
      ja: '公式の Canva MCP サーバーから、OAuth でデザイン、フォルダ、ブランドキット、コメント、アセットを読みます。既定は読み取り専用で、書き込みは確認が必要です。',
      es: 'Diseños, carpetas, kits de marca, comentarios y recursos del servidor MCP oficial de Canva por OAuth; solo lectura por defecto, escrituras confirmadas.',
      fr: 'Designs, dossiers, kits de marque, commentaires et assets du serveur MCP officiel de Canva via OAuth ; lecture seule par défaut, écritures confirmées.',
      de: 'Designs, Ordner, Brand Kits, Kommentare und Assets vom offiziellen Canva-MCP über OAuth; standardmäßig nur Lesen, Schreiben mit Bestätigung.',
      pt: 'Designs, pastas, kits de marca, comentários e assets do servidor MCP oficial do Canva via OAuth; somente leitura por padrão, escritas confirmadas.',
      ko: '공식 Canva MCP 서버에서 OAuth로 디자인, 폴더, 브랜드 키트, 댓글, 에셋을 읽습니다. 기본은 읽기 전용이고 쓰기는 확인이 필요합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Дизайны, папки и бренд-кит Canva через официальный MCP. Токен проверяется и скрыт. По умолчанию чтение. Новый дизайн или экспорт ждёт карточку с именем.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин подключает официальный MCP-сервер Canva.', 'Агент находит дизайны и папки, читает бренд-киты, комментарии и ассеты. Редактор не открывается.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Токен доступа Canva выдаёт OAuth. Вставьте его на странице плагина и сохраните.', 'Плагин проверит токен и показывать его не будет.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение.', 'Создать дизайн, опубликовать шаблон или экспортировать файл можно после включения записи.', 'Каждый шаг идёт через карточку с именем дизайна.'] },
        ],
      },
      en: {
        metaDescription: 'Canva designs, folders, and a brand kit through the official MCP. The token is checked and hidden. Read-only by default. A new design waits for a named card.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects the official Canva MCP server.', 'The agent finds designs and folders and reads brand kits, comments, and assets. The editor does not open.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'OAuth issues a Canva access token. Paste it on the plugin page and save.', 'The plugin checks the token and does not show it.'] },
          { heading: 'Limits', items: ['The default is read-only.', 'Creating a design, publishing a template, or exporting a file needs writes turned on.', 'Each step goes through a card that names the design.'] },
        ],
      },
    },
  },
  {
    slug: 'fal',
    product: 'fal',
    icon: 'play',
    sourceUrl: OCEAN_REPO,
    title: same('fal'),
    description: {
      ru: 'Поиск моделей, схемы, цены и документация из MCP-релея fal; генерация и очередь включаются отдельно и требуют подтверждения.',
      en: 'Model search, schemas, pricing, and documentation from the fal MCP relay; generation and queue calls are opt-in and confirmed.',
      zh: '从 fal 的 MCP 中继搜索模型、查看 schema、价格和文档；生成和队列调用需单独开启并确认。',
      ja: 'fal の MCP リレーから、モデル検索、スキーマ、価格、ドキュメントを扱います。生成とキューは別途有効化し、確認が必要です。',
      es: 'Búsqueda de modelos, esquemas, precios y documentación del relay MCP de fal; la generación y la cola se activan aparte y se confirman.',
      fr: 'Recherche de modèles, schémas, prix et documentation du relais MCP fal ; génération et file d’attente sont opt-in et confirmées.',
      de: 'Modellsuche, Schemas, Preise und Dokumentation vom fal-MCP-Relay; Generierung und Queue sind opt-in und werden bestätigt.',
      pt: 'Busca de modelos, esquemas, preços e documentação do relay MCP do fal; geração e fila são opt-in e confirmadas.',
      ko: 'fal MCP 릴레이에서 모델 검색, 스키마, 가격, 문서를 다룹니다. 생성과 큐는 따로 켜야 하고 확인이 필요합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Каталог моделей fal: поиск, цена и документация. Вход OAuth, токен скрыт. По умолчанию только чтение. Генерация выключена, и запуск просит подтверждение.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин даёт агенту каталог моделей fal.', 'Агент найдёт модель под задачу, покажет цену и ответит по документации.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Нажмите «Войти». Войдите через OAuth в браузере и вернитесь.', 'Токен на странице не показывается.'] },
          { heading: 'Границы', items: ['По умолчанию плагин только читает. Генерация и очередь выключены.', 'После включения каждый запуск спросит подтверждение. Без вашего согласия кредит не потратится.'] },
        ],
      },
      en: {
        metaDescription: 'The fal model catalog: search, price, and docs. OAuth, token hidden. Read-only by default. Generation is off, and a run asks before any credit is spent.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin gives the agent the fal model catalog.', 'The agent finds a model for the task, shows the price, and answers from the documentation.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Press Sign in. Sign in with OAuth in the browser and come back.', 'The token is not shown on the page.'] },
          { heading: 'Limits', items: ['By default the plugin only reads. Generation and the queue are off.', 'After you turn them on, each run asks for confirmation. No credit is spent without your yes.'] },
        ],
      },
    },
  },
  {
    slug: 'replicate',
    product: 'Replicate',
    icon: 'play',
    sourceUrl: OCEAN_REPO,
    title: same('Replicate'),
    description: {
      ru: 'Поиск публичных моделей и список железа из MCP-сервера Replicate; создание prediction включается отдельно и требует подтверждения.',
      en: 'Public model search and hardware from the Replicate MCP server; creating a prediction is opt-in and confirmed.',
      zh: '从 Replicate MCP 服务器搜索公开模型并列出硬件；创建 prediction 需单独开启并确认。',
      ja: 'Replicate の MCP サーバーから公開モデルと実行ハードウェアを検索します。prediction の作成は別途有効化し、確認が必要です。',
      es: 'Búsqueda de modelos públicos y hardware del servidor MCP de Replicate; crear una prediction se activa aparte y se confirma.',
      fr: 'Recherche de modèles publics et matériel du serveur MCP Replicate ; créer une prediction est opt-in et confirmé.',
      de: 'Suche öffentlicher Modelle und Hardware vom Replicate-MCP; das Anlegen einer Prediction ist opt-in und wird bestätigt.',
      pt: 'Busca de modelos públicos e hardware do servidor MCP do Replicate; criar uma prediction é opt-in e confirmado.',
      ko: 'Replicate MCP 서버에서 공개 모델과 하드웨어를 찾습니다. prediction 만들기는 따로 켜야 하고 확인이 필요합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Модели Replicate и железо для запуска через официальный MCP. Вход OAuth. По умолчанию чтение. Платный prediction спрашивает каждый раз и не повторяется вслепую.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин даёт агенту каталог публичных моделей и список железа, на котором их можно запустить.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Нажмите «Войти». Войдите через OAuth в браузере и вернитесь в Ocean.'] },
          { heading: 'Границы', items: ['По умолчанию плагин только читает.', 'Создание prediction включается отдельным переключателем.', 'Каждый запуск платный, поэтому агент спрашивает каждый раз и никогда не повторяет запрос вслепую.'] },
        ],
      },
      en: {
        metaDescription: 'Replicate models and hardware through the official MCP. OAuth sign-in. Read-only by default. A paid prediction asks every time and is never repeated blindly.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin gives the agent the public model catalog and the hardware those models can run on.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Press Sign in. Sign in with OAuth in the browser and return to Ocean.'] },
          { heading: 'Limits', items: ['By default the plugin only reads.', 'Creating a prediction is a separate switch.', 'Each run is paid, so the agent asks every time and never repeats a request blindly.'] },
        ],
      },
    },
  },
  {
    slug: 'stability',
    product: 'Stability AI',
    icon: 'palette',
    sourceUrl: OCEAN_REPO,
    title: same('Stability AI'),
    description: {
      ru: 'Генерация изображений Stability AI через REST v2beta: по умолчанию только чтение, каждая генерация — с подтверждением и записью файла.',
      en: 'Stability AI image generation over the REST v2beta API: read-only by default, every generation confirmed and written to a file.',
      zh: '通过 REST v2beta 生成 Stability AI 图像：默认只读，每次生成都要确认并写入文件。',
      ja: 'REST v2beta で Stability AI の画像を生成します。既定は読み取り専用で、生成のたびに確認し、ファイルへ書き込みます。',
      es: 'Generación de imágenes de Stability AI por la API REST v2beta: solo lectura por defecto, cada generación se confirma y se escribe en un archivo.',
      fr: 'Génération d’images Stability AI via l’API REST v2beta : lecture seule par défaut, chaque génération est confirmée et écrite dans un fichier.',
      de: 'Stability-AI-Bilder über die REST-API v2beta: standardmäßig nur Lesen, jede Generierung wird bestätigt und in eine Datei geschrieben.',
      pt: 'Geração de imagens da Stability AI pela API REST v2beta: somente leitura por padrão, cada geração é confirmada e gravada num arquivo.',
      ko: 'REST v2beta로 Stability AI 이미지를 만듭니다. 기본은 읽기 전용이고, 생성마다 확인한 뒤 파일에 씁니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Картинки Stability AI через REST v2beta. Укажите папку и ключ, ключ скрыт. Генерация выключена. Каждая картинка ждёт подтверждения, отказ ничего не шлёт.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин учит агента генерировать изображения через официальный REST API v2beta.', 'Вы пишете промпт, картинка ложится в папку проекта, а агент называет путь.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Включите плагин, укажите папку для результатов и вставьте ключ Stability AI.', 'Ключ хранится в Ocean и на странице не показывается.'] },
          { heading: 'Границы', items: ['По умолчанию генерация выключена. Это режим только чтения.', 'Каждая картинка стоит кредиты, поэтому плагин спрашивает подтверждение и не повторяет запрос сам.', 'Отказ значит, что ничего не ушло.'] },
        ],
      },
      en: {
        metaDescription: 'Stability AI images over REST v2beta. Set a folder and a key; the key stays hidden. Generation is off. Each image costs credits and waits for your yes.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin teaches the agent to generate images through the official REST API v2beta.', 'You write a prompt, the image lands in a project folder, and the agent names the path.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Turn the plugin on, set the results folder, and paste a Stability AI key.', 'The key is stored in Ocean and is not shown on the page.'] },
          { heading: 'Limits', items: ['Generation is off by default. That is the read-only mode.', 'Each image costs credits, so the plugin asks for confirmation and does not repeat the request itself.', 'A refusal means nothing was sent.'] },
        ],
      },
    },
  },
  {
    slug: 'runway',
    product: 'Runway',
    icon: 'play',
    sourceUrl: OCEAN_REPO,
    title: same('Runway'),
    description: {
      ru: 'Инструменты конструктора сайтов Runway через официальный MCP-endpoint; по умолчанию чтение, запись — только после включения и подтверждения.',
      en: 'Runway site builder tools through the official MCP endpoint; reads by default, writes only when enabled and confirmed.',
      zh: '通过官方 MCP 端点使用 Runway 的站点构建工具；默认读取，写入仅在开启并确认后进行。',
      ja: '公式の MCP エンドポイント経由の Runway サイトビルダーです。既定は読み取りで、書き込みは有効化と確認のあとだけです。',
      es: 'Herramientas del constructor de sitios de Runway por el endpoint MCP oficial; lectura por defecto, escritura solo tras activarla y confirmarla.',
      fr: 'Outils du constructeur de sites Runway via l’endpoint MCP officiel ; lecture par défaut, écriture seulement après activation et confirmation.',
      de: 'Runway-Site-Builder über den offiziellen MCP-Endpunkt; standardmäßig Lesen, Schreiben nur nach Einschalten und Bestätigung.',
      pt: 'Ferramentas do construtor de sites da Runway pelo endpoint MCP oficial; leitura por padrão, escrita só depois de ativar e confirmar.',
      ko: '공식 MCP 엔드포인트의 Runway 사이트 빌더 도구입니다. 기본은 읽기이고, 쓰기는 켜고 확인한 뒤에만 됩니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Конструктор сайтов Runway через официальный MCP. Access token на странице плагина. По умолчанию чтение. Запись только после включения и подтверждения.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин подключает инструменты конструктора сайтов Runway через официальный MCP-endpoint.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Включите плагин и вставьте access token Runway на его странице.', 'Когда токен устареет, замените его там же.'] },
          { heading: 'Границы', items: ['По умолчанию доступно только чтение.', 'Запись появляется только после включения и каждого подтверждения.'] },
        ],
      },
      en: {
        metaDescription: 'Runway site builder tools through the official MCP. Paste the access token on the plugin page. Reads by default. Writes must be enabled and confirmed.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects Runway site builder tools through the official MCP endpoint.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Turn the plugin on and paste a Runway access token on its page.', 'When the token expires, replace it in the same place.'] },
          { heading: 'Limits', items: ['By default only reads are available.', 'Writes appear only after you enable them, and each one is confirmed.'] },
        ],
      },
    },
  },
  {
    slug: 'heygen',
    product: 'HeyGen',
    icon: 'play',
    sourceUrl: OCEAN_REPO,
    title: same('HeyGen'),
    description: {
      ru: 'Аккаунт, видео, голоса, группы аватаров и сессии Video Agent из MCP-сервера HeyGen; создание видео включается отдельно и требует подтверждения.',
      en: 'Account, videos, voices, avatar groups, and Video Agent sessions from the HeyGen MCP server; video creation is opt-in and confirmed.',
      zh: '从 HeyGen MCP 服务器查看账号、视频、声音、头像组和 Video Agent 会话；创建视频需单独开启并确认。',
      ja: 'HeyGen の MCP サーバーから、アカウント、動画、音声、アバターグループ、Video Agent セッションを扱います。動画の作成は別途有効化し、確認が必要です。',
      es: 'Cuenta, vídeos, voces, grupos de avatares y sesiones de Video Agent del servidor MCP de HeyGen; crear un vídeo se activa aparte y se confirma.',
      fr: 'Compte, vidéos, voix, groupes d’avatars et sessions Video Agent du serveur MCP HeyGen ; la création de vidéo est opt-in et confirmée.',
      de: 'Konto, Videos, Stimmen, Avatar-Gruppen und Video-Agent-Sitzungen vom HeyGen-MCP; Videoerstellung ist opt-in und wird bestätigt.',
      pt: 'Conta, vídeos, vozes, grupos de avatares e sessões do Video Agent do servidor MCP do HeyGen; criar um vídeo é opt-in e confirmado.',
      ko: 'HeyGen MCP 서버에서 계정, 영상, 음성, 아바타 그룹, Video Agent 세션을 다룹니다. 영상 만들기는 따로 켜야 하고 확인이 필요합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Аккаунт HeyGen: кредиты, видео, голоса и Video Agent. Вход OAuth. По умолчанию чтение. Платный рендер включается отдельно и каждый раз ждёт подтверждения.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин даёт агенту ваш аккаунт HeyGen: профиль и кредиты, видео, голоса, аватары и сессии Video Agent.', 'Рендер нового видео — только по разрешению.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Нажмите «Войти» и войдите через OAuth в браузере.'] },
          { heading: 'Границы', items: ['По умолчанию плагин только читает.', 'Создание видео включается отдельно.', 'Каждый платный рендер агент согласует с вами. Отказ значит, что ничего не отправилось.'] },
        ],
      },
      en: {
        metaDescription: 'A HeyGen account: credits, videos, voices, and Video Agent. OAuth sign-in. Read-only by default. A paid render is separate and waits for confirmation.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin gives the agent your HeyGen account: profile and credits, videos, voices, avatars, and Video Agent sessions.', 'A new video render happens only with permission.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Press Sign in and sign in with OAuth in the browser.'] },
          { heading: 'Limits', items: ['By default the plugin only reads.', 'Video creation is a separate switch.', 'Each paid render is confirmed with you. A refusal means nothing was sent.'] },
        ],
      },
    },
  },
  {
    slug: 'elevenlabs',
    product: 'ElevenLabs',
    icon: 'mic',
    sourceUrl: OCEAN_REPO,
    title: same('ElevenLabs'),
    description: {
      ru: 'Инструменты конструктора сайтов ElevenLabs через официальный MCP-endpoint; по умолчанию чтение, запись — только после включения и подтверждения.',
      en: 'ElevenLabs site builder tools through the official MCP endpoint; reads by default, writes only when enabled and confirmed.',
      zh: '通过官方 MCP 端点使用 ElevenLabs 的站点构建工具；默认读取，写入仅在开启并确认后进行。',
      ja: '公式の MCP エンドポイント経由の ElevenLabs サイトビルダーです。既定は読み取りで、書き込みは有効化と確認のあとだけです。',
      es: 'Herramientas del constructor de sitios de ElevenLabs por el endpoint MCP oficial; lectura por defecto, escritura solo tras activarla y confirmarla.',
      fr: 'Outils du constructeur de sites ElevenLabs via l’endpoint MCP officiel ; lecture par défaut, écriture seulement après activation et confirmation.',
      de: 'ElevenLabs-Site-Builder über den offiziellen MCP-Endpunkt; standardmäßig Lesen, Schreiben nur nach Einschalten und Bestätigung.',
      pt: 'Ferramentas do construtor de sites da ElevenLabs pelo endpoint MCP oficial; leitura por padrão, escrita só depois de ativar e confirmar.',
      ko: '공식 MCP 엔드포인트의 ElevenLabs 사이트 빌더 도구입니다. 기본은 읽기이고, 쓰기는 켜고 확인한 뒤에만 됩니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Конструктор сайтов ElevenLabs через официальный MCP. Access token на странице плагина. По умолчанию только чтение. Запись — после включения и подтверждения.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин подключает инструменты конструктора сайтов ElevenLabs через официальный MCP-endpoint.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Включите плагин и вставьте access token ElevenLabs на его странице.', 'Если токен отклонят, замените его там же.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение.', 'Запись появляется только после включения, и каждое действие подтверждается.'] },
        ],
      },
      en: {
        metaDescription: 'ElevenLabs site builder tools through the official MCP. Paste an access token on the plugin page. Reads by default. Writes must be enabled and confirmed.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects ElevenLabs site builder tools through the official MCP endpoint.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Turn the plugin on and paste an ElevenLabs access token on its page.', 'If the token is rejected, replace it in the same place.'] },
          { heading: 'Limits', items: ['The default is read-only.', 'Writes appear only after you enable them, and each action is confirmed.'] },
        ],
      },
    },
  },
  {
    slug: 'openmotion',
    product: 'OpenMotion',
    icon: 'play',
    sourceUrl: OCEAN_REPO,
    title: same('OpenMotion'),
    description: {
      ru: 'Шаблоны, проекты и медиа-инструменты локального OpenMotion через stdio MCP; по умолчанию только чтение.',
      en: 'Templates, projects, and media tools from the local OpenMotion runtime over stdio MCP; read-only by default.',
      zh: '通过 stdio MCP 使用本地 OpenMotion 运行时的模板、项目和媒体工具；默认只读。',
      ja: 'ローカルの OpenMotion ランタイムから、stdio MCP でテンプレート、プロジェクト、メディアツールを扱います。既定は読み取り専用です。',
      es: 'Plantillas, proyectos y herramientas de medios del runtime local de OpenMotion por MCP stdio; solo lectura por defecto.',
      fr: 'Modèles, projets et outils média du runtime local OpenMotion via MCP stdio ; lecture seule par défaut.',
      de: 'Vorlagen, Projekte und Media-Werkzeuge der lokalen OpenMotion-Runtime über stdio-MCP; standardmäßig nur Lesen.',
      pt: 'Modelos, projetos e ferramentas de mídia do runtime local do OpenMotion via MCP stdio; somente leitura por padrão.',
      ko: '로컬 OpenMotion 런타임의 템플릿, 프로젝트, 미디어 도구를 stdio MCP로 다룹니다. 기본은 읽기 전용입니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Локальный OpenMotion: шаблоны, превью и экспорт, не Remotion. Путь к рантайму и папка данных. По умолчанию чтение. Ключи провайдеров через Ocean не проходят.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин соединяет Ocean с локальным рантаймом OpenMotion по stdio MCP.', 'Это отдельный движок: собирает анимацию из шаблонов, показывает превью и экспортирует видео.', 'Это не Remotion, у него свой рендер.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Установите OpenMotion сами и укажите на странице плагина путь к рантайму и папку данных.', 'Плагин запустит его локально и заберёт инструменты.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение.', 'Платные медиа-инструменты выключены отдельным переключателем.', 'Ключи провайдеров живут в OpenMotion Studio и через Ocean не проходят.', 'Создать проект агент спросит.'] },
        ],
      },
      en: {
        metaDescription: 'Local OpenMotion: templates, preview, and export. Not Remotion. Set the runtime path and data folder. Read-only by default. Provider keys stay out of Ocean.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects Ocean to the local OpenMotion runtime over stdio MCP.', 'It is a separate engine: it builds animation from templates, shows a preview, and exports video.', 'This is not Remotion. It has its own render.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Install OpenMotion yourself and set the runtime path and the data folder on the plugin page.', 'The plugin starts it locally and takes the tools.'] },
          { heading: 'Limits', items: ['The default is read-only.', 'Paid media tools are off on a separate switch.', 'Provider keys live in OpenMotion Studio. They do not pass through Ocean.', 'Creating a project asks first.'] },
        ],
      },
    },
  },
  {
    slug: 'huggingface',
    product: 'Hugging Face',
    icon: 'grid',
    sourceUrl: OCEAN_REPO,
    title: same('Hugging Face'),
    description: {
      ru: 'Поиск и чтение моделей, датасетов, Spaces и файлов Hub в Hugging Face через официальный MCP.',
      en: 'Search and read Hugging Face models, datasets, Spaces, and Hub files in Ocean through the official MCP server.',
      zh: '通过官方 MCP 在 Ocean 中搜索并阅读 Hugging Face 的模型、数据集、Spaces 和 Hub 文件。',
      ja: '公式の MCP サーバーを通じて、Ocean で Hugging Face のモデル、データセット、Spaces、Hub のファイルを検索して読みます。',
      es: 'Busca y lee modelos, datasets, Spaces y archivos del Hub de Hugging Face en Ocean a través del MCP oficial.',
      fr: 'Recherche et lecture des modèles, datasets, Spaces et fichiers Hub de Hugging Face dans Ocean via le serveur MCP officiel.',
      de: 'Sucht und liest Hugging-Face-Modelle, Datensätze, Spaces und Hub-Dateien in Ocean über den offiziellen MCP.',
      pt: 'Busca e lê modelos, datasets, Spaces e arquivos do Hub do Hugging Face no Ocean pelo MCP oficial.',
      ko: '공식 MCP 서버로 Ocean에서 Hugging Face 모델, 데이터셋, Spaces, Hub 파일을 검색하고 읽습니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Модели, датасеты и файлы Hugging Face через официальный MCP. OAuth или токен чтения. По умолчанию чтение. Новый репозиторий ждёт вашего подтверждения.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин даёт агенту доступ к Hub: поиск моделей, датасетов и Spaces, карточки репозиториев, лицензии и файлы.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Войдите через OAuth или вставьте токен чтения с сайта.', 'Токена чтения для этого плагина хватит.'] },
          { heading: 'Границы', items: ['По умолчанию связь только для чтения.', 'Создать репозиторий можно лишь после включения записи, и каждый раз с подтверждением.', 'Файлы агент не пишет.'] },
        ],
      },
      en: {
        metaDescription: 'Hugging Face models, datasets, and files through the official MCP. OAuth or a read token. Read-only by default. A new repository waits for confirmation.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin gives the agent the Hub: search for models, datasets, and Spaces, plus repository cards, licenses, and files.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Sign in with OAuth, or paste a read token from the site.', 'A read token is enough for this plugin.'] },
          { heading: 'Limits', items: ['The connection is read-only by default.', 'Creating a repository is possible only after writes are on, and each time it asks for confirmation.', 'The agent does not write files.'] },
        ],
      },
    },
  },
  {
    slug: 'firecrawl',
    product: 'Firecrawl',
    icon: 'globe',
    sourceUrl: OCEAN_REPO,
    title: same('Firecrawl'),
    description: {
      ru: 'Поиск в живом вебе и scrape одной страницы через официальный MCP-сервер Firecrawl; карта сайта и crawl — по opt-in, каждый crawl подтверждается и ограничен по страницам.',
      en: 'Live web search and single-page scrape through the official Firecrawl MCP server; site map and crawl are opt-in, and every crawl is confirmed and page-bounded.',
      zh: '通过官方 Firecrawl MCP 做实时网页搜索和单页抓取；站点地图和 crawl 需单独开启，每次 crawl 都要确认并限制页数。',
      ja: '公式の Firecrawl MCP でライブ検索と単一ページの取得をします。サイトマップと crawl は opt-in で、crawl は毎回確認され、ページ数に上限があります。',
      es: 'Búsqueda web en vivo y scrape de una página por el MCP oficial de Firecrawl; el mapa y el crawl son opt-in, y cada crawl se confirma y tiene límite de páginas.',
      fr: 'Recherche web en direct et scrape d’une page via le serveur MCP officiel Firecrawl ; plan du site et crawl sont opt-in, chaque crawl est confirmé et borné en pages.',
      de: 'Live-Suche und Einzelscrape über den offiziellen Firecrawl-MCP; Sitemap und Crawl sind opt-in, jeder Crawl wird bestätigt und ist seitenbegrenzt.',
      pt: 'Busca na web ao vivo e scrape de uma página pelo MCP oficial do Firecrawl; mapa e crawl são opt-in, e cada crawl é confirmado e limitado em páginas.',
      ko: '공식 Firecrawl MCP로 실시간 검색과 단일 페이지 스크랩을 합니다. 사이트 맵과 crawl은 따로 켜야 하고, crawl마다 확인되며 페이지 수가 제한됩니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Поиск и чтение страницы Firecrawl через официальный MCP. OAuth или API key. Поиск и чтение без вопроса. Map и crawl вручную, платный crawl ограничен страницами.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин даёт агенту живой веб: поиск по запросу и чтение страницы чистым markdown.', 'Это для исследований и сверки документации с первоисточником.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Войдите через OAuth или вставьте API key.', 'Режим выбирается на странице плагина.'] },
          { heading: 'Границы', items: ['Поиск и чтение страницы доступны сразу. Чтение никогда не спрашивает.', 'Карта сайта и crawl включаются вручную.', 'Каждый платный crawl спросит подтверждение и назовёт лимит страниц.'] },
        ],
      },
      en: {
        metaDescription: 'Firecrawl search and a page read through the official MCP. OAuth or an API key. Search and reading do not ask. Map and crawl are manual and page-bounded.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin gives the agent the live web: search, and a page read as clean markdown.', 'Use it for research and for checking docs against the source.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Sign in with OAuth, or paste an API key.', 'The mode is chosen on the plugin page.'] },
          { heading: 'Limits', items: ['Search and reading a page are available immediately. Reading never asks.', 'The site map and crawl are turned on by hand.', 'Each paid crawl asks for confirmation and names a page limit.'] },
        ],
      },
    },
  },
] as const satisfies readonly PluginPage[];
