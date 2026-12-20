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
