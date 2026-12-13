import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { localizedPath, type Locale } from '../i18n/locales.ts';
import { messages } from '../i18n/messages.ts';
import { pageMetadata } from '../i18n/metadata.ts';
import { ProductGallery } from '../components/product-gallery.tsx';
import { PageShell } from '../components/page-shell.tsx';

/**
 * The landing page: hero, a gallery of Ocean sessions, three feature steps, the equipment list, permissions, FAQ,
 * the Ocean Pass block, and the install call.
 *
 * Ocean Pass is a separate paid service. The block links to it with a placement UTM and says Ocean uses it like any
 * OpenAI-compatible provider: the reader adds https://oceanpass.ru/v1 and their own key. That base URL has no UTM,
 * because it is pasted into a provider form.
 *
 * The screenshots show real Ocean views with illustrative session data.
 */

/** A stroked line icon from the published set; `.icon` sizes it and sets the stroke weight. */
function Mark({ children }: { children: ReactNode }) {
  return (
    <svg className="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

const DOWNLOAD = <><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></>;
const EXTERNAL = <><path d="M7 17 17 7" /><path d="M7 7h10v10" /></>;
const GLOBE = <><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></>;

const PASS_HOME = 'https://oceanpass.ru/?utm_source=oceanharness&utm_medium=site&utm_campaign=home';
const PASS_MODELS = 'https://oceanpass.ru/models?utm_source=oceanharness&utm_medium=site&utm_campaign=home';
const PASS_MODELS_LABEL = 'oceanpass.ru/models';
const PASS_BASE_URL = 'https://oceanpass.ru/v1';

/** Wrap one public URL that every translation keeps verbatim, so the link target cannot drift from the words. */
function withMark(text: string, needle: string, mark: (value: string) => ReactNode): ReactNode {
  const index = text.indexOf(needle);
  if (index < 0) return text;
  return (
    <>
      {text.slice(0, index)}
      {mark(needle)}
      {text.slice(index + needle.length)}
    </>
  );
}

export function homeMetadata(locale: Locale): Metadata {
  const ui = messages(locale);
  return pageMetadata({
    page: 'home',
    locale,
    title: ui('Ocean — harness для AI-агентов'),
    description: ui('Ocean — открытое настольное приложение. Подключайте любые модели, управляйте браузером, ставьте плагины в один клик и работайте в одном чате.'),
    socialDescription: ui('Harness для AI-агентов. Все плагины уже внутри.'),
  });
}

export function HomePage({ locale }: { locale: Locale }) {
  const ui = messages(locale);
  const downloads = localizedPath('downloads', locale);
  const start = localizedPath('start', locale);
  const plugins = localizedPath('plugins', locale);
  return (
    <PageShell locale={locale} ui={ui} page="home" current="features" className="landing">
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-inner">
          <h1 id="hero-title">{ui('AI-агенты')}<br />{ui('для разработки')}</h1>
          <div className="hero-art" aria-hidden="true">
            <span className="sunbeams" /><span className="plankton" />
            <img src="/assets/dive-1672.webp" srcSet="/assets/dive-960.webp 960w, /assets/dive-1672.webp 1672w" sizes="(max-width: 760px) 140vw, 88vw" alt="" width="1672" height="941" fetchPriority="high" />
          </div>
          <p className="lead">{ui('Откройте проект и опишите задачу. Команда Ocean разберётся в коде, внесёт изменения и запустит тесты. Вы проверите результат перед коммитом.')}</p>
          <div className="actions">
            <a className="button primary" href={downloads}><Mark>{DOWNLOAD}<path d="M4 20h16" /></Mark> {ui('Скачать Ocean')}</a>
            <a className="button secondary" href="#demo"><Mark><circle cx="12" cy="12" r="10" /><path fill="currentColor" stroke="none" d="M10 7.5v9l7-4.5z" /></Mark> {ui('Как работает Ocean')}</a>
          </div>
          <p className="hero-note">{ui('macOS, Windows и Linux.')}</p>
        </div>
      </section>
      <section id="demo" className="demo wrap" aria-label={ui('Пример работы Ocean')}>
        <ProductGallery
          language={locale === 'ru' ? 'ru' : 'en'}
          labels={[ui('Разработка'), ui('Субагенты'), ui('Бизнес'), ui('Дизайн'), ui('Автоматизация')]}
          descriptions={[
            ui('Исправление кода и проверка скидок'),
            ui('Команда и общие задачи'),
            ui('Сравнение тарифов в чате'),
            ui('Афиша фестиваля в чате'),
            ui('Еженедельный отчёт по продажам'),
          ]}
          caption={ui('Снимки Ocean с тестовыми данными.')}
          enlarge={ui('Открыть в полном размере')}
        />
        <div className="demo-next">
          <p>{ui('Начните со своей задачи. Добавьте файлы или опишите контекст прямо в чате.')}</p>
          <a className="text-link" href={start} data-ym-goal="start_click">{ui('Начать работу с Ocean')} <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <section id="features" className="features wrap" aria-labelledby="features-title">
        <p className="eyebrow">{ui('01 / Ваша экспедиция')}</p>
        <h2 id="features-title">{ui('От вопроса — к ясному результату.')}</h2>
        <p className="section-lead">{ui('Контекст, инструменты и ход работы собраны в одном месте.')}</p>
        <ol className="feature-grid">
          <li><span className="feature-index">01</span><div><h3>{ui('Задайте направление')}</h3><p>{ui('Опишите результат и добавьте контекст: проект, файлы или ссылки.')}</p></div></li>
          <li><span className="feature-index">02</span><div><h3>{ui('Исследуйте вместе')}</h3><p>{ui('Агент изучает материалы и работает с подключёнными инструментами.')}</p></div></li>
          <li><span className="feature-index">03</span><div><h3>{ui('Продолжайте с результатом')}</h3><p>{ui('Читайте ответы, проверяйте действия и возвращайтесь к сохранённым чатам.')}</p></div></li>
        </ol>
      </section>
      <section className="equipment wide-panel" aria-labelledby="equipment-title">
        <div className="equipment-copy">
          <p className="eyebrow">{ui('02 / Снаряжение')}</p>
          <h2 id="equipment-title">{ui('Снаряжение')}<br />{ui('для ваших задач.')}</h2>
          <p className="section-lead">{ui('Соберите команду агентов, подключите')}<br className="desktop-break" /> {ui('браузер и приложения для своей задачи.')}</p>
          <a className="text-link" href={plugins}>{ui('Все плагины')} <span><Mark><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></Mark></span></a>
        </div>
        <ul className="equipment-list">
          <li>
            <span className="feature-icon"><Mark><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></Mark></span>
            <div><h3>{ui('Команда агентов')}</h3><p>{ui('Распределяйте задачи и следите')}<br className="desktop-break" /> {ui('за общим прогрессом.')}</p></div>
          </li>
          <li>
            <span className="feature-icon"><Mark>{GLOBE}</Mark></span>
            <div><h3>{ui('Управление браузером')}</h3><p>{ui('Ваш Chrome с сохранёнными входами.')}<br className="desktop-break" /> {ui('Страницы, формы и работа с вкладками.')}</p></div>
          </li>
          <li>
            <span className="feature-icon"><Mark><path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z" /></Mark></span>
            <div><h3>{ui('Управление приложениями')}</h3><p>{ui('Снимки окон и управление')}<br className="desktop-break" /> {ui('разрешёнными приложениями.')}</p></div>
          </li>
        </ul>
      </section>
      <section className="control wrap" aria-labelledby="control-title">
        <div>
          <p className="eyebrow">{ui('03 / Вы у штурвала')}</p>
          <h2 id="control-title">{ui('Возможности — глубже.')}<br />{ui('Управление — у вас.')}</h2>
        </div>
        <div className="control-copy">
          <h3>{ui('Вы выбираете, к чему подключается Ocean.')}</h3>
          <p>{ui('Вход в аккаунт и другие ручные шаги')}<br className="desktop-break" /> {ui('остаются за вами.')}</p>
          <ul className="permissions">
            <li><span><Mark>{GLOBE}</Mark></span><span>{ui('Сайты')}</span><small>{ui('Вы выбираете')}</small></li>
            <li><span><Mark><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M10 4v4" /><path d="M2 8h20" /><path d="M6 4v4" /></Mark></span><span>{ui('Приложения')}</span><small>{ui('Вы выбираете')}</small></li>
            <li><span><Mark><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" /><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" /><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" /><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" /></Mark></span><span>{ui('Ручной шаг')}</span><small>{ui('Ваше управление')}</small></li>
          </ul>
        </div>
      </section>
      <section className="faq wrap" aria-labelledby="faq-title">
        <div>
          <p className="eyebrow">{ui('04 / Перед погружением')}</p>
          <h2 id="faq-title">{ui('Пара вопросов')}<br />{ui('перед стартом.')}</h2>
        </div>
        <div className="faq-answers">
          <div><h3>{ui('Нужна ли подписка на модель?')}</h3><p>{ui('Подключите свой аккаунт или API-ключ. Доступ к моделям и стоимость определяет выбранный провайдер.')}</p></div>
          <div><h3>{ui('С чего начать после установки?')}</h3><p>{ui('Добавьте провайдера в «Настройки → Модели» и создайте первую сессию.')} <a href={start} data-ym-goal="start_click">{ui('Пройти настройку шаг за шагом')}</a>.</p></div>
        </div>
      </section>
      <section id="ocean-pass" className="pass wrap" aria-labelledby="pass-title">
        <div>
          <p className="eyebrow">{ui('Ocean Pass')}</p>
          <h2 id="pass-title">{ui('Ключ к ведущим моделям')}<br />{ui('с оплатой в рублях.')}</h2>
          <p className="section-lead">
            {withMark(
              ui('Нужен ключ к ведущим моделям (список на oceanpass.ru/models)? Ocean Pass даёт один API-ключ, совместимый с OpenAI API. Оплата картой РФ или по счёту, закрывающие документы для ИП и ООО.'),
              PASS_MODELS_LABEL,
              label => <a href={PASS_MODELS}>{label}</a>,
            )}
          </p>
          <p className="pass-note">{ui('Ocean Pass — отдельный платный сервис автора Ocean.')}</p>
          <a className="button primary" href={PASS_HOME} data-ym-goal="pass_click">{ui('Открыть Ocean Pass')} <span><Mark>{EXTERNAL}</Mark></span></a>
        </div>
        <div className="pass-aside">
          <p>
            {withMark(
              ui('Ocean работает с Ocean Pass, как с любым OpenAI-совместимым провайдером: добавьте адрес https://oceanpass.ru/v1 и свой ключ.'),
              PASS_BASE_URL,
              label => <code>{label}</code>,
            )}
          </p>
          <dl className="pass-url">
            <dt><code>base_url</code></dt>
            <dd><code>{PASS_BASE_URL}</code></dd>
          </dl>
        </div>
      </section>
      <section id="install" className="install wide-panel" aria-labelledby="install-title">
        <div>
          <p className="eyebrow">{ui('Начало работы')}</p>
          <h2 id="install-title">{ui('Начните с Ocean')}</h2>
          <p className="section-lead">{ui('Скачайте приложение для своей системы, подключите модель и задайте первую задачу.')}</p>
          <a className="button primary" href={downloads}>{ui('Скачать Ocean')} <span><Mark>{DOWNLOAD}</Mark></span></a>
        </div>
        <ol className="install-steps">
          <li><span>01</span>{ui('Установите приложение')}</li>
          <li><span>02</span>{ui('Выберите свою модель')}</li>
          <li><span>03</span>{ui('Начните разговор')}</li>
        </ol>
      </section>
    </PageShell>
  );
}
