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
- 21.12 03:30 — design/P01_v6.html и дополнения в v6.css (блок «P01»).
- 21.12 03:45 — v6.css: палитра заменена на клиентскую (DEC-28), зелёного и бирюзового нет.
- 21.12 03:50 — green #526B5C возвращён по назначению (число, активные пункты, акценты панелей).
- 21.12 04:15 — design/P01_v7.html, p7.css, assets/v7/ (макет владелицы, шрифты и цвета дизайн-системы).

| 21.12.2026 | P01 собрана: `05_WEBSITE/people/index.html`, `assets/css/people.css`, `assets/js/people.js`, 26 JPG в `assets/img/p01/`. Скриншоты — `stage-01/boards_v7/` |
| 21.12.2026 | P01: на телефоне (≤700px) коллаж поднят под заголовок и слоган (people.css, разметка p7-txt/p7-head/p7-body); скриншоты boards_v7 обновлены |

| 22.12.2026 | Editorial Motion v2 (H01, P01): `assets/css/motion.css`, `assets/js/motion.js` — две движущиеся фотоленты на H01 (H01-03 справа налево, H01-13 слева направо; по 10 кадров, бесшовный цикл, пауза), медленное движение фото в коллажах и крупных кадрах (18–25 с), параллакс панорам, встречное движение колонок коллажа P01, готовность к видео. Запрос фото: `PHOTO_REQUEST_RIBBONS.md`. QA: `07_QA/motion/` |

## 22.12.2026 — Global Dream Wall: Living Editorial motion
- `motion.js` / `motion.css` (/people/): сглаженный параллакс колонок hero (±34 px, подпись едет с правой колонкой), дрейф внутри 4 рамок hero, коллаж 25/15/20 с (1.00–1.06 / сдвиг по горизонтали / 1.06–1.00), Add Your Voice 18 с (1.00–1.06), Stand Together — горизонтальная панорама 30 с (scale 1.09), hover 1.05 в галерее и на плитках, плавное появление сетки при смене фильтра, кнопка паузы страницы (`.mo-ctl-fixed`). Проверено в браузере 1440/768/390/320, reduced-motion, пауза вне экрана; скриншоты в `07_QA/people-motion/`. Не закоммичено.

## 22.12.2026 — P01-05: видео «пара» вместо фото
- /people/ #P01-05: voice-1400.jpg заменено на video[data-replay] (wall-couple-*); новый assets/js/video-replay.js; CSS .p7-voice .ph .p7-video.
- video-once.js: селектор исключает video[data-replay], чтобы два скрипта не конфликтовали (в задании class p7-video совпадал бы с его селектором).
- QA: 07_QA/people-video/ (1440/390).

## 23.12.2026 — Wall hero: заметнее движение коллажа
- motion.js/motion.css: кадры .p7-coll a–d используют новые keyframes mo-hzin/hzout/hpanx/hpany (зум до 1.13, сдвиг ±4.5
## 23.12.2026 — Wall hero: заметнее движение коллажа
- motion.js / motion.css: кадры .p7-coll a–d теперь используют keyframes mo-hzin, mo-hzout, mo-hpanx, mo-hpany (зум до 1.13, сдвиг ±4.5%, циклы 12–15 с). Края кадра не открываются. Версия файлов ?v=20261223 (people, главная).

## 23.12.2026 — Главная: два видео (g-video) проигрываются при каждом появлении
- Причина: video-once.js проигрывал видео один раз и переставал следить; при возвращении оставался последний кадр.
- index.html: у обоих video.g-video добавлен data-replay, подключён video-replay.js; video-once.js исключает g-video[data-replay].
