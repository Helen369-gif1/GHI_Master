# ASSET_REGISTER.md — изображения и права

Обновлено 20.12.2026. Оригинальный реестр клиента: `01_CLIENT_SOURCE/.../assets/ASSET_REGISTER.md`.

| Файл | Что это | Где используется | Права и статус |
|---|---|---|---|
| concept-person-1…4.jpg | Концепт-портреты из креатива клиента, **только для закрытого design review**, не реальные участники | H01, P01 (первый экран) | Права не подтверждены, публиковать нельзя. Размеры: 161×119, 138×119, 138×119, 188×285. №1: верх волос срезан в самом файле |
| logo.jpg, homes-logo.jpg | Логотипы клиента (миниатюры) | Шапка, подвал | Нужна утверждённая версия SVG/PNG (Q-13) |
| gia.jpg | Портрет Gia #1 | Кнопка Ask Gia | Утверждённый образ клиента |
| family, neighborhood, home, couple, care, business, lifestyle, home-vertical.jpg | Иллюстративные фото из материалов клиента | Остальные страницы клиента; на P01 не используются (решение 20.12) | Права проверить до публикации; не выдавать за реальных участников и дома |

## Запрошено у вас (20.12.2026 11:49)
Замена портретов на качественные: женщина и мужчина европейской внешности обязательно, лицо и плечи, волосы в кадре целиком, от 1600 px по длинной стороне, права подтверждены. Файлы `portrait-01.jpg`… в `03_DESIGN_REFERENCES/`. Получены: **нет**.

## Замена портретов (20.12.2026, 15:52)
Файлы пользователя `03_DESIGN_REFERENCES/portrait-01…04.png` (1448×1086) уменьшены до 960×720 и сохранены как `04_WORKING_VERSIONS/stage-01/v3/assets/wall-person-1…4.jpg`. Порядок: 1 = portrait-04 (женщина европейской внешности), 2 = portrait-02, 3 = portrait-01, 4 = portrait-03. Подставлены на первых экранах H01 и P01 (populated, P01 no match) вместо concept-person-1…4.
**Источник и права: не подтверждены** (пользователь не указал). Только закрытый design review, подпись «Design sample». concept-person-1…4 остаются на C02 и P02 (не менялись).

## Кадры для v4 (20.12.2026, 16:15)
`assets/v4/h05_big, h05_small, h08_tall, h08_small, h11_voice, p_a, p_b, p_c, p_d .jpg`: кадрирования тех же четырёх фото пользователя под разные формы. Права на фото не подтверждены, только закрытый design review («Design sample»). Фото домов и районов в пакете заказчика только 157×105 px, крупно их ставить нельзя: нужны новые снимки (запрос: H01-05/H01-10, 3:2, 2400 px по длинной стороне, мобильная версия 4:5, без элитной недвижимости).

## v5 (20.12): кадры из PDF-концепта заказчицы
- assets/v4/pdf_street.jpg, pdf_couple.jpg, pdf_porch.jpg — вырезаны из «GHI_Editorial_Design_Concept.pdf», 1024×~510 px, использованы как Design sample (H01 Why it matters, Solution, Voices; P01 полоса). Права и согласия не подтверждены; на 1440+ px картинка растянута — нужны оригиналы ≥2400 px, 3:2 / 2:1, мобильный кадр 4:5.

## v6 (21.12): фото из GHI_Homepage_Visual_Concept.html
- assets/v6/c01–c04 (портреты 1448×1086), c05–c09, c15 (сцены 1672–1800 px), c27 (портрет). Используются как Design sample («Illustrative photography»). Происхождение и права не подтверждены; перед публикацией заменить подтверждёнными.
- assets/v7/w02–w12 (из GHI_Global_Dream_Wall_Full_Mockup.html): Design sample, 1000–3000 px, права не подтверждены.

## P01 сборка (21.12.2026)
Из `04_WORKING_VERSIONS/assets_masters/p01/` (оригиналы не тронуты) сделаны JPG q85 в `05_WEBSITE/assets/img/p01/`, по две ширины (srcset): hero-a…d (760/420), portrait-1…4 (720/400), inter-main (1400/800), inter-small-1/2 (940/600), voice (1400/800), org (2000/1000). Обрезка под пропорцию слота, лица в кадре. Все до 316 КБ. Права не подтверждены: подписи «Design sample» / «Illustrative photography» остаются.

## Ленты H01 (22.12.2026)
Новых файлов изображений нет: 20 кадров лент — повторное использование ribbon-*, final-*, collage-*, why, voices и p01/* (временные заглушки, часть повторяется на других блоках страницы). Список финальных фото: `PHOTO_REQUEST_RIBBONS.md`.

## Видео H01 (21.12.2026)
Два коротких видео вместо фото в `05_WEBSITE/assets/video/` (16:9, 8 с, без звука; играют один раз при прокрутке, затем остаются на последнем кадре). Права и источник не подтверждены; видео иллюстративные, не реальные участники.

| Слот | Файлы | Размер | Длительность | Звук |
|---|---|---|---|---|
| H01-06 «Our solution» (замена solution-1400.jpg) | why-document-1280.mp4 (532 КБ), why-document-800.mp4 (185 КБ), why-document-poster.jpg (129 КБ) | 1280×720 / 800 px | 8 с | нет |
| «Voices of the Global Dream™» (замена voices-1400.jpg) | voices-embrace-1280.mp4 (528 КБ), voices-embrace-800.mp4 (199 КБ), voices-embrace-poster.jpg (142 КБ) | 1280×720 / 800 px | 8 с | нет |

Права и источник не подтверждены. Фото в H01-05 и H01-13 оставлены без изменений.

## Верхняя лента H01-03 (21.12.2026)
Десять новых фото в `05_WEBSITE/assets/img/` заменили прежние в `div.g-ribbon[data-mq="left"]`. Высота всех 1000 px, не обрезаются. Права и источник не подтверждены.

| № | Файл | Слот | Размер | Порядок |
|---|---|---|---|---|
| 1 | ribbon-top-01-children-yard.jpg | H01-03 | 1750×1000 | 1 |
| 2 | ribbon-top-02-woman-portrait.jpg | H01-03 | 800×1000 | 2 |
| 3 | ribbon-top-03-street-neighbors.jpg | H01-03 | 1600×1000 | 3 |
| 4 | ribbon-top-04-woman-laughing.jpg | H01-03 | 520×1000 | 4 |
| 5 | ribbon-top-05-family-walking.jpg | H01-03 | 1500×1000 | 5 |
| 6 | ribbon-top-06-porch-friends.jpg | H01-03 | 1000×1000 | 6 |
| 7 | ribbon-top-07-community-garden.jpg | H01-03 | 1500×1000 | 7 |
| 8 | ribbon-top-08-old-friends.jpg | H01-03 | 1000×1000 | 8 |
| 9 | ribbon-top-09-neighbors-fence.jpg | H01-03 | 1300×1000 | 9 |
| 10 | ribbon-top-10-street-trees.jpg | H01-03 | 1000×1000 | 10 |

Права и источник не подтверждены.

## Нижняя лента H01-13 (21.12.2026)
Десять новых фото в `05_WEBSITE/assets/img/` заменили прежние в `div.g-final-img[data-mq="right"]`. Высота всех 960 px, не обрезаются. Права и источник не подтверждены.

| № | Файл | Слот | Размер | Порядок |
|---|---|---|---|---|
| 1 | ribbon-bottom-01-rural-farmhouse.jpg | H01-13 | 1824×960 | 1 |
| 2 | ribbon-bottom-02-farmers-market.jpg | H01-13 | 1440×960 | 2 |
| 3 | ribbon-bottom-03-small-town-homes.jpg | H01-13 | 1728×960 | 3 |
| 4 | ribbon-bottom-04-father-daughter.jpg | H01-13 | 768×960 | 4 |
| 5 | ribbon-bottom-05-main-street.jpg | H01-13 | 1632×960 | 5 |
| 6 | ribbon-bottom-06-gardener.jpg | H01-13 | 960×960 | 6 |
| 7 | ribbon-bottom-07-village-road.jpg | H01-13 | 1724×960 | 7 |
| 8 | ribbon-bottom-08-dog-walk.jpg | H01-13 | 1248×960 | 8 |
| 9 | ribbon-bottom-09-country-neighborhood.jpg | H01-13 | 1920×960 | 9 |
| 10 | ribbon-bottom-10-neighborhood-picnic.jpg | H01-13 | 1632×960 | 10 |

Права и источник не подтверждены.

## Видео Wall (P01, слот `.p7-inter` → `.p7-ig .m`) — 22.12.2026
| Файл | Назначение |
|---|---|
| assets/video/wall-children-1280.mp4 | широкие экраны |
| assets/video/wall-children-800.mp4 | телефон (до 700 px) |
| assets/video/wall-children-poster.jpg | заставка 1280×720 |

Проигрывается один раз при появлении блока (video-once.js), без звука и цикла. Фото inter-main-* сохранены. Права на видео не подтверждены.

Цикл без скачка (22.12.2026): wall-children-loop-1280.mp4, wall-children-loop-800.mp4, wall-children-loop-poster.jpg — те же кадры, 6 с, последние 2 с плавно переходят в начало (ffmpeg xfade). Используются на /people/ вместо wall-children-*; оригиналы сохранены. Права не подтверждены.

Видео «пара на крыльце» (22.12.2026), слот P01-05 (/people/, «Add your voice»): assets/video/wall-couple-1280.mp4, wall-couple-800.mp4, wall-couple-poster.jpg (1280×720). Заменяет фото voice-1400.jpg в .p7-voice .ph (voice-*.jpg сохранены). Скрипт video-replay.js: проигрывается один раз при каждом появлении блока, при уходе — пауза и возврат к первому кадру; без звука и цикла. Права на видео не подтверждены.
