# CONTENT_AUDIT.md — проверка публичных текстов по утверждённому источнику

Обновлено 20.12.2026. Источник: PAGE_CONTENT_AND_ACCEPTANCE.md (копия в GHI_CLIENT_SOURCE_READ_FIRST.txt). Метод: программная проверка, что строка из контракта присутствует в тексте HTML-страницы (Python, сравнение после снятия разметки). Проверены только принятые первые экраны.

| Страница | Элемент | Строка из контракта | Результат |
|---|---|---|---|
| P01_v3 и P01_v3_empty | Headline | Global Dream Wall™ | совпадает |
| P01_v3 и P01_v3_empty | Supporting line | Different Lives. Different Dreams. One Shared Belief. | совпадает |
| P01_v3 и P01_v3_empty | Intro | Meet people who believe a better place to live should be within reach of more people. | совпадает |
| P01_v3 и P01_v3_empty | Primary action | Add Your Voice | совпадает |
| H01 и H01_empty | Headline | Making Homes Affordable | совпадает |
| H01 и H01_empty | Primary action | Join the Movement | совпадает |
| H01 | Intro | A better place to live should be within reach of more people. Join a global movement bringing people, communities and businesses together to improve the economics of living in the Home people want. | **не совпадает**: в клиентском прототипе другой текст («Stand with people around the world…»). Принято временно, CC-28 |

## Тексты на первых экранах, которых нет в контракте (прототип клиента или мои)
- P01 kicker «The people behind Making Homes Affordable»; кнопка «Explore the community ↓»; подпись «Free to join. Public recognition is optional.»; подписи плиток «Your place here / Add your voice», «Stand together / Organizations»; «Design sample»; подпись «Illustrative portrait artwork for composition only; none represents a confirmed supporter.». Тексты клиентского прототипа сохранены дословно, статус: не утверждены контрактом.
- Три шага во founding P01 («Take the pledge.» и др.): из прототипа клиента, приняты 20.12 (CC-35).
- Тексты состояний (loading, error, no match, пагинация) и подписи «Design review note»: **мои временные**, не публичные (CC-38, CC-39).

## Не проверено
Нижние модули H01 (H01-05…14) не менялись и не сверялись с контрактом (клиентский файл как есть). Полная программная сверка всех модулей запланирована на этап QA.


## H01 — сборка 05_WEBSITE/index.html (20.12.2026)
Программная сверка видимого текста от `id="H01-03"` и ниже (132 строки) с `design/H01.html` клиента и `route_contracts.json`: расхождений в клиентском тексте нет. Не из клиентского источника только 3 подписи «Design sample · illustrative photography» (служебные, до утверждения фото). Первый экран (45 строк) — все строки есть в клиентском H01.html. Доказательство: `07_QA/H01/content_audit.txt`. Оговорка: тексты H01-06… берутся из принятого прототипа (DEC-25), проверка шла по клиентскому файлу и контракту.

## 21.12.2026 — H01 v6 (05_WEBSITE/index.html)
Метод: видимый текст сборки (174 строки) сравнён программно с `01_CLIENT_SOURCE/.../design/H01.html` (169 строк). Не из клиентского источника: только служебные подписи к фото («Illustrative photography» ×6, «Illustrative portrait · not an actual beneficiary»). «Help One. Then Help Another.» совпадает (в сборке разбито тегом `<em>`). Убраны из клиентского: «View founding state», «Design reference index». Тексты из CC-42 не использованы. Калькулятор: $7,322 / $5,833 / $1,489 / $17,869 — совпало с financial_test_vectors.json (7322.42 / 5833.33 / 1489.09). Заглушки: «Page in design» (текст владелицы) + «Back to the homepage» (служебная ссылка, нет в источнике).

## 21.12.2026 — P01 (05_WEBSITE/people/index.html)
Метод: видимый текст сборки сравнён программно с `design/P01.html` клиента (по строкам). Совпадает всё, кроме: переносы строк в H1 и слогане (визуальные); временные тексты состояний/пагинации (CC-38); «Design sample» вместо «Design sample · not an actual supporter» (CC-41); подписи «Illustrative photography» (служебные); убраны «View founding state», developer-подпись, «Design reference index». Абзац первого экрана — клиентский (CC-43; макет v7 содержал другой текст). Доказательство: вывод скрипта сравнения в сессии; скриншоты в `04_WORKING_VERSIONS/stage-01/boards_v7/`.

## 27.12.2026 — этап 09 и подвал
- Этап 09 (по `QA_REPORT_09.md`): 86 из 86 маршрутов — h1 и CTA совпадают с контрактом; фраза Gia — 84 из 86 (на H01 и P01 из прототипа). Тексты модулей не сверялись там, где их нет («Awaiting approved copy»).
- 27.12: из подвала всех 86 страниц по указанию владелицы убрана фраза «Production requires approved privacy, terms, governance, accessibility and contact links.» (DEC-95).
- Отчёт о пропусках 27.12: 57 страниц с «Awaiting approved copy» (253 пометки), ещё I01 и I02 с пустыми ячейками «Awaiting verified publication».
