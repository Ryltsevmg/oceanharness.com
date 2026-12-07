# Analytics goals

Yandex Metrika is not injected by the plugin pages. The counter belongs to the site shell and is added only when the build has `NEXT_PUBLIC_YM_ID` (and, by the analytics plan, only on the Russian and English locales). A build without that variable contains no counter script.

Plugin pages still call the counter when it is present:

| Goal | When | Params |
|---|---|---|
| `plugin_page_view` | the plugin page loads | `{ slug }` |
| `download_click` | the visitor activates "Download Ocean" | `{ slug }` |

Both calls are `ym(<id>, 'reachGoal', <goal>, { slug })`. If `window.ym` is missing, the call does nothing. The download link also carries `data-ym-goal="download_click"` and `data-ym-slug`.
