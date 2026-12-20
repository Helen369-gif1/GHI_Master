# SITE_MAP.md — карта всех 86 маршрутов GHI v3.1

**Статус документа:** рабочий, этап 00 Project Analysis. Дата: 19.12.2026.

**Источники:** `route_contracts.csv` (86 строк, разобран программно), `MODULE_ACCEPTANCE.csv` (453 модуля), `ACCEPTANCE_MATRIX.csv` (86 строк), раздел «Complete site map» в `GHI_Master_Implementation_v3.1.pdf`, текстовые копии START_HERE / AGENTS / PAGE_CONTENT_AND_ACCEPTANCE / BUILD_SPEC в `GHI_CLIENT_SOURCE_READ_FIRST.txt`.

**Сверка источников:** путь, название, фаза и визуальный статус каждого из 86 маршрутов в PDF и в `route_contracts.csv` совпадают без расхождений (проверено программно). Все 86 маршрутов сохранены, ничего не объединено и не удалено. Идентификаторы страниц и модулей — оригинальные.

**Что в этом документе — требования клиента, а что — мои пояснения.** Идентификаторы, URL, английские названия, список модулей, phase/release, access, visual status, CTA и цели переходов — из документов клиента (дословно). Русские пояснения назначения, описание функциональности, зависимость от backend, «этап реализации» (E00–E20, см. IMPLEMENTATION_PLAN.md) и перечень согласований — моя аналитика; это предложения, а не утверждённые решения.

**Ограничение.** HTML-прототипы клиента (`design/*.html`), скриншоты `reference/` и `route_contracts.json` мне недоступны (папка `D:\GHI_Master` не отвечает, в проект они не загружены). Поэтому «наличие прототипа» означает отметку Design / Review needed из клиентских документов, а не результат моего просмотра прототипа.

## 1. Сводка

| Показатель | Значение |
|---|---|
| Маршрутов | 86 |
| Модулей (проверок) | 453 (в MODULE_ACCEPTANCE; 444 из них с одинаковым шаблонным критерием) |
| Founding launch (phase 2) | 57 |
| Expansion 3 (phase 3) | 23 |
| Expansion 4 (phase 4) | 3 |
| Expansion 5 (phase 5) | 3 |
| Public / Signed-in supporter / Staff only | 66 / 10 / 10 |
| Есть визуальный референс (Design) | 31 (+ два founding-варианта для H01/P01) |
| Нужен route-specific дизайн | 55 |
| Статус в ACCEPTANCE_MATRIX | все 86 — «Not implemented in production» |

Примечание: в клиентских документах фазы пронумерованы 2–5; фаза 1 нигде не определена (см. CC-11).

### Разделы по запрошенной классификации

| Раздел | Маршрутов | ID |
|---|---|---|
| 1. Публичные информационные страницы | 16 | H01, M01, M02, M03, M04, M05, S01, S02, S03, S06, N01, N02, N03, N04, N05, N06 |
| 2. Страницы общественного движения | 20 | P01, P03, P04, P05, P06, I01, I02, I03, I04, I07, B01, B02, B03, B05, B06, C01, C02, C03, C04, C05 |
| 3. Индивидуальные профили (динамические страницы по slug/region) | 5 | P02, P07, I05, I06, N07 |
| 4. Регистрация, участие и обращения | 11 | J01, J02, J03, J04, J05, J06, J07, J08, J09, B07, A11 |
| 5. Финансовые и образовательные инструменты | 5 | S04, S05, B04, C06, G01 |
| 6. Личный кабинет (My GHI) | 10 | A01, A02, A03, A04, A05, A06, A07, A08, A09, A10 |
| 7. Административная часть | 10 | X01, X02, X03, X04, X05, X06, X07, X08, X09, X10 |
| 8. Служебные и правовые страницы | 9 | T01, T02, T03, T04, T05, T06, T07, T08, E01 |

Классификация — моя (клиент группирует по префиксам ID: H, M, S, P, I, J, B, C, N, G, A, T, X, E). Маршруты относятся к разделу по основной функции: A11 (вход) — к «Регистрация и участие», G01 (Gia) — к инструментам, T05–T08 и E01 — к служебным/правовым.

## 2. Индексная таблица

| ID | URL | English title | Release | Access | Visual | Основной раздел |
|---|---|---|---|---|---|---|
| H01 | `/` | Homepage | Founding launch | Public | Design | Публичные информационные страницы |
| M01 | `/mission` | Our Mission | Founding launch | Public | Design | Публичные информационные страницы |
| M02 | `/mission/story` | Our Story | Founding launch | Public | Review needed | Публичные информационные страницы |
| M03 | `/mission/challenge` | The Housing Challenge | Founding launch | Public | Review needed | Публичные информационные страницы |
| M04 | `/mission/vision` | Our Vision & Philosophy | Founding launch | Public | Review needed | Публичные информационные страницы |
| M05 | `/mission/leadership` | Leadership & Advisors | Founding launch | Public | Review needed | Публичные информационные страницы |
| S01 | `/solution` | Our Solution | Founding launch | Public | Design | Публичные информационные страницы |
| S02 | `/solution/homes` | Glonari Homes | Founding launch | Public | Design | Публичные информационные страницы |
| S03 | `/solution/gia` | Meet Gia | Founding launch | Public | Review needed | Публичные информационные страницы |
| S04 | `/solution/affordability` | Housing Affordability Calculator | Founding launch | Public | Design | Финансовые и образовательные инструменты |
| S05 | `/solution/qualification` | GPA Qualification Calculator | Founding launch | Public | Design | Финансовые и образовательные инструменты |
| S06 | `/solution/faq` | Housing FAQs | Founding launch | Public | Design | Публичные информационные страницы |
| P01 | `/people` | Global Dream Wall | Founding launch | Public | Design | Страницы общественного движения |
| P02 | `/supporters/{slug}` | Supporter Profile | Founding launch | Public | Design | Индивидуальные профили |
| P03 | `/people/founding` | Founding Supporters | Founding launch | Public | Review needed | Страницы общественного движения |
| P04 | `/people/founders-circle` | Founders Circle | Expansion 3 | Public | Review needed | Страницы общественного движения |
| P05 | `/people/ambassadors` | Ambassadors & Community Champions | Expansion 3 | Public | Review needed | Страницы общественного движения |
| P06 | `/partners` | Corporate & Community Partners | Founding launch | Public | Design | Страницы общественного движения |
| P07 | `/partners/{slug}` | Partner Profile | Expansion 3 | Public | Design | Индивидуальные профили |
| I01 | `/impact` | Impact Center | Founding launch | Public | Design | Страницы общественного движения |
| I02 | `/impact/map` | Global Dream Map | Expansion 4 | Public | Design | Страницы общественного движения |
| I03 | `/impact/stories` | Household Success Stories | Expansion 5 | Public | Review needed | Страницы общественного движения |
| I04 | `/impact/initiatives` | Community Initiatives | Expansion 3 | Public | Review needed | Страницы общественного движения |
| I05 | `/initiatives/{slug}` | Named Initiative | Expansion 3 | Public | Design | Индивидуальные профили |
| I06 | `/communities/{region}` | Regional Community | Expansion 4 | Public | Design | Индивидуальные профили |
| I07 | `/impact/reports` | Progress & Impact Reports | Expansion 5 | Public | Review needed | Страницы общественного движения |
| J01 | `/get-involved` | Get Involved | Founding launch | Public | Design | Регистрация, участие и обращения |
| J02 | `/join` | Join the Movement & Pledge | Founding launch | Public | Design | Регистрация, участие и обращения |
| J03 | `/join/verify` | Verify Your Email | Founding launch | Public | Design | Регистрация, участие и обращения |
| J04 | `/join/welcome` | Welcome & Supporter Kit | Founding launch | Public | Design | Регистрация, участие и обращения |
| J05 | `/get-involved/ambassador` | Become an Ambassador | Expansion 3 | Public | Review needed | Регистрация, участие и обращения |
| J06 | `/get-involved/partner` | Become a Community Partner | Founding launch | Public | Design | Регистрация, участие и обращения |
| J07 | `/get-involved/community` | Bring GHI to Your Community | Founding launch | Public | Review needed | Регистрация, участие и обращения |
| J08 | `/get-involved/housing` | Explore Housing Opportunities | Founding launch | Public | Design | Регистрация, участие и обращения |
| J09 | `/get-involved/thanks` | Inquiry Received | Founding launch | Public | Review needed | Регистрация, участие и обращения |
| B01 | `/benefactors` | Dream Benefactor Network | Founding launch | Public | Design | Страницы общественного движения |
| B02 | `/benefactors/how-it-works` | How Sponsorship Works | Founding launch | Public | Review needed | Страницы общественного движения |
| B03 | `/benefactors/renewal` | Renewable Sponsorship Model | Founding launch | Public | Review needed | Страницы общественного движения |
| B04 | `/benefactors/calculator` | Sponsorship Simulator | Founding launch | Public | Design | Финансовые и образовательные инструменты |
| B05 | `/benefactors/people` | Benefactor Profiles | Expansion 3 | Public | Review needed | Страницы общественного движения |
| B06 | `/benefactors/initiatives` | Named Benefactor Initiatives | Expansion 3 | Public | Review needed | Страницы общественного движения |
| B07 | `/benefactors/briefing` | Request a Private Benefactor Briefing | Founding launch | Public | Design | Регистрация, участие и обращения |
| C01 | `/campaigns` | Global Campaigns | Expansion 3 | Public | Review needed | Страницы общественного движения |
| C02 | `/campaigns/first-million` | The First Million | Founding launch | Public | Design | Страницы общественного движения |
| C03 | `/campaigns/my-global-dream` | #MyGlobalDream | Expansion 3 | Public | Review needed | Страницы общественного движения |
| C04 | `/campaigns/challenge` | Global Dream Challenge | Expansion 3 | Public | Review needed | Страницы общественного движения |
| C05 | `/campaigns/day` | Global Dream Day | Expansion 3 | Public | Review needed | Страницы общественного движения |
| C06 | `/campaigns/growth` | Movement Growth Calculator | Founding launch | Public | Design | Финансовые и образовательные инструменты |
| N01 | `/media` | Media Center | Founding launch | Public | Design | Публичные информационные страницы |
| N02 | `/media/voices` | Voices of the Global Dream | Expansion 3 | Public | Review needed | Публичные информационные страницы |
| N03 | `/media/gia-conversations` | Conversations with Gia | Expansion 3 | Public | Review needed | Публичные информационные страницы |
| N04 | `/media/news` | News & Announcements | Founding launch | Public | Review needed | Публичные информационные страницы |
| N05 | `/media/interviews` | Interviews & Videos | Expansion 3 | Public | Review needed | Публичные информационные страницы |
| N06 | `/media/press` | Press & Brand Resources | Founding launch | Public | Review needed | Публичные информационные страницы |
| N07 | `/stories/{slug}` | Story Detail | Expansion 3 | Public | Review needed | Индивидуальные профили |
| G01 | `/gia` | Gia Interactive Guide | Founding launch | Public | Design | Финансовые и образовательные инструменты |
| A01 | `/my-ghi` | My GHI | Expansion 3 | Signed-in supporter | Design | Личный кабинет |
| A02 | `/my-ghi/profile` | My Public Profile | Founding launch | Signed-in supporter | Review needed | Личный кабинет |
| A03 | `/my-ghi/kit` | My Supporter Kit | Founding launch | Signed-in supporter | Review needed | Личный кабинет |
| A04 | `/my-ghi/invitations` | My Invitations | Expansion 3 | Signed-in supporter | Review needed | Личный кабинет |
| A05 | `/my-ghi/communities` | My Communities | Expansion 4 | Signed-in supporter | Review needed | Личный кабинет |
| A06 | `/my-ghi/initiatives` | My Initiatives | Expansion 3 | Signed-in supporter | Review needed | Личный кабинет |
| A07 | `/my-ghi/recognition` | My Recognition | Expansion 3 | Signed-in supporter | Review needed | Личный кабинет |
| A08 | `/my-ghi/updates` | Movement Updates | Expansion 3 | Signed-in supporter | Review needed | Личный кабинет |
| A09 | `/my-ghi/gia` | My Gia | Expansion 3 | Signed-in supporter | Review needed | Личный кабинет |
| A10 | `/my-ghi/privacy` | Account & Privacy | Founding launch | Signed-in supporter | Review needed | Личный кабинет |
| A11 | `/login` | Sign In | Founding launch | Public | Review needed | Регистрация, участие и обращения |
| T01 | `/transparency` | Transparency Center | Founding launch | Public | Design | Служебные и правовые страницы |
| T02 | `/transparency/governance` | Governance | Founding launch | Public | Review needed | Служебные и правовые страницы |
| T03 | `/transparency/relationships` | Program Relationships | Founding launch | Public | Review needed | Служебные и правовые страницы |
| T04 | `/transparency/methodology` | Impact Methodology | Founding launch | Public | Review needed | Служебные и правовые страницы |
| T05 | `/transparency/privacy` | Privacy & Consent | Founding launch | Public | Review needed | Служебные и правовые страницы |
| T06 | `/transparency/terms` | Terms & Conditions | Founding launch | Public | Review needed | Служебные и правовые страницы |
| T07 | `/transparency/accessibility` | Accessibility | Founding launch | Public | Review needed | Служебные и правовые страницы |
| T08 | `/contact` | Contact & Support | Founding launch | Public | Review needed | Служебные и правовые страницы |
| X01 | `/admin` | GHI Administration | Founding launch | Staff only | Design | Административная часть |
| X02 | `/admin/supporters` | Supporter Management | Founding launch | Staff only | Review needed | Административная часть |
| X03 | `/admin/partners` | Partner & Ambassador Approvals | Founding launch | Staff only | Review needed | Административная часть |
| X04 | `/admin/communities` | Community & Initiative Management | Expansion 3 | Staff only | Review needed | Административная часть |
| X05 | `/admin/benefactors` | Benefactor Coordination | Expansion 5 | Staff only | Review needed | Административная часть |
| X06 | `/admin/impact` | Impact Verification | Founding launch | Staff only | Review needed | Административная часть |
| X07 | `/admin/content` | Content & Campaign Management | Founding launch | Staff only | Review needed | Административная часть |
| X08 | `/admin/gia` | Gia Knowledge Management | Founding launch | Staff only | Review needed | Административная часть |
| X09 | `/admin/analytics` | Analytics & Reporting | Founding launch | Staff only | Review needed | Административная часть |
| X10 | `/admin/security` | Security & Permissions | Founding launch | Staff only | Review needed | Административная часть |
| E01 | `/unavailable` | Unavailable / Not Found | Founding launch | Public | Review needed | Служебные и правовые страницы |

## 3. Состав Founding Launch и этапов расширения

**Founding launch (57 маршрутов, phase 2) — по клиентскому CSV:**

- Публичные информационные страницы: H01, M01, M02, M03, M04, M05, S01, S02, S03, S06, N01, N04, N06
- Страницы общественного движения: P01, P03, P06, I01, B01, B02, B03, C02
- Индивидуальные профили (динамические страницы по slug/region): P02
- Регистрация, участие и обращения: J01, J02, J03, J04, J06, J07, J08, J09, B07, A11
- Финансовые и образовательные инструменты: S04, S05, B04, C06, G01
- Личный кабинет (My GHI): A02, A03, A10
- Административная часть: X01, X02, X03, X06, X07, X08, X09, X10
- Служебные и правовые страницы: T01, T02, T03, T04, T05, T06, T07, T08, E01

**Expansion 3 (23):** P04, P05, P07, I04, I05, J05, B05, B06, C01, C03, C04, C05, N02, N03, N05, N07, A01, A04, A06, A07, A08, A09, X04

**Expansion 4 (3):** I02, I06, A05

**Expansion 5 (3):** I03, I07, X05

**Замечание о расхождении.** BUILD_SPEC §6 перечисляет первоочередные страницы Founding так: «H01/M01/S01/S02/S04/S05/P01/P02/J02/J03/J04, partner/housing inquiries, B01/B04/B07, I01, G01, T routes, account and staff moderation». В CSV Founding — 57 маршрутов; в явном списке BUILD_SPEC нет M02–M05, S03, S06, P03, P06, J01, J07, J09, B02, B03, C02, C06, N01, N04, N06, A02, A03, E01 (часть может подразумеваться как «account», «T routes»). Это зафиксировано как CC-10. Для планирования используем CSV (он конкретнее), решение за заказчиком.

**Критические страницы первого круга (по START_HERE):** H01 и P01 в populated и founding состояниях, desktop и mobile; затем P02, J02, S01/S02, B01, G01; остальные — после.

## 4. Глобальная навигация (из PDF §04)

Header: logo, **Global Dream Wall** (первый именованный пункт, ведёт на `/people`), Our Mission, Our Solution, Our Impact, Get Involved, My GHI, кнопка Join the Movement. Мобильное меню доступно с клавиатуры, Wall — первым. Кнопки Back нет. Footer — полный набор утверждённых маршрутов и ссылок доверия (H01-14).

Не имеют собственного пункта в header (значит, достижимы через разделы, footer и CTA — структура выпадающих меню клиентом не описана): Partners, Benefactors, Campaigns, Media, Transparency, Gia, Contact. Требуется решение по структуре подменю и footer (вопрос Q-07 в PROJECT_STATUS.md).

## 5. Зависимости фаз по CTA (расхождение)

Основные CTA ведут на маршруты более поздней фазы (реальное расхождение: I01, C06, N01, N04, A03, A10, A11) либо из публичной зоны в зону signed-in (J04, C03, C05, T05 — ожидаемо для потока, но требуют обработки неавторизованного состояния):

| Источник (phase) | CTA | Цель (phase, access) |
|---|---|---|
| I01 (ph 2, Public) | Explore the Global Dream Map → `/impact/map` | I02 (ph 4, Public) |
| J04 (ph 2, Public) | Personalize My Profile → `/my-ghi/profile` | A02 (ph 2, Signed-in supporter) |
| C03 (ph 3, Public) | Share Your Story → `/my-ghi/profile` | A02 (ph 2, Signed-in supporter) |
| C05 (ph 3, Public) | Receive Event Updates → `/my-ghi/updates` | A08 (ph 3, Signed-in supporter) |
| C06 (ph 2, Public) | Invite Someone → `/my-ghi/invitations` | A04 (ph 3, Signed-in supporter) |
| N01 (ph 2, Public) | Explore Voices → `/media/voices` | N02 (ph 3, Public) |
| N04 (ph 2, Public) | Follow GHI Updates → `/my-ghi/updates` | A08 (ph 3, Signed-in supporter) |
| A03 (ph 2, Signed-in supporter) | Invite Others → `/my-ghi/invitations` | A04 (ph 3, Signed-in supporter) |
| A10 (ph 2, Signed-in supporter) | Return to My GHI → `/my-ghi` | A01 (ph 3, Signed-in supporter) |
| A11 (ph 2, Public) | Continue → `/my-ghi` | A01 (ph 3, Signed-in supporter) |
| T05 (ph 2, Public) | Manage Privacy → `/my-ghi/privacy` | A10 (ph 2, Signed-in supporter) |

Решение вынесено в CONTENT_CONFLICTS.md (CC-07, CC-08).

## 6. Карта по маршрутам

Поля каждого блока: оригинальный ID; английское название; пояснение; URL; раздел; модули; прототип; наличие утверждённого текста; функциональность; связи; серверная зависимость; этап; согласования.

### 1. Публичные информационные страницы

#### H01 — Homepage

- **ID / URL:** H01 · `/`
- **English title / headline:** Homepage / «Making Homes Affordable»
- **Назначение (RU):** Главная. Миссия «Making Homes Affordable» и Global Dream Wall вместе в первом экране, дальше 12 модулей истории движения.
- **Раздел:** Публичные информационные страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** H01-01 Explicit Global Dream Wall primary navigation; H01-02 Compact mission masthead; H01-04 Global Dream Wall lead experience; H01-03 First Million follows Wall; H01-05 H01.05 housing challenge; H01-06 H01.06 three economic mechanisms; H01-07 H01.07 live affordability comparison; H01-08 H01.08 intended communities; H01-09 H01.09 renewable benefactor network; H01-10 H01.10 global community; H01-11 H01.11 stories and progress; H01-12 H01.12 Gia; H01-13 H01.13 pledge; H01-14 H01.14 complete footer
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-H01) + founding-вариант
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Explicit Global Dream Wall primary navigation; Compact mission masthead; Global Dream Wall lead experience; First Million follows Wall; H01.05 housing challenge; H01.06 three economic mechanisms; H01.07 live affordability comparison; H01.08 intended communities; H01.09 renewable benefactor network; H01.10 global community; H01.11 stories and progress; H01.12 Gia; H01.13 pledge; H01.14 complete footer. Для H01-05…H01-14 даны только названия модулей (в PDF: «Smarter Homes / The Power of Many / Creating More Value» для H01-06) — текстов нет.
- **Функциональность:** Wall-first opening; First Million после Wall; живое сравнение доступности (H01-07) и мини-симулятор benefactor (H01-09); карта/регион; истории и прогресс; Gia; pledge; полный footer. Состояния: populated / founding / loading / error.
- **Связи:** главный CTA «Join the Movement» → `/join` (J02); входящие CTA из: E01, J09
- **Серверные сервисы:** Публичная проекция Wall и CMS — backend (в прототипе мок-данные с пометкой). Сравнение — frontend. Gia — внешняя интеграция.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E03–E05
- **Согласования:** визуальное утверждение: пересмотренные Wall-first референсы (populated + founding), prominence gate; утверждение недостающего публичного текста модулей; верифицированные данные и источники; утверждение финансовой/securities-политики
- **Gia opening (дословно):** Would you like to meet the people behind the Global Dream Wall, add your voice, explore housing, or help someone else?
- **Ключевое ограничение контракта (guard):** One dominant mission headline and primary join CTA; no fictional supporters, outcomes, claims of universal access, or hidden content. All 14 modules required even when empty.

#### M01 — Our Mission

- **ID / URL:** M01 · `/mission`
- **English title / headline:** Our Mission / «Making Homes Affordable»
- **Назначение (RU):** Страница миссии: кто такая GHI и зачем она существует.
- **Раздел:** Публичные информационные страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** M01-01 Hero; M01-02 founding belief; M01-03 challenge; M01-04 approach; M01-05 people; M01-06 invitation
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-M01)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Hero; founding belief; challenge; approach; people; invitation.
- **Функциональность:** Редакционное повествование (6 модулей), CTA на /solution.
- **Связи:** главный CTA «Discover Our Solution» → `/solution` (S01); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Статический контент/CMS.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E08
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; утверждение недостающего публичного текста модулей; клиренс названий/торговых знаков
- **Gia opening (дословно):** What does a better place to live mean to you?
- **Ключевое ограничение контракта (guard):** GHI is Glonari Properties outreach; avoid charity claims.

#### M02 — Our Story

- **ID / URL:** M02 · `/mission/story`
- **English title / headline:** Our Story / «The idea that opportunity can begin earlier.»
- **Назначение (RU):** История идеи: философия, история основателей, хронология.
- **Раздел:** Публичные информационные страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** M02-01 Founding philosophy; M02-02 founder story approved by team; M02-03 timeline; M02-04 next step
- **Прототип:** Нет — нужен route-specific дизайн (D-M02)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Founding philosophy; founder story approved by team; timeline; next step.
- **Функциональность:** Редакционная страница; хронология; ссылка на философию.
- **Связи:** главный CTA «Read Our Philosophy» → `/mission/vision` (M04); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Статический контент/CMS.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E08
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; верифицированные данные и источники
- **Gia opening (дословно):** Would you like to know why GHI was created?
- **Ключевое ограничение контракта (guard):** No unverified achievements or personal biography.

#### M03 — The Housing Challenge

- **ID / URL:** M03 · `/mission/challenge`
- **English title / headline:** The Housing Challenge / «Housing should not put the rest of life out of reach.»
- **Назначение (RU):** Жилищная проблема: контекст, статистика с источниками, истории домохозяйств.
- **Раздел:** Публичные информационные страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** M03-01 Human context; M03-02 sourced local statistics; M03-03 household stories; M03-04 solution links
- **Прототип:** Нет — нужен route-specific дизайн (D-M03)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Human context; sourced local statistics; household stories; solution links.
- **Функциональность:** Данные «число → человек»; каждая цифра с географией, периодом, знаменателем и источником.
- **Связи:** главный CTA «See Our Approach» → `/solution` (S01); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS; данные — только утверждённые и датированные.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E08
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; верифицированные данные и источники; согласия, права на фото/цитаты
- **Gia opening (дословно):** Which housing challenge matters most in your community?
- **Ключевое ограничение контракта (guard):** Statistics require geography, period, denominator and approved sources.

#### M04 — Our Vision & Philosophy

- **ID / URL:** M04 · `/mission/vision`
- **English title / headline:** Our Vision & Philosophy / «Building the Global Dream. Together.»
- **Назначение (RU):** Видение и философия: ценности, принципы участия, pledge.
- **Раздел:** Публичные информационные страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** M04-01 Founding belief; M04-02 values; M04-03 participation principles; M04-04 pledge
- **Прототип:** Нет — нужен route-specific дизайн (D-M04)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Founding belief; values; participation principles; pledge.
- **Функциональность:** Редакционная страница, CTA /join.
- **Связи:** главный CTA «Stand With Us» → `/join` (J02); входящие CTA из: M02
- **Серверные сервисы:** Статический контент/CMS.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E08
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей
- **Gia opening (дословно):** What part of our vision resonates with you?
- **Ключевое ограничение контракта (guard):** Nonpartisan and inclusive; no financial commitment to join.

#### M05 — Leadership & Advisors

- **ID / URL:** M05 · `/mission/leadership`
- **English title / headline:** Leadership & Advisors / «Meet the people helping move the mission forward.»
- **Назначение (RU):** Руководство и советники GHI.
- **Раздел:** Публичные информационные страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** M05-01 Verified leadership roster; M05-02 roles; M05-03 approved biographies; M05-04 contact
- **Прототип:** Нет — нужен route-specific дизайн (D-M05)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Verified leadership roster; roles; approved biographies; contact.
- **Функциональность:** Верифицированный состав, роли, одобренные биографии, контакт.
- **Связи:** главный CTA «Meet Our Supporters» → `/people` (P01); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS; письменное согласие и проверка ролей.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E08
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; согласия, права на фото/цитаты; юридическая проверка
- **Gia opening (дословно):** Would you like to connect with the GHI team?
- **Ключевое ограничение контракта (guard):** Written consent and role verification; no inferred endorsements.

#### S01 — Our Solution

- **ID / URL:** S01 · `/solution`
- **English title / headline:** Our Solution / «Changing the economics of housing.»
- **Назначение (RU):** Решение: как Glonari Homes™ меняет экономику жилья.
- **Раздел:** Публичные информационные страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** S01-01 Three pillars; S01-02 housing vs equity; S01-03 interactive calculator; S01-04 limitations; S01-05 FAQ
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-S01)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Three pillars; housing vs equity; interactive calculator; limitations; FAQ.
- **Функциональность:** Три опоры, жильё vs equity, встроенный калькулятор, ограничения, FAQ.
- **Связи:** главный CTA «Compare Housing Costs» → `/solution/affordability` (S04); входящие CTA из: G01, M01, M03
- **Серверные сервисы:** Контент — CMS; встроенный калькулятор — frontend.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E09
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; утверждение недостающего публичного текста модулей; утверждение финансовой/securities-политики; юридическая проверка
- **Gia opening (дословно):** Tell me the value of the Home you are exploring.
- **Ключевое ограничение контракта (guard):** Use latest GHI reference; separate occupancy and GPA equity.

#### S02 — Glonari Homes

- **ID / URL:** S02 · `/solution/homes`
- **English title / headline:** Glonari Homes / «The Home You Want. More Affordably.»
- **Назначение (RU):** Glonari Homes™: подписка на Home, 7% fee, +5%, GPA, Digital Banker/Global Reserve, 90 дней.
- **Раздел:** Публичные информационные страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** S02-01 Current or next Home; S02-02 subscription and included housing essentials; S02-03 7% annual fee illustration; S02-04 5% anniversary increase; S02-05 participation and opt-out quote; S02-06 GPA and Global Reserve in Digital Banker; S02-07 Home agreement and 90-day notice; S02-08 availability; S02-09 Gia
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-S02)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Current or next Home; subscription and included housing essentials; 7% annual fee illustration; 5% anniversary increase; participation and opt-out quote; GPA and Global Reserve in Digital Banker; Home agreement and 90-day notice; availability; Gia.
- **Функциональность:** 9 модулей: Home, fee-иллюстрация, участие и opt-out, GPA, соглашение, доступность, Gia.
- **Связи:** главный CTA «Explore Qualification» → `/solution/qualification` (S05); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS; расчётные иллюстрации — frontend; доступность — данные программы.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E09
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; утверждение недостающего публичного текста модулей; утверждение финансовой/securities-политики; юридическая проверка
- **Gia opening (дословно):** Are you looking for a Home or learning about the program?
- **Ключевое ограничение контракта (guard):** No purchase-price discount promise; no prepaid housing; no universal access; accredited investor restrictions; purchase option and notice per agreement.

#### S03 — Meet Gia

- **ID / URL:** S03 · `/solution/gia`
- **English title / headline:** Meet Gia / «Meet your Global Dream Guide.»
- **Назначение (RU):** Знакомство с Gia: возможности, разрешения, переход к человеку.
- **Раздел:** Публичные информационные страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** S03-01 Approved portrait; S03-02 text/audio/video entry; S03-03 capabilities; S03-04 permissions; S03-05 human contact
- **Прототип:** Нет — нужен route-specific дизайн (D-S03)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Approved portrait; text/audio/video entry; capabilities; permissions; human contact.
- **Функциональность:** Портрет, вход text/audio/video, capabilities, permissions, human contact.
- **Связи:** главный CTA «Talk to Gia» → `/gia` (G01); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS; живые audio/video — только по доступности сервиса.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E15
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Hello, I am Gia. What would you like to explore?
- **Ключевое ограничение контракта (guard):** Voice/video subject to availability; no implied human or financial authority.

#### S06 — Housing FAQs

- **ID / URL:** S06 · `/solution/faq`
- **English title / headline:** Housing FAQs / «Clear answers. Better decisions.»
- **Назначение (RU):** FAQ по жилью.
- **Раздел:** Публичные информационные страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** S06-01 FAQ accordion; S06-02 links; S06-03 Gia; S06-04 housing inquiry
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-S06)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: FAQ accordion; links; Gia; housing inquiry.
- **Функциональность:** Аккордеон, ссылки, Gia, запрос по жилью.
- **Связи:** главный CTA «Ask About Housing» → `/get-involved/housing` (J08); входящие CTA из: T03
- **Серверные сервисы:** CMS; ответы только утверждённые.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E09
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; утверждение недостающего публичного текста модулей; юридическая проверка
- **Gia opening (дословно):** What question is on your mind?
- **Ключевое ограничение контракта (guard):** Approved answers only; no individualized advice or guarantees.

#### N01 — Media Center

- **ID / URL:** N01 · `/media`
- **English title / headline:** Media Center / «The stories behind the Global Dream.»
- **Назначение (RU):** Media Center.
- **Раздел:** Публичные информационные страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** N01-01 Featured story; N01-02 categories; N01-03 approved articles/videos; N01-04 press contact
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-N01)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Featured story; categories; approved articles/videos; press contact.
- **Функциональность:** Featured story, категории, статьи/видео, press contact.
- **Связи:** главный CTA «Explore Voices» → `/media/voices` (N02); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E12
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; утверждение недостающего публичного текста модулей; согласия, права на фото/цитаты
- **Gia opening (дословно):** What kind of story are you interested in?
- **Ключевое ограничение контракта (guard):** No fictional quotes or unlicensed media.

#### N02 — Voices of the Global Dream

- **ID / URL:** N02 · `/media/voices`
- **English title / headline:** Voices of the Global Dream / «Different voices. A common purpose.»
- **Назначение (RU):** Voices of the Global Dream.
- **Раздел:** Публичные информационные страницы
- **Release / phase / access:** Expansion 3 / 3 / Public
- **Обязательные модули (порядок как в контракте):** N02-01 Interviews; N02-02 transcripts; N02-03 approved quotes; N02-04 supporters; N02-05 share
- **Прототип:** Нет — нужен route-specific дизайн (D-N02)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Interviews; transcripts; approved quotes; supporters; share.
- **Функциональность:** Интервью, транскрипты, цитаты, участники, share.
- **Связи:** главный CTA «Meet Our People» → `/people` (P01); входящие CTA из: N01, N05
- **Серверные сервисы:** CMS + согласия.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E20
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; согласия, права на фото/цитаты
- **Gia opening (дословно):** Would you like to find voices from your community?
- **Ключевое ограничение контракта (guard):** Approved speakers only; captions and consent.

#### N03 — Conversations with Gia

- **ID / URL:** N03 · `/media/gia-conversations`
- **English title / headline:** Conversations with Gia / «Explore the questions that matter.»
- **Назначение (RU):** Conversations with Gia.
- **Раздел:** Публичные информационные страницы
- **Release / phase / access:** Expansion 3 / 3 / Public
- **Обязательные модули (порядок как в контракте):** N03-01 Video/text topics; N03-02 transcripts; N03-03 approved knowledge; N03-04 Gia entry
- **Прототип:** Нет — нужен route-specific дизайн (D-N03)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Video/text topics; transcripts; approved knowledge; Gia entry.
- **Функциональность:** Темы, транскрипты, одобренные знания, вход в Gia; раскрытие, что это AI.
- **Связи:** главный CTA «Talk to Gia» → `/gia` (G01); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E20
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Which topic would you like to discuss?
- **Ключевое ограничение контракта (guard):** Disclose AI; no personalized financial advice.

#### N04 — News & Announcements

- **ID / URL:** N04 · `/media/news`
- **English title / headline:** News & Announcements / «Follow the movement as it develops.»
- **Назначение (RU):** News & Announcements.
- **Раздел:** Публичные информационные страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** N04-01 Chronological list; N04-02 date; N04-03 sources; N04-04 corrections; N04-05 subscriptions
- **Прототип:** Нет — нужен route-specific дизайн (D-N04)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Chronological list; date; sources; corrections; subscriptions.
- **Функциональность:** Хронологический список, даты, источники, исправления, подписка.
- **Связи:** главный CTA «Follow GHI Updates» → `/my-ghi/updates` (A08); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS; подписка — backend.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E12
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; верифицированные данные и источники
- **Gia opening (дословно):** Would you like a summary of the latest approved updates?
- **Ключевое ограничение контракта (guard):** No announcements before signoff.

#### N05 — Interviews & Videos

- **ID / URL:** N05 · `/media/interviews`
- **English title / headline:** Interviews & Videos / «Meet the people behind the purpose.»
- **Назначение (RU):** Interviews & Videos.
- **Раздел:** Публичные информационные страницы
- **Release / phase / access:** Expansion 3 / 3 / Public
- **Обязательные модули (порядок как в контракте):** N05-01 Video thumbnails; N05-02 captions; N05-03 transcripts; N05-04 filters; N05-05 share
- **Прототип:** Нет — нужен route-specific дизайн (D-N05)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Video thumbnails; captions; transcripts; filters; share.
- **Функциональность:** Превью видео, субтитры, транскрипты, фильтры, share.
- **Связи:** главный CTA «Discover More Stories» → `/media/voices` (N02); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS + медиа-хостинг.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E20
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; согласия, права на фото/цитаты
- **Gia opening (дословно):** What topic or speaker interests you?
- **Ключевое ограничение контракта (guard):** Use consented media and no autoplay audio.

#### N06 — Press & Brand Resources

- **ID / URL:** N06 · `/media/press`
- **English title / headline:** Press & Brand Resources / «Resources for telling the Global Dream story.»
- **Назначение (RU):** Press & Brand Resources.
- **Раздел:** Публичные информационные страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** N06-01 Fact sheet; N06-02 media kit; N06-03 logo use terms; N06-04 press contact
- **Прототип:** Нет — нужен route-specific дизайн (D-N06)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Fact sheet; media kit; logo use terms; press contact.
- **Функциональность:** Fact sheet, media kit, правила логотипа, press contact.
- **Связи:** главный CTA «Contact the Media Team» → `/contact` (T08); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS + версионируемые файлы.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E12
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; юридическая проверка; клиренс названий/торговых знаков
- **Gia opening (дословно):** Would you like help finding approved information?
- **Ключевое ограничение контракта (guard):** Assets versioned and revocable; no implied endorsement.

### 2. Страницы общественного движения

#### P01 — Global Dream Wall

- **ID / URL:** P01 · `/people`
- **English title / headline:** Global Dream Wall / «Global Dream Wall™»
- **Назначение (RU):** Global Dream Wall: центральная страница движения — мозаика портретов, поиск, фильтры, пагинация.
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** P01-01 Featured approved voices; P01-02 filters; P01-03 portrait mosaic; P01-04 results; P01-05 add your voice
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-P01) + founding-вариант
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Featured approved voices; filters; portrait mosaic; results; add your voice. ⚠ Intro в PAGE_CONTENT и в route_contracts различается — см. CONTENT_CONFLICTS CC-05.
- **Функциональность:** Мозаика, featured voices, поиск, фильтры страна/роль/организация, результаты, пагинация, founding-приглашение, loading/error/no-match, ссылки на /supporters/{slug}.
- **Связи:** главный CTA «Add Your Voice» → `/join` (J02); входящие CTA из: M05, N02
- **Серверные сервисы:** Backend обязателен: публичная проекция согласованных профилей, поиск, пагинация.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E03–E04
- **Согласования:** визуальное утверждение: пересмотренные Wall-first референсы (populated + founding), prominence gate; утверждение недостающего публичного текста модулей; согласия, права на фото/цитаты; верифицированные данные и источники
- **Gia opening (дословно):** Would you like to find supporters or add your own voice?
- **Ключевое ограничение контракта (guard):** Only approved public profiles; no financial ranking. Explicit Global Dream Wall heading, editorial portrait mosaic and Add Your Voice in opening composition; approved profiles link to /supporters/{slug}; prominent founding invitation when empty; search, country/role/organization filters, results, pagination, no-match/error/loading and direct join/profile navigation. No fictional endorsements or ranking by wealth.

#### P03 — Founding Supporters

- **ID / URL:** P03 · `/people/founding`
- **English title / headline:** Founding Supporters / «The people who helped begin the movement.»
- **Назначение (RU):** Founding Supporters: кто начал движение.
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** P03-01 Campaign explanation; P03-02 approved roster; P03-03 date rules; P03-04 profile links
- **Прототип:** Нет — нужен route-specific дизайн (D-P03)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Campaign explanation; approved roster; date rules; profile links.
- **Функциональность:** Объяснение кампании, утверждённый список, правила дат, ссылки на профили.
- **Связи:** главный CTA «Join the Movement» → `/join` (J02); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Backend: статус founding и даты; список — проекция.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E12
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; верифицированные данные и источники
- **Gia opening (дословно):** Would you like to learn about founding recognition?
- **Ключевое ограничение контракта (guard):** Do not imply founding status after cutoff; no paid designation.

#### P04 — Founders Circle

- **ID / URL:** P04 · `/people/founders-circle`
- **English title / headline:** Founders Circle / «Leadership in service of a shared dream.»
- **Назначение (RU):** Founders Circle: признание активного вклада.
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Expansion 3 / 3 / Public
- **Обязательные модули (порядок как в контракте):** P04-01 Criteria; P04-02 approved members; P04-03 stories; P04-04 briefing
- **Прототип:** Нет — нужен route-specific дизайн (D-P04)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Criteria; approved members; stories; briefing.
- **Функциональность:** Критерии, утверждённые участники, истории, briefing.
- **Связи:** главный CTA «Express Interest» → `/get-involved/partner` (J06); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS + одобрения; без прав инвестирования/управления.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E20
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; согласия, права на фото/цитаты; клиренс названий/торговых знаков
- **Gia opening (дословно):** Would you like to discuss how you can help establish GHI?
- **Ключевое ограничение контракта (guard):** Approval-based; no investment, governance or housing priority rights.

#### P05 — Ambassadors & Community Champions

- **ID / URL:** P05 · `/people/ambassadors`
- **English title / headline:** Ambassadors & Community Champions / «Bring the Global Dream to more people.»
- **Назначение (RU):** Амбассадоры и Community Champions.
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Expansion 3 / 3 / Public
- **Обязательные модули (порядок как в контракте):** P05-01 Role definitions; P05-02 approved directory; P05-03 profiles; P05-04 application
- **Прототип:** Нет — нужен route-specific дизайн (D-P05)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Role definitions; approved directory; profiles; application.
- **Функциональность:** Определения ролей, каталог, профили, заявка.
- **Связи:** главный CTA «Become an Ambassador» → `/get-involved/ambassador` (J05); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS + backend заявок.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E20
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; согласия, права на фото/цитаты; клиренс названий/торговых знаков
- **Gia opening (дословно):** What community or professional network would you like to reach?
- **Ключевое ограничение контракта (guard):** No implied official representation before approval.

#### P06 — Corporate & Community Partners

- **ID / URL:** P06 · `/partners`
- **English title / headline:** Corporate & Community Partners / «Your mission. Our shared opportunity.»
- **Назначение (RU):** Корпоративные и общественные партнёры.
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** P06-01 Partner types; P06-02 confirmed directory; P06-03 Global Dream Network; P06-04 inquiry
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-P06)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Partner types; confirmed directory; Global Dream Network; inquiry.
- **Функциональность:** Типы партнёров, подтверждённый каталог, Global Dream Network, запрос.
- **Связи:** главный CTA «Partner With GHI» → `/get-involved/partner` (J06); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS + backend запросов.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E13
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; утверждение недостающего публичного текста модулей; согласия, права на фото/цитаты; юридическая проверка
- **Gia opening (дословно):** Tell me about your organization and the people it serves.
- **Ключевое ограничение контракта (guard):** Publish approved logos/relationships only; no implied donation.

#### I01 — Impact Center

- **ID / URL:** I01 · `/impact`
- **English title / headline:** Impact Center / «The Global Dream in Action.»
- **Назначение (RU):** Impact Center: проверенные метрики движения и жилья — раздельно.
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** I01-01 As-of dates; I01-02 verified movement metrics; I01-03 housing metrics; I01-04 stories; I01-05 methodology; I01-06 reports
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-I01)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: As-of dates; verified movement metrics; housing metrics; stories; methodology; reports.
- **Функциональность:** As-of даты, метрики, методология, истории, отчёты; «not yet reported» если данных нет.
- **Связи:** главный CTA «Explore the Global Dream Map» → `/impact/map` (I02); входящие CTA из: I03, T04
- **Серверные сервисы:** Backend: ImpactMetric с источниками и ревью.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E12
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; утверждение недостающего публичного текста модулей; верифицированные данные и источники
- **Gia opening (дословно):** Would you like to see movement progress or documented housing outcomes?
- **Ключевое ограничение контракта (guard):** No fabricated counters; show not yet reported if absent.

#### I02 — Global Dream Map

- **ID / URL:** I02 · `/impact/map`
- **English title / headline:** Global Dream Map / «One World. A Shared Dream.»
- **Назначение (RU):** Global Dream Map: агрегированная карта.
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Expansion 4 / 4 / Public
- **Обязательные модули (порядок как в контракте):** I02-01 Map/list toggle; I02-02 country/region; I02-03 separate supporter/partner/initiative/impact layers; I02-04 legend; I02-05 statuses
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-I02)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Map/list toggle; country/region; separate supporter/partner/initiative/impact layers; legend; statuses.
- **Функциональность:** Карта/список, страна/регион, слои, легенда, статусы; small-cell suppression.
- **Связи:** главный CTA «Bring GHI to Your Community» → `/get-involved/community` (J07); входящие CTA из: A05, I01
- **Серверные сервисы:** Backend: агрегаты; карта-провайдер.
- **Этап реализации:** Expansion 4 (phase 4); в предлагаемом плане — E20
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; верифицированные данные и источники; юридическая проверка
- **Gia opening (дословно):** Which country or community would you like to explore?
- **Ключевое ограничение контракта (guard):** Aggregate only; no addresses; suppress small cells; no map of fictitious reach.

#### I03 — Household Success Stories

- **ID / URL:** I03 · `/impact/stories`
- **English title / headline:** Household Success Stories / «Every home has a story.»
- **Назначение (RU):** Истории домохозяйств.
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Expansion 5 / 5 / Public
- **Обязательные модули (порядок как в контракте):** I03-01 Verified stories; I03-02 consent and evidence; I03-03 categories; I03-04 inquiry
- **Прототип:** Нет — нужен route-specific дизайн (D-I03)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Verified stories; consent and evidence; categories; inquiry.
- **Функциональность:** Проверенные истории, согласие и доказательства, категории, inquiry.
- **Связи:** главный CTA «Explore Our Impact» → `/impact` (I01); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS + согласия.
- **Этап реализации:** Expansion 5 (phase 5); в предлагаемом плане — E20
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; согласия, права на фото/цитаты; верифицированные данные и источники
- **Gia opening (дословно):** Would you like to learn about the kind of outcomes GHI aims to create?
- **Ключевое ограничение контракта (guard):** No assistance conditional on publicity; illustrative stories clearly labeled.

#### I04 — Community Initiatives

- **ID / URL:** I04 · `/impact/initiatives`
- **English title / headline:** Community Initiatives / «Local action. A shared global purpose.»
- **Назначение (RU):** Каталог инициатив сообществ.
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Expansion 3 / 3 / Public
- **Обязательные модули (порядок как в контракте):** I04-01 Search; I04-02 region/status filters; I04-03 named initiatives; I04-04 milestones
- **Прототип:** Нет — нужен route-specific дизайн (D-I04)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Search; region/status filters; named initiatives; milestones.
- **Функциональность:** Поиск, фильтры регион/статус, инициативы, вехи.
- **Связи:** главный CTA «Propose an Initiative» → `/get-involved/community` (J07); входящие CTA из: A06
- **Серверные сервисы:** Backend: Initiative.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E20
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; верифицированные данные и источники
- **Gia opening (дословно):** What local need would you like to address?
- **Ключевое ограничение контракта (guard):** Proposed vs active vs completed distinct; no self-published financial offers.

#### I07 — Progress & Impact Reports

- **ID / URL:** I07 · `/impact/reports`
- **English title / headline:** Progress & Impact Reports / «See what has been accomplished.»
- **Назначение (RU):** Отчёты о прогрессе и влиянии.
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Expansion 5 / 5 / Public
- **Обязательные модули (порядок как в контракте):** I07-01 Report index; I07-02 date/scope; I07-03 accessible PDF; I07-04 methodology; I07-05 corrections
- **Прототип:** Нет — нужен route-specific дизайн (D-I07)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Report index; date/scope; accessible PDF; methodology; corrections.
- **Функциональность:** Индекс отчётов, даты и scope, доступный PDF, методология, исправления.
- **Связи:** главный CTA «Read Our Methodology» → `/transparency/methodology` (T04); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS + файлы.
- **Этап реализации:** Expansion 5 (phase 5); в предлагаемом плане — E20
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; верифицированные данные и источники
- **Gia opening (дословно):** What type of progress would you like to understand?
- **Ключевое ограничение контракта (guard):** Source, owner, period and definitions required.

#### B01 — Dream Benefactor Network

- **ID / URL:** B01 · `/benefactors`
- **English title / headline:** Dream Benefactor Network / «Help One. Then Help Another.»
- **Назначение (RU):** Dream Benefactor Network: «Help One. Then Help Another.»
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** B01-01 Hero; B01-02 sponsor/begin/build/release/repeat; B01-03 illustrated example; B01-04 simulator; B01-05 approved voices; B01-06 risk; B01-07 briefing
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-B01)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Hero; sponsor/begin/build/release/repeat; illustrated example; simulator; approved voices; risk; briefing.
- **Функциональность:** Hero, цикл sponsor→begin→build→release→repeat, пример, симулятор, голоса, риски, briefing.
- **Связи:** главный CTA «Explore the Sponsorship Simulator» → `/benefactors/calculator` (B04); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Контент — CMS; симулятор — frontend; реальный hold/release — только отдельный финсервис.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E10
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; утверждение недостающего публичного текста модулей; утверждение финансовой/securities-политики; юридическая проверка
- **Gia opening (дословно):** Would you like to understand how sponsorship may work?
- **Ключевое ограничение контракта (guard):** Separate from charity/investment offer; no guarantee; retain ownership subject to restrictions.

#### B02 — How Sponsorship Works

- **ID / URL:** B02 · `/benefactors/how-it-works`
- **English title / headline:** How Sponsorship Works / «Help One. Then Help Another.»
- **Назначение (RU):** Как работает спонсорство.
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** B02-01 20% gap; B02-02 share hold; B02-03 member progress; B02-04 HQV; B02-05 approved review; B02-06 reuse; B02-07 risks
- **Прототип:** Нет — нужен route-specific дизайн (D-B02)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: 20% gap; share hold; member progress; HQV; approved review; reuse; risks.
- **Функциональность:** 20% gap, hold, прогресс участника, HQV, review, reuse, риски.
- **Связи:** главный CTA «See the Renewal Model» → `/benefactors/renewal` (B03); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E10
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; утверждение финансовой/securities-политики; юридическая проверка
- **Gia opening (дословно):** What part of the sponsorship process should I explain?
- **Ключевое ограничение контракта (guard):** No double pledge; actual release requires ledger review.

#### B03 — Renewable Sponsorship Model

- **ID / URL:** B03 · `/benefactors/renewal`
- **English title / headline:** Renewable Sponsorship Model / «One Act of Belief. A Continuing Legacy.»
- **Назначение (RU):** Возобновляемая модель.
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** B03-01 Cycle; B03-02 three examples; B03-03 decline scenario; B03-04 conditions; B03-05 FAQ
- **Прототип:** Нет — нужен route-specific дизайн (D-B03)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Cycle; three examples; decline scenario; conditions; FAQ.
- **Функциональность:** Цикл, три примера, сценарий падения, условия, FAQ.
- **Связи:** главный CTA «Model a Scenario» → `/benefactors/calculator` (B04); входящие CTA из: B02
- **Серверные сервисы:** CMS; примеры из тест-векторов.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E10
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; утверждение финансовой/securities-политики; юридическая проверка
- **Gia opening (дословно):** Would you like to explore a member-progress or HQV scenario?
- **Ключевое ограничение контракта (guard):** Appreciation may not occur; price decline and loss; approved reset policy required.

#### B05 — Benefactor Profiles

- **ID / URL:** B05 · `/benefactors/people`
- **English title / headline:** Benefactor Profiles / «Meet the people creating opportunity.»
- **Назначение (RU):** Профили benefactor.
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Expansion 3 / 3 / Public
- **Обязательные модули (порядок как в контракте):** B05-01 Consented portraits; B05-02 approved designations; B05-03 stories; B05-04 initiative links
- **Прототип:** Нет — нужен route-specific дизайн (D-B05)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Consented portraits; approved designations; stories; initiative links.
- **Функциональность:** Портреты с согласием, designations, истории, ссылки на инициативы.
- **Связи:** главный CTA «Explore Becoming a Benefactor» → `/benefactors/briefing` (B07); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Backend + согласия.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E10
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; согласия, права на фото/цитаты; юридическая проверка
- **Gia opening (дословно):** Would you like to hear about the role of a Dream Benefactor?
- **Ключевое ограничение контракта (guard):** No rankings by wealth or investment; no undisclosed paid endorsements.

#### B06 — Named Benefactor Initiatives

- **ID / URL:** B06 · `/benefactors/initiatives`
- **English title / headline:** Named Benefactor Initiatives / «Create a legacy aligned with what matters to you.»
- **Назначение (RU):** Инициативы benefactor.
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Expansion 3 / 3 / Public
- **Обязательные модули (порядок как в контракте):** B06-01 Approved initiative directory; B06-02 scope/status; B06-03 reporting; B06-04 briefing
- **Прототип:** Нет — нужен route-specific дизайн (D-B06)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Approved initiative directory; scope/status; reporting; briefing.
- **Функциональность:** Каталог, scope/status, reporting, briefing.
- **Связи:** главный CTA «Discuss an Initiative» → `/benefactors/briefing` (B07); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS/Backend.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E10
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; верифицированные данные и источники; юридическая проверка
- **Gia opening (дословно):** What cause or community matters to you?
- **Ключевое ограничение контракта (guard):** No recipient bidding or public financial solicitation.

#### C01 — Global Campaigns

- **ID / URL:** C01 · `/campaigns`
- **English title / headline:** Global Campaigns / «Live Your Dream. Affordably.»
- **Назначение (RU):** Global Campaigns: хаб кампаний.
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Expansion 3 / 3 / Public
- **Обязательные модули (порядок как в контракте):** C01-01 First Million; C01-02 MyGlobalDream; C01-03 Challenge; C01-04 Day; C01-05 growth calculator
- **Прототип:** Нет — нужен route-specific дизайн (D-C01)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: First Million; MyGlobalDream; Challenge; Day; growth calculator.
- **Функциональность:** First Million, #MyGlobalDream, Challenge, Day, growth calculator.
- **Связи:** главный CTA «Explore The First Million» → `/campaigns/first-million` (C02); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E12
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; клиренс названий/торговых знаков
- **Gia opening (дословно):** Which campaign would you like to participate in?
- **Ключевое ограничение контракта (guard):** Names subject to clearance; campaign goals not results.

#### C02 — The First Million

- **ID / URL:** C02 · `/campaigns/first-million`
- **English title / headline:** The First Million / «Be One of the First Million.»
- **Назначение (RU):** The First Million: цель 1 000 000.
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** C02-01 Goal; C02-02 verified count if approved; C02-03 rules; C02-04 share; C02-05 pledge
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-C02)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Goal; verified count if approved; rules; share; pledge.
- **Функциональность:** Цель, проверенный счётчик (если утверждён), правила, share, pledge.
- **Связи:** главный CTA «Join the Movement» → `/join` (J02); входящие CTA из: C01
- **Серверные сервисы:** Backend: дедуплицированный проверенный счёт.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E12
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; утверждение недостающего публичного текста модулей; верифицированные данные и источники; клиренс названий/торговых знаков
- **Gia opening (дословно):** Would you like to become a supporter or invite someone?
- **Ключевое ограничение контракта (guard):** Deduplicated verified join order; goal not current count. Provide prominent return or discovery link to /people; private supporters are never auto-listed.

#### C03 — #MyGlobalDream

- **ID / URL:** C03 · `/campaigns/my-global-dream`
- **English title / headline:** #MyGlobalDream / «What does home mean to you?»
- **Назначение (RU):** #MyGlobalDream: «What does home mean to you?»
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Expansion 3 / 3 / Public
- **Обязательные модули (порядок как в контракте):** C03-01 Story prompts; C03-02 approved videos; C03-03 draft submission; C03-04 consent; C03-05 social kit
- **Прототип:** Нет — нужен route-specific дизайн (D-C03)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Story prompts; approved videos; draft submission; consent; social kit.
- **Функциональность:** Подсказки историй, одобренные видео, черновик, согласие, social kit.
- **Связи:** главный CTA «Share Your Story» → `/my-ghi/profile` (A02); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Backend: submission, модерация.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E12
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; согласия, права на фото/цитаты; юридическая проверка; клиренс названий/торговых знаков
- **Gia opening (дословно):** Tell me what home means to you; I can draft a statement for review.
- **Ключевое ограничение контракта (guard):** No story automatically published; image/quote consent.

#### C04 — Global Dream Challenge

- **ID / URL:** C04 · `/campaigns/challenge`
- **English title / headline:** Global Dream Challenge / «One person. One action. A world of possibilities.»
- **Назначение (RU):** Global Dream Challenge.
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Expansion 3 / 3 / Public
- **Обязательные модули (порядок как в контракте):** C04-01 Action menu; C04-02 confirmed participation; C04-03 campaign milestones; C04-04 share
- **Прототип:** Нет — нужен route-specific дизайн (D-C04)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Action menu; confirmed participation; campaign milestones; share.
- **Функциональность:** Меню действий, подтверждённое участие, вехи, share.
- **Связи:** главный CTA «Choose Your Action» → `/get-involved` (J01); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Backend: подтверждённые действия.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E12
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; верифицированные данные и источники; клиренс названий/торговых знаков
- **Gia opening (дословно):** Which action fits your interests and time?
- **Ключевое ограничение контракта (guard):** Count verified actions, not self-reported impact unless labeled.

#### C05 — Global Dream Day

- **ID / URL:** C05 · `/campaigns/day`
- **English title / headline:** Global Dream Day / «A day to celebrate what we can build together.»
- **Назначение (RU):** Global Dream Day.
- **Раздел:** Страницы общественного движения
- **Release / phase / access:** Expansion 3 / 3 / Public
- **Обязательные модули (порядок как в контракте):** C05-01 Event status; C05-02 approved agenda/speakers; C05-03 access; C05-04 registration; C05-05 replay
- **Прототип:** Нет — нужен route-specific дизайн (D-C05)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Event status; approved agenda/speakers; access; registration; replay.
- **Функциональность:** Статус события, повестка, доступ, регистрация, replay (только подтверждённое).
- **Связи:** главный CTA «Receive Event Updates» → `/my-ghi/updates` (A08); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS; регистрация — backend.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E12
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; верифицированные данные и источники; клиренс названий/торговых знаков
- **Gia opening (дословно):** Would you like to learn about upcoming GHI events?
- **Ключевое ограничение контракта (guard):** No unconfirmed event dates, speakers or venues.

### 3. Индивидуальные профили (динамические страницы по slug/region)

#### P02 — Supporter Profile

- **ID / URL:** P02 · `/supporters/{slug}`
- **English title / headline:** Supporter Profile / «I'm Part of the Global Dream.»
- **Назначение (RU):** Публичный профиль поддерживающего: цитата, causes, share card.
- **Раздел:** Индивидуальные профили (динамические страницы по slug/region)
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** P02-01 Portrait; P02-02 name; P02-03 designation; P02-04 quote; P02-05 causes; P02-06 documented activity; P02-07 share card; P02-08 report
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-P02)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Portrait; name; designation; quote; causes; documented activity; share card; report.
- **Функциональность:** Портрет, имя, designation, цитата, causes, документированная активность, share card, report; withdrawn → 404; ссылка назад на /people.
- **Связи:** главный CTA «Join the Movement» → `/join` (J02); входящие CTA из: A02
- **Серверные сервисы:** Backend: профили, согласие, модерация, OG-превью.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E07
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; согласия, права на фото/цитаты; юридическая проверка
- **Gia opening (дословно):** Would you like help creating a supporter statement of your own?
- **Ключевое ограничение контракта (guard):** Consent, moderation, approved roles; withdrawn profiles return 404. Provide prominent return or discovery link to /people; private supporters are never auto-listed.

#### P07 — Partner Profile

- **ID / URL:** P07 · `/partners/{slug}`
- **English title / headline:** Partner Profile / «Building stronger communities together.»
- **Назначение (RU):** Профиль партнёра.
- **Раздел:** Индивидуальные профили (динамические страницы по slug/region)
- **Release / phase / access:** Expansion 3 / 3 / Public
- **Обязательные модули (порядок как в контракте):** P07-01 Approved logo; P07-02 mission; P07-03 partner type; P07-04 initiatives; P07-05 verified milestones; P07-06 share
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-P07)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Approved logo; mission; partner type; initiatives; verified milestones; share.
- **Функциональность:** Логотип, миссия, тип, инициативы, подтверждённые вехи, share.
- **Связи:** главный CTA «Explore Partner Opportunities» → `/get-involved/partner` (J06); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Backend: партнёры, согласие на логотип.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E20
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; согласия, права на фото/цитаты; юридическая проверка
- **Gia opening (дословно):** Would you like to explore a similar initiative?
- **Ключевое ограничение контракта (guard):** Agreement scope and status; sample content not endorsements.

#### I05 — Named Initiative

- **ID / URL:** I05 · `/initiatives/{slug}`
- **English title / headline:** Named Initiative / «A shared purpose, made local.»
- **Назначение (RU):** Страница именованной инициативы.
- **Раздел:** Индивидуальные профили (динамические страницы по slug/region)
- **Release / phase / access:** Expansion 3 / 3 / Public
- **Обязательные модули (порядок как в контракте):** I05-01 Initiative status; I05-02 scope; I05-03 approved sponsor/partners; I05-04 milestones; I05-05 updates; I05-06 interest
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-I05)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Initiative status; scope; approved sponsor/partners; milestones; updates; interest.
- **Функциональность:** Статус, scope, партнёры, вехи, обновления, interest.
- **Связи:** главный CTA «Get Involved» → `/get-involved` (J01); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Backend: Initiative.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E20
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; верифицированные данные и источники; юридическая проверка
- **Gia opening (дословно):** Would you like to follow this initiative or introduce a partner?
- **Ключевое ограничение контракта (guard):** Publication requires approved scope and metrics.

#### I06 — Regional Community

- **ID / URL:** I06 · `/communities/{region}`
- **English title / headline:** Regional Community / «The Global Dream in Your Community.»
- **Назначение (RU):** Региональное сообщество.
- **Раздел:** Индивидуальные профили (динамические страницы по slug/region)
- **Release / phase / access:** Expansion 4 / 4 / Public
- **Обязательные модули (порядок как в контракте):** I06-01 Region status; I06-02 availability; I06-03 verified supporters/partners; I06-04 local stories; I06-05 initiatives; I06-06 interest
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-I06)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Region status; availability; verified supporters/partners; local stories; initiatives; interest.
- **Функциональность:** Статус региона, доступность жилья отдельно, поддерживающие/партнёры, истории, инициативы.
- **Связи:** главный CTA «Join This Community» → `/get-involved/community` (J07); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Backend: Region.
- **Этап реализации:** Expansion 4 (phase 4); в предлагаемом плане — E20
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; верифицированные данные и источники; юридическая проверка
- **Gia opening (дословно):** Are you interested in local advocacy, partnerships or housing?
- **Ключевое ограничение контракта (guard):** No regional service availability until verified; locale-specific disclosures.

#### N07 — Story Detail

- **ID / URL:** N07 · `/stories/{slug}`
- **English title / headline:** Story Detail / «Every story begins somewhere.»
- **Назначение (RU):** Страница истории /stories/{slug}.
- **Раздел:** Индивидуальные профили (динамические страницы по slug/region)
- **Release / phase / access:** Expansion 3 / 3 / Public
- **Обязательные модули (порядок как в контракте):** N07-01 Headline; N07-02 author/date; N07-03 media; N07-04 story body; N07-05 consented subjects; N07-06 related content; N07-07 report
- **Прототип:** Нет — нужен route-specific дизайн (D-N07)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Headline; author/date; media; story body; consented subjects; related content; report.
- **Функциональность:** Заголовок, автор/дата, медиа, текст, согласованные участники, связанное, report.
- **Связи:** главный CTA «Share the Mission» → `/join` (J02); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS + согласия.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E20
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; согласия, права на фото/цитаты
- **Gia opening (дословно):** Would you like to explore related stories?
- **Ключевое ограничение контракта (guard):** Editorial and consent approvals; corrections history.

### 4. Регистрация, участие и обращения

#### J01 — Get Involved

- **ID / URL:** J01 · `/get-involved`
- **English title / headline:** Get Involved / «Be Part of the Solution.»
- **Назначение (RU):** Get Involved: пути участия.
- **Раздел:** Регистрация, участие и обращения
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** J01-01 Join; J01-02 share; J01-03 advocate; J01-04 partner; J01-05 sponsor inquiry; J01-06 local initiative; J01-07 housing inquiry
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-J01)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Join; share; advocate; partner; sponsor inquiry; local initiative; housing inquiry.
- **Функциональность:** Join, share, advocate, partner, sponsor inquiry, local initiative, housing inquiry.
- **Связи:** главный CTA «Join the Movement» → `/join` (J02); входящие CTA из: C04, I05
- **Серверные сервисы:** CMS; ссылки на формы.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E07
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; утверждение недостающего публичного текста модулей
- **Gia opening (дословно):** How would you like to participate?
- **Ключевое ограничение контракта (guard):** Separate free support from regulated and operational roles.

#### J02 — Join the Movement & Pledge

- **ID / URL:** J02 · `/join`
- **English title / headline:** Join the Movement & Pledge / «Your Place in the Global Dream Starts Here.»
- **Назначение (RU):** Вступление и pledge.
- **Раздел:** Регистрация, участие и обращения
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** J02-01 Pledge; J02-02 name/email/country; J02-03 required terms/privacy; J02-04 optional recognition and marketing; J02-05 verification
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-J02)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Pledge; name/email/country; required terms/privacy; optional recognition and marketing; verification. Pledge (в intro) утверждён дословно; текст terms/privacy и формулировки согласий не предоставлены.
- **Функциональность:** Pledge, имя/email/страна, terms/privacy, опциональные publicity/marketing consent, верификация; private by default.
- **Связи:** главный CTA «Join the Movement» → `/join/verify` (J03); входящие CTA из: C02, H01, J01, M04, N07, P01, P02, P03
- **Серверные сервисы:** Backend: User, Supporter, Consent, email.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E07
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; утверждение недостающего публичного текста модулей; юридическая проверка; согласия, права на фото/цитаты
- **Gia opening (дословно):** Would you like help joining or creating a personal statement?
- **Ключевое ограничение контракта (guard):** No financial commitment. Private by default; pledge, approved terms/privacy acknowledgement, publication consent and marketing consent are separate. Verify email before account activation; publication requires explicit field approval and moderation. Provide prominent return or discovery link to /people; private supporters are never auto-listed.

#### J03 — Verify Your Email

- **ID / URL:** J03 · `/join/verify`
- **English title / headline:** Verify Your Email / «One more step to join the Global Dream.»
- **Назначение (RU):** Подтверждение email.
- **Раздел:** Регистрация, участие и обращения
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** J03-01 Email masked; J03-02 resend; J03-03 change email; J03-04 expiry and invalid token state
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-J03)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Email masked; resend; change email; expiry and invalid token state.
- **Функциональность:** Маскированный email, resend, смена email, expired/invalid token.
- **Связи:** главный CTA «Continue to Welcome» → `/join/welcome` (J04); входящие CTA из: J02
- **Серверные сервисы:** Backend: токены, throttling.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E07
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Need help verifying your account?
- **Ключевое ограничение контракта (guard):** Single-use expiring token; throttled resend; demo only.

#### J04 — Welcome & Supporter Kit

- **ID / URL:** J04 · `/join/welcome`
- **English title / headline:** Welcome & Supporter Kit / «Welcome to the Global Dream.»
- **Назначение (RU):** Welcome и Supporter Kit.
- **Раздел:** Регистрация, участие и обращения
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** J04-01 Generic kit; J04-02 recognition; J04-03 edit profile; J04-04 sharing preview; J04-05 invitation; J04-06 My GHI
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-J04)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Generic kit; recognition; edit profile; sharing preview; invitation; My GHI.
- **Функциональность:** Generic kit, recognition, редактирование профиля, preview, invitation, My GHI; ссылка на /people.
- **Связи:** главный CTA «Personalize My Profile» → `/my-ghi/profile` (A02); входящие CTA из: J03
- **Серверные сервисы:** Backend: профиль, генерация kit.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E07
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; согласия, права на фото/цитаты; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Would you like to tell me why you joined?
- **Ключевое ограничение контракта (guard):** First Million designation only if eligible; no public opt-in assumed. Provide prominent return or discovery link to /people; private supporters are never auto-listed.

#### J05 — Become an Ambassador

- **ID / URL:** J05 · `/get-involved/ambassador`
- **English title / headline:** Become an Ambassador / «Help us inspire more people.»
- **Назначение (RU):** Заявка амбассадора.
- **Раздел:** Регистрация, участие и обращения
- **Release / phase / access:** Expansion 3 / 3 / Public
- **Обязательные модули (порядок как в контракте):** J05-01 Role criteria; J05-02 inquiry; J05-03 review status; J05-04 media permissions
- **Прототип:** Нет — нужен route-specific дизайн (D-J05)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Role criteria; inquiry; review status; media permissions.
- **Функциональность:** Критерии, форма, статус рассмотрения, media permissions.
- **Связи:** главный CTA «Submit Interest» → `/get-involved/thanks` (J09); входящие CTA из: P05
- **Серверные сервисы:** Backend: Inquiry, статусы.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E20
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; юридическая проверка
- **Gia opening (дословно):** What kind of community would you like to represent?
- **Ключевое ограничение контракта (guard):** Applicant is not an ambassador until approved.

#### J06 — Become a Community Partner

- **ID / URL:** J06 · `/get-involved/partner`
- **English title / headline:** Become a Community Partner / «Let's explore what we can accomplish together.»
- **Назначение (RU):** Запрос партнёра.
- **Раздел:** Регистрация, участие и обращения
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** J06-01 Org type; J06-02 contact/role; J06-03 region; J06-04 goals; J06-05 briefing request; J06-06 consent
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-J06)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Org type; contact/role; region; goals; briefing request; consent.
- **Функциональность:** Тип организации, контакт/роль, регион, цели, briefing, consent.
- **Связи:** главный CTA «Request a Briefing» → `/get-involved/thanks` (J09); входящие CTA из: P04, P06, P07
- **Серверные сервисы:** Backend: Inquiry.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E13
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; юридическая проверка; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Who does your organization serve?
- **Ключевое ограничение контракта (guard):** No charity or tax claims; verify authority.

#### J07 — Bring GHI to Your Community

- **ID / URL:** J07 · `/get-involved/community`
- **English title / headline:** Bring GHI to Your Community / «You know your community. Let's explore the possibilities.»
- **Назначение (RU):** Предложить GHI своему сообществу.
- **Раздел:** Регистрация, участие и обращения
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** J07-01 Region; J07-02 issue; J07-03 organization optional; J07-04 contact; J07-05 local interest
- **Прототип:** Нет — нужен route-specific дизайн (D-J07)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Region; issue; organization optional; contact; local interest.
- **Функциональность:** Регион, проблема, организация, контакт, local interest.
- **Связи:** главный CTA «Submit Introduction» → `/get-involved/thanks` (J09); входящие CTA из: I02, I04, I06
- **Серверные сервисы:** Backend: Inquiry.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E13
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Where would you like to introduce GHI?
- **Ключевое ограничение контракта (guard):** No launch promise; no exact residential addresses.

#### J08 — Explore Housing Opportunities

- **ID / URL:** J08 · `/get-involved/housing`
- **English title / headline:** Explore Housing Opportunities / «Discover what may be possible for your household.»
- **Назначение (RU):** Запрос по жилью.
- **Раздел:** Регистрация, участие и обращения
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** J08-01 Region; J08-02 goals; J08-03 preferred contact; J08-04 availability notice; J08-05 qualification tools
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-J08)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Region; goals; preferred contact; availability notice; qualification tools.
- **Функциональность:** Регион, цели, контакт, availability notice, ссылки на инструменты.
- **Связи:** главный CTA «Request Information» → `/get-involved/thanks` (J09); входящие CTA из: S06
- **Серверные сервисы:** Backend: Inquiry; без финансовых документов.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E09
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; юридическая проверка; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Where are you exploring housing, and what matters most?
- **Ключевое ограничение контракта (guard):** Do not collect sensitive financial docs or imply approval; emergency resources only vetted.

#### J09 — Inquiry Received

- **ID / URL:** J09 · `/get-involved/thanks`
- **English title / headline:** Inquiry Received / «Thank you for taking the next step.»
- **Назначение (RU):** Подтверждение обращения.
- **Раздел:** Регистрация, участие и обращения
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** J09-01 Receipt ID; J09-02 category; J09-03 next steps; J09-04 contact preferences; J09-05 return
- **Прототип:** Нет — нужен route-specific дизайн (D-J09)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Receipt ID; category; next steps; contact preferences; return.
- **Функциональность:** Receipt ID, категория, следующие шаги, контактные настройки.
- **Связи:** главный CTA «Return to GHI» → `/` (H01); входящие CTA из: B07, J05, J06, J07, J08, T08
- **Серверные сервисы:** Backend: receipt только после успеха сервера.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E13
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Would you like to explore another way to participate?
- **Ключевое ограничение контракта (guard):** Do not claim delivery in prototype; production receipt only after server success.

#### B07 — Request a Private Benefactor Briefing

- **ID / URL:** B07 · `/benefactors/briefing`
- **English title / headline:** Request a Private Benefactor Briefing / «Explore your potential role privately.»
- **Назначение (RU):** Запрос приватного briefing для benefactor.
- **Раздел:** Регистрация, участие и обращения
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** B07-01 Name; B07-02 contact; B07-03 region; B07-04 focus; B07-05 optional general interests; B07-06 consent
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-B07)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Name; contact; region; focus; optional general interests; consent.
- **Функциональность:** Имя, контакт, регион, focus, интересы, consent; без финансовых документов.
- **Связи:** главный CTA «Request a Briefing» → `/get-involved/thanks` (J09); входящие CTA из: B04, B05, B06
- **Серверные сервисы:** Backend: Inquiry.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E10
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; юридическая проверка; утверждение финансовой/securities-политики; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Would you like help preparing questions for the team?
- **Ключевое ограничение контракта (guard):** No financial documents or transaction on public form.

#### A11 — Sign In

- **ID / URL:** A11 · `/login`
- **English title / headline:** Sign In / «Welcome back to the Global Dream.»
- **Назначение (RU):** Вход.
- **Раздел:** Регистрация, участие и обращения
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** A11-01 Email; A11-02 secure link; A11-03 error/resend; A11-04 recover access
- **Прототип:** Нет — нужен route-specific дизайн (D-A11)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Email; secure link; error/resend; recover access.
- **Функциональность:** Email, защищённая ссылка, ошибки/resend, восстановление доступа.
- **Связи:** главный CTA «Continue» → `/my-ghi` (A01); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Backend: identity.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E07
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Do you need help accessing your account?
- **Ключевое ограничение контракта (guard):** Production authentication required; demo navigation only.

### 5. Финансовые и образовательные инструменты

#### S04 — Housing Affordability Calculator

- **ID / URL:** S04 · `/solution/affordability`
- **English title / headline:** Housing Affordability Calculator / «What could a different housing model mean for your budget?»
- **Назначение (RU):** Калькулятор доступности жилья: ипотека + расходы vs fee Glonari Homes.
- **Раздел:** Финансовые и образовательные инструменты
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** S04-01 Sliders and exact inputs; S04-02 comparison bars; S04-03 annualized difference; S04-04 assumptions; S04-05 reset; S04-06 Gia
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-S04)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Sliders and exact inputs; comparison bars; annualized difference; assumptions; reset; Gia.
- **Функциональность:** Слайдеры + точные поля, столбцы сравнения, разница в месяц и в год, допущения, reset, Gia.
- **Связи:** главный CTA «Explore GPA Qualification» → `/solution/qualification` (S05); входящие CTA из: S01
- **Серверные сервисы:** Frontend (чистые функции); сохранение сценария — backend.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E11
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; утверждение финансовой/securities-политики; юридическая проверка
- **Gia opening (дословно):** Would you like me to walk through the inputs with you?
- **Ключевое ограничение контракта (guard):** 7% participating-member annual Home fee on starting value, +5% each anniversary; traditional input assumptions illustrative; no automatic fee credit; no guaranteed savings; optional commercial participation; opt-out fee quote required.

#### S05 — GPA Qualification Calculator

- **ID / URL:** S05 · `/solution/qualification`
- **English title / headline:** GPA Qualification Calculator / «Understand the qualification requirement.»
- **Назначение (RU):** Калькулятор квалификации GPA (20%).
- **Раздел:** Финансовые и образовательные инструменты
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** S05-01 Home value; S05-02 HQV; S05-03 member shares; S05-04 sponsor shares; S05-05 gap bar; S05-06 disclosures
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-S05)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Home value; HQV; member shares; sponsor shares; gap bar; disclosures.
- **Функциональность:** Home value, HQV, акции участника/спонсора, gap bar, раскрытия.
- **Связи:** главный CTA «Explore Sponsorship» → `/benefactors/calculator` (B04); входящие CTA из: S02, S04
- **Серверные сервисы:** Frontend; сохранение — backend; политика HQV — финансовый документ.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E11
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; утверждение финансовой/securities-политики; юридическая проверка
- **Gia opening (дословно):** What Home value and qualifying holdings would you like to model?
- **Ключевое ограничение контракта (guard):** No approval; GPA Class A equity; HQV is not cash or market quote.; access initially limited to eligible accredited investors under authorized offerings.

#### B04 — Sponsorship Simulator

- **ID / URL:** B04 · `/benefactors/calculator`
- **English title / headline:** Sponsorship Simulator / «Explore the potential ripple effect.»
- **Назначение (RU):** Симулятор спонсорства (Sponsorship Simulator).
- **Раздел:** Финансовые и образовательные инструменты
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** B04-01 Sliders; B04-02 share bars; B04-03 dollar reference; B04-04 decline warning; B04-05 optional second gap; B04-06 review conditions
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-B04)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Sliders; share bars; dollar reference; decline warning; optional second gap; review conditions.
- **Функциональность:** Слайдеры, share bars, долларовая справка, warning при падении, второй gap, условия review.
- **Связи:** главный CTA «Request a Private Briefing» → `/benefactors/briefing` (B07); входящие CTA из: B01, B03, S05
- **Серверные сервисы:** Frontend; сохранение — backend; без обещаний release.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E11
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; утверждение финансовой/securities-политики; юридическая проверка
- **Gia opening (дословно):** Tell me the scenario you would like to explore.
- **Ключевое ограничение контракта (guard):** No release, collateral availability or return promise; deterministic formulas.

#### C06 — Movement Growth Calculator

- **ID / URL:** C06 · `/campaigns/growth`
- **English title / headline:** Movement Growth Calculator / «Imagine what one introduction can begin.»
- **Назначение (RU):** Movement Growth Calculator.
- **Раздел:** Финансовые и образовательные инструменты
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** C06-01 Initial supporters; C06-02 new joins per participant; C06-03 rounds; C06-04 cohort chart; C06-05 total; C06-06 assumptions
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-C06)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Initial supporters; new joins per participant; rounds; cohort chart; total; assumptions.
- **Функциональность:** Начальные участники, приглашения на участника, раунды, график когорт, итог, допущения.
- **Связи:** главный CTA «Invite Someone» → `/my-ghi/invitations` (A04); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Frontend (чистая функция).
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E11
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; утверждение финансовой/securities-политики
- **Gia opening (дословно):** Would you like to model a different participation scenario?
- **Ключевое ограничение контракта (guard):** Hypothetical only; no recruitment commissions or forecasts.

#### G01 — Gia Interactive Guide

- **ID / URL:** G01 · `/gia`
- **English title / headline:** Gia Interactive Guide / «Hello. I'm Gia.»
- **Назначение (RU):** Gia Interactive Guide.
- **Раздел:** Финансовые и образовательные инструменты
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** G01-01 Text conversation; G01-02 audio/video permission; G01-03 context preview; G01-04 calculator tools; G01-05 privacy; G01-06 handoff
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-G01)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Text conversation; audio/video permission; context preview; calculator tools; privacy; handoff.
- **Функциональность:** Текстовый диалог, запрос разрешений audio/video, context preview, инструменты калькуляторов, privacy, handoff.
- **Связи:** главный CTA «Explore Our Solution» → `/solution` (S01); входящие CTA из: N03, S03
- **Серверные сервисы:** Внешний сервис Gia (оркестрация изолирована); в прототипе — только честная заглушка.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E15
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; операционные процессы, роли, интеграции; юридическая проверка
- **Gia opening (дословно):** Would you like to support the movement, explore housing or help someone else?
- **Ключевое ограничение контракта (guard):** Clearly AI; live services gated; demo not connected.

### 6. Личный кабинет (My GHI)

#### A01 — My GHI

- **ID / URL:** A01 · `/my-ghi`
- **English title / headline:** My GHI / «Together, we're building something better.»
- **Назначение (RU):** My GHI: личный центр поддерживающего.
- **Раздел:** Личный кабинет (My GHI)
- **Release / phase / access:** Expansion 3 / 3 / Signed-in supporter
- **Обязательные модули (порядок как в контракте):** A01-01 Recognition; A01-02 next action; A01-03 profile; A01-04 kit; A01-05 invitations; A01-06 communities; A01-07 initiatives; A01-08 updates; A01-09 Gia
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-A01)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса (статусы, подсказки, ошибки) не предоставлены.
- **Функциональность:** Recognition, next action, profile, kit, invitations, communities, initiatives, updates, Gia.
- **Связи:** главный CTA «Manage My Profile» → `/my-ghi/profile` (A02); входящие CTA из: A10, A11
- **Серверные сервисы:** Backend: аккаунт.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E16
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; операционные процессы, роли, интеграции
- **Gia opening (дословно):** What would you like to do with your participation today?
- **Ключевое ограничение контракта (guard):** Authenticated user only; no public financial information. Provide prominent return or discovery link to /people; private supporters are never auto-listed.

#### A02 — My Public Profile

- **ID / URL:** A02 · `/my-ghi/profile`
- **English title / headline:** My Public Profile / «Tell the world why you believe, if you choose.»
- **Назначение (RU):** Мой публичный профиль.
- **Раздел:** Личный кабинет (My GHI)
- **Release / phase / access:** Founding launch / 2 / Signed-in supporter
- **Обязательные модули (порядок как в контракте):** A02-01 Name; A02-02 bio; A02-03 portrait; A02-04 statement; A02-05 location; A02-06 causes; A02-07 preview; A02-08 privacy; A02-09 publish request
- **Прототип:** Нет — нужен route-specific дизайн (D-A02)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса (статусы, подсказки, ошибки) не предоставлены.
- **Функциональность:** Имя, bio, портрет, statement, локация, causes, preview, privacy, publish request.
- **Связи:** главный CTA «Preview My Profile» → `/supporters/sample` (P02); входящие CTA из: A01, C03, J04
- **Серверные сервисы:** Backend: профиль, загрузка фото, модерация.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E07
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; согласия, права на фото/цитаты; юридическая проверка
- **Gia opening (дословно):** Would you like me to help draft your statement?
- **Ключевое ограничение контракта (guard):** Default private; approval required; public fields separate.

#### A03 — My Supporter Kit

- **ID / URL:** A03 · `/my-ghi/kit`
- **English title / headline:** My Supporter Kit / «Proud to Be Part of the Global Dream.»
- **Назначение (RU):** Мой Supporter Kit.
- **Раздел:** Личный кабинет (My GHI)
- **Release / phase / access:** Founding launch / 2 / Signed-in supporter
- **Обязательные модули (порядок как в контракте):** A03-01 Square/story/banner/email/certificate; A03-02 download; A03-03 QR preview; A03-04 generic option
- **Прототип:** Нет — нужен route-specific дизайн (D-A03)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса (статусы, подсказки, ошибки) не предоставлены.
- **Функциональность:** Square/story/banner/email/certificate, download, QR, generic-вариант.
- **Связи:** главный CTA «Invite Others» → `/my-ghi/invitations` (A04); входящие CTA из: A04, A07
- **Серверные сервисы:** Backend: серверная генерация, отзыв ссылок.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E07
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; согласия, права на фото/цитаты; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Would you like a message to accompany your supporter card?
- **Ключевое ограничение контракта (guard):** Only approved public info in personalized assets; revoke URLs.

#### A04 — My Invitations

- **ID / URL:** A04 · `/my-ghi/invitations`
- **English title / headline:** My Invitations / «Help us inspire one more person.»
- **Назначение (RU):** Мои приглашения.
- **Раздел:** Личный кабинет (My GHI)
- **Release / phase / access:** Expansion 3 / 3 / Signed-in supporter
- **Обязательные модули (порядок как в контракте):** A04-01 Copy link; A04-02 generic share; A04-03 verified count; A04-04 campaign rules; A04-05 privacy
- **Прототип:** Нет — нужен route-specific дизайн (D-A04)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса (статусы, подсказки, ошибки) не предоставлены.
- **Функциональность:** Ссылка, share, агрегат проверенных присоединений, правила, privacy.
- **Связи:** главный CTA «Share Your Invitation» → `/my-ghi/kit` (A03); входящие CTA из: A03, C06
- **Серверные сервисы:** Backend: Invitation (без PII и вознаграждений).
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E16
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Who would you like to introduce to the movement?
- **Ключевое ограничение контракта (guard):** No compensation or network financial hierarchy; no contact harvesting.

#### A05 — My Communities

- **ID / URL:** A05 · `/my-ghi/communities`
- **English title / headline:** My Communities / «Connect with your community.»
- **Назначение (RU):** Мои сообщества.
- **Раздел:** Личный кабинет (My GHI)
- **Release / phase / access:** Expansion 4 / 4 / Signed-in supporter
- **Обязательные модули (порядок как в контракте):** A05-01 Followed regions; A05-02 statuses; A05-03 discover map; A05-04 notification prefs
- **Прототип:** Нет — нужен route-specific дизайн (D-A05)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса (статусы, подсказки, ошибки) не предоставлены.
- **Функциональность:** Подписки на регионы, статусы, карта, уведомления.
- **Связи:** главный CTA «Explore the Map» → `/impact/map` (I02); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Backend.
- **Этап реализации:** Expansion 4 (phase 4); в предлагаемом плане — E16
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Which communities would you like to follow?
- **Ключевое ограничение контракта (guard):** Authenticated preferences; no location sharing by default.

#### A06 — My Initiatives

- **ID / URL:** A06 · `/my-ghi/initiatives`
- **English title / headline:** My Initiatives / «Follow the work that matters to you.»
- **Назначение (RU):** Мои инициативы.
- **Раздел:** Личный кабинет (My GHI)
- **Release / phase / access:** Expansion 3 / 3 / Signed-in supporter
- **Обязательные модули (порядок как в контракте):** A06-01 Followed initiatives; A06-02 statuses; A06-03 updates; A06-04 opt-out
- **Прототип:** Нет — нужен route-specific дизайн (D-A06)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса (статусы, подсказки, ошибки) не предоставлены.
- **Функциональность:** Подписки, статусы, обновления, opt-out.
- **Связи:** главный CTA «Explore Initiatives» → `/impact/initiatives` (I04); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Backend.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E16
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; операционные процессы, роли, интеграции
- **Gia opening (дословно):** What causes would you like to follow?
- **Ключевое ограничение контракта (guard):** No access to other participants' private information.

#### A07 — My Recognition

- **ID / URL:** A07 · `/my-ghi/recognition`
- **English title / headline:** My Recognition / «Your participation matters.»
- **Назначение (RU):** Моё признание.
- **Раздел:** Личный кабинет (My GHI)
- **Release / phase / access:** Expansion 3 / 3 / Signed-in supporter
- **Обязательные модули (порядок как в контракте):** A07-01 Roles; A07-02 status; A07-03 award date; A07-04 rules; A07-05 appeal/request correction
- **Прототип:** Нет — нужен route-specific дизайн (D-A07)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса (статусы, подсказки, ошибки) не предоставлены.
- **Функциональность:** Роли, статус, дата, правила, запрос исправления.
- **Связи:** главный CTA «Open Supporter Kit» → `/my-ghi/kit` (A03); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Backend: Designation/Recognition.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E16
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; клиренс названий/торговых знаков; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Would you like to understand a recognition designation?
- **Ключевое ограничение контракта (guard):** No paid status; roles granted by authorized review.

#### A08 — Movement Updates

- **ID / URL:** A08 · `/my-ghi/updates`
- **English title / headline:** Movement Updates / «Stay connected to the Global Dream.»
- **Назначение (RU):** Обновления движения.
- **Раздел:** Личный кабинет (My GHI)
- **Release / phase / access:** Expansion 3 / 3 / Signed-in supporter
- **Обязательные модули (порядок как в контракте):** A08-01 Feed; A08-02 topics; A08-03 notification frequency; A08-04 unsubscribe
- **Прототип:** Нет — нужен route-specific дизайн (D-A08)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса (статусы, подсказки, ошибки) не предоставлены.
- **Функциональность:** Лента, темы, частота, unsubscribe.
- **Связи:** главный CTA «Manage Preferences» → `/my-ghi/privacy` (A10); входящие CTA из: C05, N04
- **Серверные сервисы:** Backend: opt-in рассылки.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E16
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; операционные процессы, роли, интеграции
- **Gia opening (дословно):** What updates would you like to receive?
- **Ключевое ограничение контракта (guard):** Opt-in marketing only; transactional email separate.

#### A09 — My Gia

- **ID / URL:** A09 · `/my-ghi/gia`
- **English title / headline:** My Gia / «Your guide to your participation.»
- **Назначение (RU):** Мой Gia: память и разрешения.
- **Раздел:** Личный кабинет (My GHI)
- **Release / phase / access:** Expansion 3 / 3 / Signed-in supporter
- **Обязательные модули (порядок как в контракте):** A09-01 Conversation; A09-02 memory preferences; A09-03 approved tools; A09-04 reset; A09-05 handoff
- **Прототип:** Нет — нужен route-specific дизайн (D-A09)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса (статусы, подсказки, ошибки) не предоставлены.
- **Функциональность:** Диалог, настройки памяти, инструменты, сброс, handoff.
- **Связи:** главный CTA «Manage My Privacy» → `/my-ghi/privacy` (A10); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Backend + Gia.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E16
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; операционные процессы, роли, интеграции; юридическая проверка
- **Gia opening (дословно):** Would you like to continue a saved topic or start fresh?
- **Ключевое ограничение контракта (guard):** Separate memory consent; do not expose private data in public context.

#### A10 — Account & Privacy

- **ID / URL:** A10 · `/my-ghi/privacy`
- **English title / headline:** Account & Privacy / «You decide what you share.»
- **Назначение (RU):** Аккаунт и приватность.
- **Раздел:** Личный кабинет (My GHI)
- **Release / phase / access:** Founding launch / 2 / Signed-in supporter
- **Обязательные модули (порядок как в контракте):** A10-01 Visibility; A10-02 consent log; A10-03 marketing; A10-04 memory/recording; A10-05 export/delete; A10-06 security
- **Прототип:** Нет — нужен route-specific дизайн (D-A10)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса (статусы, подсказки, ошибки) не предоставлены.
- **Функциональность:** Видимость, журнал согласий, marketing, память/запись, экспорт/удаление, безопасность.
- **Связи:** главный CTA «Return to My GHI» → `/my-ghi` (A01); входящие CTA из: A08, A09, T05
- **Серверные сервисы:** Backend: согласия, экспорт, удаление, reauth.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E07
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; юридическая проверка; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Would you like me to explain a privacy setting?
- **Ключевое ограничение контракта (guard):** Revocation removes public assets/index/cache; reauth for sensitive actions.

### 7. Административная часть

#### X01 — GHI Administration

- **ID / URL:** X01 · `/admin`
- **English title / headline:** GHI Administration / «Movement operations.»
- **Назначение (RU):** Административная панель.
- **Раздел:** Административная часть
- **Release / phase / access:** Founding launch / 2 / Staff only
- **Обязательные модули (порядок как в контракте):** X01-01 Queues; X01-02 counts; X01-03 roles; X01-04 alerts; X01-05 audit; X01-06 links
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-X01)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса очередей/статусов/кнопок не предоставлены (внутренние, не публичные).
- **Функциональность:** Очереди, счётчики, роли, алерты, аудит, ссылки.
- **Связи:** главный CTA «Review Profiles» → `/admin/supporters` (X02); входящие CTA из: X02, X03, X04, X05, X06, X07, X08, X09, X10
- **Серверные сервисы:** Backend: роли, MFA, аудит.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E17
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Staff only: summarize permitted queues.
- **Ключевое ограничение контракта (guard):** MFA and least privilege; no production data in demo.

#### X02 — Supporter Management

- **ID / URL:** X02 · `/admin/supporters`
- **English title / headline:** Supporter Management / «Review and protect supporter identities.»
- **Назначение (RU):** Управление поддерживающими.
- **Раздел:** Административная часть
- **Release / phase / access:** Founding launch / 2 / Staff only
- **Обязательные модули (порядок как в контракте):** X02-01 Queue; X02-02 filters; X02-03 record; X02-04 consent; X02-05 decision reason; X02-06 audit; X02-07 appeal
- **Прототип:** Нет — нужен route-specific дизайн (D-X02)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса очередей/статусов/кнопок не предоставлены (внутренние, не публичные).
- **Функциональность:** Очередь, фильтры, запись, согласия, причина решения, аудит, апелляция.
- **Связи:** главный CTA «Back to Administration» → `/admin` (X01); входящие CTA из: X01
- **Серверные сервисы:** Backend.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E17
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; операционные процессы, роли, интеграции; юридическая проверка
- **Gia opening (дословно):** Staff only: summarize the record without making a decision.
- **Ключевое ограничение контракта (guard):** Publication/revocation auditable.

#### X03 — Partner & Ambassador Approvals

- **ID / URL:** X03 · `/admin/partners`
- **English title / headline:** Partner & Ambassador Approvals / «Verify relationships before recognition.»
- **Назначение (RU):** Утверждение партнёров и амбассадоров.
- **Раздел:** Административная часть
- **Release / phase / access:** Founding launch / 2 / Staff only
- **Обязательные модули (порядок как в контракте):** X03-01 Inquiry queue; X03-02 verification; X03-03 terms; X03-04 publish/deny; X03-05 review date
- **Прототип:** Нет — нужен route-specific дизайн (D-X03)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса очередей/статусов/кнопок не предоставлены (внутренние, не публичные).
- **Функциональность:** Очередь, верификация, условия, publish/deny, дата пересмотра.
- **Связи:** главный CTA «Back to Administration» → `/admin` (X01); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Backend.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E17
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Staff only: prepare a review summary.
- **Ключевое ограничение контракта (guard):** Human approval required.

#### X04 — Community & Initiative Management

- **ID / URL:** X04 · `/admin/communities`
- **English title / headline:** Community & Initiative Management / «Manage local implementation responsibly.»
- **Назначение (RU):** Сообщества и инициативы.
- **Раздел:** Административная часть
- **Release / phase / access:** Expansion 3 / 3 / Staff only
- **Обязательные модули (порядок как в контракте):** X04-01 Region and initiative queues; X04-02 local approval; X04-03 status; X04-04 publish
- **Прототип:** Нет — нужен route-specific дизайн (D-X04)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса очередей/статусов/кнопок не предоставлены (внутренние, не публичные).
- **Функциональность:** Очереди регионов/инициатив, local approval, статус, publish.
- **Связи:** главный CTA «Back to Administration» → `/admin` (X01); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Backend.
- **Этап реализации:** Expansion 3 (phase 3); в предлагаемом плане — E20
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Staff only: identify missing approval evidence.
- **Ключевое ограничение контракта (guard):** No operational status inferred from interest.

#### X05 — Benefactor Coordination

- **ID / URL:** X05 · `/admin/benefactors`
- **English title / headline:** Benefactor Coordination / «Review sponsorship holds and releases.»
- **Назначение (RU):** Координация benefactor: holds и releases.
- **Раздел:** Административная часть
- **Release / phase / access:** Expansion 5 / 5 / Staff only
- **Обязательные модули (порядок как в контракте):** X05-01 Ledger references; X05-02 risk events; X05-03 four-eyes approval; X05-04 reconciliation; X05-05 audit
- **Прототип:** Нет — нужен route-specific дизайн (D-X05)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса очередей/статусов/кнопок не предоставлены (внутренние, не публичные).
- **Функциональность:** Ссылки на ledger, risk events, four-eyes, reconciliation, аудит.
- **Связи:** главный CTA «Back to Administration» → `/admin` (X01); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Изолированный финансовый сервис (отдельное утверждение).
- **Этап реализации:** Expansion 5 (phase 5); в предлагаемом плане — E20
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение финансовой/securities-политики; юридическая проверка; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Staff only: summarize review factors, never approve a release.
- **Ключевое ограничение контракта (guard):** Financial operations segregated; no double pledge; approved terms.

#### X06 — Impact Verification

- **ID / URL:** X06 · `/admin/impact`
- **English title / headline:** Impact Verification / «Publish only evidence-backed progress.»
- **Назначение (RU):** Верификация влияния.
- **Раздел:** Административная часть
- **Release / phase / access:** Founding launch / 2 / Staff only
- **Обязательные модули (порядок как в контракте):** X06-01 Evidence queue; X06-02 metrics; X06-03 approvals; X06-04 publish/retract
- **Прототип:** Нет — нужен route-specific дизайн (D-X06)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса очередей/статусов/кнопок не предоставлены (внутренние, не публичные).
- **Функциональность:** Очередь доказательств, метрики, approvals, publish/retract.
- **Связи:** главный CTA «Back to Administration» → `/admin` (X01); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Backend.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E17
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; операционные процессы, роли, интеграции; верифицированные данные и источники
- **Gia opening (дословно):** Staff only: check source completeness.
- **Ключевое ограничение контракта (guard):** No invented counts; independent verification where required.

#### X07 — Content & Campaign Management

- **ID / URL:** X07 · `/admin/content`
- **English title / headline:** Content & Campaign Management / «Keep the public story accurate.»
- **Назначение (RU):** Контент и кампании.
- **Раздел:** Административная часть
- **Release / phase / access:** Founding launch / 2 / Staff only
- **Обязательные модули (порядок как в контракте):** X07-01 Draft/review/publish; X07-02 locale; X07-03 metadata; X07-04 revision history; X07-05 retraction
- **Прототип:** Нет — нужен route-specific дизайн (D-X07)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса очередей/статусов/кнопок не предоставлены (внутренние, не публичные).
- **Функциональность:** Draft/review/publish, locale, metadata, история ревизий, retraction.
- **Связи:** главный CTA «Back to Administration» → `/admin` (X01); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS/Backend.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E17
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; операционные процессы, роли, интеграции
- **Gia opening (дословно):** Staff only: draft approved-source copy for review.
- **Ключевое ограничение контракта (guard):** Claims approval; consent check; no auto-publishing.

#### X08 — Gia Knowledge Management

- **ID / URL:** X08 · `/admin/gia`
- **English title / headline:** Gia Knowledge Management / «Give Gia trustworthy guidance.»
- **Назначение (RU):** Управление знаниями Gia.
- **Раздел:** Административная часть
- **Release / phase / access:** Founding launch / 2 / Staff only
- **Обязательные модули (порядок как в контракте):** X08-01 Knowledge release; X08-02 evals; X08-03 tool policy; X08-04 rollback; X08-05 incident review
- **Прототип:** Нет — нужен route-specific дизайн (D-X08)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса очередей/статусов/кнопок не предоставлены (внутренние, не публичные).
- **Функциональность:** Релизы знаний, evals, tool policy, rollback, incident review.
- **Связи:** главный CTA «Back to Administration» → `/admin` (X01); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Backend + Gia.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E17
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; операционные процессы, роли, интеграции; юридическая проверка
- **Gia opening (дословно):** Staff only: identify stale guidance.
- **Ключевое ограничение контракта (guard):** No confidential sources in public retrieval; red-team tests.

#### X09 — Analytics & Reporting

- **ID / URL:** X09 · `/admin/analytics`
- **English title / headline:** Analytics & Reporting / «Measure meaningful participation.»
- **Назначение (RU):** Аналитика и отчёты.
- **Раздел:** Административная часть
- **Release / phase / access:** Founding launch / 2 / Staff only
- **Обязательные модули (порядок как в контракте):** X09-01 Funnel; X09-02 cohort; X09-03 locale; X09-04 consent-safe exports; X09-05 data quality
- **Прототип:** Нет — нужен route-specific дизайн (D-X09)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса очередей/статусов/кнопок не предоставлены (внутренние, не публичные).
- **Функциональность:** Воронка, когорты, локали, consent-safe экспорт, качество данных.
- **Связи:** главный CTA «Back to Administration» → `/admin` (X01); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Backend (privacy-safe аналитика).
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E17
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; операционные процессы, роли, интеграции; юридическая проверка
- **Gia opening (дословно):** Staff only: summarize aggregate trends.
- **Ключевое ограничение контракта (guard):** No sensitive calculator inputs or individual contact exports by default.

#### X10 — Security & Permissions

- **ID / URL:** X10 · `/admin/security`
- **English title / headline:** Security & Permissions / «Protect people and the movement.»
- **Назначение (RU):** Безопасность и права.
- **Раздел:** Административная часть
- **Release / phase / access:** Founding launch / 2 / Staff only
- **Обязательные модули (порядок как в контракте):** X10-01 RBAC; X10-02 MFA; X10-03 audit; X10-04 alerts; X10-05 retention; X10-06 incident runbook
- **Прототип:** Нет — нужен route-specific дизайн (D-X10)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. Тексты интерфейса очередей/статусов/кнопок не предоставлены (внутренние, не публичные).
- **Функциональность:** RBAC, MFA, аудит, алерты, retention, runbook.
- **Связи:** главный CTA «Back to Administration» → `/admin` (X01); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Backend.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E17
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; операционные процессы, роли, интеграции; юридическая проверка
- **Gia opening (дословно):** Staff only: locate authorized security guidance.
- **Ключевое ограничение контракта (guard):** Restricted to security roles; no secrets in UI.

### 8. Служебные и правовые страницы

#### T01 — Transparency Center

- **ID / URL:** T01 · `/transparency`
- **English title / headline:** Transparency Center / «Trust begins with clarity.»
- **Назначение (RU):** Transparency Center.
- **Раздел:** Служебные и правовые страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** T01-01 Governance; T01-02 relationships; T01-03 methodology; T01-04 privacy; T01-05 terms; T01-06 accessibility; T01-07 contact
- **Прототип:** Есть референс (Design) в пакете v3.1 (D-T01)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Governance; relationships; methodology; privacy; terms; accessibility; contact.
- **Функциональность:** Governance, relationships, methodology, privacy, terms, accessibility, contact.
- **Связи:** главный CTA «Understand Program Relationships» → `/transparency/relationships` (T03); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E14
- **Согласования:** визуальное утверждение: утвердить референс и дополнить недостающие обязательные модули; утверждение недостающего публичного текста модулей; юридическая проверка
- **Gia opening (дословно):** What would you like to understand about GHI?
- **Ключевое ограничение контракта (guard):** Legal review before publishing policies.

#### T02 — Governance

- **ID / URL:** T02 · `/transparency/governance`
- **English title / headline:** Governance / «Accountability for the mission.»
- **Назначение (RU):** Governance: оператор и ответственность.
- **Раздел:** Служебные и правовые страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** T02-01 Entity identity; T02-02 governance; T02-03 review roles; T02-04 complaints
- **Прототип:** Нет — нужен route-specific дизайн (D-T02)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Entity identity; governance; review roles; complaints. ⚠ Intro содержит служебную инструкцию («Publish the verified legal operator…») — см. CC-06.
- **Функциональность:** Юридическое лицо, управление, роли review, жалобы.
- **Связи:** главный CTA «Contact GHI» → `/contact` (T08); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS; проверенные юр. данные.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E14
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; юридическая проверка
- **Gia opening (дословно):** Would you like to understand who is responsible for a program?
- **Ключевое ограничение контракта (guard):** Verified legal names and contacts required.

#### T03 — Program Relationships

- **ID / URL:** T03 · `/transparency/relationships`
- **English title / headline:** Program Relationships / «Understand the different ways to participate.»
- **Назначение (RU):** Program Relationships: как связаны GHI, Homes, GPA и др.
- **Раздел:** Служебные и правовые страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** T03-01 Role matrix; T03-02 GHI/GP/Homes/Gia/GC/networks; T03-03 risks; T03-04 program links
- **Прототип:** Нет — нужен route-specific дизайн (D-T03)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Role matrix; GHI/GP/Homes/Gia/GC/networks; risks; program links.
- **Функциональность:** Матрица ролей, GHI/GP/Homes/Gia/GC/сети, риски, ссылки.
- **Связи:** главный CTA «Read Housing FAQs» → `/solution/faq` (S06); входящие CTA из: T01
- **Серверные сервисы:** CMS.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E14
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; юридическая проверка
- **Gia opening (дословно):** Would you like me to explain the difference between supporting and investing?
- **Ключевое ограничение контракта (guard):** No tax deductibility claim or investment solicitation.

#### T04 — Impact Methodology

- **ID / URL:** T04 · `/transparency/methodology`
- **English title / headline:** Impact Methodology / «How we measure progress.»
- **Назначение (RU):** Impact Methodology.
- **Раздел:** Служебные и правовые страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** T04-01 Metric definitions; T04-02 source owners; T04-03 period; T04-04 corrections; T04-05 privacy
- **Прототип:** Нет — нужен route-specific дизайн (D-T04)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Metric definitions; source owners; period; corrections; privacy.
- **Функциональность:** Определения метрик, владельцы источников, период, исправления, privacy.
- **Связи:** главный CTA «View Impact Center» → `/impact` (I01); входящие CTA из: I07
- **Серверные сервисы:** CMS.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E14
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; утверждение недостающего публичного текста модулей; верифицированные данные и источники
- **Gia opening (дословно):** Which impact metric would you like me to explain?
- **Ключевое ограничение контракта (guard):** No unsupported numbers; small cohort suppression.

#### T05 — Privacy & Consent

- **ID / URL:** T05 · `/transparency/privacy`
- **English title / headline:** Privacy & Consent / «Your participation. Your choices.»
- **Назначение (RU):** Privacy & Consent.
- **Раздел:** Служебные и правовые страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** T05-01 Policy sections; T05-02 data purposes; T05-03 rights; T05-04 retention; T05-05 contact
- **Прототип:** Нет — нужен route-specific дизайн (D-T05)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Policy sections; data purposes; rights; retention; contact.
- **Функциональность:** Политика, цели данных, права, хранение, контакт.
- **Связи:** главный CTA «Manage Privacy» → `/my-ghi/privacy` (A10); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS; финальный текст юристов.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E14
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; юридическая проверка
- **Gia opening (дословно):** Would you like to understand the public profile controls?
- **Ключевое ограничение контракта (guard):** Final jurisdiction-specific policy and actual practices required.

#### T06 — Terms & Conditions

- **ID / URL:** T06 · `/transparency/terms`
- **English title / headline:** Terms & Conditions / «Clear terms for participation.»
- **Назначение (RU):** Terms & Conditions.
- **Раздел:** Служебные и правовые страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** T06-01 Terms version; T06-02 acceptable use; T06-03 rights; T06-04 disclaimers; T06-05 contact
- **Прототип:** Нет — нужен route-specific дизайн (D-T06)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Terms version; acceptable use; rights; disclaimers; contact.
- **Функциональность:** Версия, допустимое использование, права, отказ от гарантий, контакт.
- **Связи:** главный CTA «Contact GHI» → `/contact` (T08); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS; финальный текст юристов.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E14
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; юридическая проверка
- **Gia opening (дословно):** Would you like help locating relevant terms?
- **Ключевое ограничение контракта (guard):** Counsel-approved full terms required before launch.

#### T07 — Accessibility

- **ID / URL:** T07 · `/transparency/accessibility`
- **English title / headline:** Accessibility / «A movement everyone can access.»
- **Назначение (RU):** Accessibility.
- **Раздел:** Служебные и правовые страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** T07-01 Accessibility statement; T07-02 alternate channels; T07-03 feedback; T07-04 remediation
- **Прототип:** Нет — нужен route-specific дизайн (D-T07)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Accessibility statement; alternate channels; feedback; remediation.
- **Функциональность:** Заявление, альтернативные каналы, обратная связь, remediation.
- **Связи:** главный CTA «Contact Support» → `/contact` (T08); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** CMS.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E14
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; юридическая проверка
- **Gia opening (дословно):** Would you prefer text guidance or help finding an alternative?
- **Ключевое ограничение контракта (guard):** Verify WCAG target; do not claim certified compliance.

#### T08 — Contact & Support

- **ID / URL:** T08 · `/contact`
- **English title / headline:** Contact & Support / «Let's connect.»
- **Назначение (RU):** Contact & Support.
- **Раздел:** Служебные и правовые страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** T08-01 Inquiry category; T08-02 contact; T08-03 region; T08-04 message; T08-05 privacy; T08-06 receipt
- **Прототип:** Нет — нужен route-specific дизайн (D-T08)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Inquiry category; contact; region; message; privacy; receipt.
- **Функциональность:** Категория, контакт, регион, сообщение, privacy, receipt.
- **Связи:** главный CTA «Send Inquiry» → `/get-involved/thanks` (J09); входящие CTA из: N06, T02, T06, T07
- **Серверные сервисы:** Backend: Inquiry.
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E13
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки; операционные процессы, роли, интеграции
- **Gia opening (дословно):** What would you like help with?
- **Ключевое ограничение контракта (guard):** No sensitive financial data; verified support contact required.

#### E01 — Unavailable / Not Found

- **ID / URL:** E01 · `/unavailable`
- **English title / headline:** Unavailable / Not Found / «This page is no longer available.»
- **Назначение (RU):** Страница «Unavailable / Not Found».
- **Раздел:** Служебные и правовые страницы
- **Release / phase / access:** Founding launch / 2 / Public
- **Обязательные модули (порядок как в контракте):** E01-01 Return; E01-02 search; E01-03 contact; E01-04 Gia
- **Прототип:** Нет — нужен route-specific дизайн (D-E01)
- **Утверждённый текст:** Дословно есть: headline, intro, CTA (название + цель), Gia opening. НЕТ полного публичного текста модулей: Return; search; contact; Gia.
- **Функциональность:** Return, search, contact, Gia; HTTP 404/410; не раскрывает существование приватных профилей.
- **Связи:** главный CTA «Return Home» → `/` (H01); входящие CTA из: — (в CTA контрактов не встречается; доступ через навигацию/footer)
- **Серверные сервисы:** Серверная маршрутизация (коды ответа).
- **Этап реализации:** Founding launch (phase 2); в предлагаемом плане — E14
- **Согласования:** визуальное утверждение: создать route-specific дизайн и утвердить до сборки
- **Gia opening (дословно):** Would you like help finding what you were looking for?
- **Ключевое ограничение контракта (guard):** Do not disclose private profile existence; HTTP 404/410 as appropriate.

## 7. Нерешённые вопросы по карте сайта

1. Подтвердить состав Founding (CC-10) и судьбу CTA-цепочек в более поздние фазы (CC-07, CC-08).
2. Определить структуру подменю header/footer для разделов без собственного пункта в header (Q-07).
3. Определить, что означает «фаза 1» (CC-11).
4. Маршрут `/unavailable` (E01) и коды 404/410: согласовать техническую реализацию (CC-18).
5. Получить HTML-прототипы и captures для проверки столбца «Прототип» (материал M-02).
