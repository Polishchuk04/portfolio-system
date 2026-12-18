# Головна сторінка: затверджений опис

Остаточний опис головної за рішеннями заняття 7 та уточненнями після його звірки. Якщо `docs/site-plan.html` або `docs/homepage-content-plan.md` розходяться з цим файлом, діє цей файл.

Опис цільовий: код сайту й компоненти приводяться до нього поетапно. Зміни компонентів зібрані в розділі «Майбутні завдання».

## Загальне

| № | Секція | id |
| --- | --- | --- |
| 1 | Navigation | `nav` |
| 2 | Hero | `hero` |
| 3 | About me | `about` |
| 4 | My design approach | `approach` |
| 5 | Contact | `contact` |
| 6 | Footer | `footer` |

- Текст сторінки англійською. Тексти в цьому файлі переносяться дослівно.
- Бокові поля: 24px на 375 і 768px, 80px на 1024, 1200 і 1440px. Ширина сторінки: `max-w-layout`.
- Брейкпоінти: `md` (768), `lg` (1024), `hero` (1200), `xl` (1280, стандартний), поріг ≤1000px.
- Перевірка на 320, 375, 768, 1024, 1200 і 1440px, без горизонтального скролу.

## 1. Navigation

**id:** `nav`

**Зміст**

- `Vladyslava Polishchuk` ліворуч, веде на `#hero`
- `About` → `#about`
- `Contact` → `#contact`
- `Download CV` → `/cv.pdf`; недоступне з підказкою `Coming soon`, доки немає `public/cv.pdf`, далі вмикається саме
- Пункт `Work` прихований до повернення Selected work (тижні 5–6)

**Поведінка**

- **375px:** імʼя і hamburger в один рядок, ціль натискання ≥48px (і в імені: висота посилання 48px, видиме положення імені не змінюється). Меню відкривається поверх сторінки, `Download CV` у ньому рядком під лінією. На ще вужчих екранах імʼя може переноситись, без горизонтального скролу
- **768px:** горизонтальна навігація, `Download CV` другорядною кнопкою
- **1024px:** горизонтальна навігація
- **1200px:** горизонтальна навігація
- **1440px:** горизонтальна навігація

Висота хедера мінімум 84px (`layout-header-height`), росте, якщо імʼя переноситься. Автоматичного відстеження активного пункту при прокручуванні немає. `About` і `Contact` стають активними посиланнями лише після появи відповідних секцій.

**Компоненти:** `Navigation` (всередині `Button` secondary і `Tooltip`).

## 2. Hero

**id:** `hero`

**Зміст**

- Eyebrow: `UI/UX Designer · Based in London`
- H1: `Making feature-rich digital products easier to navigate`
- Lead: `I help product teams create intuitive interfaces, simplify user journeys and bring ideas to life through interactive prototypes.`
- Основна кнопка: `Get in touch` → `#contact`
- Портрет, `aspect-portrait`

Кнопки `Explore my work` і текстового посилання `Get in touch` немає.

**Поведінка**

- **375px:** вертикально: eyebrow → заголовок → lead → кнопка на всю ширину → фото по центру (`max-w-portrait`), H1 40px
- **768px:** вертикально, той самий порядок, кнопка за шириною вмісту, H1 40px
- **1024px:** вертикально, той самий порядок, кнопка за шириною вмісту, H1 68px
- **1200px:** дві колонки: текст ліворуч, фото праворуч шириною в чверть, `gap-layout-hero-gap`
- **1440px:** дві колонки: текст ліворуч, фото праворуч шириною в чверть, `gap-layout-hero-gap`

Кнопка на всю ширину нижче `md`, від `md` — за шириною вмісту.

**Компоненти:** `Button` primary з `href`.

## 3. About me

**id:** `about`

**Зміст**

- Мітка над заголовком: `ABOUT ME` (`text-caption`, `ink-muted`)
- H2: `Before the interface,` / `there is a task to understand.` — Playfair Display 400, `text-display`, `accent`, другий рядок курсивом
- Слово `understand.` обведене рукописним овалом із хвостиком; овал не торкається літер
- Від `md` праворуч над овалом: `start here` зі стрілкою. Овал, підпис і стрілка декоративні (`aria-hidden`)
- Три картки, `rounded-card`, `p-6`, `gap-4`. Заголовки карток і `TOOLS` — малі мітки `text-caption` капсом
- Виділені фрази: Playfair Display Italic 400, `text-lead`, `leading-6`, `accent`

**Картка `MY FOCUS`** (`surface`):

> My work focuses on information architecture, navigation and interactive prototyping for web platforms and mobile applications.
>
> My process starts with understanding the *people using a product*, moves into structuring content and user flows, and ends with interactive prototypes I test and refine.

Під лінією `TOOLS`: `Figma`, `Photoshop`, `Illustrator`, іконка над назвою.

**Картка `HOW I THINK`** (`surface`):

> I pay attention to how information is organised, how users move through an interface, and where they might get confused.
>
> I look for *simpler ways to design interactions* without losing functionality and stay open to feedback.

**Картка `EDUCATION`** (фон `accent`, текст `canvas`, компактна горизонтальна): ліворуч `EDUCATION` і `UI/UX Design`, праворуч `GoIT` (Playfair Display 400, `text-heading`).

- Без фото: портрет лише в Hero

**Поведінка**

- **375px:** одна колонка: `My focus` → `How I think` → `Education`. `understand.` з нового рядка, без `start here`
- **768px:** одна колонка, той самий порядок. `understand.` у потоці заголовка, зʼявляється `start here`
- **1024px, 1200px, 1440px:** дві колонки 60/40: ліворуч `My focus` з інструментами, праворуч `How I think` і під нею `Education`; низ колонок вирівняний

**Компоненти:** не потрібні, розмітка з наявними токенами.

## 4. My design approach

**id:** `approach`

**Зміст**

- Підпис: `MY DESIGN APPROACH` (`text-caption`, `ink-muted`)
- H2: `From problem to prototype`, слово `prototype` курсивом (`font-serif text-display` 400, `accent`)
- Три етапи: курсивний номер `01`–`03`, назва (`font-serif text-heading` 400, `accent`), три дії без маркерів і курсивний результат (`font-serif text-lead`, `accent`) з тонкою бордовою стрілочкою ↳ перед ним
- **Understand**: `Explore the problem` · `Review existing solutions` · `Identify what needs to change` → `A clearly defined problem`
- **Structure**: `Define key screens` · `Establish visual hierarchy` · `Create wireframes` → `A coherent interface structure`
- **Prototype**: `Connect screens` · `Explore interaction states` · `Test and refine prototypes` → `An interactive prototype`
- Помітка `review & improve` (`text-card-title`) біля стрілки (на 768px і від 1280px праворуч від дуги, на 375 і 1024–1279px над нею). У два рядки (`review &` над `improve`) на 375–767px і на 1024–1439px, бо в один рядок вона виходила б за бокові поля; в один рядок на 768–1023px і від 1440px; бордова стрілка однією дугою веде від кінця результату назад до дії `Test and refine prototypes`, її форма однакова на всіх ширинах; шрифт і колір підпису, колір і товщина стрілки (1,5px, як і в ↳) — як у `start here` в About me, форма дуги своя; підпис без повороту
- Графіка мінімальна: одна тонка лінія `line` з бордовою точкою на початку кожного етапу

Кнопки `Get in touch` у секції немає.

**Поведінка**

- **Вужче 368px** (контент менше 320px, container query `@xs`): помітка `review & improve` разом зі стрілкою прихована, бо підпис не вміщується
- **375px:** три етапи вертикально, у кожного своя лінія, без наконечника
- **768px:** три етапи вертикально, у кожного своя лінія, без наконечника
- **1024px:** три етапи в ряд, лінія спільна, зі стрілкою в кінці
- **1200px:** три етапи в ряд, лінія спільна, зі стрілкою в кінці
- **1440px:** три етапи в ряд, лінія спільна, зі стрілкою в кінці

**Компоненти:** не потрібні, розмітка з наявними токенами.

## 5. Contact

**id:** `contact`

**Зміст**

- Мітка над слоганом: `GET IN TOUCH` (`text-caption`, `ink-muted`, капсом)
- Слоган (H2): `Have a role or project in mind?` (`font-serif text-heading font-normal`, `ink`) і під ним курсивом `I'd love to hear from you.` (`font-serif text-display font-normal`, `accent`, `text-balance`)
- Поля, усі обовʼязкові, `FormField` `tone="accent"` (межа `accent`, фон `canvas`, підпис капсом `accent`):

| Поле | Підпис | Placeholder | Допоміжний текст |
| --- | --- | --- | --- |
| Однорядкове | `Name` | `Your name` | — |
| Однорядкове | `Email` | `you@example.com` | — |
| Багаторядкове (3 рядки, розтягується по вертикалі) | `Message` | `Tell me about the role or project` | `Maximum 1,000 characters.` |

- Основна кнопка: `Send enquiry`; під час надсилання: `Sending…`
- Праворуч від кнопки: `I aim to respond within two working days.` (`text-caption`, `ink-muted`)
- Email-адреса власниці публічно не показується

**Тексти станів**

| Ситуація | Текст |
| --- | --- |
| Заголовок зведення помилок | `There is a problem` |
| Порожнє Name | `Enter your name` |
| Порожнє Email | `Enter your email address` |
| Порожнє Message | `Enter your message` |
| Неправильний формат email | `Enter an email address like name@example.com` |
| Message довше 1000 символів | `Shorten your message to 1,000 characters or fewer` |
| Успішне надсилання | `Thanks — your message is on its way. I aim to respond within two working days.` |
| Збій надсилання | `Something went wrong and the message didn't send. Try again in a moment.` |

**Поведінка форми**

- Помилки показуються після натискання `Send enquiry`, не раніше: зведення над формою, текст з іконкою біля відповідного поля.
- Під час надсилання повторне натискання кнопки заблоковане.
- Повідомлення про успіх замінює форму лише після реального успішного надсилання.
- При помилці валідації чи збої надсилання всі введені дані зберігаються.
- Перевірка на клієнті (`noValidate`, `src/lib/enquiry.ts`): порожні значення (пробіли не рахуються), формат email, ліміт 1000 символів. Після невдалої відправки фокус на зведенні помилок, його посилання переносять до полів.
- Надсилання: форма викликає Server Function `submitEnquiry` (`src/app/actions.ts`). Подія `submit` завжди скасована, дані не потрапляють в адресу. Next.js сам перевіряє `Origin` запиту.
- Серверна перевірка (`src/lib/enquiry-server.ts`) повторює всі правила клієнта на сирих даних, бо запит можна надіслати й повз форму: поля мають бути рядками; імʼя без переносів рядків і зайвих пробілів; email без пробілів у форматі `name@example.com`; повідомлення до 1000 символів. Надто довгі імʼя (понад 200) чи email (понад 254) відхиляються. Ті самі тексти помилок: сервер повертає `invalid` з повідомленням на кожне поле, форма показує їх як після клієнтської перевірки.
- Honeypot: приховане поле `website` (поза екраном і порядком Tab, `aria-hidden`, `autocomplete="off"`). Якщо воно заповнене, сервер нічого не надсилає, але відповідає успіхом, щоб бот не помітив пастки.
- Результати сервера: `sent` (успіх), `invalid` (помилки полів), `failed` (збій доставки чи некоректний запит; дані на формі лишаються, показується текст про збій). Причина збою потрапляє лише в лог сервера, без даних відвідувача.
- Обмеження частоти (`src/lib/rate-limit.ts`): після успішної валідації й honeypot не більше 3 відправок за 10 хвилин з однієї адреси (перший запис `x-forwarded-for`) і не більше 30 за годину загалом. Понад ліміт форма показує текст збою й зберігає дані, причина йде лише в лог. Невдалі валідації ліміт не витрачають. Це додатковий, негарантований рівень захисту: лічильники лежать у памʼяті одного екземпляра сервера. У Vercel serverless вони скидаються при холодному старті й перезапуску функції, а кожен екземпляр рахує окремо, тож при кількох екземплярах реальний ліміт більший, а загальна стеля 30 на годину не гарантована. Він зупиняє одного відвідувача чи простий скрипт, але не розподілений флуд. Рішення: Upstash не підключаємо. Основний ліміт — правило Vercel Firewall, налаштоване в дашборді Vercel (не в коді): Request Path `/`, Method POST, fixed window 60 секунд, 10 запитів з однієї IP-адреси, дія HTTP 429. Правило рахує всі POST на `/`, а не лише валідні відправки, тому ліміт щедріший за лімітер у коді. Три змінні середовища (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) задані у Vercel для Production. Доставку на production підтверджено: тестова заявка з живого сайту (18 грудня 2026) надійшла на пошту, змінні Production задані й підхоплені повторним деплоєм. Правило Firewall перевірено на живому сайті 18 грудня 2026 невалідними запитами (POST на `/` без `Next-Action`, листи не надсилались): запити 1–10 у вікні отримали 200, запити з 11-го — HTTP 429 (`Too Many Requests`, `x-vercel-mitigated: deny`). Відправка форми як 11-й запит дістала 429: форма за ~0,2 с показала текст збою, не зависла (кнопка знову активна, без `aria-busy`), поля Name, Email і Message зберегли введене.
- Доставка: `deliverEnquiry` (`src/lib/mail.ts`) надсилає лист через офіційний SDK Resend. Без змінних середовища або при помилці Resend кидає помилку, форма показує збій і зберігає дані.
- Resend: потрібні змінні середовища `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (локально в `.env.local`, на Vercel в Environment Variables; значення не потрапляють у код і чат). Email відвідувача йде в `replyTo`, не в `from`.

**Поведінка на ширинах**

- **375px:** мітка, слоган і форма вертикально; Name і Email одне під одним; кнопка на всю ширину, під нею рядок про відповідь
- **768px:** те саме, але Name і Email поруч у два стовпці; кнопка й рядок про відповідь в один ряд
- **1024px, 1200px, 1440px:** слоган над формою на всю ширину, Name і Email поруч, Message на всю ширину, кнопка з рядком про відповідь в один ряд

Слоган замінив колишній заголовок `Get in touch`, який тепер стоїть міткою. Розкладка «Стовпчик» обрана з чотирьох: «Дзеркало», «Стовпчик», «Сходи», «Центр».

**Компоненти:** `FormField` (`tone="accent"`, `multiline`, `hint`), `Button` primary (`loading`, `fullWidth`), `ErrorSummary`, `StatusMessage`.

## 6. Footer

**id:** `footer`

**Зміст**

- `Vladyslava Polishchuk` (`text-brand font-normal`: розмір як в імені шапки, насиченість 400; колір `canvas`)
- `UI/UX Designer · Based in London` (`text-caption`)
- `LinkedIn` ↗: адресу буде надано окремо; доти недоступне, з підказкою `Coming soon`

Фон `accent`, текст `canvas`. Закликів до співпраці (`Have a project in mind?`, `Let’s talk about how I can help.`) немає.

**Поведінка**

- **375px:** елементи вертикально
- **768px:** імʼя, під ним роль і LinkedIn в один ряд, з переносом, якщо бракує місця
- **1024px, 1200px, 1440px:** три рівні колонки: ліворуч імʼя, посередині роль (по центру сторінки), праворуч LinkedIn, притиснутий до правого краю контенту

**Компоненти:** розмітка сторінки та `TextLink` `tone="light"`.

## Відкладено: Selected work

До тижнів 5–6 секції на сторінці немає, разом із `View all projects` і без порожнього місця. `WorkCard`, обкладинки й матеріали проєктів зберігаються. id `work` зарезервований. Порядок при поверненні: FixItMate → BookwormHub → The KIDS Place.

## Посилання на нереалізоване

| Посилання | Стан |
| --- | --- |
| `#about`, `#contact` | активуються після появи секцій |
| `/cv.pdf` | файлу ще немає, посилання вмикається саме |
| LinkedIn | адресу буде надано окремо |
| Сторінки кейсів | не реалізовані, головна до тижнів 5–6 на них не посилається |
| Окрема сторінка «Про мене» | не реалізована, головна на неї не посилається |

## Майбутні завдання

Зафіксовано, ще не реалізовано. Кожна зміна компонента йде разом з історією, документацією та таблицею компонентів у CLAUDE.md.

- [x] `Navigation`: проп `hidden` для пунктів меню (спочатку `work`).
- [x] `Navigation`: `id="nav"`, імʼя веде на `#hero`.
- [x] Хедер: 84px як мінімальна висота замість фіксованої.
- [x] `Navigation`: увімкнути `About` і `Contact` після появи секцій.
- [x] `Button`: `fullWidth` — на всю ширину до `md`, від `md` за шириною вмісту.
- [x] `Button`: стан `loading`.
- [x] `FormField`: багаторядкове поле (`multiline`); правило «Лише один рядок» у CLAUDE.md оновлено.
- [x] `FormField`: допоміжний текст під полем (`hint`), показується завжди, а не лише в активному.
- [x] Зведення помилок форми (`ErrorSummary`).
- [x] Повідомлення про успіх і про збій надсилання (`StatusMessage`).
- [x] Серверна обробка форми: Server Function, повторна валідація, honeypot, обробка помилок.
- [x] Підключити Resend замість заглушки `deliverEnquiry` (`src/lib/mail.ts`).
- [x] Додати обмеження частоти запитів до форми (у памʼяті екземпляра, негарантований рівень).
- [x] Налаштувати правило Vercel Firewall у дашборді Vercel (POST `/`, 10 запитів за 60 с з IP, HTTP 429) і змінні середовища Production.
- [x] Перевірити доставку на живому сайті: тестова заявка надійшла на пошту, звичайна відправка проходить.
- [x] Перевірити Firewall на живому сайті: 429 з 11-го запиту за 60 с, форма показує збій, не зависає, дані зберігаються.
- [x] `TextLink`: світлий варіант для фону `accent`, із видимим фокусом; правило футера в CLAUDE.md оновлено.
- [ ] LinkedIn: підставити адресу в `linkedinHref` у `sections/Footer.tsx`, коли буде надана.
- [x] Каркас: секції з id, без Selected work, без кнопки `Get in touch` у My design approach, основна кнопка в hero, заголовки About me та Contact.
- [x] Сторінка: вміст About me.
- [x] Сторінка: вміст My design approach.
- [x] Сторінка: вміст Contact, новий склад футера.
- [x] Після зняття Selected work перерахувати підказки в описі `text-tooltip` у CLAUDE.md.
