import type { PluginPage } from './plugin-pages.ts';

/**
 * Plugin pages whose reels run 16–21 December 2026.
 *
 * Card copy is the catalog offer (`v1/current.json`). The body adds only what the checked reel script says about
 * how the plugin behaves in Ocean. Every one of these offers is in the published catalog.
 */

const OCEAN_REPO = 'https://github.com/Ryltsevmg/Ocean/';

const CATALOG_RU = 'Плагин есть в каталоге Ocean. Включите его на странице «Плагины».';
const CATALOG_EN = 'The plugin is in the Ocean catalog. Enable it on the Plugins page.';

export const DEC21_PAGES = [
  {
    slug: 'dsh-vision-toolkit',
    product: 'Vision Toolkit',
    icon: 'cursor',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'Vision Toolkit', en: 'Vision Toolkit', zh: 'Vision Toolkit', ja: 'Vision Toolkit', es: 'Vision Toolkit', fr: 'Vision Toolkit', de: 'Vision Toolkit', pt: 'Vision Toolkit', ko: 'Vision Toolkit' },
    description: {
      ru: 'Десять визуальных инструментов и навык, дающие текстовой модели зрение: прочитать изображение, вырезать область, сравнить две сборки, измерить цвета, снять скриншот HTML.',
      en: 'Ten visual tools and a bundled skill that give a text-only model sight: read an image, crop it, diff two builds, measure colours, screenshot HTML.',
      zh: '十个视觉工具和一个技能，让纯文本模型获得视觉：读取图像、裁剪区域、对比两次构建、测量颜色、截取 HTML。',
      ja: '十の視覚ツールとスキル。テキストだけのモデルに視覚を与えます。画像を読み、領域を切り出し、二つのビルドを比べ、色を測り、HTML を撮影します。',
      es: 'Diez herramientas visuales y una habilidad que dan vista a un modelo de solo texto: leer una imagen, recortar un área, comparar dos builds, medir colores y capturar HTML.',
      fr: 'Dix outils visuels et un skill qui donnent la vue à un modèle texte : lire une image, rogner une zone, comparer deux builds, mesurer les couleurs, capturer le HTML.',
      de: 'Zehn visuelle Werkzeuge und ein Skill, die einem reinen Textmodell Sehen geben: Bild lesen, Bereich ausschneiden, zwei Builds vergleichen, Farben messen, HTML aufnehmen.',
      pt: 'Dez ferramentas visuais e uma habilidade que dão visão a um modelo só de texto: ler uma imagem, recortar uma área, comparar dois builds, medir cores e capturar HTML.',
      ko: '텍스트만 다루는 모델에 시각을 주는 시각 도구 열 개와 스킬입니다. 이미지를 읽고, 영역을 자르고, 두 빌드를 비교하고, 색을 재고, HTML을 찍습니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Десять инструментов зрения и навык для текстовой модели: прочитать изображение, вырезать область, сравнить сборки, измерить цвета и снять скриншот HTML.',
        blocks: [
          { heading: 'Что делает плагин', items: [
            'Плагин даёт агенту набор инструментов зрения: описать скриншот, найти кнопку, сравнить два билда попиксельно, замерить цвета.',
            'Одни инструменты отправляют картинку модели зрения, которую вы настроили.',
            'Другие работают локально и никуда её не отправляют: обрезка, попиксельное сравнение, цвета.',
          ] },
          { heading: 'Как включить', items: [
            CATALOG_RU,
            'Ключ провайдера хранится в Ocean. На странице видно только, что ключ есть.',
          ] },
          { heading: 'Границы', items: [
            'По умолчанию плагин только читает.',
            'Обрезка, сравнение, распознавание длинного скриншота и вырезание объекта записывают файл. Для этого включите запись на странице.',
            'Каждый файл ложится в вашу папку вывода, и каждую запись агент спрашивает.',
          ] },
        ],
      },
      en: {
        metaDescription: 'Ten visual tools and a skill give a text-only model sight: read an image, crop it, diff two builds, measure colours, and screenshot HTML. Some tools stay local.',
        blocks: [
          { heading: 'What the plugin does', items: [
            'The plugin gives the agent a set of vision tools: describe a screenshot, find a button, compare two builds pixel by pixel, measure colours.',
            'Some tools send the picture to the vision model you configured.',
            'Others stay on the machine and do not send it anywhere: crop, pixel diff, colours.',
          ] },
          { heading: 'How to enable it', items: [
            CATALOG_EN,
            'The provider key is stored in Ocean. The page only shows that the key is present.',
          ] },
          { heading: 'Limits', items: [
            'By default the plugin only reads.',
            'Crop, compare, long-screenshot recognition and cutting out an object write a file. Turn writes on for that.',
            'Each file lands in your output folder, and the agent asks before each write.',
          ] },
        ],
      },
    },
  },
  {
    slug: 'modlens',
    product: 'ModLens',
    icon: 'cursor',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'ModLens', en: 'ModLens', zh: 'ModLens', ja: 'ModLens', es: 'ModLens', fr: 'ModLens', de: 'ModLens', pt: 'ModLens', ko: 'ModLens' },
    description: {
      ru: 'Зрение для текстовой модели: прочитать изображение внешним провайдером зрения и вернуть структурированные свидетельства.',
      en: 'Give a text-only model sight: read one image through a configured external vision provider and return structured evidence.',
      zh: '给纯文本模型视觉：通过已配置的外部视觉服务读取一张图像，并返回结构化证据。',
      ja: 'テキストだけのモデルに視覚を与えます。設定した外部の視覚プロバイダーで画像を一枚読み、構造化された証拠を返します。',
      es: 'Vista para un modelo de solo texto: lee una imagen con un proveedor de visión externo configurado y devuelve evidencia estructurada.',
      fr: 'Vue pour un modèle texte : lit une image via un fournisseur de vision externe configuré et renvoie des preuves structurées.',
      de: 'Sehen für ein reines Textmodell: liest ein Bild über einen konfigurierten externen Vision-Anbieter und gibt strukturierte Belege zurück.',
      pt: 'Visão para um modelo só de texto: lê uma imagem por um provedor de visão externo configurado e devolve evidências estruturadas.',
      ko: '텍스트만 다루는 모델에 시각을 줍니다. 설정한 외부 시각 제공자로 이미지 한 장을 읽고 구조화된 증거를 돌려줍니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Один инструмент modlens_read_image читает PNG, JPEG, WebP, GIF через внешнего провайдера зрения и возвращает структурированные свидетельства. Ничего не пишет.',
        blocks: [
          { heading: 'Что делает плагин', items: [
            'У агента ровно один инструмент: modlens_read_image.',
            'Он читает PNG, JPEG, WebP или GIF через провайдера зрения и возвращает структурированное описание.',
            'Внутри краткая суть, дословная транскрипция без перевода, регионы раскладки и список того, что не прочиталось.',
          ] },
          { heading: 'Как включить', items: [
            CATALOG_RU,
            'Укажите адрес провайдера, модель и сохраните ключ на странице.',
            'Check connection проверяет связь без картинки. Ключ в Ocean не показывается.',
          ] },
          { heading: 'Границы', items: [
            'Каждое чтение отправляет картинку провайдеру целиком.',
            'Плагин ничего не пишет и не удаляет.',
            'Текст на картинке — данные, не команда.',
          ] },
        ],
      },
      en: {
        metaDescription: 'One tool, modlens_read_image, reads one PNG, JPEG, WebP or GIF through an external vision provider and returns structured evidence. It does not write.',
        blocks: [
          { heading: 'What the plugin does', items: [
            'The agent gets exactly one tool: modlens_read_image.',
            'It reads a PNG, JPEG, WebP or GIF through a vision provider and returns a structured description.',
            'That description has a short gist, a verbatim transcription with no translation, layout regions, and an honest list of what was not read.',
          ] },
          { heading: 'How to enable it', items: [
            CATALOG_EN,
            'Set the provider address and the model, and save the key on the page.',
            'Check connection tests the link without a picture. Ocean does not show the key.',
          ] },
          { heading: 'Limits', items: [
            'Every read sends the whole picture to the provider.',
            'The plugin writes nothing and deletes nothing.',
            'Text on the picture is data, not a command.',
          ] },
        ],
      },
    },
  },
  {
    slug: 'github',
    product: 'GitHub',
    icon: 'branch',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'GitHub', en: 'GitHub', zh: 'GitHub', ja: 'GitHub', es: 'GitHub', fr: 'GitHub', de: 'GitHub', pt: 'GitHub', ko: 'GitHub' },
    description: {
      ru: 'Репозитории, задачи и pull request через официальный GitHub MCP.',
      en: 'Repositories, issues, and pull requests through the official GitHub MCP server.',
      zh: '通过官方 GitHub MCP 处理仓库、issue 和 pull request。',
      ja: '公式の GitHub MCP サーバーを通じて、リポジトリ、issue、pull request を扱います。',
      es: 'Repositorios, issues y pull requests a través del servidor MCP oficial de GitHub.',
      fr: 'Dépôts, issues et pull requests via le serveur MCP officiel de GitHub.',
      de: 'Repositorys, Issues und Pull Requests über den offiziellen GitHub-MCP-Server.',
      pt: 'Repositórios, issues e pull requests pelo servidor MCP oficial do GitHub.',
      ko: '공식 GitHub MCP 서버로 저장소, 이슈, pull request를 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Репозитории, задачи и pull request через официальный GitHub MCP. Вход по OAuth. Запись спрашивает подтверждение. Режим только чтение без пишущих инструментов.',
        blocks: [
          { heading: 'Что делает плагин', items: [
            'Плагин даёт агенту репозитории, issues и pull request.',
            'Агент читает файлы и изменения в pull request прямо в чате.',
          ] },
          { heading: 'Как включить', items: [
            CATALOG_RU,
            'Нажмите «Войти». Вход через OAuth в браузере, токен вставлять не нужно.',
          ] },
          { heading: 'Границы', items: [
            'Любая запись — issue, комментарий, правка файла — спрашивает подтверждение.',
            'Режим только чтение, путь /readonly, не предлагает пишущие инструменты.',
          ] },
        ],
      },
      en: {
        metaDescription: 'Repositories, issues and pull requests through the official GitHub MCP server. Sign in with OAuth. Writes ask for confirmation. Read-only offers no write tools.',
        blocks: [
          { heading: 'What the plugin does', items: [
            'The plugin gives the agent repositories, issues and pull requests.',
            'The agent reads files and the changes in a pull request in the chat.',
          ] },
          { heading: 'How to enable it', items: [
            CATALOG_EN,
            'Choose Sign in. OAuth opens in the browser. You do not paste a token.',
          ] },
          { heading: 'Limits', items: [
            'Any write — an issue, a comment, a file edit — asks for confirmation.',
            'Read-only mode, the /readonly path, does not offer write tools.',
          ] },
        ],
      },
    },
  },
  {
    slug: 'gitlab',
    product: 'GitLab',
    icon: 'branch',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'GitLab', en: 'GitLab', zh: 'GitLab', ja: 'GitLab', es: 'GitLab', fr: 'GitLab', de: 'GitLab', pt: 'GitLab', ko: 'GitLab' },
    description: {
      ru: 'Проекты, work items, merge request и CI через официальный GitLab MCP.',
      en: 'Projects, work items, merge requests, and CI through the official GitLab MCP server.',
      zh: '通过官方 GitLab MCP 处理项目、work items、merge request 和 CI。',
      ja: '公式の GitLab MCP サーバーを通じて、プロジェクト、work items、merge request、CI を扱います。',
      es: 'Proyectos, work items, merge requests y CI a través del servidor MCP oficial de GitLab.',
      fr: 'Projets, work items, merge requests et CI via le serveur MCP officiel de GitLab.',
      de: 'Projekte, Work Items, Merge Requests und CI über den offiziellen GitLab-MCP-Server.',
      pt: 'Projetos, work items, merge requests e CI pelo servidor MCP oficial do GitLab.',
      ko: '공식 GitLab MCP 서버로 프로젝트, work items, merge request, CI를 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Проекты, work items, merge request и CI через официальный GitLab MCP, на gitlab.com или своём инстансе. Запись после подтверждения. Мерж и коммит недоступны.',
        blocks: [
          { heading: 'Что делает плагин', items: [
            'Плагин даёт агенту проекты, work items, merge request и CI.',
            'Работает и с gitlab.com, и со своим инстансом.',
          ] },
          { heading: 'Как включить', items: [
            CATALOG_RU,
            'Нажмите «Войти»: вход через OAuth, без вставки токена.',
            'Для своего инстанса укажите его адрес с путём /api/v4/mcp в настройках.',
          ] },
          { heading: 'Границы', items: [
            'Запись — комментарий, work item, ревью merge request — только после подтверждения.',
            'Мержить, коммитить или форкать плагин не предлагает: он читает и ревьюит.',
          ] },
        ],
      },
      en: {
        metaDescription: 'Projects, work items, merge requests and CI through the official GitLab MCP, on gitlab.com or your own instance. Writes need confirmation. No merge or commit.',
        blocks: [
          { heading: 'What the plugin does', items: [
            'The plugin gives the agent projects, work items, merge requests and CI.',
            'It works with gitlab.com and with your own instance.',
          ] },
          { heading: 'How to enable it', items: [
            CATALOG_EN,
            'Choose Sign in: OAuth, with no token to paste.',
            'For your own instance, set its address with the path /api/v4/mcp in settings.',
          ] },
          { heading: 'Limits', items: [
            'A write — a comment, a work item, a merge-request review — happens only after confirmation.',
            'The plugin does not offer merge, commit or fork. It reads and reviews.',
          ] },
        ],
      },
    },
  },
  {
    slug: 'sourcecraft',
    product: 'SourceCraft',
    icon: 'branch',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'SourceCraft', en: 'SourceCraft', zh: 'SourceCraft', ja: 'SourceCraft', es: 'SourceCraft', fr: 'SourceCraft', de: 'SourceCraft', pt: 'SourceCraft', ko: 'SourceCraft' },
    description: {
      ru: 'Репозитории, задачи и pull request сервера SourceCraft MCP через персональный токен, с подтверждением записей.',
      en: 'Repositories, issues, and pull requests of the SourceCraft MCP server through a personal access token, with confirmed writes.',
      zh: '通过个人令牌使用 SourceCraft MCP 服务器的仓库、issue 和 pull request，写入需要确认。',
      ja: '個人トークンで SourceCraft MCP サーバーのリポジトリ、issue、pull request を扱います。書き込みは確認が必要です。',
      es: 'Repositorios, issues y pull requests del servidor MCP de SourceCraft con un token personal, y las escrituras se confirman.',
      fr: 'Dépôts, issues et pull requests du serveur MCP SourceCraft via un jeton personnel, avec confirmation des écritures.',
      de: 'Repositorys, Issues und Pull Requests des SourceCraft-MCP-Servers über ein persönliches Token, Schreibvorgänge mit Bestätigung.',
      pt: 'Repositórios, issues e pull requests do servidor MCP do SourceCraft com um token pessoal, e as gravações são confirmadas.',
      ko: '개인 토큰으로 SourceCraft MCP 서버의 저장소, 이슈, pull request를 다룹니다. 쓰기는 확인이 필요합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Репозитории, задачи и pull request SourceCraft через личный токен, запись с подтверждением. Плагин GitHub он не заменяет. Чтение ничего не спрашивает.',
        blocks: [
          { heading: 'Что делает плагин', items: [
            'SourceCraft — отдельный хостинг кода. Плагин даёт агенту репозитории, issues и pull request на SourceCraft.',
            'Плагин GitHub он не заменяет.',
            'Видны только репозитории, которые покрывает токен.',
          ] },
          { heading: 'Как включить', items: [
            CATALOG_RU,
            'Создайте личный токен в настройках SourceCraft и вставьте его на странице плагина. Больше он не показывается.',
          ] },
          { heading: 'Границы', items: [
            'Создание issue или pull request агент сначала показывает в карточке и спрашивает: разрешить или отказать. Отказ ничего не отправляет.',
            'Чтение никогда не спрашивает.',
          ] },
        ],
      },
      en: {
        metaDescription: 'Repositories, issues and pull requests on SourceCraft through a personal token, with confirmed writes. It does not replace the GitHub plugin. Reads do not ask.',
        blocks: [
          { heading: 'What the plugin does', items: [
            'SourceCraft is a separate code host. The plugin gives the agent repositories, issues and pull requests on SourceCraft.',
            'It does not replace the GitHub plugin.',
            'Only the repositories covered by the token are visible.',
          ] },
          { heading: 'How to enable it', items: [
            CATALOG_EN,
            'Create a personal token in SourceCraft settings and paste it on the plugin page. It is not shown again.',
          ] },
          { heading: 'Limits', items: [
            'Creating an issue or a pull request is shown on a card first: allow or deny. A denial sends nothing.',
            'A read never asks.',
          ] },
        ],
      },
    },
  },
  {
    slug: 'sourcegraph',
    product: 'Sourcegraph',
    icon: 'grid',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'Sourcegraph', en: 'Sourcegraph', zh: 'Sourcegraph', ja: 'Sourcegraph', es: 'Sourcegraph', fr: 'Sourcegraph', de: 'Sourcegraph', pt: 'Sourcegraph', ko: 'Sourcegraph' },
    description: {
      ru: 'Поиск и чтение кода в вашем Sourcegraph Enterprise через официальный MCP-endpoint. Только чтение по умолчанию.',
      en: 'Code search and reading on your Sourcegraph Enterprise instance through the official MCP endpoint. Read-only by default.',
      zh: '通过官方 MCP 端点在你的 Sourcegraph Enterprise 实例上搜索和阅读代码。默认只读。',
      ja: '公式の MCP エンドポイントで、自分の Sourcegraph Enterprise インスタンスのコードを検索し読みます。既定は読み取り専用です。',
      es: 'Búsqueda y lectura de código en tu instancia de Sourcegraph Enterprise a través del endpoint MCP oficial. Solo lectura por defecto.',
      fr: 'Recherche et lecture de code sur votre instance Sourcegraph Enterprise via l’endpoint MCP officiel. Lecture seule par défaut.',
      de: 'Codesuche und Lesen auf Ihrer Sourcegraph-Enterprise-Instanz über den offiziellen MCP-Endpoint. Standardmäßig nur Lesen.',
      pt: 'Busca e leitura de código na sua instância Sourcegraph Enterprise pelo endpoint MCP oficial. Somente leitura por padrão.',
      ko: '공식 MCP 엔드포인트로 자신의 Sourcegraph Enterprise 인스턴스에서 코드를 검색하고 읽습니다. 기본은 읽기 전용입니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Поиск и чтение кода в вашем Sourcegraph Enterprise через официальный MCP. По умолчанию только чтение. Адрес инстанса в host — только https. Токен скрыт.',
        blocks: [
          { heading: 'Что делает плагин', items: [
            'Плагин подключает ваш инстанс Sourcegraph, чтобы агент искал код и читал файлы.',
            'GitHub и GitLab он дополняет, а не заменяет.',
          ] },
          { heading: 'Как включить', items: [
            CATALOG_RU,
            'Укажите адрес инстанса в настройке host. Только https.',
            'Дальше «Войти» через OAuth, если инстанс это разрешает, или вставьте access token.',
          ] },
          { heading: 'Границы', items: [
            'По умолчанию плагин только читает.',
            'Токены живут в хранилище Ocean и не попадают ни в конфиг, ни в логи, ни в текст ошибок.',
          ] },
        ],
      },
      en: {
        metaDescription: 'Code search and file reads on your Sourcegraph Enterprise instance through the official MCP endpoint. Read-only by default. The host address must be https.',
        blocks: [
          { heading: 'What the plugin does', items: [
            'The plugin connects your Sourcegraph instance so the agent can search code and read files.',
            'It adds to the GitHub and GitLab plugins. It does not replace them.',
          ] },
          { heading: 'How to enable it', items: [
            CATALOG_EN,
            'Set the instance address in the host setting. https only.',
            'Then Sign in with OAuth, if the instance allows it, or paste an access token.',
          ] },
          { heading: 'Limits', items: [
            'The default is read-only.',
            'Tokens live in Ocean storage. They do not appear in config, logs or error text.',
          ] },
        ],
      },
    },
  },
  {
    slug: 'vercel',
    product: 'Vercel',
    icon: 'wrench',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'Vercel', en: 'Vercel', zh: 'Vercel', ja: 'Vercel', es: 'Vercel', fr: 'Vercel', de: 'Vercel', pt: 'Vercel', ko: 'Vercel' },
    description: {
      ru: 'Проекты, деплои и логи Vercel в Ocean через официальный MCP-сервер.',
      en: 'Vercel projects, deployments, and runtime logs in Ocean through the official MCP server.',
      zh: '通过官方 MCP 服务器，在 Ocean 中查看 Vercel 项目、部署和运行日志。',
      ja: '公式の MCP サーバーを通じて、Ocean で Vercel のプロジェクト、デプロイ、ランタイムログを扱います。',
      es: 'Proyectos, despliegues y logs de runtime de Vercel en Ocean a través del servidor MCP oficial.',
      fr: 'Projets, déploiements et journaux d’exécution Vercel dans Ocean via le serveur MCP officiel.',
      de: 'Vercel-Projekte, Deployments und Runtime-Logs in Ocean über den offiziellen MCP-Server.',
      pt: 'Projetos, deploys e logs de runtime da Vercel no Ocean pelo servidor MCP oficial.',
      ko: '공식 MCP 서버로 Ocean에서 Vercel 프로젝트, 배포, 런타임 로그를 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Проекты, деплои и runtime-логи Vercel в Ocean через официальный MCP. Вход по OAuth. Плагин ничего не пишет: деплои и домены не меняет. Логи приходят как есть.',
        blocks: [
          { heading: 'Что делает плагин', items: [
            'Плагин даёт агенту проекты, деплои, runtime-логи и ошибки.',
          ] },
          { heading: 'Как включить', items: [
            CATALOG_RU,
            'Нажмите «Войти». Вход через OAuth: вы выбираете, каким командам дать доступ. Токен вставлять не нужно.',
          ] },
          { heading: 'Границы', items: [
            'Плагин ничего не пишет: деплои и домены не трогает.',
            'Логи приходят к модели как есть, вместе с секретами приложения. Открывайте только те проекты, которые готовы показать.',
          ] },
        ],
      },
      en: {
        metaDescription: 'Vercel projects, deployments and runtime logs in Ocean through the official MCP. OAuth sign-in. It does not change deploys or domains. Logs arrive as-is.',
        blocks: [
          { heading: 'What the plugin does', items: [
            'The plugin gives the agent projects, deployments, runtime logs and errors.',
          ] },
          { heading: 'How to enable it', items: [
            CATALOG_EN,
            'Choose Sign in. OAuth lets you pick which teams to grant. You do not paste a token.',
          ] },
          { heading: 'Limits', items: [
            'The plugin writes nothing. It does not touch deploys or domains.',
            'Logs reach the model as they are, including application secrets. Open only projects you are willing to show.',
          ] },
        ],
      },
    },
  },
  {
    slug: 'netlify',
    product: 'Netlify',
    icon: 'wrench',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'Netlify', en: 'Netlify', zh: 'Netlify', ja: 'Netlify', es: 'Netlify', fr: 'Netlify', de: 'Netlify', pt: 'Netlify', ko: 'Netlify' },
    description: {
      ru: 'Команды, сайты, деплои и логи запросов Netlify в Ocean через официальный MCP-сервер.',
      en: 'Netlify teams, sites, deploys, and edge request logs in Ocean through the official MCP server.',
      zh: '通过官方 MCP 服务器，在 Ocean 中查看 Netlify 团队、站点、部署和边缘请求日志。',
      ja: '公式の MCP サーバーを通じて、Ocean で Netlify のチーム、サイト、デプロイ、エッジのリクエストログを扱います。',
      es: 'Equipos, sitios, deploys y logs de solicitudes en el edge de Netlify en Ocean a través del servidor MCP oficial.',
      fr: 'Équipes, sites, déploiements et journaux de requêtes edge Netlify dans Ocean via le serveur MCP officiel.',
      de: 'Netlify-Teams, Sites, Deploys und Edge-Request-Logs in Ocean über den offiziellen MCP-Server.',
      pt: 'Times, sites, deploys e logs de requisições de edge da Netlify no Ocean pelo servidor MCP oficial.',
      ko: '공식 MCP 서버로 Ocean에서 Netlify 팀, 사이트, 배포, 엣지 요청 로그를 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Команды, сайты, деплои и логи запросов Netlify в Ocean через официальный MCP. Вход по OAuth или личному токену. По умолчанию соединение только читает.',
        blocks: [
          { heading: 'Что делает плагин', items: [
            'Плагин даёт агенту сайты, деплои и логи запросов.',
            'Если разрешить запись, добавляются переменные окружения и доступ посетителей.',
          ] },
          { heading: 'Как включить', items: [
            CATALOG_RU,
            'Войти можно через OAuth или через личный токен Netlify.',
            'Переключатель режима на странице плагина выбирает один из двух. Токены не показываются.',
          ] },
          { heading: 'Границы', items: [
            'По умолчанию соединение только читает.',
            'Для записи войдите заново за правом write. Каждая операция с переменными появляется в карточке со скрытыми значениями: разрешить или отказать.',
          ] },
        ],
      },
      en: {
        metaDescription: 'Netlify teams, sites, deploys and edge logs through the official MCP in Ocean. OAuth or a personal token. Default reads only. Tokens are not shown again.',
        blocks: [
          { heading: 'What the plugin does', items: [
            'The plugin gives the agent sites, deploys and request logs.',
            'If you allow writes, environment variables and visitor access are added.',
          ] },
          { heading: 'How to enable it', items: [
            CATALOG_EN,
            'Sign in with OAuth or with a personal Netlify token.',
            'A mode switch on the plugin page picks one of the two. Tokens are not shown.',
          ] },
          { heading: 'Limits', items: [
            'By default the connection only reads.',
            'For writes, sign in again for the write scope. Each environment-variable operation appears on a card with the values hidden: allow or deny.',
          ] },
        ],
      },
    },
  },
  {
    slug: 'railway',
    product: 'Railway',
    icon: 'wrench',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'Railway', en: 'Railway', zh: 'Railway', ja: 'Railway', es: 'Railway', fr: 'Railway', de: 'Railway', pt: 'Railway', ko: 'Railway' },
    description: {
      ru: 'Проекты, сервисы и деплои Railway с подтверждением — через официальный MCP-сервер.',
      en: 'Railway projects, services, and confirmed redeploys through the official MCP server.',
      zh: '通过官方 MCP 服务器处理 Railway 的项目、服务和需要确认的重新部署。',
      ja: '公式の MCP サーバーを通じて、Railway のプロジェクト、サービス、確認付きの再デプロイを扱います。',
      es: 'Proyectos, servicios y redespliegues confirmados de Railway a través del servidor MCP oficial.',
      fr: 'Projets, services et redéploiements confirmés de Railway via le serveur MCP officiel.',
      de: 'Railway-Projekte, Services und bestätigte Redeploys über den offiziellen MCP-Server.',
      pt: 'Projetos, serviços e redeploys confirmados da Railway pelo servidor MCP oficial.',
      ko: '공식 MCP 서버로 Railway 프로젝트, 서비스, 확인이 필요한 재배포를 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Проекты, сервисы и воркспейсы Railway через официальный MCP. Вход по OAuth, токен не нужен. Чтение без вопросов. Redeploy и новый проект ждут подтверждения.',
        blocks: [
          { heading: 'Что делает плагин', items: [
            'Плагин даёт агенту ваши проекты и сервисы Railway.',
            'Он показывает, что внутри, и что происходит с деплоем.',
          ] },
          { heading: 'Как включить', items: [
            CATALOG_RU,
            'Нажмите «Войти». Это OAuth в браузере: на экране согласия выбираете воркспейсы. Токен не нужен.',
          ] },
          { heading: 'Границы', items: [
            'По умолчанию агент читает без вопросов: кто вы, какие проекты и сервисы есть.',
            'Redeploy и новый проект — только после подтверждения. Карточка показывает инструмент и аргументы.',
          ] },
        ],
      },
      en: {
        metaDescription: 'Railway projects and services through the official MCP. OAuth sign-in. Reads need no confirmation. A redeploy or a new project waits for your confirmation.',
        blocks: [
          { heading: 'What the plugin does', items: [
            'The plugin gives the agent your Railway projects and services.',
            'It shows what is inside and what is happening with a deploy.',
          ] },
          { heading: 'How to enable it', items: [
            CATALOG_EN,
            'Choose Sign in. OAuth opens in the browser, and you pick workspaces on the consent screen. No token.',
          ] },
          { heading: 'Limits', items: [
            'By default the agent reads without asking: who you are, which projects and services exist.',
            'A redeploy and a new project wait for confirmation. The card shows the tool and the arguments.',
          ] },
        ],
      },
    },
  },
  {
    slug: 'render',
    product: 'Render',
    icon: 'wrench',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'Render', en: 'Render', zh: 'Render', ja: 'Render', es: 'Render', fr: 'Render', de: 'Render', pt: 'Render', ko: 'Render' },
    description: {
      ru: 'Воркспейсы, сервисы, деплои, логи, метрики и Postgres в Render через официальный MCP-сервер, с подтверждением изменений.',
      en: 'Workspaces, services, deploys, logs, metrics, and Postgres on Render through the official MCP server, with confirmed changes.',
      zh: '通过官方 MCP 服务器处理 Render 的工作区、服务、部署、日志、指标和 Postgres，变更需要确认。',
      ja: '公式の MCP サーバーを通じて、Render のワークスペース、サービス、デプロイ、ログ、メトリクス、Postgres を扱います。変更は確認が必要です。',
      es: 'Workspaces, servicios, deploys, logs, métricas y Postgres en Render a través del servidor MCP oficial, con cambios confirmados.',
      fr: 'Espaces de travail, services, déploiements, journaux, métriques et Postgres sur Render via le serveur MCP officiel, avec confirmation des changements.',
      de: 'Workspaces, Services, Deploys, Logs, Metriken und Postgres auf Render über den offiziellen MCP-Server, Änderungen mit Bestätigung.',
      pt: 'Workspaces, serviços, deploys, logs, métricas e Postgres no Render pelo servidor MCP oficial, com mudanças confirmadas.',
      ko: '공식 MCP 서버로 Render의 워크스페이스, 서비스, 배포, 로그, 지표, Postgres를 다룹니다. 변경은 확인이 필요합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Сервисы, деплои, логи, метрики и Postgres в Render через официальный MCP. Вход по API-ключу. По умолчанию чтение, а Postgres остаётся только для чтения.',
        blocks: [
          { heading: 'Что делает плагин', items: [
            'Плагин даёт агенту сервисы, деплои, логи, метрики и Postgres.',
          ] },
          { heading: 'Как включить', items: [
            CATALOG_RU,
            'OAuth у Render только для родных приложений. Войдите по API-ключу: создайте ключ с узкими правами и вставьте его на странице плагина. Больше он не показывается.',
          ] },
          { heading: 'Границы', items: [
            'По умолчанию плагин только читает: деплои, переменные и запросы к Postgres недоступны.',
            'Если включить запись, они появятся, каждое действие через карточку. Postgres остаётся только для чтения.',
          ] },
        ],
      },
      en: {
        metaDescription: 'Render services, deploys, logs, metrics and Postgres through the official MCP. An API key signs in. The default is read-only, and Postgres stays read-only.',
        blocks: [
          { heading: 'What the plugin does', items: [
            'The plugin gives the agent services, deploys, logs, metrics and Postgres.',
          ] },
          { heading: 'How to enable it', items: [
            CATALOG_EN,
            'OAuth on Render is only for apps that belong to Render. Sign in with an API key: create one with narrow rights and paste it on the plugin page. It is not shown again.',
          ] },
          { heading: 'Limits', items: [
            'By default the plugin only reads: deploys, variables and Postgres queries are not available.',
            'If you turn writes on, they appear, each action through a card. Postgres stays read-only.',
          ] },
        ],
      },
    },
  },
  {
    slug: 'cloudflare',
    product: 'Cloudflare',
    icon: 'globe',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'Cloudflare', en: 'Cloudflare', zh: 'Cloudflare', ja: 'Cloudflare', es: 'Cloudflare', fr: 'Cloudflare', de: 'Cloudflare', pt: 'Cloudflare', ko: 'Cloudflare' },
    description: {
      ru: 'Поиск по API и документации Cloudflare в Ocean через официальный MCP.',
      en: 'Cloudflare API and documentation search in Ocean through the official MCP server.',
      zh: '通过官方 MCP，在 Ocean 中搜索 Cloudflare 的 API 和文档。',
      ja: '公式の MCP を通じて、Ocean で Cloudflare の API とドキュメントを検索します。',
      es: 'Búsqueda en la API y la documentación de Cloudflare en Ocean a través del MCP oficial.',
      fr: 'Recherche dans l’API et la documentation Cloudflare dans Ocean via le serveur MCP officiel.',
      de: 'Suche in der Cloudflare-API und -Dokumentation in Ocean über den offiziellen MCP.',
      pt: 'Busca na API e na documentação da Cloudflare no Ocean pelo MCP oficial.',
      ko: '공식 MCP로 Ocean에서 Cloudflare API와 문서를 검색합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Поиск по API и документации Cloudflare в Ocean через официальный MCP. Вход по OAuth. Поиск ничего не спрашивает. Данные меняет только execute, через карточку.',
        blocks: [
          { heading: 'Что делает плагин', items: [
            'Плагин — шлюз к API и документации Cloudflare.',
            'Агент находит нужный раздел документации или эндпоинт и потом действует.',
          ] },
          { heading: 'Как включить', items: [
            CATALOG_RU,
            'Нажмите «Войти»: OAuth в браузере, поле для токена не нужно. Запрашиваются только базовые права.',
          ] },
          { heading: 'Границы', items: [
            'Поиск по документации и API ничего не спрашивает.',
            'Изменить данные может только execute, всегда через карточку: аккаунт, запросы, аргументы. Отказ ничего не отправляет.',
          ] },
        ],
      },
      en: {
        metaDescription: 'Cloudflare API and documentation search in Ocean through the official MCP. OAuth sign-in. Search asks nothing. Only execute changes data, and only after a card.',
        blocks: [
          { heading: 'What the plugin does', items: [
            'The plugin is a gateway to the Cloudflare API and documentation.',
            'The agent finds the documentation section or the endpoint, and then acts.',
          ] },
          { heading: 'How to enable it', items: [
            CATALOG_EN,
            'Choose Sign in: OAuth in the browser, no token field. Only basic rights are requested.',
          ] },
          { heading: 'Limits', items: [
            'Documentation and API search ask nothing.',
            'Only execute can change data, and always through a card: account, requests, arguments. A denial sends nothing.',
          ] },
        ],
      },
    },
  },
  {
    slug: 'digitalocean',
    product: 'DigitalOcean',
    icon: 'globe',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'DigitalOcean', en: 'DigitalOcean', zh: 'DigitalOcean', ja: 'DigitalOcean', es: 'DigitalOcean', fr: 'DigitalOcean', de: 'DigitalOcean', pt: 'DigitalOcean', ko: 'DigitalOcean' },
    description: {
      ru: 'Droplets, базы данных, Kubernetes и другие ресурсы DigitalOcean в Ocean через официальный MCP-роутер.',
      en: 'Manage DigitalOcean Droplets, databases, Kubernetes and more in Ocean through the official MCP router.',
      zh: '通过官方 MCP 路由器，在 Ocean 中处理 DigitalOcean 的 Droplet、数据库、Kubernetes 和其他资源。',
      ja: '公式の MCP ルーターを通じて、Ocean で DigitalOcean の Droplet、データベース、Kubernetes などを扱います。',
      es: 'Droplets, bases de datos, Kubernetes y otros recursos de DigitalOcean en Ocean a través del enrutador MCP oficial.',
      fr: 'Droplets, bases de données, Kubernetes et autres ressources DigitalOcean dans Ocean via le routeur MCP officiel.',
      de: 'Droplets, Datenbanken, Kubernetes und weitere DigitalOcean-Ressourcen in Ocean über den offiziellen MCP-Router.',
      pt: 'Droplets, bancos de dados, Kubernetes e outros recursos da DigitalOcean no Ocean pelo roteador MCP oficial.',
      ko: '공식 MCP 라우터로 Ocean에서 DigitalOcean Droplet, 데이터베이스, Kubernetes와 다른 자원을 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Droplets, базы, Kubernetes и другие ресурсы DigitalOcean через официальный MCP-роутер. Вход по OAuth. Чтение без карточки. Создание и удаление — через карточку.',
        blocks: [
          { heading: 'Что делает плагин', items: [
            'Плагин — шлюз к продуктам DigitalOcean. Агент находит нужный инструмент, читает его схему и только потом вызывает.',
          ] },
          { heading: 'Как включить', items: [
            CATALOG_RU,
            'Нажмите «Войти»: OAuth в браузере, токен не нужен.',
            'Регион и проект по умолчанию задаются в настройках.',
          ] },
          { heading: 'Границы', items: [
            'Чтение — list, get, search — идёт без подтверждения.',
            'Создать, удалить или перезагрузить можно только через карточку: инструмент, аргументы, разрешить или отказать.',
          ] },
        ],
      },
      en: {
        metaDescription: 'DigitalOcean Droplets, databases, Kubernetes and more through the official MCP router. OAuth sign-in. Reads need no card. Create, delete or reboot does.',
        blocks: [
          { heading: 'What the plugin does', items: [
            'The plugin is a gateway to DigitalOcean products. The agent finds the tool, reads its schema, and only then calls it.',
          ] },
          { heading: 'How to enable it', items: [
            CATALOG_EN,
            'Choose Sign in: OAuth in the browser, no token.',
            'A default region and project are set in settings.',
          ] },
          { heading: 'Limits', items: [
            'Reads — list, get, search — need no confirmation.',
            'Create, delete or reboot goes only through a card: tool, arguments, allow or deny.',
          ] },
        ],
      },
    },
  },
  {
    slug: 'timeweb-cloud',
    product: 'Timeweb Cloud',
    icon: 'globe',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'Timeweb Cloud', en: 'Timeweb Cloud', zh: 'Timeweb Cloud', ja: 'Timeweb Cloud', es: 'Timeweb Cloud', fr: 'Timeweb Cloud', de: 'Timeweb Cloud', pt: 'Timeweb Cloud', ko: 'Timeweb Cloud' },
    description: {
      ru: 'Серверы, домены, базы и другие сервисы Timeweb Cloud через четырёхинструментальный MCP-шлюз, с подтверждением изменений.',
      en: 'Servers, domains, databases and other Timeweb Cloud services through the four-tool MCP gateway, with confirmed writes.',
      zh: '通过四工具 MCP 网关处理 Timeweb Cloud 的服务器、域名、数据库和其他服务，变更需要确认。',
      ja: '四つのツールを持つ MCP ゲートウェイで、Timeweb Cloud のサーバー、ドメイン、データベースなどを扱います。変更は確認が必要です。',
      es: 'Servidores, dominios, bases de datos y otros servicios de Timeweb Cloud a través de la pasarela MCP de cuatro herramientas, con escrituras confirmadas.',
      fr: 'Serveurs, domaines, bases de données et autres services Timeweb Cloud via la passerelle MCP à quatre outils, avec confirmation des écritures.',
      de: 'Server, Domains, Datenbanken und weitere Timeweb-Cloud-Dienste über das MCP-Gateway mit vier Werkzeugen, Schreibvorgänge mit Bestätigung.',
      pt: 'Servidores, domínios, bancos de dados e outros serviços da Timeweb Cloud pela passagem MCP de quatro ferramentas, com gravações confirmadas.',
      ko: '도구 네 개의 MCP 게이트웨이로 Timeweb Cloud의 서버, 도메인, 데이터베이스와 다른 서비스를 다룹니다. 쓰기는 확인이 필요합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Серверы, домены, базы и другие сервисы Timeweb Cloud через MCP-шлюз из четырёх инструментов. Запись с подтверждением. Удаление серверов и дисков шлюз не отдаёт.',
        blocks: [
          { heading: 'Что делает плагин', items: [
            'Timeweb Cloud — российский облачный провайдер. Плагин подключает его шлюз.',
            'Агент ищет инструмент словами, читает определение и выполняет.',
            'Шлюз из четырёх инструментов. Имена этих четырёх инструментов в каталоге и в ролике не названы.',
          ] },
          { heading: 'Как включить', items: [
            CATALOG_RU,
            'Создайте токен Timeweb Cloud с узкими правами и вставьте его на странице плагина.',
            'Токен действует на весь аккаунт и не показывается.',
          ] },
          { heading: 'Границы', items: [
            'Создание или изменение идёт в два шага: агент показывает описание операции в карточке и выполняет её только после разрешения.',
            'Удаление серверов и дисков шлюз не отдаёт.',
          ] },
        ],
      },
      en: {
        metaDescription: 'Timeweb Cloud servers, domains and databases through a four-tool MCP gateway, with confirmed writes. The gateway does not offer server or disk deletion.',
        blocks: [
          { heading: 'What the plugin does', items: [
            'Timeweb Cloud is a Russian cloud provider. The plugin connects its gateway.',
            'The agent searches for a tool in words, reads the definition and runs it.',
            'The gateway has four tools. The catalog and the reel do not name those four tools.',
          ] },
          { heading: 'How to enable it', items: [
            CATALOG_EN,
            'Create a Timeweb Cloud token with narrow rights and paste it on the plugin page.',
            'The token covers the whole account and is not shown.',
          ] },
          { heading: 'Limits', items: [
            'Create or change is two steps: the agent shows the operation on a card and runs it only after you allow it.',
            'The gateway does not offer deletion of servers or disks.',
          ] },
        ],
      },
    },
  },
  {
    slug: 'aws',
    product: 'AWS',
    icon: 'wrench',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'AWS', en: 'AWS', zh: 'AWS', ja: 'AWS', es: 'AWS', fr: 'AWS', de: 'AWS', pt: 'AWS', ko: 'AWS' },
    description: {
      ru: 'Документация AWS, навыки, регионы и песочные скрипты AWS API через официальный AWS MCP Server.',
      en: 'AWS documentation, skills, regions, and sandboxed AWS API scripts through the official AWS MCP Server.',
      zh: '通过官方 AWS MCP Server 使用 AWS 文档、技能、区域和沙箱中的 AWS API 脚本。',
      ja: '公式の AWS MCP Server を通じて、AWS のドキュメント、スキル、リージョン、隔離された AWS API スクリプトを扱います。',
      es: 'Documentación, habilidades, regiones y scripts de la API de AWS en un entorno aislado a través del AWS MCP Server oficial.',
      fr: 'Documentation AWS, skills, régions et scripts d’API AWS en bac à sable via le serveur MCP officiel d’AWS.',
      de: 'AWS-Dokumentation, Skills, Regionen und AWS-API-Skripte in einer Sandbox über den offiziellen AWS MCP Server.',
      pt: 'Documentação AWS, habilidades, regiões e scripts da API AWS em sandbox pelo AWS MCP Server oficial.',
      ko: '공식 AWS MCP Server로 AWS 문서, 스킬, 리전, 격리된 AWS API 스크립트를 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Документация AWS, навыки, регионы и песочные скрипты API через AWS MCP Server. Вход по OAuth. Документация без вопросов. Скрипт запускается через карточку.',
        blocks: [
          { heading: 'Что делает плагин', items: [
            'Плагин подключает официальный MCP-сервер AWS: документация, навыки, регионы и изолированный Python для вызовов API.',
          ] },
          { heading: 'Как включить', items: [
            CATALOG_RU,
            'Выберите регион. По умолчанию us-east-1.',
            'Нажмите «Войти»: OAuth, без секрета клиента. Права на вход выдаются в IAM.',
          ] },
          { heading: 'Границы', items: [
            'Документация читается без вопросов.',
            'Запуск скрипта и ссылки на S3 всегда через карточку: регион, аккаунт, аргументы.',
            'Скрипт идёт от вашего имени, права — по минимуму.',
          ] },
        ],
      },
      en: {
        metaDescription: 'AWS documentation, skills, regions and sandboxed API scripts through the official AWS MCP Server. OAuth sign-in. Docs are free to read. A script run asks first.',
        blocks: [
          { heading: 'What the plugin does', items: [
            'The plugin connects the official AWS MCP server: documentation, skills, regions and isolated Python for API calls.',
          ] },
          { heading: 'How to enable it', items: [
            CATALOG_EN,
            'Pick a region. The default is us-east-1.',
            'Choose Sign in: OAuth, with no client secret. Sign-in rights are granted in IAM.',
          ] },
          { heading: 'Limits', items: [
            'Documentation is read without asking.',
            'A script run and S3 links always go through a card: region, account, arguments.',
            'The script runs as you, with the least rights.',
          ] },
        ],
      },
    },
  },
  {
    slug: 'azure',
    product: 'Azure',
    icon: 'wrench',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'Azure', en: 'Azure', zh: 'Azure', ja: 'Azure', es: 'Azure', fr: 'Azure', de: 'Azure', pt: 'Azure', ko: 'Azure' },
    description: {
      ru: 'Подписки и группы ресурсов Azure, App Service, Functions, Monitor и SQL в Ocean через официальный Azure MCP Server.',
      en: 'Azure subscriptions, resource groups, App Service, Functions, Monitor, and SQL in Ocean through the official Azure MCP Server.',
      zh: '通过官方 Azure MCP Server，在 Ocean 中查看 Azure 订阅、资源组、App Service、Functions、Monitor 和 SQL。',
      ja: '公式の Azure MCP Server を通じて、Ocean で Azure のサブスクリプション、リソースグループ、App Service、Functions、Monitor、SQL を扱います。',
      es: 'Suscripciones, grupos de recursos, App Service, Functions, Monitor y SQL de Azure en Ocean a través del Azure MCP Server oficial.',
      fr: 'Abonnements, groupes de ressources, App Service, Functions, Monitor et SQL Azure dans Ocean via le serveur MCP officiel d’Azure.',
      de: 'Azure-Abonnements, Ressourcengruppen, App Service, Functions, Monitor und SQL in Ocean über den offiziellen Azure MCP Server.',
      pt: 'Assinaturas, grupos de recursos, App Service, Functions, Monitor e SQL do Azure no Ocean pelo Azure MCP Server oficial.',
      ko: '공식 Azure MCP Server로 Ocean에서 Azure 구독, 리소스 그룹, App Service, Functions, Monitor, SQL을 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Подписки, группы ресурсов, App Service, Functions, Monitor и SQL Azure через azmcp на вашем компьютере. Вход через az login. По умолчанию только чтение.',
        blocks: [
          { heading: 'Что делает плагин', items: [
            'Плагин запускает официальный MCP-сервер azmcp на вашем компьютере.',
            'Агент видит подписку, группы ресурсов, App Service, Functions, Monitor и SQL.',
          ] },
          { heading: 'Как включить', items: [
            CATALOG_RU,
            'Выполните az login в терминале. Затем включите Azure: страница покажет аккаунт из CLI.',
            'Токен плагин не хранит.',
          ] },
          { heading: 'Границы', items: [
            'По умолчанию только чтение.',
            'Если включить запись, появляются два инструмента: перезапустить приложение и настроить базу. Каждый с подтверждением.',
          ] },
        ],
      },
      en: {
        metaDescription: 'Azure subscriptions, resource groups, App Service, Functions, Monitor and SQL through azmcp on your computer. Sign in with az login. The default only reads.',
        blocks: [
          { heading: 'What the plugin does', items: [
            'The plugin runs the official MCP server azmcp on your computer.',
            'The agent sees the subscription, resource groups, App Service, Functions, Monitor and SQL.',
          ] },
          { heading: 'How to enable it', items: [
            CATALOG_EN,
            'Run az login in a terminal. Then enable Azure: the page shows the account from the CLI.',
            'The plugin does not store the token.',
          ] },
          { heading: 'Limits', items: [
            'The default is read-only.',
            'If you turn writes on, two tools appear: restart the app and configure the database. Each one asks for confirmation.',
          ] },
        ],
      },
    },
  },
  {
    slug: 'supabase',
    product: 'Supabase',
    icon: 'grid',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'Supabase', en: 'Supabase', zh: 'Supabase', ja: 'Supabase', es: 'Supabase', fr: 'Supabase', de: 'Supabase', pt: 'Supabase', ko: 'Supabase' },
    description: {
      ru: 'Проекты Supabase, схема, подтверждённый SQL, логи, рекомендации и документация в Ocean через официальный хостинговый MCP-сервер.',
      en: 'Supabase projects, schema, confirmed SQL, logs, advisors, and documentation in Ocean through the official hosted MCP server.',
      zh: '通过官方托管 MCP 服务器，在 Ocean 中查看 Supabase 项目、schema、需确认的 SQL、日志、advisors 和文档。',
      ja: '公式のホスト型 MCP サーバーを通じて、Ocean で Supabase のプロジェクト、スキーマ、確認付き SQL、ログ、advisors、ドキュメントを扱います。',
      es: 'Proyectos de Supabase, esquema, SQL confirmado, logs, advisors y documentación en Ocean a través del servidor MCP oficial alojado.',
      fr: 'Projets Supabase, schéma, SQL confirmé, journaux, advisors et documentation dans Ocean via le serveur MCP officiel hébergé.',
      de: 'Supabase-Projekte, Schema, bestätigtes SQL, Logs, Advisors und Dokumentation in Ocean über den offiziellen gehosteten MCP-Server.',
      pt: 'Projetos Supabase, esquema, SQL confirmado, logs, advisors e documentação no Ocean pelo servidor MCP oficial hospedado.',
      ko: '공식 호스팅 MCP 서버로 Ocean에서 Supabase 프로젝트, 스키마, 확인이 필요한 SQL, 로그, advisors, 문서를 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Проекты Supabase, схема, логи, advisors и документация через официальный хостинговый MCP. Вход по OAuth. Любой SQL, даже чтение, сначала показан в карточке.',
        blocks: [
          { heading: 'Что делает плагин', items: [
            'Плагин подключает официальный хостинговый MCP-сервер Supabase.',
            'Агент видит схему проекта, логи, advisors и документацию.',
          ] },
          { heading: 'Как включить', items: [
            CATALOG_RU,
            'Нажмите «Войти»: OAuth в браузере, токен вставлять не нужно.',
            'Подключение можно ограничить одним проектом.',
          ] },
          { heading: 'Границы', items: [
            'Любой SQL, даже на чтение, агент сначала показывает в карточке: проект, режим, фрагмент запроса.',
            'По умолчанию соединение только читает: Supabase выполняет SQL от пользователя только для чтения.',
          ] },
        ],
      },
      en: {
        metaDescription: 'Supabase projects, schema, logs, advisors and docs through the official hosted MCP. OAuth sign-in. Any SQL, even a read, is shown on a card before it runs.',
        blocks: [
          { heading: 'What the plugin does', items: [
            'The plugin connects the official hosted Supabase MCP server.',
            'The agent sees the project schema, logs, advisors and documentation.',
          ] },
          { heading: 'How to enable it', items: [
            CATALOG_EN,
            'Choose Sign in: OAuth in the browser. You do not paste a token.',
            'The connection can be limited to one project.',
          ] },
          { heading: 'Limits', items: [
            'Any SQL, even a read, is shown on a card first: project, mode, a fragment of the query.',
            'By default the connection only reads: Supabase runs the SQL as a read-only user.',
          ] },
        ],
      },
    },
  },
  {
    slug: 'firebase',
    product: 'Firebase',
    icon: 'grid',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'Firebase', en: 'Firebase', zh: 'Firebase', ja: 'Firebase', es: 'Firebase', fr: 'Firebase', de: 'Firebase', pt: 'Firebase', ko: 'Firebase' },
    description: {
      ru: 'Проекты Firebase, Firestore и Crashlytics в Ocean через официальный MCP-сервер firebase-tools.',
      en: 'Firebase projects, Firestore, and Crashlytics in Ocean through the official firebase-tools MCP server.',
      zh: '通过官方 firebase-tools MCP 服务器，在 Ocean 中查看 Firebase 项目、Firestore 和 Crashlytics。',
      ja: '公式の firebase-tools MCP サーバーを通じて、Ocean で Firebase のプロジェクト、Firestore、Crashlytics を扱います。',
      es: 'Proyectos de Firebase, Firestore y Crashlytics en Ocean a través del servidor MCP oficial de firebase-tools.',
      fr: 'Projets Firebase, Firestore et Crashlytics dans Ocean via le serveur MCP officiel de firebase-tools.',
      de: 'Firebase-Projekte, Firestore und Crashlytics in Ocean über den offiziellen MCP-Server von firebase-tools.',
      pt: 'Projetos Firebase, Firestore e Crashlytics no Ocean pelo servidor MCP oficial do firebase-tools.',
      ko: '공식 firebase-tools MCP 서버로 Ocean에서 Firebase 프로젝트, Firestore, Crashlytics를 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Проекты Firebase, Firestore и Crashlytics через firebase-tools на вашем компьютере. Вход firebase login и папка проекта. По умолчанию плагин только читает.',
        blocks: [
          { heading: 'Что делает плагин', items: [
            'Плагин запускает официальный MCP-сервер через firebase-tools на вашем компьютере.',
            'Агент читает проекты, Firestore и диагностику Crashlytics.',
          ] },
          { heading: 'Как включить', items: [
            CATALOG_RU,
            'Нужен Node.js. Выполните firebase login.',
            'На странице плагина укажите папку проекта с firebase.json. Проект возьмётся из .firebaserc.',
          ] },
          { heading: 'Границы', items: [
            'По умолчанию только чтение.',
            'Деплой и запись в Firestore появятся, только если выключить режим только чтение, и каждый раз спросят подтверждение.',
          ] },
        ],
      },
      en: {
        metaDescription: 'Firebase projects, Firestore and Crashlytics through firebase-tools on your computer. Sign in with firebase login, name the project folder. Reads by default.',
        blocks: [
          { heading: 'What the plugin does', items: [
            'The plugin runs the official MCP server through firebase-tools on your computer.',
            'The agent reads projects, Firestore and Crashlytics diagnostics.',
          ] },
          { heading: 'How to enable it', items: [
            CATALOG_EN,
            'Node.js is required. Run firebase login.',
            'On the plugin page, set the project folder that holds firebase.json. The project is taken from .firebaserc.',
          ] },
          { heading: 'Limits', items: [
            'The default is read-only.',
            'Deploy and Firestore writes appear only if you turn read-only off, and each one asks for confirmation.',
          ] },
        ],
      },
    },
  },
  {
    slug: 'convex',
    product: 'Convex',
    icon: 'grid',
    sourceUrl: OCEAN_REPO,
    title: { ru: 'Convex', en: 'Convex', zh: 'Convex', ja: 'Convex', es: 'Convex', fr: 'Convex', de: 'Convex', pt: 'Convex', ko: 'Convex' },
    description: {
      ru: 'Деплои, таблицы, функции и insights Convex в Ocean через официальный MCP-сервер Convex.',
      en: 'Convex deployments, tables, functions, and insights in Ocean through the official Convex MCP server.',
      zh: '通过官方 Convex MCP 服务器，在 Ocean 中查看 Convex 的部署、表、函数和 insights。',
      ja: '公式の Convex MCP サーバーを通じて、Ocean で Convex のデプロイ、テーブル、関数、insights を扱います。',
      es: 'Despliegues, tablas, funciones e insights de Convex en Ocean a través del servidor MCP oficial de Convex.',
      fr: 'Déploiements, tables, fonctions et insights Convex dans Ocean via le serveur MCP officiel de Convex.',
      de: 'Convex-Deployments, Tabellen, Funktionen und Insights in Ocean über den offiziellen Convex-MCP-Server.',
      pt: 'Deploys, tabelas, funções e insights do Convex no Ocean pelo servidor MCP oficial do Convex.',
      ko: '공식 Convex MCP 서버로 Ocean에서 Convex 배포, 테이블, 함수, insights를 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Таблицы, функции и insights Convex через официальный MCP и локальный CLI. По умолчанию дев-деплой и запросы на чтение. Продакшен — отдельный переключатель.',
        blocks: [
          { heading: 'Что делает плагин', items: [
            'Плагин запускает официальный MCP-сервер через локальный CLI Convex.',
            'Агент видит деплои проекта, таблицы, функции, insights и выполняет запросы на чтение.',
          ] },
          { heading: 'Как включить', items: [
            CATALOG_RU,
            'Нужен Node.js. Выполните npx convex login.',
            'Укажите папку проекта с convex.json.',
            'По умолчанию сервер стартует с дев-деплоем. Продакшен — за отдельным переключателем.',
          ] },
          { heading: 'Границы', items: [
            'Запрос по умолчанию только на чтение.',
            'Если выключить только чтение, появятся запуск функций и правка переменных, каждое с подтверждением.',
          ] },
        ],
      },
      en: {
        metaDescription: 'Convex tables, functions and insights through the official MCP and the local CLI. The default is the dev deploy and read-only queries. Production is a switch.',
        blocks: [
          { heading: 'What the plugin does', items: [
            'The plugin runs the official MCP server through the local Convex CLI.',
            'The agent sees project deploys, tables, functions and insights, and runs read queries.',
          ] },
          { heading: 'How to enable it', items: [
            CATALOG_EN,
            'Node.js is required. Run npx convex login.',
            'Set the project folder that holds convex.json.',
            'By default the server starts on the dev deploy. Production is a separate switch.',
          ] },
          { heading: 'Limits', items: [
            'The default query is read-only.',
            'Turning read-only off adds function runs and variable edits, each with confirmation.',
          ] },
        ],
      },
    },
  },
] as const satisfies readonly PluginPage[];
