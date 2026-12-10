# Analytics goals

Yandex Metrika is added by `DocumentShell` through `next/script` with `strategy="afterInteractive"`. The counter number is the build variable `NEXT_PUBLIC_YM_ID` (digits only). On Railway that variable is a build variable, declared as `ARG NEXT_PUBLIC_YM_ID` in the Dockerfile. The script is inserted only for the Russian and English locales. A build without the variable contains no counter and no `mc.yandex.ru` URL.

Google Analytics 4 is added in the same shell and with the same strategy, on the Russian and English pages only. The measurement id is `G-W36WG5MHW2`. The inline script defines `gtag`, calls `gtag('config', id)`, and inserts `https://www.googletagmanager.com/gtag/js?id=` plus that id. The other seven locales and the standalone 404 document do not include it. A client-side navigation that keeps the shell mounted does not add a second tag; later history changes are recorded when GA4 enhanced measurement is on.

The loader calls `ym(id, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: false })`. Webvisor is off.

Every goal goes through one guard: if the id is missing or `window.ym` is not a function, the call does nothing. The call is `ym(id, 'reachGoal', goal, params)`.

| Goal | When | Params |
|---|---|---|
| `plugin_page_view` | a templated plugin page loads | `{ slug }` |
| `download_click` | "Download Ocean" on a plugin page | `{ slug }` |
| `download_click` | a platform file on `/downloads/` | `{ platform, arch }` |
| `github_click` | a link to the Ocean repository, a release note, or the releases index | `{ slug }` on a plugin page |
| `pass_click` | the Ocean Pass link on the home page and in the footer of pages that keep it | none |
| `start_click` | a link to the first-run guide (footer, home, downloads) | none |

A file download is `download_click`, not `github_click`. The attributes are `data-ym-goal` and, when the goal has them, `data-ym-slug`, `data-ym-platform` and `data-ym-arch`.
