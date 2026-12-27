# CONTENT_CONFLICTS.md — расхождения и недостающие материалы GHI v3.1

**Этап:** 00 — Project Analysis. **Дата:** 19.12.2026, обновлено 20.12.2026 (инструкции проекта v1.1). **Статус:** требуется согласование; ни одно решение ниже не принято самостоятельно.

> **Обновление 20.12.2026.** Вы загрузили `GHI_PROJECT_INSTRUCTIONS_v1.1.md`: она полностью заменяет прежние инструкции Privé. **CC-01 закрыто, Q-01 закрыт.** **CC-02 переклассифицировано** из противоречия в дизайнерское решение: v1.1 прямо разрешает тёмное navy-решение H01/P01 и не требует выбирать тему до просмотра вариантов (Q-02 снят; решение принимается при показе трёх направлений на этапе 01). Остальные записи не менялись. Все выводы о «недостающем тексте» **предварительные**: оригинальные HTML-прототипы, `route_contracts.json` и captures мне недоступны (папка `D:\GHI_Master` не подключена), а v1.1 запрещает окончательные выводы, пока прототипы не изучены. Часть записей — не противоречия источников, а дизайнерские или технические вопросы либо недостающие материалы (v1.1 просит их не смешивать). Для CC-01 и CC-02 тип указан явно; полная перекласификация остальных записей по типам ещё не сделана и будет выполнена после изучения прототипов.

## Как пользоваться

Для каждого расхождения указаны: страница, идентификатор модуля, первый и второй источники с оригинальными формулировками, суть, рекомендуемое решение и необходимость согласования. Оригинальные тексты приведены на английском без изменений. Рекомендации — мои предложения, а не решения.

**Важность:** **Блокирует** — без решения нельзя утвердить или собрать затронутую функцию; **Высокая** — решить до этапа затронутых страниц; **Средняя** — решить в ходе работы; **Низкая** — учесть при аудите.

**Как проводилась сверка.**

- Программно: `route_contracts.csv` ↔ раздел «Complete site map» в PDF (ID, путь, название, фаза, визуальный статус — все 86 совпали), цели CTA ↔ существующие маршруты, фазы и доступы целей, 453 модуля ↔ списки модулей в CSV, финансовые векторы ↔ собственный пересчёт.
- Вручную: заголовки, intro, CTA и Gia-реплики из CSV ↔ текстовая копия PAGE_CONTENT_AND_ACCEPTANCE. Нашёл одно расхождение в тексте (P01) и одно в статусе визуала (H01/P01). **Построчная программная сверка intro не выполнена**, потому что `PAGE_CONTENT_AND_ACCEPTANCE.md` и `route_contracts.json` доступны мне только как текстовая копия в `GHI_CLIENT_SOURCE_READ_FIRST.txt` и в виде CSV. Прочие расхождения в тексте исключить нельзя.
- **Не выполнено:** сравнение с HTML-прототипами (они мне недоступны). См. часть C.

---

## Часть A. Расхождения

### Сводная таблица

*Актуально на 20.12.2026 (инструкции v1.1). Строки CC-01…CC-06 обновлены; новые записи CC-28…CC-33 — в части E.*

| ID | Тема | Страницы | Важность | Нужно согласование |
|---|---|---|---|---|
| CC-01 | ~~Инструкции проекта написаны для Privé V2~~ — **закрыто 20.12.2026** (действует v1.1) | весь проект | — | Не требуется |
| CC-02 | [дизайн] Светлые поверхности и тёмное navy-решение H01/P01: не противоречие, решается показом трёх направлений (этап 01) | H01, P01, все | Средняя | Вы — выбор направления |
| CC-03 | Торговые знаки ™ вне Legend (в т. ч. «Global Dream Wall™») — **предварительно решено 20.12 (DEC-03)** | P01, H01, C01, C02, B01 | Высокая | Юридическая проверка до публикации |
| CC-04 | Нет правила размещения ™/® | все | Средняя | Владелец |
| CC-05 | Intro страницы P01 различается в источниках — **предварительно решено 20.12 (DEC-04)**, см. CC-29 | P01 | Средняя | Подтверждение владельца |
| CC-06 | Intro страницы T02 — инструкция редактору, а не текст — **предварительно решено 20.12 (DEC-05)** | T02 | Средняя | Подтверждение владельца и юристов |
| CC-07 | CTA Founding ведут в более поздние фазы | I01, C06, N01, N04, A03, A10, A11 | Высокая | Владелец |
| CC-08 | «My GHI» в header и в Founding, но A01 — Expansion 3 | H01-01, A01, A10, A11, J04 | Высокая | Владелец |
| CC-09 | CTA «Preview My Profile» ведёт на `/supporters/sample` | A02 | Высокая | Владелец |
| CC-10 | Список Founding в BUILD_SPEC короче CSV | 23 маршрута | Средняя | Владелец |
| CC-11 | Фазы нумеруются с 2; фаза 1 не определена | все | Низкая | Владелец |
| CC-12 | Три формулировки роли Gia | G01, S03, Legend | Средняя | Владелец |
| CC-13 | Не определено юридическое лицо GHI; «GP», «GC» без расшифровки | M01, T02, T03 | Высокая | Владелец и юристы |
| CC-14 | «approved financial support» в M04 при бесплатном участии | M04 | Средняя | Владелец и юристы |
| CC-15 | Одинаковые заголовки на разных страницах | H01/M01, B01/B02 | Низкая | Владелец |
| CC-16 | Две нотации идентификаторов модулей | H01 и все | Низкая | Не требуется |
| CC-17 | Порядок приоритета источников у вас и в AGENTS различается | весь проект | Низкая | Вы |
| CC-18 | `/unavailable` как маршрут и как ответ 404/410 | E01 | Средняя | Владелец (технически) |
| CC-19 | «net annual Home fee» против «annual Home fee» | S02, S04, H01-07 | Высокая | Владелец и финансы |
| CC-20 | Годовая разница: 17 869,04 против 17 869,08 | S04 | Средняя | Владелец |
| CC-21 | Роль «other eligible shares» в B04 не определена | B04, H01-09 | Высокая | Владелец и финансы |
| CC-22 | «rounds = 6» даёт 7 когорт; нужно округление «половина вверх» | C06 | Средняя | Владелец |
| CC-23 | Набор тестовых ширин и критерии планшета | все | Средняя | Владелец |
| CC-24 | Статус визуала H01/P01 в двух источниках | H01, P01 | Низкая | Не требуется |
| CC-25 | 444 из 453 критериев модулей — один шаблон | все | Средняя | Вы |
| CC-26 | Старый логотип может содержать отозванный текст | все | Средняя | Владелец |
| CC-27 | Прямые и «типографские» апострофы в оригинальных текстах | многие | Низкая | Не требуется |

---

### CC-01. Инструкции проекта относятся к другому сайту (Glonari Privé V2) — **ЗАКРЫТО 20.12.2026**

- **Тип:** расхождение инструкций (устранено).
- **Решение:** загружена `GHI_PROJECT_INSTRUCTIONS_v1.1.md`; она «полностью заменяет прежнюю инструкцию», инструкции Privé и Homes «не действуют». Ниже — исходная запись для истории.

- **Страница / модуль:** весь проект.
- **Первый источник — инструкции проекта GHI_Master:** «# GLONARI PRIVÉ V2 — PROJECT INSTRUCTIONS»; «Мы разрабатываем большой многостраничный сайт Glonari Privé V2…»; обязательные материалы: «Glonari_Prive_V2_Design_System_v0.2.md, PROJECT_RULES.md, CONTENT_RULES.md, IMPLEMENTATION_PLAN.md, PAGE_DESIGN_BRIEFS.md, CLAUDE.md»; направление «Light Editorial / Structured Living & Wealth»; список чатов Privé («Estate Management», «Digital Banker & Global Reserve», «Private Workspaces»…).
- **Второй источник — ваше задание и клиентский пакет:** «Это новый самостоятельный проект. Не использовать предыдущие сайты Glonari Homes, Glonari Privé, старые версии GHI или их программный код в качестве основы.» (задание §1); START_HERE: «Do not repair or extend the previous prototype or website.»; DESIGN_SYSTEM v0.1: «Не переносить дизайн-систему Privé.»
- **Суть:** Проект назван и описан как Privé. Файлов, на которые он ссылается, в проекте нет. Следование этим инструкциям буквально привело бы к смешению проектов.
- **Рекомендация:** Заменить инструкции проекта на GHI-версию: названия документов GHI, перечень этапов из раздела 12 вашего задания, правила Wall-first, ссылки на пакет v3.1. Из Privé оставить без изменений универсальные правила: русский язык общения, дословные тексты, запрет публикации без разрешения, ведение PROJECT_STATUS / DECISIONS / CHANGELOG / CONTENT_AUDIT / ASSET_REGISTER.
- **Согласование:** Да — вы (редактирование инструкций проекта).

### CC-02. Светлые поверхности против тёмного решения H01/P01 — **ПЕРЕКЛАССИФИЦИРОВАНО: дизайнерское решение**

- **Тип:** дизайнерское решение, не противоречие источников.
- **Что изменила v1.1 §4:** «предпочтение светлых редакционных поверхностей не запрещает тёмное navy-решение H01/P01 или тёмные секции. Не требуй выбора светлой или тёмной темы до просмотра вариантов.» Выбор делается на этапе 01 по трём показанным направлениям. Исходная запись — для истории.

- **Страницы:** H01, P01 и вся система.
- **Первый источник — инструкции проекта §4:** «Предпочтительное направление — светлые поверхности. Не создавай полноэкранные тёмные секции без отдельного согласования.»
- **Второй источник — Master v3.1 §03:** «Global Navy #0B1724 — Header, hero, deep editorial sections.» Опорный референс H01/P01 в PDF (стр. 15) выполнен на тёмно-синем фоне. DESIGN_SYSTEM v0.1 §2: «Преимущественно светлые редакционные поверхности; тёмные секции допустимы при явном обосновании, не исключать исходное тёмное решение H01 без согласования.»
- **Суть:** Требование «светло» против клиентского тёмного opening. Решение влияет на всё: контраст, фото, ритм страницы.
- **Рекомендация:** Закрыть на этапе визуального направления: показать **три** варианта opening H01/P01 (DS v0.1 требует различия композиций), например: (1) ivory-холст + navy-панель Wall; (2) полностью navy opening, дальше ivory; (3) ivory opening с акцентной navy-плашкой. Затем зафиксировать долю тёмных секций в DECISIONS.md.
- **Согласование:** Да — владелец продукта.

### CC-03. Торговые знаки ™ вне Legend

- **Страницы / модули:** P01 (headline), H01-01 и H01-04 (название «Global Dream Wall»), C01, C02, B01.
- **Первый источник — route_contracts / PAGE_CONTENT, P01 headline:** «Global Dream Wall™». BRAND_AND_CAMPAIGN_PLAYBOOK: «Movement signature: Global Dream Wall™»; «The First Million™», «Global Dream Challenge™», «Global Dream Day™», «Voices of the Global Dream™», «Dream Benefactor Network™».
- **Второй источник — AGENTS:** «Do not add trademarks not approved in source.» Legend: утверждены только «Glonari Homes™» и «Global Dream®». Playbook: «All names/designations/campaign titles beyond Legend are proposed creative identities until cleared.» C01 guard: «Names subject to clearance».
- **Суть:** Знак ™ стоит в обязательном заголовке P01, но название не утверждено Legend и ожидает проверки. В CSV названия маршрутов C02 («The First Million») и B01 («Dream Benefactor Network») даны без ™.
- **Рекомендация:** Использовать заголовок P01 дословно («Global Dream Wall™», как в контракте), но пометить его в DECISIONS.md как «ожидает клиренса»; в навигации использовать «Global Dream Wall» без знака (так в H01-01/MODULE_ACCEPTANCE). Если клиренс не пройден — заранее иметь вариант без знака.
- **Согласование:** Да — владелец продукта и юристы по товарным знакам.

### CC-04. Правило размещения ™ и ® не определено

- **Страницы:** все, где встречаются «Glonari Homes», «Global Dream».
- **Первый источник — Legend:** «Preserve capitalization, punctuation and the approved ™ and ® marks. Use Global Dream®, not Global Dreaming, for this housing campaign.»
- **Второй источник — route_contracts:** знаки есть лишь в S01 и S02 («Glonari Homes™»), C01 («Global Dream® is Glonari’s aspirational housing campaign.»), T03; в остальных текстах — «Global Dream» без знака (например M02: «The Global Dream begins with the belief…»; J02 pledge: «I am proud to be part of the Global Dream.»; названия страниц «Glonari Homes», «Meet your Global Dream Guide.»).
- **Суть:** Неясно, нужен ли знак при каждом упоминании, при первом на странице, только в заголовках кампании. Pledge нельзя менять, но он содержит «the Global Dream».
- **Рекомендация:** Тексты контрактов переносить как есть. Ввести правило для **добавляемых нами** элементов (навигация, подписи, меню): знак при первом заметном упоминании на странице и в заголовках; в pledge и цитатах не добавлять.
- **Согласование:** Да — владелец продукта.

### CC-05. Intro страницы P01 различается

- **Страница / модуль:** P01 (Global Dream Wall), блок заголовка.
- **Первый источник — PAGE_CONTENT_AND_ACCEPTANCE.md (в READ_FIRST):** Headline: «Global Dream Wall™». Supporting line: «Different Lives. Different Dreams. One Shared Belief.» Intro: «Meet people who believe a better place to live should be within reach of more people.»
- **Второй источник — route_contracts.csv, поле body:** «Different Lives. Different Dreams. One Shared Belief. Discover the people, leaders, organizations and communities standing behind Making Homes Affordable.»
- **Суть:** В CSV нет предложения «Meet people who believe…», но есть другое — «Discover the people, leaders, organizations and communities standing behind Making Homes Affordable.» PAGE_CONTENT называет себя «Controlling functional specification».
- **Рекомендация:** До ответа клиента **не выбирать** вариант. В закрытом ревью показывать версию PAGE_CONTENT (заявлена как controlling) с пометкой «pending». Спросить: какой текст утверждён, или оба (supporting line + два предложения).
- **Согласование:** Да — владелец продукта. Отдельно: после получения `route_contracts.json` и оригинального `.md` выполнить полную построчную сверку, потому что это расхождение было найдено выборочно.

### CC-06. Intro страницы T02 — служебная инструкция

- **Страница / модуль:** T02 (Governance), T02-01.
- **Первый источник — intro в route_contracts и PAGE_CONTENT:** «GHI is Glonari’s housing outreach movement. Publish the verified legal operator, governance, approved leadership and responsibilities after review.»
- **Второй источник — правило дословности:** все тексты переносятся «один к одному»; но второе предложение — указание редактору («Publish…»), а не публичный текст.
- **Суть:** Дословный перенос дал бы на публичной странице команду «Publish…». Нельзя ни убрать её, ни переписать без согласования.
- **Рекомендация:** Запросить утверждённый публичный intro. До ответа в ревью показать первое предложение, второе пометить «editorial instruction — not for public».
- **Согласование:** Да — владелец продукта; фактические данные об операторе даст юридическая команда (см. CC-13).

### CC-07. Основные CTA Founding ведут в более поздние фазы

- **Страницы:** I01, C06, N01, N04, A03, A10, A11.
- **Первый источник — route_contracts (phase / CTA):**
  - I01 (phase 2): «Explore the Global Dream Map» → `/impact/map` (I02, phase 4).
  - C06 (phase 2): «Invite Someone» → `/my-ghi/invitations` (A04, phase 3).
  - N01 (phase 2): «Explore Voices» → `/media/voices` (N02, phase 3).
  - N04 (phase 2): «Follow GHI Updates» → `/my-ghi/updates` (A08, phase 3).
  - A03 (phase 2): «Invite Others» → `/my-ghi/invitations` (A04, phase 3).
  - A10 (phase 2): «Return to My GHI» → `/my-ghi` (A01, phase 3).
  - A11 (phase 2): «Continue» → `/my-ghi` (A01, phase 3).
- **Второй источник — AGENTS / BUILD_SPEC:** «A route cannot be marked Complete if its design, content, functional behavior or legal approval is missing»; «Feature gates apply to production operations rather than visibility of core page explanations»; «no hidden omission of required founding features».
- **Суть:** Главная кнопка в запущенной странице ведёт на страницу, которой при запуске не будет.
- **Рекомендация:** Для каждой пары выбрать: (а) перенести целевую страницу в Founding (минимум — I02 как честная страница «coming soon» со всеми модулями и пустыми состояниями); (б) временно перенаправить CTA на существующую страницу (например N01 → `/media`); (в) оставить CTA, показывая честное состояние «not yet available». Менять названия или цели CTA без вашего согласования нельзя.
- **Согласование:** Да — владелец продукта.

### CC-08. «My GHI» в header и Founding, но A01 — Expansion 3

- **Страницы / модули:** H01-01, J04-06, A10, A11, A01.
- **Первый источник — Master §04:** «Header: logo, Global Dream Wall (first named destination), Our Mission, Our Solution, Our Impact, Get Involved, My GHI and Join the Movement.» J04-06 «My GHI». A10 и A11 (Founding) ссылаются на `/my-ghi`.
- **Второй источник — route_contracts:** A01 `/my-ghi` — Expansion 3, phase 3; Founding включает A02, A03, A10, A11.
- **Суть:** Вход ведёт на страницу, которая в Founding не запланирована. Одновременно закрытая зона (A02, A03, A10) уже требуется.
- **Рекомендация:** Перенести A01 в Founding (в минимальном виде, все 9 модулей остаются с честными пустыми состояниями) либо явно решить, что в Founding «My GHI» ведёт на A02. Первый вариант прямее соответствует «no hidden omission».
- **Согласование:** Да — владелец продукта.

### CC-09. CTA ведёт на `/supporters/sample`

- **Страница / модуль:** A02 (My Public Profile), основной CTA.
- **Первый источник — route_contracts:** «Preview My Profile → /supporters/sample».
- **Второй источник — AGENTS и BUILD_SPEC:** «Never use sample profiles in production»; «Never publish sample data»; путь профиля — `/supporters/{slug}`, приватный профиль возвращает 404 без раскрытия существования.
- **Суть:** Цель — служебный slug `sample`. Если это реальная публичная страница, она нарушает запрет образцов. Если это приватный предпросмотр, то он не должен жить на публичном пути.
- **Рекомендация:** Предпросмотр — это приватный рендер профиля пользователя (A02-07 preview) в закрытой зоне, без публичного URL; в прототипе — страница с пометкой «design-only». Подтвердить, что `/supporters/sample` не публикуется.
- **Согласование:** Да — владелец продукта.

### CC-10. Список Founding в BUILD_SPEC короче, чем в CSV

- **Страницы:** M02–M05, S03, S06, P03, P06, J01, J07, J09, B02, B03, C02, C06, N01, N04, N06, A02, A03, E01.
- **Первый источник — BUILD_SPEC §6:** «Founding phase first: H01/M01/S01/S02/S04/S05/P01/P02/J02/J03/J04, partner/housing inquiries, B01/B04/B07, I01, G01, T routes, account and staff moderation.»
- **Второй источник — route_contracts:** release «Founding launch» у 57 маршрутов.
- **Суть:** В BUILD_SPEC перечислена приблизительно треть; остальное можно прочитать как «account», «T routes», но не как M02–M05, C02, N-страницы.
- **Рекомендация:** Считать Founding = 57 маршрутов по CSV (ACCEPTANCE_MATRIX подтверждает) и запросить подтверждение. Это влияет на объём первого релиза.
- **Согласование:** Да — владелец продукта.

### CC-11. Фазы 2–5 без фазы 1

- **Страницы:** все.
- **Источники:** route_contracts (phase 2/3/4/5), Master §02 («Release sequence»).
- **Суть:** Нумерация начинается с 2. Фаза 1 нигде не описана (возможно, дизайн и подготовка).
- **Рекомендация:** В документах использовать названия «Founding launch», «Expansion 3/4/5»; уточнить смысл «фазы 1».
- **Согласование:** Желательно — владелец.

### CC-12. Три формулировки роли Gia

- **Страницы / модули:** G01 (intro), S03 (intro), Legend, Master.
- **Первый источник — Legend, таблица:** «Gia | Glonari Intelligent Agent | Home concierge powered by Glonari’s proprietary AI technology.»
- **Второй источник — G01 intro:** «Gia, the Glonari Intelligent Agent, is Glonari’s AI-powered Home concierge and your guide to GHI.» Master §02: «Home concierge powered by Glonari AI.» S03 intro: «Gia is the Glonari Intelligent Agent.» AGENTS: «Gia is Glonari Intelligent Agent.»
- **Суть:** По вашему приоритету терминология принадлежит Legend; контракт G01 использует иной оборот.
- **Рекомендация:** Текст G01 переносить дословно (он конкретнее и принадлежит контракту), но запросить подтверждение, что «AI-powered Home concierge» допустим.
- **Согласование:** Желательно — владелец продукта.

### CC-13. Юридическое лицо GHI не определено; «GP», «GC» без расшифровки

- **Страницы / модули:** M01 (guard), T02-01, T03-02.
- **Источники:** M01 guard: «GHI is Glonari Properties outreach; avoid charity claims.» M01 intro: «The Glonari Housing Initiative is Glonari’s outreach movement.» T02 intro: «GHI is Glonari’s housing outreach movement.» Legend: «Glonari Housing Initiative — Movement and outreach initiative»; «GHI is an outreach initiative, not a housing subscription or investment product; do not invent charitable status, partnerships or government endorsement.» T03 модуль T03-02: «GHI/GP/Homes/Gia/GC/networks».
- **Суть:** Чей это outreach — «Glonari» или «Glonari Properties»? Аббревиатуры GP и GC нигде не расшифрованы (вероятно, Glonari Properties и Global Connections, но это моё предположение **[НЕ ПОДТВЕРЖДЕНО]**). Юридический оператор — в открытом реестре одобрений Master §13.
- **Рекомендация:** Запросить юридическое название оператора, расшифровку аббревиатур и подтверждённые публичные названия. До ответа не публиковать T02/T03.
- **Согласование:** Да — владелец продукта и юристы.

### CC-14. «approved financial support» в M04

- **Страница / модуль:** M04, intro.
- **Первый источник — M04 intro:** «Every contribution can matter, whether it is a voice, an introduction, expertise or approved financial support.»
- **Второй источник:** J01: «You do not need to invest or purchase anything to stand with GHI.»; M04 guard «no financial commitment to join»; P06 guard «no implied donation»; Legend: «do not invent charitable status»; T03 guard «No tax deductibility claim or investment solicitation.»
- **Суть:** Фраза допускает финансовую поддержку, а ни один контракт не описывает, что это (пожертвование? спонсорство? инвестиции?). Рядом запрещены намёки на пожертвование и налоговые преимущества.
- **Рекомендация:** Текст переносить как есть; запросить пояснение, какая «approved financial support» имеется в виду, и согласовать с юристами.
- **Согласование:** Да — владелец и юристы.

### CC-15. Одинаковые заголовки на разных страницах

- **Страницы:** H01 и M01 — «Making Homes Affordable»; B01 и B02 — «Help One. Then Help Another.»
- **Первый источник — AC-H01:** «One dominant mission headline and primary join CTA.» Master: единый H1 на страницу.
- **Второй источник — route_contracts:** headline H01 = headline M01; headline B01 = headline B02.
- **Суть:** Не противоречие требованиям, но влияет на SEO (повторяющиеся H1) и на понимание пользователем.
- **Рекомендация:** Оставить как в контракте. Различать страницы по `<title>`, мета-описаниям и вспомогательным заголовкам (потребуются утверждённые тексты).
- **Согласование:** Желательно — владелец.

### CC-16. Две нотации идентификаторов модулей

- **Страницы:** все; особенно H01.
- **Источники:** route_contracts.modules: «H01.01 header…; H01.04 Global Dream Wall lead visual…; H01.03 First Million…»; PAGE_CONTENT, PDF, MODULE_ACCEPTANCE: «H01-01 … H01-04 … H01-03». В MODULE_ACCEPTANCE названия H01-05…14 даны как «H01.05 housing challenge».
- **Суть:** Точка и дефис — одна нумерация. Порядок отображения H01-04 перед H01-03 (подтверждён везде).
- **Рекомендация:** Каноническим считать дефис (`H01-01`), точку хранить как алиас. Оба варианта сохранить в журнале.
- **Согласование:** Не требуется.

### CC-17. Порядок приоритета источников

- **Первый источник — ваше задание §3:** Legend → финансовые и юридические документы → Master v3.1 → PAGE_CONTENT и route_contracts → HTML-прототипы и скриншоты → DS v0.1 → REFERENCE_MAP.
- **Второй источник — AGENTS:** «Latest explicit product-owner decisions and the Marketing Legend … control public names… Governing … financial/legal mechanics… The v3 master blueprint and route contracts control required modules… Product-owner-approved v3 visual references control layout…»
- **Суть:** AGENTS добавляет «последние решения владельца» и ставит master и route contracts на один уровень; ваш порядок разделяет их. Реального противоречия в текущем материале нет.
- **Рекомендация:** Использовать порядок из вашего задания, и добавить сверху «последние явные решения владельца продукта» (они фиксируются в DECISIONS.md).
- **Согласование:** Подтвердить — вы.

### CC-18. `/unavailable` как маршрут и как ответ сервера

- **Страница / модуль:** E01.
- **Источники:** маршрут E01 `/unavailable`; guard: «Do not disclose private profile existence; HTTP 404/410 as appropriate.» BUILD_SPEC: «404 for private profile without revealing existence.»
- **Суть:** Если неопубликованный профиль перенаправляет на `/unavailable`, он раскрывает факт перехода и отдаёт 200/302, а не 404.
- **Рекомендация:** Использовать шаблон E01 как тело ответа 404/410 по исходному адресу (без редиректа), а `/unavailable` оставить прямым адресом той же страницы.
- **Согласование:** Технически решаем с командой; сообщить владельцу.

### CC-19. «net annual Home fee» против «annual Home fee»

- **Страницы / модули:** S02-03, S04, H01-07.
- **Первый источник — Legend:** «…starts with a net annual Home fee of 7% of the agreed starting Home value, paid monthly, increasing 5% at each anniversary.» BUILD_SPEC §5: «current 7% net annual participating Home fee».
- **Второй источник — контракты S04 и S02:** «7% participating-member annual Home fee on starting value, +5% each anniversary»; «7% annual fee illustration»; Legend же говорит: «Expected savings and commercial revenue inform the fee Glonari sets. They are not a separate member income payment, guaranteed reward or automatic fee credit.»
- **Суть:** Слово «net» в Legend можно прочитать как «после зачёта коммерческих доходов», что противоречит «no automatic fee credit».
- **Рекомендация:** Запросить определение «net» и разрешённую публичную формулировку. До ответа не использовать «net» в публичных текстах; на сайте следовать контрактам S02/S04.
- **Согласование:** Да — владелец и финансовая команда.

### CC-20. Годовая разница: 17 869,04 против 17 869,08

- **Страница / модуль:** S04-03.
- **Источники:** Master §08 и BUILD_SPEC: «difference $1,489.09/month, $17,869.04 annualized»; правило «Keep decimals internally, round display only».
- **Суть:** 1 489,0866… × 12 = 17 869,04 (так и в векторе FIN-01), а 1 489,09 × 12 = 17 869,08. Пользователь, умножающий показанную цифру, получит другое число.
- **Рекомендация:** Показывать 17 869,04 по правилу клиента и добавить рядом пометку «calculated from unrounded monthly values» — **если эту фразу утвердит клиент**; иначе оставить как есть.
- **Согласование:** Да — владелец.

### CC-21. Роль «other eligible shares» в Sponsorship Simulator

- **Страницы / модули:** B04, H01-09.
- **Первый источник — Master §08:** «Benefactor / B04: First Home, HQV, member shares, original hold, other eligible shares, second Home and member holdings; release, shortfall, second gap/coverage; freeze reuse on first shortfall.» FIN-06: `other: 1000`, ожидаемо `shortfall: 2000`.
- **Второй источник — BUILD_SPEC §5:** «Decline to $50, first member 500: requirement 4000 shares, gap after original 1500 hold = 2000; freeze further sponsorship in simulator until review, even if other shares entered.»
- **Суть:** При $50 требуется 4 000 акций; 4 000 − 500 − 1 500 = 2 000. Если бы 1 000 «других» акций учитывались, shortfall был бы 1 000. Что эти акции делают — не сказано.
- **Рекомендация:** Запросить формулу и назначение поля. До ответа не реализовывать это поле.
- **Согласование:** Да — владелец и финансы.

### CC-22. «rounds = 6» даёт 7 когорт; нужно округление «половина вверх»

- **Страница / модуль:** C06.
- **Источники:** BUILD_SPEC: «Movement growth = sum rounded distinct cohorts n0*g^i». FIN-07: `start 1000, factor 1.5, rounds 6` → `total 32173`.
- **Суть:** 32 173 получается при суммировании i = 0…6 (семь когорт) и округлении 5 062,5 → 5 063. При i = 0…5 итог 20 782; при банковском округлении — 32 172.
- **Рекомендация:** Закрепить: «rounds» — число раундов **после** начальной когорты; округление — половина вверх; добавить эти правила в тест. Подтвердить подписи полей на странице.
- **Согласование:** Да — владелец.

### CC-23. Набор тестовых ширин и критерии планшета

- **Страницы:** все; H01/P01 в первую очередь.
- **Источники:** Master §03: «Test 320, 390, 768, 1024 and 1440 px.» AGENTS: «desktop 1440 / tablet 768 / mobile 390 and 320». design_tokens: breakpoints [320, 390, 640, 768, 1000, 1440]. WALL_FIRST_GATE: тесты 1440×900, 390×844, 320×568 и «Test 768 as well».
- **Суть:** 1024 против 1000; для 768 нет критериев первого экрана.
- **Рекомендация:** Тестировать 320, 390, 640 (из токенов), 768, 1000 и 1024, 1440; критерии планшета для Wall предложить сами и согласовать (например: миссия, заголовок Wall и первый ряд портретов видны на 768×1024).
- **Согласование:** Да — владелец (критерии планшета).

### CC-24. Статус визуала H01/P01 в PAGE_CONTENT и в CSV

- **Источники:** PAGE_CONTENT, «Visual status» у H01 и P01: «Review and approve supplied reference, expand any missing mandatory module.» CSV design_status: H01 «Approve revised Wall-first H01 desktop/mobile and founding-state references; prominence gate mandatory.»; P01 «Approve revised P01 populated and founding-state references; prominence gate mandatory.»
- **Суть:** CSV строже. Расхождение незначительное.
- **Рекомендация:** Применять CSV (и WALL_FIRST_GATE).
- **Согласование:** Не требуется.

### CC-25. 444 из 453 критериев модулей — один шаблон

- **Источник:** MODULE_ACCEPTANCE.csv: для 444 модулей поле expected одинаково — «Visible in approved order, accurate content, real or explicit empty state, functioning controls and no accessibility errors; route-specific guard applies». Индивидуальные критерии есть у H01-01, H01-02, H01-03, H01-04; у P01-01…P01-05 — тот же шаблон плюс добавка про Wall-first.
- **Суть:** Модульные тесты не проверяют содержание, функциональность и поведение. Поля desktop, mobile, empty_state, functional, evidence, approved_by пусты у всех 453.
- **Рекомендация:** Для каждой страницы при проектировании составлять детальный чек-лист из контракта (guard, состояния, формулы); вести как часть CONTENT_AUDIT.md. Шаблон клиента сохранить как нижнюю границу.
- **Согласование:** Нужно подтвердить подход — вы.

### CC-26. Старый логотип может содержать отозванный текст

- **Источники:** ASSET_REGISTER: «logo.jpg: original GHI logo extracted from Glonari Housing Initiative Pitch 2.pdf; legacy artwork may contain an existing trademark/signature; retain original, request approved updated artwork for production rather than inventing a replacement.» Legend: «Retired language: Do not reuse “Making Housing Affordable Again”…» Master §03: «obtain updated logo lockup if required by Legend».
- **Суть:** Возможно, старая подпись логотипа содержит отозванную формулировку. Проверить я не могу — файла нет.
- **Рекомендация:** После получения `assets/logo.jpg` проверить подпись. Заказать утверждённый логотип. Не рисовать замену самостоятельно.
- **Согласование:** Да — владелец.

### CC-27. Прямые и «типографские» апострофы

- **Источник:** route_contracts (проверено программно по полям headline, intro, CTA, Gia): «’» (типографский) используется в B01, C01, G01, M01, T02 («Glonari’s», «member’s»); прямой «'» — в A01, A04, G01, J06, J07, P02, P07, T01, T08 («we're», «people's», «Let's», «I'm», «organization's», «movement's»). В G01 встречаются оба: «Hello. I'm Gia.» и «Glonari’s AI-powered Home concierge».
- **Суть:** При дословном переносе символы должны сохраняться как есть; иначе автоматический аудит увидит расхождение.
- **Рекомендация:** Content Audit сравнивать посимвольно; пока не менять. Спросить клиента, нужна ли нормализация.
- **Согласование:** Желательно.

---

## Часть B. Отсутствующие утверждённые публичные тексты

Правило: не создавать такие тексты самостоятельно. В закрытом ревью использовать метку «Approved copy pending: <ID модуля>». Побуквенный список модулей каждой страницы — в SITE_MAP.md (поле «Утверждённый текст»).

### B.1. Общее

Для **всех 86 маршрутов** предоставлены дословно только: headline, intro, название и цель главной кнопки, первая реплика Gia, названия модулей и ограничения. **Публичные тексты 453 модулей отсутствуют**, за исключением:

- pledge в J02 (утверждён);
- цифры иллюстраций из Master §07 и BUILD_SPEC §5 (они описывают данные примеров, но не являются готовыми публичными абзацами);
- общие пояснения Legend (рабочая основа, а не страничные тексты). Использовать ли отдельные абзацы Legend как публичные тексты — решение клиента (Q-03).

### B.2. По страницам (там, где контракт явно требует «approved», «verified» или «sourced» материал)

| Страницы / модули | Что отсутствует |
|---|---|
| **H01** H01-05…H01-14 | Тексты и данные всех модулей. Названия трёх механизмов (в PDF «Smarter Homes / The Power of Many / Creating More Value») даны без содержания. Не определён перечень «intended communities» (H01-08). Не заданы тексты H01-11 для состояния «honest founding state» |
| **H01-04 / P01** Wall | Текст **founding-приглашения** («designed founding invitation») и подписи плиток. Тексты loading и error состояний. Названия фильтров, no-match сообщение, текст «Add Your Voice»-блока (P01-05) |
| **M01–M05** | Тексты всех модулей. M02-02 «founder story approved by team», M02-03 хронология. M03-02 «sourced local statistics» (нужны география, период, знаменатель, источник), M03-03 истории домохозяйств. M04-02 values, M04-03 participation principles. M05-01 verified roster, M05-03 approved biographies, M05-04 contact |
| **S01–S06** | S01-01 «Three pillars», S01-02 «housing vs equity», S01-04 limitations, S01-05 FAQ. S02-01…09 тексты, включая S02-08 availability. S03-03/04/05. S04-04 assumptions, S05-06 disclosures. S06-01 весь FAQ — «approved answers only» (ни одного вопроса и ответа не предоставлено) |
| **P02–P07** | P02-03 названия designation, P02-08 механизм report. P03-01 объяснение кампании и P03-03 **даты founding-периода** (cutoff не заданы). P04-01 критерии. P05-01 определения ролей. P06-01 типы партнёров |
| **I01–I07** | Метрики и «as-of» даты, определения, методология, отчёты; I02 статусы слоёв; I06 региональные статусы; I03 категории историй |
| **J01–J09** | J02-03 тексты terms/privacy acknowledgement, J02-04 формулировки согласий (publicity по полям, фото, marketing); J03 письма и тексты истечения/ошибки токена; J04 описание kit; J05–J08 подписи полей и «availability notice» (J08-04); J09-03 следующие шаги |
| **B01–B07** | Все модули. B01-06 текст о рисках; B02-07 риски; B03 «decline scenario», «approved reset policy»; B04-04 текст предупреждения; B05-02 designations; B07-06 consent |
| **C01–C06** | C02-03 правила кампании, C02-02 проверенный счётчик (нет данных); C03 вопросы-подсказки; C04-01 меню действий; C05 **все данные события (даты, спикеры, площадка) — не утверждены**; C06-06 assumptions |
| **N01–N07** | Весь редакционный контент (статьи, видео, транскрипты, цитаты), N06-01 fact sheet, N06-03 правила использования логотипа, press contact |
| **G01 / S03** | G01-05 privacy, текст раскрытия «Clearly AI», запросы разрешений на микрофон/камеру/запись (Gia-тексты кроме первой реплики) |
| **A01–A11** | Тексты интерфейса, подсказки, статусы, подтверждения. A07-04 правила признания. Названия и критерии designation: «Proposed designations require naming and criteria approval» (Master §05) |
| **T01–T08** | **Все юридические тексты**: T05 политика конфиденциальности («Final jurisdiction-specific policy»), T06 «Counsel-approved full terms», T07 заявление о доступности, T02 название юрлица, контакты, T03 матрица ролей, T04 определения метрик, T08 подтверждённый контакт поддержки |
| **X01–X10** | Тексты интерфейса очередей и статусов (внутренние) |
| **E01-02 / E01-03** | Тексты поиска и контакта |

### B.3. Сквозные материалы

- **Навигация:** структура подменю header и содержание footer (H01-14) — в PDF указаны пункты header, но не footer и не выпадающие меню.
- **Системные тексты:** письма (подтверждение, welcome, повторная отправка, приглашение), ошибки и состояния пустых/загрузки для каждого маршрута (контракты требуют состояния, но тексты не даны), баннер cookie/аналитики, текст формы жалоб, метаданные SEO (title, description, OG), alt-тексты всех изображений, субтитры и транскрипты.
- **Согласия:** формулировки каждого согласия с номером версии.
- **Gia:** релиз утверждённой базы знаний, версия раскрытия, сценарии эскалации; доступны только первые реплики.
- **Данные:** подтверждённые участники, партнёры, голоса benefactor, цитаты, истории, метрики, контакты, статус регионов, лидеры и советники, юридический оператор, подтверждение домена `glonarihousinginitiative.com`.
- **Названия:** критерии и названия «Founding Supporter», «Advocate», «Ambassador», «Community Champion», «Dream Benefactor», Partner-ролей; названия кампаний за пределами Legend (CC-03).
- **Финансовые документы:** договор Home, документы выпуска GPA, политика HQV, политика падения стоимости / top-up / защиты существующих участников, условия hold/release/reuse/отмены, кредитная модель (Master §13, «Open approval register»).

### B.4. Недостающие файлы (не тексты, но блокируют сверку)

Перечень — в PROJECT_STATUS.md.

---

## Часть C. Прототипы и документы: что не проверено

Задание требует сравнить HTML-прототипы с документацией. **Не выполнено**, потому что прототипы (`design/index.html`, 31 страница, `calculators.js`, общий CSS) не загружены в проект и не доступны с компьютера.

Единственное, что удалось сравнить, — иллюстрации на стр. 15 мастер-PDF (H01/P01):

- **Совпадает:** первый пункт навигации — Global Dream Wall; присутствуют миссия, Wall-заголовок, мозаика, CTA Join the Movement.
- **Требует подтверждения:** знак ™ в заголовке «Global Dream Wall™» (CC-03); портреты — концептуальные, design-only; плитки «Your place here» и «Stand together» — их формулировки не входят ни в один утверждённый текст.
- **Не проверено:** точные размеры, порядок H01-04/H01-03 на полноразмерных captures, мобильные состояния, loading и error.

**Следующий шаг:** загрузить `design/` и `reference/` (или открыть доступ к `D:\GHI_Master`). После этого составить таблицу «страница → модуль → текст в прототипе → текст в документации → расхождение».

---

## Часть D. Вопросы владельцу продукта (для согласования)

| № | Вопрос | Связано |
|---|---|---|
| Q-01 | ~~Заменить инструкции проекта на GHI-версию?~~ **Закрыт 20.12.2026** (загружена v1.1) | CC-01 |
| Q-02 | ~~Светлое или тёмное?~~ **Снят**: решается на этапе 01 при просмотре трёх вариантов | CC-02 |
| Q-03 | Можно ли использовать абзацы Legend и Master как публичные тексты, и где именно? | B.1 |
| Q-04 | Какие критерии первого экрана Wall для планшета 768? | CC-23 |
| Q-05 | ~~Утвердить ™ для Global Dream Wall и других названий; правило размещения знаков~~ **Решено предварительно 20.12.2026 (DEC-03): ™ в заголовке, в навигации без знака; юридическая проверка до публикации** | CC-03, CC-04 |
| Q-06 | ~~Какой intro у P01 и какой текст у T02?~~ **Решено предварительно 20.12.2026 (DEC-04, DEC-05)** | CC-05, CC-06 |
| Q-07 | ~~Структура подменю header и содержимое footer~~ **Решено 22.12.2026 (DEC-39): полные списки, подвал как в прототипах** | SITE_MAP §4 |
| Q-08 | Нужен ли партнёрский кабинет? | PROJECT_ANALYSIS 2.12 |
| Q-09 | Состав Founding (57 по CSV или список BUILD_SPEC) и судьба CTA в поздние фазы; A01 в Founding? | CC-07, CC-08, CC-10 |
| Q-10 | ~~Что такое `/supporters/sample`?~~ **Решено предварительно 20.12.2026 (DEC-06): только демонстрационный предпросмотр** | CC-09 |
| Q-11 | Юридическое лицо GHI; расшифровка GP/GC; что такое «approved financial support» | CC-13, CC-14 |
| Q-12 | Смысл «net» в fee; роль «other eligible shares»; правила rounds и округления; показ годовой разницы | CC-19…CC-22 |
| Q-13 | Логотип: утверждённая версия | CC-26 |


---

## Часть E. Обновления этапа 01 (20.12.2026)

После загрузки клиентских прототипов, captures и материалов этапа 01 записи разделены по типам, как требуют инструкции v1.1: **[источники]** — реальное расхождение документов; **[дизайн]** — дизайнерское решение; **[материал]** — недостающий или недостаточный материал; **[гейт]** — вопрос к критерию приёмки.

### Закрыто или изменено

| Запись | Статус |
|---|---|
| CC-01 | Закрыто (v1.1 заменила инструкции Privé) |
| CC-02 | [дизайн] Решается на этапе 01 по трём направлениям |
| CC-03 / Q-05 | ™ в заголовке сохраняется, в навигации без знака; окончательное согласование до публикации |
| CC-05 / Q-06 | Для макетов P01 используются заголовок, подзаголовок и intro из PAGE_CONTENT; прочие формулировки — на согласование (см. CC-29) |
| CC-06 / Q-06 | Для T02 — только исходное публичное предложение |
| Q-10 | `/supporters/sample` — только демонстрационный предпросмотр |

### Новые записи

**CC-28. [источники] H01-02: вводный текст миссии.** Страница H01, модуль H01-02.
- Источник 1 (PAGE_CONTENT_AND_ACCEPTANCE.md, route_contracts): «Intro: A better place to live should be within reach of more people. Join a global movement bringing people, communities and businesses together to improve the economics of living in the Home people want.»
- Источник 2 (прототип H01.html и клиентские captures): «Stand with people around the world who believe a better place to live should be within reach of more people.»
- Суть: в макетах использован текст прототипа (он в клиентских captures, компактен для мобильного). По иерархии источников контракт сильнее прототипа.
- Рекомендация: подтвердить, какой текст идёт в H01-02; при выборе контрактного текста мобильная первая композиция станет длиннее.
- Согласование: да — владелец продукта.

**CC-29. [источники] P01-01: три формулировки вводного текста.**
- PAGE_CONTENT (выбран для макетов): «Meet people who believe a better place to live should be within reach of more people.»
- route_contracts (поле body): «Different Lives. Different Dreams. One Shared Belief. Discover the people, leaders, organizations and communities standing behind Making Homes Affordable.»
- Прототип P01.html: «Discover the individuals, leaders, businesses and communities choosing to stand together for more affordable housing.»
- Рекомендация: остаётся решение DEC-04; остальные два варианта сохранены для согласования.

**CC-30. [материал] Рабочие тексты интерфейса из прототипа, не входящие в контракты.** В макетах использованы как временные: «The heart of the movement», «The people behind Making Homes Affordable», «A statement worth sharing», «Free to join. Public recognition is your choice. No financial commitment.», «Explore the Wall →», «Your place here / Add your voice», «Stand together / Organizations», «Help build the founding community.», «Be among the first…», подписи «Design sample» и строки-пояснения. Они **не** подтверждены как публичные.
- Рекомендация: включить в реестр текстов на утверждение.

**CC-31. [гейт / источники] Ссылка Global Dream Wall в шапке на мобильном.** Gate: «Header link is named Global Dream Wall.» В клиентском CSS класс `.nav-wall-mobile` на ширине до 640 px скрыт; в клиентских мобильных captures в шапке только «Menu» и кнопка Join.
- Что сделано в макетах: ссылка «Global Dream Wall» показана в шапке на мобильном; кнопка Join в шапке убрана, главный CTA — в первом экране.
- Согласование: да — вместе с выбором направления.

**CC-32. [материал] Фотографии клиента — миниатюры.** `concept-person-1…4` размером 161×119, 138×119, 138×119, 188×285 px; остальные фото около 157×105; `logo.jpg` 190×90 px; `gia.jpg` — 1312×1199. На 1440 px портреты увеличены в 1,5–3 раза и выглядят мягкими. Для утверждённой композиции нужны оригиналы (см. запрос в PROJECT_STATUS).

**CC-33. [материал] Нет клиентских captures для loading и error состояний Wall.** Gate требует populated, empty, loading, error; клиент предоставил populated и founding. В этапе 01 loading и error не рисовались.

### Обновление 20.12.2026 (макет v2, светлое направление 1)

**CC-34. [дизайн] Шапка осталась тёмной.** Утверждённый логотип `logo.jpg` нарисован на чёрном фоне и не заменяется (инструкции v1.1 §5). Поэтому шапка navy при светлой странице. Нужно решение: оставить так или получить логотип на прозрачном фоне (запрос в PROJECT_STATUS).

**CC-35. [источники] Три шага в founding-состоянии.** Фраза «Take the pledge. Create your supporter identity. Share it with others, if you choose.» в founding разложена на три пункта с нумерацией 1–2–3. Слова не менялись, цифры — служебная нумерация. Нужно подтверждение, что такое распределение допустимо (v1.1 §2 разрешает только визуальное распределение).

**CC-36. [закрыто 20.12.2026, 02:04]** Иллюстрации домов и семейные фото были добавлены мной без запроса. По вашему решению убраны: в P01 только четыре портрета клиента (concept-person-1…4), без других фото.

**Исправление собственной ошибки.** В макетах этапа 01 на мобильной версии были скрыты через `display:none` ссылка «Discover our solution →», строка «Free to join…» и блок «A statement worth sharing». Это нарушало правило «не скрывать обязательный контент». В макетах v2 они на странице и идут после Wall. Первые три направления в архиве этапа 01 не переделывались.

**CC-37. [гейт] Клиентский H01 скрывает часть H01-02 на мобильной версии.** В `style.css` заказчика при ширине до 640 px скрыты `.actions`, `.mission-note` и `.identity-preview`: ссылка «Discover our solution →», строка «Free to join. Public recognition is your choice. No financial commitment.» и блок «A statement worth sharing» не показываются вообще. Это расходится с правилом v1.1 «не скрывать обязательный контент». H01 принят без изменений (DEC-13); вопрос на согласование с заказчиком: оставить скрытым или перенести под Wall. Рекомендация: перенести под Wall, как в моём макете v2.



**CC-38. [материал] Служебные тексты состояний Wall (loading, error, no match, пагинация).** В пакете клиента утверждённых формулировок для этих состояний нет (в контракте P01 только перечень: loading, no results/no data, recoverable error). Для design review использованы временные тексты, помеченные как неутверждённые: «Loading the Global Dream Wall…»; «The Wall could not be loaded.» / «Please try again. You can still add your voice.» / «Try again»; «The supporters could not be loaded.»; «No supporters match your search.» / «Try fewer filters or a different search.» / «Clear filters»; подписи «Previous», «Next»; панель «Founding state: filters are shown but inactive…». Рекомендация: утвердить тексты у клиента вместе с состояниями; до этого в публикацию не идут.

**CC-39. [дизайн] Служебные подписи в макете.** Пунктирные рамки «Design review note, not public text» и баннер «DESIGN REVIEW» не являются публичным текстом, удаляются при переходе к production. Из клиентского P01 убрана developer-подпись «Design-only filters; production must query approved public profiles…» (служебная инструкция, не публичный текст) и дублирующий блок «Stand together» с фото района (плитка Stand together уже есть в мозаике). Подтвердить удаление блока.

**CC-40. [гейт] P01-01…05 и порядок ID.** В клиентском прототипе P01-03 оборачивал P01-04, а мозаика повторяла первый экран. В v3 порядок P01-01 > P01-02 > P01-03 > P01-04 > P01-05, мозаика P01-03 — это результаты Wall (шесть равных карточек), P01-04 — пагинация и итог. P01-01 «Featured approved voices» выполняет первый экран. Подтвердить трактовку.

**Статус 20.12.2026 11:12.** Полные страницы и состояния приняты (DEC-16, DEC-17). CC-39 (удаление блока с фото района и developer-подписи) и CC-40 (порядок P01-01…05) приняты как рабочие решения; CC-38 (тексты состояний) остаётся временным до утверждения клиентом.

## CC-41 — H01_v4 и P01_v4: что изменено в текстах (20.12.2026)
- Слова заказчика в H01-03, 05–13 и P01-02…05 не менялись; в четырёх заголовках слова разбиты на две строки с курсивом на второй части (H01-05, H01-08, H01-09, H01-10, P01-05), набор слов тот же.
- Убраны служебные подписи заказчика («Design-only filters; production must query…» и «Design sample · not an actual supporter» заменена на «Design sample», как на принятом первом экране).
- Ссылка «See an illustrative individual profile →» сохранена. Блок «Organizations and community leaders / Stand together.» из прототипа заказчика возвращён в P01-05 (без фото района).
- Временные тексты пустого результата и пагинации (CC-38) сохранены. Заметка «Design review note» в P01_v4 убрана.

## CC-43 — [закрыто 21.12.2026: оставлен клиентский текст] P01 v7: абзац первого экрана отличается от клиентского (21.12.2026)
В макете `P01_v7.html` под слоганом стоял текст «Meet people who believe a better place to live should be within reach of more people.» — его нет в `P01.html` клиента. В сборке `05_WEBSITE/people/` взят клиентский текст: «Discover the individuals, leaders, businesses and communities choosing to stand together for more affordable housing.» (route_contracts.json даёт третий вариант: «Discover the people, leaders, organizations and communities standing behind Making Homes Affordable.»). Нужно решение: оставить клиентский текст или утвердить текст макета.
## CC-44 — P01 сборка: прочие отличия от клиентского P01.html
- «Explore the community ↓» — стрелка сохранена знаком в тексте (в макете её рисовал CSS).
- Подписи «Illustrative photography» (интерлюдия, Add your voice, Stand together) — служебные, как в макете, нет у клиента; убрать/заменить после подтверждения прав на фото.
- «Previous / 1 / Next», «No supporters match your search.», «Try fewer filters or a different search.», «Clear filters» — временные тексты CC-38.
- Убраны служебные «View founding state», «Design reference index», developer-подпись фильтров (CC-39).
- Мобильные (390×844, 320×568): портреты ниже сгиба — расхождение с Wall-first (правило 6), см. PROJECT_STATUS.

## CC-40 — новые служебные подписи кнопки паузы (22.12.2026)
Кнопка паузы лент имеет только aria-label «Pause photo motion» / «Play photo motion» (видимого текста нет). Нет в утверждённых источниках — нужна проверка владелицей. Кадры лент — временные заглушки из имеющихся файлов (см. PHOTO_REQUEST_RIBBONS.md); подписи alt взяты из существующих.

## Меню и новые страницы (22.12.2026)
- J08, кнопка: контракт «Request Information» → /get-involved/thanks; прототип «Explore your scenario» → S04. На странице — прототип (формы и отправки нет). Нужно решение.
- J08: строка прототипа «Production form: …» — указание разработчику, на страницу не перенесена.
- M05: вступление утверждает, что есть руководство и одобренные советники; имена и согласия не получены. Проверить до публикации.

---

## Открытые записи по страницам из проекта (перенесено 27.12.2026, краткое изложение)

Полные формулировки: файлы `claude/*_CONTENT_STATUS.md` в проекте GHI_Master.

| Коды | Страницы | Что открыто |
|---|---|---|
| CC-J02-01…08 | J02 | Клятва и кнопка взяты из контракта, не из прототипа; нет текстов согласий; права на фото. Часть записей старше DEC-34 |
| CC-J04-01…03 | J04 | Нет своих текстов у recognition, sharing preview, invitation; значок First Million не показан |
| CC-J06-01…05 | J06 | Нет подписей полей и текста согласия; состояния не описаны |
| CC-F4-01…07 | J05, J07, J08, B07, T08 | Подписи полей и согласия рабочие; нет списка категорий T08; нет текстов Role criteria, Review status, Availability notice, Receipt |
| CC-S04-01…03 | S04 | CTA и Gia из контракта; нет текстов состояний; фото временное |
| CC-S06-01…03 | S06 | Нет утверждённого списка ссылок и полного набора ответов |
| CC-M01-01…04 | M01 | Вступление и CTA из контракта; нет текстов challenge и invitation |
| CC-P06-01…04 | P06 | Нет текстов Partner types, Global Dream Network, inquiry |
| CC-C02-01…03 | C02 | Нет счётчика, правил, «поделиться»; образцы портретов заменить до публикации |
| CC-N01-01…05 | N01 | Нет текста пустого состояния и контакта для прессы |
| CC-T01-01…04 | T01 | Нет текстов части модулей; служебная по виду фраза про legal policies |
| CC-A01-01…04 | A01 | Названия трёх пунктов меню; убрать «Design-only» до публикации |
| CC-X01-01…04 | X01 | Нет Counts, Roles, Alerts, Audit; нужны MFA и роли на сервере |
| CC-I01-01…04 | I01 | Группировка метрик; нет дат «по состоянию на» |
| CC-I02-01…05 | I02 | Рабочие подписи карты; нет списка статусов |
| CC-TX-01…04 | M02–M04, B02, B03, T02–T07 | Нет текстов модулей; юридические тексты после юристов |
| CC-LP-01…03 | M05, P03–P05, B05 | Нет текстов и людей; нужна дата отсечки founding-периода |
| CC-N-01…04 | N02–N07, I03 | Нет текстов модулей; нужен текст о том, что Gia — ИИ |
| CC-B6-01…06 | C01, C03–C05, I04–I07, P07, B06, J09, A02–A11, E01, S03, X02–X10 | Нет текстов модулей. CC-B6-02 (вход на C01) решён: DEC-94 |

Страницы S01, S02, B01, G01, J01 (записи без номеров): часть модулей контракта не показана, потому что текста для них нет.

**27.12.2026, DEC-95:** фраза подвала «Production requires approved privacy, terms, governance, accessibility and contact links.» убрана со всех страниц по указанию владелицы. Сами ссылки и тексты политик по-прежнему требуют утверждения.
