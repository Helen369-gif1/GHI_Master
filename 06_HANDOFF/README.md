# 06_HANDOFF — задания для Claude Code (GHI v3.1)

Версия пакета: 0.1 · 20.12.2026 · принято владелицей: H01 и P01 (этап 01, «с трудом и без восторга, но принимаю»).

## Состав
| Папка | Что внутри |
|---|---|
| `_shared/css` | `style.css` (клиент, без правок), `v4.css` и `v5.css` (авторские), `p01_v3.css` (первый экран P01) |
| `_shared/js` | `calculators.js` (клиент, без правок), `v5.js` (счётчик, боковая навигация, параллакс) |
| `_shared/assets` | логотип, Gia, 4 портрета Wall, `v4/` — кадры 4:5 для P01 и три «Design sample» фото |
| `h01/` | `h01.html` (принятый прототип) · `H01_ЗАДАНИЕ.md` · `CLAUDE_CODE_PROMPT.md` |
| `p01/` | `p01.html` (принятый прототип) · `P01_ЗАДАНИЕ.md` · `CLAUDE_CODE_PROMPT.md` |

## Порядок работы
1. Положить фотографии по `*_ЗАДАНИЕ.md` (если их ещё нет — Claude Code оставит «Design sample» и перечислит недостающее).
2. В VS Code открыть Claude Code в корне репозитория и сказать фразу из раздела 1 нужного `*_ЗАДАНИЕ.md`.
3. Claude Code собирает статический HTML в `05_WEBSITE/`, проверяет и отчитывается по-русски. Коммит и пуш — вы, в GitHub Desktop.

## Карта маршрутов (из route_contracts.json) для ссылок обеих страниц
| Прототип | Маршрут | | Прототип | Маршрут |
|---|---|---|---|---|
| H01.html | `/` | | P01.html | `/people` |
| P02.html | `/supporters/{slug}` | | J02.html | `/join` |
| J01.html | `/get-involved` | | C02.html | `/campaigns/first-million` |
| M01.html | `/mission` | | S01.html | `/solution` |
| S02.html | `/solution/homes` | | S04.html | `/solution/affordability` |
| S05.html | `/solution/qualification` | | B01.html | `/benefactors` |
| B04.html | `/benefactors/calculator` | | I01.html | `/impact` |
| I02.html | `/impact/map` | | N01.html | `/media` |
| P06.html | `/partners` | | G01.html | `/gia` |
| A01.html | `/my-ghi` | | T01.html | `/transparency` |
Страницы, которых ещё нет в `05_WEBSITE/`, не создавать «заглушками»: ссылку оставить на маршрут и внести в отчёт «ссылки на несобранные страницы».

## Что НЕ входит
Состояния loading / empty / error / no-match для P01 и H01 — в архиве только черновики v3 (старый дизайн); их нужно перерисовать в стиле v5 отдельным шагом. Страницы P02, J02 и остальные — следующие этапы.
