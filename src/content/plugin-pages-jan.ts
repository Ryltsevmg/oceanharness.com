import type { PluginPage } from './plugin-pages.ts';

/**
 * Plugin pages for reels 43–62 (22 December 2026 through 28 December).
 *
 * Card copy matches `v1/current.json`. The body adds only the checked reel script. `ocean-pen` is not in the
 * published catalog, so its page does not claim a catalog install.
 */

const OCEAN_REPO = 'https://github.com/Ryltsevmg/Ocean/';
const CATALOG_RU = 'Плагин есть в каталоге Ocean. Включите его на странице «Плагины».';
const CATALOG_EN = 'The plugin is in the Ocean catalog. Enable it on the Plugins page.';

const same = (name: string) => ({ ru: name, en: name, zh: name, ja: name, es: name, fr: name, de: name, pt: name, ko: name });

export const JAN_PAGES = [
  {
    slug: 'neon',
    product: 'Neon',
    icon: 'grid',
    sourceUrl: OCEAN_REPO,
    title: same('Neon'),
    description: {
      ru: 'Проекты, ветки, схема и SQL только для чтения в Neon Postgres через официальный MCP.',
      en: 'Neon Postgres projects, branches, schema, and read-only SQL in Ocean through the official MCP server.',
      zh: '通过官方 MCP，在 Ocean 中查看 Neon Postgres 的项目、分支、schema，并执行只读 SQL。',
      ja: '公式 MCP を通じて、Ocean で Neon Postgres のプロジェクト、ブランチ、スキーマと読み取り専用 SQL を扱います。',
      es: 'Proyectos, ramas, esquema y SQL de solo lectura de Neon Postgres en Ocean a través del servidor MCP oficial.',
      fr: 'Projets, branches, schéma et SQL en lecture seule de Neon Postgres dans Ocean via le serveur MCP officiel.',
      de: 'Neon-Postgres-Projekte, Branches, Schema und nur lesendes SQL in Ocean über den offiziellen MCP-Server.',
      pt: 'Projetos, branches, esquema e SQL somente leitura do Neon Postgres no Ocean pelo servidor MCP oficial.',
      ko: '공식 MCP로 Ocean에서 Neon Postgres 프로젝트, 브랜치, 스키마와 읽기 전용 SQL을 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Проекты, ветки и схема Neon, медленные запросы и инциденты через официальный MCP. OAuth или API-ключ. SQL только на чтение, строку подключения агент не получит.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин подключает официальный MCP-сервер Neon.', 'Агент видит проекты, ветки, схему таблиц, медленные запросы и открытые инциденты.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Нажмите «Войти»: это OAuth в браузере.', 'Для автоматизации создайте API-ключ в Neon Console и вставьте его на странице плагина.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение: Neon выполняет любой SQL в транзакции только для чтения.', 'Строку подключения агент не получит.', 'Сервер предназначен для разработки, не для продакшена.'] },
        ],
      },
      en: {
        metaDescription: 'Neon projects, branches, schema, slow queries and incidents through the official MCP. OAuth or an API key. SQL is read-only. Agent gets no connection string.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects the official Neon MCP server.', 'The agent sees projects, branches, the table schema, slow queries and open incidents.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Choose Sign in: OAuth in the browser.', 'For automation, create an API key in the Neon Console and paste it on the plugin page.'] },
          { heading: 'Limits', items: ['The default is read-only: Neon runs any SQL inside a read-only transaction.', 'The agent does not receive the connection string.', 'The server is for development, not for production.'] },
        ],
      },
    },
  },
  {
    slug: 'planetscale',
    product: 'PlanetScale',
    icon: 'grid',
    sourceUrl: OCEAN_REPO,
    title: same('PlanetScale'),
    description: {
      ru: 'Организации, базы, ветки, схема, Insights и SQL только для чтения в PlanetScale через официальный MCP.',
      en: 'PlanetScale organizations, databases, branches, schema, Insights, and read-only SQL in Ocean through the official MCP server.',
      zh: '通过官方 MCP，在 Ocean 中查看 PlanetScale 的组织、数据库、分支、schema、Insights，并执行只读 SQL。',
      ja: '公式 MCP を通じて、Ocean で PlanetScale の組織、データベース、ブランチ、スキーマ、Insights と読み取り専用 SQL を扱います。',
      es: 'Organizaciones, bases, ramas, esquema, Insights y SQL de solo lectura de PlanetScale en Ocean a través del MCP oficial.',
      fr: 'Organisations, bases, branches, schéma, Insights et SQL en lecture seule PlanetScale dans Ocean via le MCP officiel.',
      de: 'PlanetScale-Organisationen, Datenbanken, Branches, Schema, Insights und nur lesendes SQL in Ocean über den offiziellen MCP.',
      pt: 'Organizações, bancos, branches, esquema, Insights e SQL somente leitura do PlanetScale no Ocean pelo MCP oficial.',
      ko: '공식 MCP로 Ocean에서 PlanetScale 조직, 데이터베이스, 브랜치, 스키마, Insights와 읽기 전용 SQL을 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Организации, базы, ветки, схема и Insights PlanetScale через официальный MCP. OAuth или токен на чтение. SQL идёт на реплику. Запись — через карточку.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин подключает официальный MCP-сервер PlanetScale.', 'Агент видит организации, базы, ветки, схему ветки, Insights и документацию.', 'По умолчанию SQL на чтение выполняется на реплике, не на продакшен-базе.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Нажмите «Войти»: OAuth в браузере, на экране согласия выбираете организации и базы.', 'Для автоматизации подойдёт сервис-токен с правами только на чтение.'] },
          { heading: 'Границы', items: ['Чтение идёт без подтверждения.', 'Запись доступна, только если выключить режим только чтения, и каждый раз через карточку: организация, база, ветка.', 'Проверьте, что ветка не продакшен.'] },
        ],
      },
      en: {
        metaDescription: 'PlanetScale organizations, databases, branches, schema and Insights through the official MCP. OAuth or a read-only service token. Default SQL runs on a replica.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects the official PlanetScale MCP server.', 'The agent sees organizations, databases, branches, a branch schema, Insights and documentation.', 'By default a read SQL runs on a replica, not on the production database.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Choose Sign in: OAuth in the browser. On the consent screen you pick organizations and databases.', 'For automation, use a service token with read-only rights.'] },
          { heading: 'Limits', items: ['Reads need no confirmation.', 'Writes appear only if you turn read-only off, and each one goes through a card: organization, database, branch.', 'Check that the branch is not production.'] },
        ],
      },
    },
  },
  {
    slug: 'prisma',
    product: 'Prisma',
    icon: 'grid',
    sourceUrl: OCEAN_REPO,
    title: same('Prisma'),
    description: {
      ru: 'Базы, схема, бэкапы и SQL только для чтения в Prisma Postgres через официальный MCP.',
      en: 'Prisma Postgres databases, schema, backups, and read-only SQL in Ocean through the official MCP server.',
      zh: '通过官方 MCP，在 Ocean 中查看 Prisma Postgres 的数据库、schema、备份，并执行只读 SQL。',
      ja: '公式 MCP を通じて、Ocean で Prisma Postgres のデータベース、スキーマ、バックアップと読み取り専用 SQL を扱います。',
      es: 'Bases, esquema, copias de seguridad y SQL de solo lectura de Prisma Postgres en Ocean a través del MCP oficial.',
      fr: 'Bases, schéma, sauvegardes et SQL en lecture seule de Prisma Postgres dans Ocean via le MCP officiel.',
      de: 'Prisma-Postgres-Datenbanken, Schema, Backups und nur lesendes SQL in Ocean über den offiziellen MCP.',
      pt: 'Bancos, esquema, backups e SQL somente leitura do Prisma Postgres no Ocean pelo MCP oficial.',
      ko: '공식 MCP로 Ocean에서 Prisma Postgres 데이터베이스, 스키마, 백업과 읽기 전용 SQL을 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Базы Prisma Postgres, схема, резервные копии и документация через официальный MCP. OAuth, одна рабочая область. По умолчанию проходят запросы вроде SELECT.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин даёт агенту рабочую область: базы Prisma Postgres, их резервные копии и схему.', 'Агент также отвечает по документации Prisma со ссылкой на страницу.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Нажмите «Войти»: OAuth в браузере.', 'На экране согласия выберите рабочую область. Другую агент не увидит.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение: проходят запросы вроде SELECT, записи закрыты.', 'Если включить запись, каждое действие спросит разрешения.'] },
        ],
      },
      en: {
        metaDescription: 'Prisma Postgres databases, schema, backups and docs through the official MCP. OAuth, one workspace. By default only queries such as SELECT go through.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin gives the agent a workspace: Prisma Postgres databases, their backups and the schema.', 'The agent also answers from the Prisma documentation and links the page.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Choose Sign in: OAuth in the browser.', 'On the consent screen, pick one workspace. The agent will not see another.'] },
          { heading: 'Limits', items: ['The default is read-only: queries such as SELECT go through, and writes are closed.', 'If you turn writes on, each action asks for permission.'] },
        ],
      },
    },
  },
  {
    slug: 'mongodb',
    product: 'MongoDB',
    icon: 'grid',
    sourceUrl: OCEAN_REPO,
    title: same('MongoDB'),
    description: {
      ru: 'Базы данных, коллекции MongoDB и ограниченные запросы на чтение в Ocean через официальный mongodb-mcp-server.',
      en: 'MongoDB databases, collections, and bounded read queries in Ocean through the official mongodb-mcp-server.',
      zh: '通过官方 mongodb-mcp-server，在 Ocean 中查看 MongoDB 数据库、集合，并执行有上限的只读查询。',
      ja: '公式の mongodb-mcp-server を通じて、Ocean で MongoDB のデータベース、コレクションと上限のある読み取りを扱います。',
      es: 'Bases, colecciones de MongoDB y consultas de lectura acotadas en Ocean a través del mongodb-mcp-server oficial.',
      fr: 'Bases, collections MongoDB et lectures bornées dans Ocean via le serveur officiel mongodb-mcp-server.',
      de: 'MongoDB-Datenbanken, Collections und begrenzte Leseabfragen in Ocean über den offiziellen mongodb-mcp-server.',
      pt: 'Bancos, coleções MongoDB e leituras limitadas no Ocean pelo mongodb-mcp-server oficial.',
      ko: '공식 mongodb-mcp-server로 Ocean에서 MongoDB 데이터베이스, 컬렉션과 상한이 있는 읽기를 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Базы, коллекции, схемы и индексы MongoDB через mongodb-mcp-server на вашей машине. Строка подключения только для чтения. Find — не больше пятидесяти документов.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин запускает официальный mongodb-mcp-server на вашей машине.', 'Агент видит базы, коллекции, схемы и индексы. В Atlas ещё проекты и кластеры.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Вставьте строку подключения mongodb:// или mongodb+srv://. Лучше с пользователем только для чтения.', 'Строка сохранится в Ocean и не покажется.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение.', 'Find вернёт не больше пятидесяти документов.', '$out и $merge запрещены всегда.', 'Если включить запись, каждое действие нужно подтвердить.'] },
        ],
      },
      en: {
        metaDescription: 'MongoDB databases, collections, schemas and indexes via mongodb-mcp-server on your machine. A read-only connection string. Find returns at most fifty documents.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin runs the official mongodb-mcp-server on your machine.', 'The agent sees databases, collections, schemas and indexes. On Atlas it also sees projects and clusters.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Paste a connection string, mongodb:// or mongodb+srv://. Prefer a read-only user.', 'The string is stored in Ocean and is not shown.'] },
          { heading: 'Limits', items: ['The default is read-only.', 'Find returns at most fifty documents.', '$out and $merge are always forbidden.', 'If you turn writes on, each action needs confirmation.'] },
        ],
      },
    },
  },
  {
    slug: 'clickhouse',
    product: 'ClickHouse',
    icon: 'grid',
    sourceUrl: OCEAN_REPO,
    title: same('ClickHouse'),
    description: {
      ru: 'Базы, таблицы и SQL только для чтения с лимитом в ClickHouse через официальный MCP Cloud или локальный mcp-clickhouse.',
      en: 'ClickHouse databases, tables, and bounded read-only SQL in Ocean through the official Cloud MCP or a self-hosted mcp-clickhouse.',
      zh: '通过官方 Cloud MCP 或自建 mcp-clickhouse，在 Ocean 中查看 ClickHouse 的库、表，并执行有上限的只读 SQL。',
      ja: '公式の Cloud MCP または自前の mcp-clickhouse を通じて、Ocean で ClickHouse のデータベース、テーブルと上限のある読み取り SQL を扱います。',
      es: 'Bases, tablas y SQL de solo lectura con límite en ClickHouse a través del MCP Cloud oficial o un mcp-clickhouse local.',
      fr: 'Bases, tables et SQL en lecture seule borné dans ClickHouse via le MCP Cloud officiel ou un mcp-clickhouse local.',
      de: 'ClickHouse-Datenbanken, Tabellen und begrenztes nur lesendes SQL in Ocean über das offizielle Cloud-MCP oder ein lokales mcp-clickhouse.',
      pt: 'Bancos, tabelas e SQL somente leitura com limite no ClickHouse pelo MCP Cloud oficial ou um mcp-clickhouse local.',
      ko: '공식 Cloud MCP 또는 로컬 mcp-clickhouse로 Ocean에서 ClickHouse 데이터베이스, 테이블과 상한이 있는 읽기 전용 SQL을 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Базы и таблицы ClickHouse через официальный MCP: облако или локальный mcp-clickhouse. По умолчанию один SELECT или WITH с LIMIT до тысячи строк. Запись закрыта.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин даёт агенту официальный MCP-сервер ClickHouse: облачный или локальный mcp-clickhouse для вашего сервера.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Для Cloud включите MCP в консоли и нажмите «Войти»: OAuth в браузере.', 'Для своего сервера выберите oss, укажите хост и пароль. mcp-clickhouse запустится сам.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение: один SELECT или WITH с LIMIT до тысячи строк.', 'В облаке записи закрыты на сервере. На своём сервере запись подтверждается карточкой.'] },
        ],
      },
      en: {
        metaDescription: 'ClickHouse databases and tables through the official MCP, Cloud or local mcp-clickhouse. Default is one SELECT or WITH with a LIMIT of up to one thousand rows.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin gives the agent the official ClickHouse MCP server: Cloud, or a local mcp-clickhouse for your own server.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'For Cloud, turn MCP on in the console and choose Sign in: OAuth in the browser.', 'For your own server, choose oss, set the host and the password. mcp-clickhouse starts on its own.'] },
          { heading: 'Limits', items: ['The default is read-only: one SELECT or WITH with a LIMIT of up to one thousand rows.', 'In Cloud, writes are closed on the server. On your own server a write is confirmed by a card.'] },
        ],
      },
    },
  },
  {
    slug: 'upstash',
    product: 'Upstash',
    icon: 'grid',
    sourceUrl: OCEAN_REPO,
    title: same('Upstash'),
    description: {
      ru: 'Redis-базы Upstash, статистика и создание или удаление с подтверждением — через официальный MCP-сервер.',
      en: 'Upstash Redis databases, stats, and confirmed create or delete through the official MCP server.',
      zh: '通过官方 MCP 服务器查看 Upstash Redis 数据库和统计，创建或删除需要确认。',
      ja: '公式の MCP サーバーを通じて、Upstash Redis のデータベースと統計を見ます。作成と削除は確認が必要です。',
      es: 'Bases Redis de Upstash, estadísticas y creación o borrado con confirmación a través del servidor MCP oficial.',
      fr: 'Bases Redis Upstash, statistiques et création ou suppression confirmée via le serveur MCP officiel.',
      de: 'Upstash-Redis-Datenbanken, Statistik und bestätigtes Anlegen oder Löschen über den offiziellen MCP-Server.',
      pt: 'Bancos Redis da Upstash, estatísticas e criação ou exclusão confirmada pelo servidor MCP oficial.',
      ko: '공식 MCP 서버로 Upstash Redis 데이터베이스와 통계를 봅니다. 만들기와 삭제는 확인이 필요합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Redis-базы Upstash: статистика, трафик и бэкапы через официальный MCP. Ключи не читает. По умолчанию инструментов записи нет. OAuth или Developer API key.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин даёт агенту Redis-базы Upstash: статистику, трафик и бэкапы.', 'Ключи он не читает. Это инструмент для кеша и очередей.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Войдите через OAuth и на экране согласия выберите аккаунт и режим только чтение.', 'Или вставьте Developer API key из настроек аккаунта.'] },
          { heading: 'Границы', items: ['По умолчанию инструментов записи у агента нет.', 'Если включить запись, создать или удалить базу можно только после подтверждения.'] },
        ],
      },
      en: {
        metaDescription: 'Upstash Redis databases: stats, traffic and backups through the official MCP. It does not read keys. No write tools by default. OAuth or a Developer API key.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin gives the agent Upstash Redis databases: statistics, traffic and backups.', 'It does not read keys. This is a tool for cache and queues.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Sign in with OAuth and, on the consent screen, pick the account and read-only mode.', 'Or paste a Developer API key from the account settings.'] },
          { heading: 'Limits', items: ['By default the agent has no write tools.', 'If you turn writes on, creating or deleting a database waits for confirmation.'] },
        ],
      },
    },
  },
  {
    slug: 'pinecone',
    product: 'Pinecone',
    icon: 'grid',
    sourceUrl: OCEAN_REPO,
    title: same('Pinecone'),
    description: {
      ru: 'Индексы Pinecone, статистика индексов и ограниченный векторный поиск в Ocean через официальный MCP-сервер Pinecone.',
      en: 'Pinecone indexes, index statistics, and bounded vector searches in Ocean through the official Pinecone MCP server.',
      zh: '通过官方 Pinecone MCP 服务器，在 Ocean 中查看索引、索引统计，并做有上限的向量搜索。',
      ja: '公式の Pinecone MCP サーバーを通じて、Ocean でインデックス、統計、上限のあるベクトル検索を扱います。',
      es: 'Índices de Pinecone, estadísticas y búsqueda vectorial acotada en Ocean a través del servidor MCP oficial.',
      fr: 'Index Pinecone, statistiques et recherche vectorielle bornée dans Ocean via le serveur MCP officiel.',
      de: 'Pinecone-Indexe, Indexstatistiken und begrenzte Vektorsuche in Ocean über den offiziellen MCP-Server.',
      pt: 'Índices Pinecone, estatísticas e busca vetorial limitada no Ocean pelo servidor MCP oficial.',
      ko: '공식 Pinecone MCP 서버로 Ocean에서 인덱스, 인덱스 통계, 상한이 있는 벡터 검색을 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Индексы Pinecone и поиск по смыслу через официальный MCP на вашей машине. Нужен Node.js 22. За раз не больше двадцати результатов. Upsert ждёт подтверждения.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин запускает официальный @pinecone-database/mcp на вашей машине.', 'Агент видит индексы, их конфигурацию и статистику и ищет по смыслу.', 'В режиме Assistant берёт контекст из файлов ассистента.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Создайте API key в консоли Pinecone и вставьте его на странице плагина.', 'Сервер запустится через npx. Нужен Node.js 22 или новее.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение.', 'Каждый поиск оплачивается по результатам. Больше двадцати за раз не вернётся.', 'Upsert только после подтверждения.'] },
        ],
      },
      en: {
        metaDescription: 'Pinecone indexes and semantic search through the official MCP on your machine. Node.js 22 required. At most twenty results. Upsert waits for confirmation.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin runs the official @pinecone-database/mcp on your machine.', 'The agent sees indexes, their configuration and statistics, and searches by meaning.', 'In Assistant mode it takes context from the assistant files.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Create an API key in the Pinecone console and paste it on the plugin page.', 'The server starts through npx. Node.js 22 or newer is required.'] },
          { heading: 'Limits', items: ['The default is read-only.', 'Each search is billed by the results. No more than twenty come back at once.', 'Upsert waits for confirmation.'] },
        ],
      },
    },
  },
  {
    slug: 'sentry',
    product: 'Sentry',
    icon: 'shield-check',
    sourceUrl: OCEAN_REPO,
    title: same('Sentry'),
    description: {
      ru: 'Задачи, события, релизы и документация Sentry в Ocean через официальный MCP с ограничением по организации или проекту.',
      en: 'Sentry issues, events, releases, and documentation in Ocean through the official MCP server, scoped to one organization or project.',
      zh: '通过官方 MCP，在 Ocean 中查看限定在一个组织或项目内的 Sentry issue、事件、发布和文档。',
      ja: '公式 MCP を通じて、一つの組織またはプロジェクトに限った Sentry の issue、イベント、リリース、ドキュメントを Ocean で扱います。',
      es: 'Issues, eventos, releases y documentación de Sentry en Ocean a través del MCP oficial, limitados a una organización o un proyecto.',
      fr: 'Issues, événements, releases et documentation Sentry dans Ocean via le MCP officiel, limités à une organisation ou un projet.',
      de: 'Sentry-Issues, Ereignisse, Releases und Dokumentation in Ocean über den offiziellen MCP, begrenzt auf eine Organisation oder ein Projekt.',
      pt: 'Issues, eventos, releases e documentação do Sentry no Ocean pelo MCP oficial, limitados a uma organização ou um projeto.',
      ko: '공식 MCP로 Ocean에서 조직 또는 프로젝트 하나로 한정된 Sentry 이슈, 이벤트, 릴리스, 문서를 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Issue, события, стектрейс и релизы Sentry через официальный MCP. Вход в браузере, без токена. Решить, назначить или заметка — каждое действие с подтверждением.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин подключает официальный MCP-сервер Sentry.', 'Агент открывает issue, читает события, стектрейс и релизы и заглядывает в документацию.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Нажмите «Войти». Откроется браузер, Sentry спросит права: Inspect, Seer, Triage, Manage Projects.', 'Токен вставлять не нужно.'] },
          { heading: 'Границы', items: ['Запись — решить, назначить, заметка — по умолчанию включена, но каждое действие через подтверждение.', 'Ограничьте подключение одним проектом: в событиях есть данные пользователей.'] },
        ],
      },
      en: {
        metaDescription: 'Sentry issues, events, stack traces and releases through the official MCP. Browser sign-in, no token. Resolve, assign and a note each ask for confirmation.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects the official Sentry MCP server.', 'The agent opens an issue, reads events, the stack trace and releases, and looks at the documentation.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Choose Sign in. The browser opens, and Sentry asks which rights to grant: Inspect, Seer, Triage, Manage Projects.', 'You do not paste a token.'] },
          { heading: 'Limits', items: ['Writes — resolve, assign, a note — are on by default, but each action goes through confirmation.', 'Limit the connection to one project: events contain user data.'] },
        ],
      },
    },
  },
  {
    slug: 'grafana',
    product: 'Grafana',
    icon: 'wrench',
    sourceUrl: OCEAN_REPO,
    title: same('Grafana'),
    description: {
      ru: 'Grafana Cloud через OAuth или локальный mcp-grafana: дашборды, datasources, запросы PromQL и LogQL в Ocean, по умолчанию только чтение.',
      en: 'Grafana Cloud through OAuth or a local mcp-grafana: dashboards, data sources, PromQL and LogQL queries in Ocean, read-only by default.',
      zh: '通过 OAuth 的 Grafana Cloud 或本地 mcp-grafana：在 Ocean 中查看仪表盘、数据源，并执行 PromQL 和 LogQL。默认只读。',
      ja: 'OAuth の Grafana Cloud またはローカルの mcp-grafana。Ocean でダッシュボード、データソース、PromQL と LogQL を扱います。既定は読み取り専用です。',
      es: 'Grafana Cloud por OAuth o un mcp-grafana local: paneles, fuentes de datos y consultas PromQL y LogQL en Ocean, solo lectura por defecto.',
      fr: 'Grafana Cloud via OAuth ou un mcp-grafana local : tableaux de bord, sources de données, requêtes PromQL et LogQL dans Ocean, lecture seule par défaut.',
      de: 'Grafana Cloud über OAuth oder ein lokales mcp-grafana: Dashboards, Datenquellen, PromQL- und LogQL-Abfragen in Ocean, standardmäßig nur Lesen.',
      pt: 'Grafana Cloud via OAuth ou um mcp-grafana local: painéis, fontes de dados e consultas PromQL e LogQL no Ocean, somente leitura por padrão.',
      ko: 'OAuth의 Grafana Cloud 또는 로컬 mcp-grafana입니다. Ocean에서 대시보드, 데이터 소스, PromQL과 LogQL을 다룹니다. 기본은 읽기 전용입니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Дашборды Grafana, метрики Prometheus и логи Loki: Cloud через OAuth или свой Grafana по токену. Prometheus — окно до шести часов, Loki — до ста строк.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин подключает Ocean к дашбордам, метрикам Prometheus и логам Loki.', 'Два режима: Grafana Cloud или свой Grafana.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Для Grafana Cloud нажмите «Войти»: OAuth в браузере.', 'Для своего Grafana вставьте токен сервис-аккаунта. Плагин запустит сервер сам.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение, запросы подрезаны: Prometheus — окно до шести часов, Loki — до ста строк.', 'Запись появляется, если выключить режим только чтения, и с подтверждением.'] },
        ],
      },
      en: {
        metaDescription: 'Grafana dashboards, Prometheus metrics and Loki logs. Cloud via OAuth, or your Grafana with a token. Prometheus up to six hours, Loki up to one hundred lines.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects Ocean to dashboards, Prometheus metrics and Loki logs.', 'Two modes: Grafana Cloud or your own Grafana.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'For Grafana Cloud, choose Sign in: OAuth in the browser.', 'For your own Grafana, paste a service-account token. The plugin starts the server itself.'] },
          { heading: 'Limits', items: ['The default is read-only, and queries are cut short: Prometheus windows up to six hours, Loki up to one hundred lines.', 'Writes appear if you turn read-only off, and they need confirmation.'] },
        ],
      },
    },
  },
  {
    slug: 'datadog',
    product: 'Datadog',
    icon: 'wrench',
    sourceUrl: OCEAN_REPO,
    title: same('Datadog'),
    description: {
      ru: 'Запросы логов, метрик, трейсов и дашбордов Datadog через официальный Datadog MCP.',
      en: 'Query Datadog logs, metrics, traces, and dashboards through the official Datadog MCP server.',
      zh: '通过官方 Datadog MCP 查询日志、指标、追踪和仪表盘。',
      ja: '公式の Datadog MCP を通じて、ログ、メトリクス、トレース、ダッシュボードを問い合わせます。',
      es: 'Consultas de logs, métricas, trazas y paneles de Datadog a través del MCP oficial.',
      fr: 'Requêtes de journaux, métriques, traces et tableaux de bord Datadog via le MCP officiel.',
      de: 'Abfragen von Datadog-Logs, Metriken, Traces und Dashboards über den offiziellen Datadog-MCP.',
      pt: 'Consultas de logs, métricas, traces e painéis do Datadog pelo MCP oficial.',
      ko: '공식 Datadog MCP로 로그, 지표, 트레이스, 대시보드를 조회합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Логи, метрики, трейсы и дашборды Datadog через официальный MCP. Сайт от EU до AP1, OAuth или пара API-ключей. Записи нет. Диапазон запроса не больше суток.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин подключает официальный MCP-сервер Datadog.', 'Агент читает логи, метрики, трейсы и дашборды. Это инфраструктура и APM в дополнение к Sentry.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Выберите сайт Datadog, от EU до AP1, и нажмите «Войти»: это OAuth.', 'Или вставьте пару API-ключей.'] },
          { heading: 'Границы', items: ['Только чтение, записи нет.', 'Диапазон запроса не больше суток.', 'В логах бывает личное, поэтому спрашивайте точно.'] },
        ],
      },
      en: {
        metaDescription: 'Datadog logs, metrics, traces and dashboards through the official MCP. A site from EU to AP1, then OAuth or API keys. No writes. A query covers at most one day.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects the official Datadog MCP server.', 'The agent reads logs, metrics, traces and dashboards. This is infrastructure and APM alongside Sentry.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Pick the Datadog site, from EU to AP1, and choose Sign in: OAuth.', 'Or paste a pair of API keys.'] },
          { heading: 'Limits', items: ['Read only. There are no writes.', 'A query range is at most one day.', 'Logs can contain personal data, so ask precisely.'] },
        ],
      },
    },
  },
  {
    slug: 'pagerduty',
    product: 'PagerDuty',
    icon: 'shield-check',
    sourceUrl: OCEAN_REPO,
    title: same('PagerDuty'),
    description: {
      ru: 'Инциденты, сервисы, расписания on-call, пользователи, политики эскалации и активность через официальный PagerDuty MCP.',
      en: 'Incidents, services, on-call schedules, users, escalation policies, and activity through the official PagerDuty MCP server.',
      zh: '通过官方 PagerDuty MCP 查看事件、服务、值班表、用户、升级策略和活动。',
      ja: '公式の PagerDuty MCP を通じて、インシデント、サービス、オンコール、ユーザー、エスカレーション、活動を扱います。',
      es: 'Incidentes, servicios, turnos on-call, usuarios, políticas de escalado y actividad a través del MCP oficial de PagerDuty.',
      fr: 'Incidents, services, plannings d’astreinte, utilisateurs, politiques d’escalade et activité via le MCP officiel de PagerDuty.',
      de: 'Vorfälle, Services, Bereitschaftspläne, Benutzer, Eskalationsrichtlinien und Aktivität über den offiziellen PagerDuty-MCP.',
      pt: 'Incidentes, serviços, escalas on-call, usuários, políticas de escalonamento e atividade pelo MCP oficial do PagerDuty.',
      ko: '공식 PagerDuty MCP로 인시던트, 서비스, 온콜 일정, 사용자, 에스컬레이션 정책, 활동을 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Инциденты, алерты, сервисы и дежурства PagerDuty через официальный MCP. OAuth с client id или User API key. Чтение по умолчанию. Закрытие — после подтверждения.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин даёт агенту аккаунт PagerDuty: инциденты и их алерты, сервисы, расписания дежурств и активность.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Вход через OAuth. Владелец аккаунта заранее регистрирует приложение, вы вписываете client id и нажимаете «Войти».', 'Или вставьте User API key.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение.', 'Если включить запись, закрыть инцидент или добавить заметку можно только после подтверждения. На карточке инцидент и действие.'] },
        ],
      },
      en: {
        metaDescription: 'PagerDuty incidents, alerts, services and on-call schedules via the official MCP. OAuth with a client id or a User API key. Read-only until close is confirmed.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin gives the agent the PagerDuty account: incidents and their alerts, services, on-call schedules and activity.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Sign-in is OAuth. The account owner registers an app first. You enter its client id and choose Sign in.', 'Or paste a User API key.'] },
          { heading: 'Limits', items: ['The default is read-only.', 'If you turn writes on, closing an incident or adding a note waits for confirmation. The card shows the incident and the action.'] },
        ],
      },
    },
  },
  {
    slug: 'langfuse',
    product: 'Langfuse',
    icon: 'grid',
    sourceUrl: OCEAN_REPO,
    title: same('Langfuse'),
    description: {
      ru: 'Трейсы, наблюдения и оценки Langfuse через официальный MCP-сервер проекта; запись оценок — с подтверждением.',
      en: 'Langfuse traces, observations, and scores through the official project MCP server; score writes are confirmed.',
      zh: '通过项目的官方 MCP 服务器查看 Langfuse 的追踪、观察和评分；写入评分需要确认。',
      ja: 'プロジェクトの公式 MCP サーバーを通じて、Langfuse のトレース、観測、評価を扱います。評価の書き込みは確認が必要です。',
      es: 'Trazas, observaciones y puntuaciones de Langfuse a través del MCP oficial del proyecto; escribir puntuaciones se confirma.',
      fr: 'Traces, observations et scores Langfuse via le serveur MCP officiel du projet ; l’écriture des scores est confirmée.',
      de: 'Langfuse-Traces, Observations und Scores über den offiziellen Projekt-MCP; das Schreiben von Scores wird bestätigt.',
      pt: 'Traces, observações e scores do Langfuse pelo MCP oficial do projeto; gravar scores é confirmado.',
      ko: '프로젝트의 공식 MCP 서버로 Langfuse 트레이스, 관찰, 점수를 다룹니다. 점수 쓰기는 확인이 필요합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Один проект Langfuse: трейсы, наблюдения и оценки через официальный MCP. Регион eu, ключи pk-lf- и sk-lf-. Оценка только после включения записи и подтверждения.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин даёт агенту один проект Langfuse: трейсы, наблюдения и оценки.', 'Трейс — весь путь запроса, каждый вызов модели со входом и выходом.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Выберите регион. По умолчанию eu.', 'Создайте в настройках проекта пару ключей pk-lf- и sk-lf- и вставьте оба на странице плагина.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение: оценку агент не поставит.', 'Если включить запись, каждая оценка спросит разрешения и покажет свой трейс.'] },
        ],
      },
      en: {
        metaDescription: 'One Langfuse project: traces, observations and scores through the official MCP. Region eu by default, keys pk-lf- and sk-lf-. A score waits for confirmation.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin gives the agent one Langfuse project: traces, observations and scores.', 'A trace is the whole path of a request, each model call with its input and output.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Pick a region. The default is eu.', 'In the Langfuse project settings, create a pk-lf- and sk-lf- key pair and paste both on the plugin page.'] },
          { heading: 'Limits', items: ['The default is read-only: the agent will not write a score.', 'If you turn writes on, each score asks for permission and shows its trace.'] },
        ],
      },
    },
  },
  {
    slug: 'circleci',
    product: 'CircleCI',
    icon: 'play',
    sourceUrl: OCEAN_REPO,
    title: same('CircleCI'),
    description: {
      ru: 'Запуски, workflow, jobs и ограниченные по размеру логи ошибок через официальный CircleCI MCP.',
      en: 'Runs, workflows, jobs, and bounded failure logs through the official CircleCI MCP server.',
      zh: '通过官方 CircleCI MCP 查看运行、workflow、job 和有大小上限的失败日志。',
      ja: '公式の CircleCI MCP を通じて、実行、ワークフロー、ジョブ、サイズに上限のある失敗ログを扱います。',
      es: 'Ejecuciones, workflows, jobs y logs de fallo de tamaño limitado a través del MCP oficial de CircleCI.',
      fr: 'Exécutions, workflows, jobs et journaux d’échec de taille limitée via le MCP officiel de CircleCI.',
      de: 'Läufe, Workflows, Jobs und größenbegrenzte Fehlerlogs über den offiziellen CircleCI-MCP.',
      pt: 'Execuções, workflows, jobs e logs de falha com tamanho limitado pelo MCP oficial do CircleCI.',
      ko: '공식 CircleCI MCP로 실행, 워크플로, job, 크기가 제한된 실패 로그를 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Запуски, workflow и jobs CircleCI через официальный MCP и лог упавшего шага. OAuth или Personal API token. Большой лог обрежется. Перезапуск закрыт до записи.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин подключает Ocean к официальному MCP-серверу CircleCI.', 'Агент видит запуски, workflow и jobs и логи упавших шагов, а также упавшие тесты.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Нажмите «Войти»: OAuth, клиент регистрируется сам.', 'Или вставьте Personal API token, например для работы без браузера.'] },
          { heading: 'Границы', items: ['Огромный лог обрежется, чтобы не затопить чат.', 'По умолчанию только чтение: перезапуск и отмена workflow закрыты.', 'Если включить запись, каждое действие попросит разрешения.'] },
        ],
      },
      en: {
        metaDescription: 'CircleCI runs, workflows and jobs through the official MCP, plus a failed step log. OAuth or a Personal API token. Huge logs are cut. Rerun stays closed.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects Ocean to the official CircleCI MCP server.', 'The agent sees runs, workflows and jobs, the logs of failed steps, and failed tests.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Choose Sign in: OAuth. The client registers itself.', 'Or paste a Personal API token, for example to work without a browser.'] },
          { heading: 'Limits', items: ['A huge log is cut so it does not flood the chat.', 'The default is read-only: rerun and cancel of a workflow are closed.', 'If you turn writes on, each action asks for permission.'] },
        ],
      },
    },
  },
  {
    slug: 'n8n',
    product: 'n8n',
    icon: 'play',
    sourceUrl: OCEAN_REPO,
    title: same('n8n'),
    description: {
      ru: 'Workflow и запуски n8n через официальный MCP-сервер инстанса; запуски и изменения — с подтверждением.',
      en: 'n8n workflows and executions through the official instance MCP server; runs and changes are confirmed.',
      zh: '通过实例的官方 MCP 服务器查看 n8n 的 workflow 和执行；运行和更改需要确认。',
      ja: 'インスタンスの公式 MCP サーバーを通じて、n8n のワークフローと実行を扱います。実行と変更は確認が必要です。',
      es: 'Workflows y ejecuciones de n8n a través del MCP oficial de la instancia; las ejecuciones y los cambios se confirman.',
      fr: 'Workflows et exécutions n8n via le serveur MCP officiel de l’instance ; les lancements et les changements sont confirmés.',
      de: 'n8n-Workflows und Ausführungen über den offiziellen Instanz-MCP; Starts und Änderungen werden bestätigt.',
      pt: 'Workflows e execuções do n8n pelo MCP oficial da instância; execuções e mudanças são confirmadas.',
      ko: '인스턴스의 공식 MCP 서버로 n8n 워크플로와 실행을 다룹니다. 실행과 변경은 확인이 필요합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Workflow и выполнения вашего n8n через официальный MCP инстанса. Адрес в профиле Ocean и личный токен. По умолчанию чтение. Режим запуска: ручной или боевой.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин соединяет Ocean с вашим инстансом n8n.', 'Агент находит workflow, читает выполнение и объясняет, что сломалось.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Укажите адрес своего n8n в профиле Ocean.', 'В n8n откройте Настройки, раздел Instance-level MCP, и скопируйте личный токен. Вставьте его на странице плагина. Вход только по ключу.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение.', 'Если включить запись, запуск, публикация и изменения workflow требуют подтверждения.', 'Режим запуска агент называет явно: ручной или боевой.'] },
        ],
      },
      en: {
        metaDescription: 'Workflows and executions of your n8n through the official instance MCP. Put the address and a personal token in the Ocean profile. The default is read-only.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects Ocean to your n8n instance.', 'The agent finds a workflow, reads an execution and explains what broke.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Set your n8n address in the Ocean profile.', 'In n8n open Settings, Instance-level MCP, and copy the personal token. Paste it on the plugin page. Sign-in is by key only.'] },
          { heading: 'Limits', items: ['The default is read-only.', 'If you turn writes on, a run, a publish and workflow changes need confirmation.', 'The agent names the run mode explicitly: manual or live.'] },
        ],
      },
    },
  },
  {
    slug: 'postman',
    product: 'Postman',
    icon: 'wrench',
    sourceUrl: OCEAN_REPO,
    title: same('Postman'),
    description: {
      ru: 'Рабочие области, коллекции и окружения Postman в Ocean через официальный remote MCP сервер.',
      en: 'Postman workspaces, collections, and environments in Ocean through the official remote MCP server.',
      zh: '通过官方远程 MCP 服务器，在 Ocean 中查看 Postman 的工作区、集合和环境。',
      ja: '公式のリモート MCP サーバーを通じて、Ocean で Postman のワークスペース、コレクション、環境を扱います。',
      es: 'Espacios de trabajo, colecciones y entornos de Postman en Ocean a través del servidor MCP remoto oficial.',
      fr: 'Espaces de travail, collections et environnements Postman dans Ocean via le serveur MCP distant officiel.',
      de: 'Postman-Workspaces, Collections und Umgebungen in Ocean über den offiziellen Remote-MCP-Server.',
      pt: 'Workspaces, coleções e ambientes do Postman no Ocean pelo servidor MCP remoto oficial.',
      ko: '공식 원격 MCP 서버로 Ocean에서 Postman 워크스페이스, 컬렉션, 환경을 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Воркспейсы, коллекции, окружения и API Postman через официальный remote MCP. Вход открывает Postman. В EU только ключ. Записи и запуска по умолчанию нет.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин даёт агенту воркспейсы, коллекции, окружения и спецификации API.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Нажмите «Войти»: откроется Postman, вы подтвердите доступ.', 'Для региона US подойдёт и ключ API. В EU вход только по ключу.'] },
          { heading: 'Границы', items: ['По умолчанию агент только читает: записи и запуск коллекции отсутствуют.', 'Если включить запись, каждое изменение и запуск спросят разрешения.', 'Набор Full включайте осознанно.'] },
        ],
      },
      en: {
        metaDescription: 'Postman workspaces, collections, environments and API specs via the official remote MCP. Sign in opens Postman. EU is key-only. No writes or runs by default.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin gives the agent workspaces, collections, environments and API specifications.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Choose Sign in: Postman opens, and you confirm access.', 'For the US region an API key also works. In the EU, sign-in is by key only.'] },
          { heading: 'Limits', items: ['By default the agent only reads: writes and running a collection are absent.', 'If you turn writes on, each change and each run asks for permission.', 'Turn the Full set on only when you mean to.'] },
        ],
      },
    },
  },
  {
    slug: 'docker',
    product: 'Docker MCP Toolkit',
    icon: 'wrench',
    sourceUrl: OCEAN_REPO,
    title: same('Docker MCP Toolkit'),
    description: {
      ru: 'Официальные Docker MCP Catalog, Toolkit и Gateway: статус локального Toolkit, список не-browser серверов каталога и инструменты самого gateway.',
      en: 'Docker Desktop\'s official MCP Catalog, Toolkit and Gateway: check the local Toolkit, list non-browser catalog servers, and call the gateway\'s own tools.',
      zh: 'Docker Desktop 官方的 MCP Catalog、Toolkit 和 Gateway：查看本地 Toolkit、列出非浏览器目录服务器，并调用 gateway 自己的工具。',
      ja: 'Docker Desktop 公式の MCP Catalog、Toolkit、Gateway。ローカル Toolkit の状態、ブラウザ以外のカタログサーバー、gateway 自身のツールを扱います。',
      es: 'MCP Catalog, Toolkit y Gateway oficiales de Docker Desktop: estado del Toolkit local, servidores del catálogo que no son de navegador y herramientas del propio gateway.',
      fr: 'MCP Catalog, Toolkit et Gateway officiels de Docker Desktop : état du Toolkit local, serveurs du catalogue hors navigateur et outils du gateway lui-même.',
      de: 'Offizieller MCP Catalog, Toolkit und Gateway von Docker Desktop: Status des lokalen Toolkits, Katalogserver ohne Browser und die eigenen Werkzeuge des Gateways.',
      pt: 'MCP Catalog, Toolkit e Gateway oficiais do Docker Desktop: estado do Toolkit local, servidores do catálogo que não são de navegador e ferramentas do próprio gateway.',
      ko: 'Docker Desktop의 공식 MCP Catalog, Toolkit, Gateway입니다. 로컬 Toolkit 상태, 브라우저가 아닌 카탈로그 서버, gateway 자신의 도구를 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Каталог MCP-серверов Docker через один гейтвей. Нужен Docker Desktop 4.62+ с MCP Toolkit. По умолчанию видны инструменты чтения. Агент не получает mcp-add.',
        blocks: [
          { heading: 'Что делает плагин', items: ['У Docker есть каталог MCP-серверов. Их инструменты раздаёт гейтвей, один процесс.', 'Плагин подключает агента к этому гейтвею.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Нужен Docker Desktop 4.62 или новее с включённым MCP Toolkit.', 'Плагин сам запустит гейтвей и покажет статус.'] },
          { heading: 'Границы', items: ['По умолчанию агенту видны только инструменты чтения.', 'Серверы добавляете только вы, вне режима чтения.', 'Каждый пишущий запуск требует подтверждения.', 'mcp-add агент не получает.'] },
        ],
      },
      en: {
        metaDescription: 'Docker MCP servers through one gateway. Docker Desktop 4.62+ with MCP Toolkit is required. Only read tools show by default. The agent does not get mcp-add.',
        blocks: [
          { heading: 'What the plugin does', items: ['Docker has a catalog of MCP servers. One gateway process serves their tools.', 'The plugin connects the agent to that gateway.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Docker Desktop 4.62 or newer is required, with the MCP Toolkit turned on.', 'The plugin starts the gateway itself and shows the status.'] },
          { heading: 'Limits', items: ['By default the agent sees only read tools.', 'You add servers yourself, outside read-only mode.', 'Each writing run needs confirmation.', 'The agent does not get mcp-add.'] },
        ],
      },
    },
  },
  {
    slug: 'twilio',
    product: 'Twilio',
    icon: 'type',
    sourceUrl: OCEAN_REPO,
    title: same('Twilio'),
    description: {
      ru: 'Документация Twilio через официальный read-only MCP-сервер без аккаунта, а также чтение сообщений и одна подтверждённая отправка через REST API.',
      en: 'Twilio documentation through the official read-only MCP server without any account, plus message reads and one confirmed send through the REST API.',
      zh: '无需账号，通过官方只读 MCP 服务器查看 Twilio 文档；也可以读取消息，并通过 REST API 做一次需确认的发送。',
      ja: 'アカウントなしで公式の読み取り専用 MCP から Twilio のドキュメントを見ます。メッセージの読み取りと、REST API での確認付き送信もできます。',
      es: 'Documentación de Twilio por el MCP oficial de solo lectura sin cuenta, más lectura de mensajes y un envío confirmado por la API REST.',
      fr: 'Documentation Twilio via le MCP officiel en lecture seule sans compte, plus la lecture des messages et un envoi confirmé par l’API REST.',
      de: 'Twilio-Dokumentation über den offiziellen Nur-Lese-MCP ohne Konto, plus Nachrichtenlesen und ein bestätigter Versand über die REST-API.',
      pt: 'Documentação da Twilio pelo MCP oficial somente leitura sem conta, mais leitura de mensagens e um envio confirmado pela API REST.',
      ko: '계정 없이 공식 읽기 전용 MCP로 Twilio 문서를 봅니다. 메시지 읽기와 REST API로 확인이 필요한 보내기도 됩니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Документация Twilio без аккаунта через официальный MCP только для чтения. С Account SID и ключом агент читает сообщения. SMS и WhatsApp ждут подтверждения.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Без аккаунта агент ищет документацию и схемы API.', 'С ключом читает сообщения и может отправить SMS или WhatsApp.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Документация работает сразу, без ключей.', 'Для сообщений укажите Account SID и сохраните один из двух ключей: API key или Auth Token.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение, отправки у агента нет.', 'Если включить запись, каждое сообщение придёт на подтверждение: канал, получатель, текст.'] },
        ],
      },
      en: {
        metaDescription: 'Twilio docs with no account, via the official read-only MCP. With an Account SID and a key the agent reads messages. SMS or WhatsApp waits for confirmation.',
        blocks: [
          { heading: 'What the plugin does', items: ['Without an account, the agent searches the documentation and the API schemas.', 'With a key, it reads messages and can send an SMS or a WhatsApp message.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Documentation works immediately, with no keys.', 'For messages, set the Account SID and save one of two keys: an API key or an Auth Token.'] },
          { heading: 'Limits', items: ['The default is read-only. The agent cannot send.', 'If you turn writes on, each message comes up for confirmation: channel, recipient, text.'] },
        ],
      },
    },
  },
  {
    slug: 'resend',
    product: 'Resend',
    icon: 'type',
    sourceUrl: OCEAN_REPO,
    title: same('Resend'),
    description: {
      ru: 'Домены отправки и статус доставки писем Resend, а также одна отправка с подтверждением и списком получателей — через официальный MCP-сервер.',
      en: 'Resend sending domains and email delivery status, plus one confirmed and allowlisted send, through the official MCP server.',
      zh: '通过官方 MCP 服务器查看 Resend 的发送域名和投递状态，以及一次需确认且限定收件人的发送。',
      ja: '公式の MCP サーバーを通じて、Resend の送信ドメインと配送状況、それに確認と許可リスト付きの一通の送信を扱います。',
      es: 'Dominios de envío y estado de entrega de Resend, más un envío confirmado y con lista de destinatarios, a través del MCP oficial.',
      fr: 'Domaines d’envoi et statut de livraison Resend, plus un envoi confirmé et limité à une liste, via le serveur MCP officiel.',
      de: 'Resend-Versanddomains und Zustellstatus plus ein bestätigter Versand an eine Empfängerliste über den offiziellen MCP-Server.',
      pt: 'Domínios de envio e status de entrega da Resend, mais um envio confirmado e com lista de destinatários, pelo MCP oficial.',
      ko: '공식 MCP 서버로 Resend 발신 도메인과 배달 상태, 그리고 확인과 수신자 목록이 있는 한 번의 보내기를 다룹니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Домены и история писем Resend через официальный MCP. OAuth или ключ re_. По умолчанию чтение. Письмо просит список адресов и подтверждение. До 20 получателей.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин даёт агенту домены отправки и историю писем.', 'Он показывает, подтверждён ли домен и дошло ли письмо.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Кнопка «Войти» открывает Resend в браузере.', 'Или вставьте ключ API формата re_. Ключи хранятся в Ocean, не на странице.'] },
          { heading: 'Границы', items: ['По умолчанию только чтение.', 'Для отправки нужны три условия: выключить режим чтения, добавить адреса в разрешённый список и подтвердить каждое письмо.', 'До двадцати получателей, без рассылок.'] },
        ],
      },
      en: {
        metaDescription: 'Resend sending domains and mail history via the official MCP. OAuth or a re_ key. Read-only by default. A send needs an allowlist and confirmation. Twenty max.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin gives the agent your sending domains and the email history.', 'It shows whether a domain is verified and whether a message was delivered.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'Sign in opens Resend in the browser.', 'Or paste an API key of the form re_. Keys are stored in Ocean, not on the page.'] },
          { heading: 'Limits', items: ['The default is read-only.', 'A send needs three things: turn read-only off, add addresses to the allowlist, and confirm each message.', 'Up to twenty recipients, and no broadcasts.'] },
        ],
      },
    },
  },
  {
    slug: 'rea',
    product: 'REA',
    icon: 'shield-check',
    sourceUrl: OCEAN_REPO,
    title: same('REA'),
    description: {
      ru: 'Доказательная обратная разработка бинарников, JavaScript- и Electron-приложений, мобильных пакетов и прошивок через локальный MCP-сервер REA.',
      en: 'Reverse engineering evidence for binaries, JavaScript and Electron apps, mobile packages, and firmware through the local REA MCP server.',
      zh: '通过本地 REA MCP 服务器，对二进制、JavaScript 和 Electron 应用、移动包和固件做有证据的逆向。',
      ja: 'ローカルの REA MCP サーバーを通じて、バイナリ、JavaScript と Electron アプリ、モバイルパッケージ、ファームウェアを証拠付きで解析します。',
      es: 'Ingeniería inversa con pruebas de binarios, apps JavaScript y Electron, paquetes móviles y firmware a través del servidor MCP local de REA.',
      fr: 'Rétro-ingénierie avec preuves de binaires, d’apps JavaScript et Electron, de paquets mobiles et de firmwares via le serveur MCP local REA.',
      de: 'Belegte Reverse-Engineering-Analyse von Binaries, JavaScript- und Electron-Apps, mobilen Paketen und Firmware über den lokalen REA-MCP-Server.',
      pt: 'Engenharia reversa com evidências de binários, apps JavaScript e Electron, pacotes móveis e firmware pelo servidor MCP local do REA.',
      ko: '로컬 REA MCP 서버로 바이너리, JavaScript와 Electron 앱, 모바일 패키지, 펌웨어를 증거가 있는 역분석으로 봅니다.',
    },
    copy: {
      ru: {
        metaDescription: 'REA разбирает бинарники, Electron, мобильные пакеты и прошивки локально через npx. Нужен Node.js. Только чтение. Псевдокод требует Ghidra, IDA, Hopper или Kuna.',
        blocks: [
          { heading: 'Что делает плагин', items: ['REA, Reverse Engineer Anything, разбирает бинарники, Electron-приложения, мобильные пакеты и прошивки.', 'Объясняет, как чужой код работает, с доказательствами.'] },
          { heading: 'Как включить', items: [CATALOG_RU, 'Сервер запускается на вашем компьютере через npx. Нужен Node.js. Анализ локальный.', 'Из девятнадцати семейств инструментов оставьте только нужные.'] },
          { heading: 'Границы', items: ['По умолчанию REA только читает и ничего не меняет.', 'Для псевдокода нужен ваш анализатор: Ghidra, IDA, Hopper или Kuna.'] },
        ],
      },
      en: {
        metaDescription: 'REA takes apart binaries, Electron apps, mobile packages and firmware via npx. Node.js required. Read-only. Pseudocode needs Ghidra, IDA, Hopper or Kuna.',
        blocks: [
          { heading: 'What the plugin does', items: ['REA, Reverse Engineer Anything, takes apart binaries, Electron apps, mobile packages and firmware.', 'It explains how another program works, with evidence.'] },
          { heading: 'How to enable it', items: [CATALOG_EN, 'The server starts on your computer through npx. Node.js is required. Analysis stays local.', 'Of the nineteen tool families, keep only the ones you need.'] },
          { heading: 'Limits', items: ['By default REA only reads and changes nothing.', 'Pseudocode needs your own analyzer: Ghidra, IDA, Hopper or Kuna.'] },
        ],
      },
    },
  },
  {
    slug: 'ocean-pen',
    product: 'Pen',
    icon: 'type',
    sourceUrl: OCEAN_REPO,
    title: same('Pen'),
    description: {
      ru: 'MCP-сервер desktop-приложения pen.dev в Ocean: читайте открытый документ, а изменение и сохранение — после подтверждения каждого вызова.',
      en: 'The pen.dev desktop app\'s MCP server in Ocean: read the open document, and change or save it behind a confirmation per call.',
      zh: 'pen.dev 桌面应用的 MCP 服务器接入 Ocean：读取打开的文档，每次修改和保存都要确认。',
      ja: 'pen.dev デスクトップアプリの MCP サーバーを Ocean に接続します。開いている文書を読み、変更と保存は呼び出しごとに確認します。',
      es: 'El servidor MCP de la app de escritorio pen.dev en Ocean: lee el documento abierto, y cada cambio o guardado pide confirmación.',
      fr: 'Le serveur MCP de l’application de bureau pen.dev dans Ocean : lire le document ouvert, et confirmer chaque modification ou enregistrement.',
      de: 'Der MCP-Server der Desktop-App pen.dev in Ocean: das offene Dokument lesen, Ändern und Speichern erst nach Bestätigung jedes Aufrufs.',
      pt: 'O servidor MCP do app de desktop pen.dev no Ocean: leia o documento aberto, e cada alteração ou gravação pede confirmação.',
      ko: 'pen.dev 데스크톱 앱의 MCP 서버를 Ocean에 연결합니다. 열린 문서를 읽고, 변경과 저장은 호출마다 확인합니다.',
    },
    copy: {
      ru: {
        metaDescription: 'Pen соединяет Ocean с открытым документом pen.dev. Редактор не встраивается. Нужны pen.dev и путь к mcp-server. Чтение, пока execute и save не подтверждены.',
        blocks: [
          { heading: 'Что делает плагин', items: ['Плагин соединяет Ocean с документом, открытым в приложении pen.dev.', 'Сам редактор не встраивается: Pen остаётся редактором, агент читает.'] },
          { heading: 'Как включить', items: ['Нужны запущенный pen.dev с открытым документом и абсолютный путь к его mcp-server в serverPath.', 'Ни токена, ни ключа. Этого плагина нет в опубликованном каталоге Ocean.'] },
          { heading: 'Границы', items: ['По умолчанию агент только читает: стили, навыки и состояние приложения.', 'Изменения выключены. Если отключить режим только чтения, появятся execute и save.', 'Каждый вызов спросит подтверждение.'] },
        ],
      },
      en: {
        metaDescription: 'Pen connects Ocean to the open pen.dev document. The editor is not embedded. pen.dev must run, with the mcp-server path set. Read-only until save is confirmed.',
        blocks: [
          { heading: 'What the plugin does', items: ['The plugin connects Ocean to the document open in the pen.dev app.', 'The editor itself is not embedded: Pen stays the editor, and the agent reads.'] },
          { heading: 'How to enable it', items: ['You need pen.dev running with a document open, and the absolute path to its mcp-server in serverPath.', 'No token and no key. This plugin is not in the published Ocean catalog.'] },
          { heading: 'Limits', items: ['By default the agent only reads: styles, skills and the application state.', 'Changes are off. Turning read-only off adds execute and save.', 'Each call asks for confirmation.'] },
        ],
      },
    },
  },
] as const satisfies readonly PluginPage[];
