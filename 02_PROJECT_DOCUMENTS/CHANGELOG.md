# CHANGELOG.md

| Дата | Что изменено |
|---|---|
| 19.12.2026 | Этап 00: PROJECT_ANALYSIS, SITE_MAP (86 маршрутов), IMPLEMENTATION_PLAN, CONTENT_CONFLICTS, PROJECT_STATUS |
| 20.12.2026 | Этап 01: три направления H01/P01; выбрано направление 1; H01 принят как у клиента; P01 первый экран в стиле клиента (равные карточки, головы в кадре); заголовок P01 в две строки (≥1001 px) |
| 20.12.2026 | Черновик: нижняя часть P01, состояния loading/error/no match (P01), loading/error (H01). **Не принято** |
| 20.12.2026 | Дизайн-система v0.2 и design-preview. **Отложено** |
| 20.12.2026 | Собрана рабочая папка для репозитория; добавлены CONTENT_AUDIT, CHANGELOG, ASSET_REGISTER |
| 20.12.2026 | Замена портретов на первых экранах H01 и P01 (4 фото пользователя, `wall-person-1…4.jpg`); в `H01.html` и P01_v3 изменены только src и object-position. Загрузка в браузере и переполнение проверены на 1440/768/390/320 |
| 20.12.2026 | Новая вёрстка ниже первых экранов: `H01_v4.html`, `P01_v4.html`, `v4.css`, кадры `assets/v4/*.jpg` (из portrait-01…04). Картинки и PDF в `stage-01/boards_v4/`. Добавлено в просмотрщик `v3/index.html` |

## 20.12 (вечер) — v5
- Добавлены design/H01_v5.html, P01_v5.html, v5.css, v5.js, assets/v4/pdf_*.jpg, boards_v4/*_v5_*; в index.html — кнопки v5.

## 21.12 — v6 (тёплая концепция)
- Добавлены design/H01_v6.html, v6.css, v6.js, assets/v6/c01…c27.jpg (из GHI_Homepage_Visual_Concept.html). Эффект «газетное → цвет» удалён из v5.css/v5.js.

## 21.12 — сборка H01 v6 в 05_WEBSITE
- `05_WEBSITE/index.html` (H01 v6), `assets/css/{style,v4,v5,v6,site}.css`, `assets/js/{calculators,v6}.js`, `assets/img/*` (24 слота × 2 размера, logo, gia-avatar), 19 заглушек маршрутов `*/index.html`. Старая сборка v5 → `04_WORKING_VERSIONS/site_v5_backup/`. Кадры проверки → `04_WORKING_VERSIONS/stage-01/boards_v6/`.

- 21.12 (правка): полоса H01-13 - три равные колонки, высота clamp(200px,28vw,400px) (была 285 px), кадр средней фотографии прижат к верху (object-position 50% 0%), головы целиком. Кадры: boards_v6/H01_*_final-strip.png
