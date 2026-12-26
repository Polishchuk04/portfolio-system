# Головна сторінка: затверджений опис

Остаточний опис головної за рішеннями заняття 7 та уточненнями після його звірки. Якщо `docs/site-plan.html` або `docs/homepage-content-plan.md` розходяться з цим файлом, діє цей файл.

Опис відповідає реалізованій сторінці. Selected work повернуто: опис у [work.md](work.md). Хронологія виконаних змін — у розділі «Майбутні завдання».

## Загальне

| № | Секція | id |
| --- | --- | --- |
| — | Navigation, Footer | `nav`, `footer` (див. [layout.md](layout.md)) |
| 2 | Hero | `hero` |
| 3 | About me | `about` |
| 4 | Selected work | `work` (див. [work.md](work.md)) |
| 5 | My design approach | `approach` |
| 6 | Contact | `contact` |

- Текст сторінки англійською. Тексти в цьому файлі переносяться дослівно.
- **Розподіл ролей.** Головна показує підхід до роботи, інструменти й освіту (About me, My design approach). Сторінка About ([about.md](about.md)) розкриває особистість, досвід, проєкти та інтереси. Інструменти й освіта лишаються лише на головній; біо, проєкти й особисті інтереси лише на `/about`. З About me веде посилання `More about me` на `/about`.
- **Правило переходів до контактів.** Там, де на сторінці є контактна форма (головна), CTA веде якорем на неї: кнопка hero — `#contact`. У спільній навігації (`Contact`) і в CTA сторінки About (`Contact me`) перехід веде на сторінку `/contact` ([contact.md](contact.md)).
- Бокові поля: 24px на 375 і 768px, 80px на 1024, 1200 і 1440px. Ширина сторінки: `max-w-layout`.
- Брейкпоінти: `md` (768), `lg` (1024), `hero` (1200), `xl` (1280, стандартний), поріг ≤1000px.
- Перевірка на 320, 375, 768, 1024, 1200 і 1440px, без горизонтального скролу.

## Навігація і футер

Навігація (`nav`) і футер (`footer`) спільні для всіх сторінок і описані в [docs/layout.md](layout.md).

## 2. Hero

**id:** `hero`

**Зміст**

- Eyebrow: `UI/UX Designer · Based in London`
- H1: `Making feature-rich digital products easier to navigate` (`feature-rich` не переноситься по дефісу: `whitespace-nowrap`)
- Lead: `I help product teams create intuitive interfaces, simplify user journeys and bring ideas to life through interactive prototypes.` (`simplify user journeys` — фірмове виділення, як у біо на About: `font-serif text-heading italic` `accent`)
- Основна кнопка: `Get in touch` → `#contact` (форма на цій сторінці; див. правило переходів до контактів у розділі «Загальне»)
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

- Мітка над заголовком: `About me` з класом `uppercase`, тобто `ABOUT ME` (`text-caption`, `ink-muted`)
- H2: `Before the interface,` / `there is a task to understand.` — Playfair Display 400, `text-display`, `accent`, другий рядок курсивом
- Слово `understand.` обведене рукописним овалом із хвостиком; овал не торкається літер
- Від `md` праворуч над овалом: `start here` зі стрілкою. Овал, підпис і стрілка декоративні (`aria-hidden`)
- Три картки, `rounded-card`, `p-6`, `gap-4`. Заголовки карток і `TOOLS` — малі мітки `text-caption` капсом
- Виділені фрази: Playfair Display Italic 400, `text-lead`, `leading-6`, `accent`

**Картка `MY FOCUS`** (`surface`):

> My work focuses on information architecture, navigation and interactive prototyping for web platforms and mobile applications.
>
> My process starts with understanding the *people using a product*, moves into structuring content and user flows, and ends with interactive prototypes I test and refine.

Під лінією `TOOLS`: `Figma`, `Photoshop`, `Illustrator`, `Claude Code` (офіційні значки Photoshop, Illustrator і Claude, перефарбовані в `accent`: `src/assets/*-mark.png`, `size-8`), іконка над назвою.

**Картка `HOW I THINK`** (`surface`):

> I pay attention to how information is organised, how users move through an interface, and where they might get confused.
>
> I look for *simpler ways to design interactions* without losing functionality and stay open to feedback.

**Картка `EDUCATION`** (фон `accent`, текст `canvas`, компактна горизонтальна): ліворуч `EDUCATION` і `UI/UX Design`, праворуч `GoIT` (Playfair Display 400, `text-heading`).

- Без фото: портрет лише в Hero
- Під трьома картками, ліворуч, `mt-6`: текстове посилання `More about me` → `/about` (`TextLink` `tone="default"` `size="body"`, `arrow="right"`, стрілка →, бо перехід усередині сайту)

**Поведінка**

- **375px:** одна колонка: `My focus` → `How I think` → `Education`. `understand.` з нового рядка, без `start here`
- **768px:** одна колонка, той самий порядок. `understand.` у потоці заголовка, зʼявляється `start here`
- **1024px, 1200px, 1440px:** дві колонки 60/40: ліворуч `My focus` з інструментами, праворуч `How I think` і під нею `Education`; низ колонок вирівняний

**Компоненти:** `TextLink` (`More about me`); решта — розмітка з наявними токенами.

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
- Під формою, лише в секції Contact головної (не у спільному `EnquiryForm`, бо ним користується й `/contact`): рядок `For other ways to get in touch, visit the Contact page.` (`text-caption`, `ink-muted`, `mt-6`); `Contact page` — посилання на `/contact` (`accent`, підкреслене, фокус `outline-2` `accent`). Це звичайне посилання в реченні, а не `TextLink`: `TextLink` не вживається всередині тексту.
- Email-адреса власниці на головній не показується (вона є лише на сторінці `/contact`, [contact.md](contact.md))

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
- Обмеження частоти (`src/lib/rate-limit.ts`): після успішної валідації й honeypot не більше 3 відправок за 10 хвилин з однієї адреси (перший запис `x-forwarded-for`) і не більше 30 за годину загалом. Понад ліміт форма показує текст збою й зберігає дані, причина йде лише в лог. Невдалі валідації ліміт не витрачають. Це додатковий, негарантований рівень захисту: лічильники лежать у памʼяті одного екземпляра сервера. У Vercel serverless вони скидаються при холодному старті й перезапуску функції, а кожен екземпляр рахує окремо, тож при кількох екземплярах реальний ліміт більший, а загальна стеля 30 на годину не гарантована. Він зупиняє одного відвідувача чи простий скрипт, але не розподілений флуд. Рішення: Upstash не підключаємо. Основний ліміт — правило Vercel Firewall, налаштоване в дашборді Vercel (не в коді): дві групи умов: Request Path `/` або `/contact` з Method POST, fixed window 60 секунд, 10 запитів з однієї IP-адреси на правило, дія HTTP 429 (`rate_limit`). Другу групу (`/contact`) додано разом зі сторінкою Contact ([contact.md](contact.md)); конфігурацію перевірено через Vercel CLI (`vercel firewall rules inspect`), а на живому сайті 20 грудня 2026 невалідними POST без листів: і на `/`, і на `/contact` запити 1–10 у вікні отримали 200, з 11-го HTTP 429 (`x-vercel-mitigated: deny`). Правило рахує всі POST на `/`, а не лише валідні відправки, тому ліміт щедріший за лімітер у коді. Три змінні середовища (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) задані у Vercel для Production. Доставку на production підтверджено: тестова заявка з живого сайту (18 грудня 2026) надійшла на пошту, змінні Production задані й підхоплені повторним деплоєм. Правило Firewall перевірено на живому сайті 18 грудня 2026 невалідними запитами (POST на `/` без `Next-Action`, листи не надсилались): запити 1–10 у вікні отримали 200, запити з 11-го — HTTP 429 (`Too Many Requests`, `x-vercel-mitigated: deny`). Відправка форми як 11-й запит дістала 429: форма за ~0,2 с показала текст збою, не зависла (кнопка знову активна, без `aria-busy`), поля Name, Email і Message зберегли введене.
- Доставка: `deliverEnquiry` (`src/lib/mail.ts`) надсилає лист через офіційний SDK Resend. Без змінних середовища або при помилці Resend кидає помилку, форма показує збій і зберігає дані.
- Resend: потрібні змінні середовища `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (локально в `.env.local`, на Vercel в Environment Variables; значення не потрапляють у код і чат). Email відвідувача йде в `replyTo`, не в `from`.

**Поведінка на ширинах**

- **375px:** мітка, слоган і форма вертикально; Name і Email одне під одним; кнопка на всю ширину, під нею рядок про відповідь
- **768px:** те саме, але Name і Email поруч у два стовпці; кнопка й рядок про відповідь в один ряд
- **1024px, 1200px, 1440px:** слоган над формою на всю ширину, Name і Email поруч, Message на всю ширину, кнопка з рядком про відповідь в один ряд

Слоган замінив колишній заголовок `Get in touch`, який тепер стоїть міткою. Розкладка «Стовпчик» обрана з чотирьох: «Дзеркало», «Стовпчик», «Сходи», «Центр».

**Компоненти:** `FormField` (`tone="accent"`, `multiline`, `hint`), `Button` primary (`loading`, `fullWidth`), `ErrorSummary`, `StatusMessage`. Форма винесена в спільний `EnquiryForm` (`src/components/sections/EnquiryForm.tsx`, проп `headingId`), її використовує також сторінка `/contact` ([contact.md](contact.md)). Name і Email стоять поруч, коли сама форма не вужча за близько 42rem (container query): на головній від 768px, як описано вище.

## Selected work

Секція повернута й описана в [work.md](work.md): картки опублікованих кейсів з Keystatic за `order`, `View all projects` → `/work`. Чернетки (зараз The KIDS Place) не показуються.

## Посилання на нереалізоване

| Посилання | Стан |
| --- | --- |
| `#contact` | активний: кнопка hero веде на форму головної |
| `#about` | не використовується: пункт About у шапці веде на `/about` |
| `/cv.pdf` | файлу ще немає, посилання вмикається саме |
| LinkedIn, Behance | адреси в `src/lib/profiles.ts` |
| `/work`, `/work/[slug]` | реалізовані ([work.md](work.md)); картки Selected work ведуть на кейси |
| Сторінка `/about` | реалізована й опублікована ([about.md](about.md)); пункт About у шапці веде на неї, CTA сторінки веде на `/contact` |
| Сторінка `/contact` | реалізована ([contact.md](contact.md)); пункт Contact у шапці веде на неї, `Get in touch` у hero лишається `#contact` |

## Майбутні завдання

Журнал змін (усе позначене виконано). Кожна зміна компонента йде разом з історією, документацією та таблицею компонентів у CLAUDE.md.

- [x] `Navigation`: проп `hidden` для пунктів меню (спочатку `work`).
- [x] `Navigation`: `id="nav"`, імʼя веде на `/` (верх головної; спершу вело на `#hero`).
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
- [x] Налаштувати правило Vercel Firewall у дашборді Vercel (POST `/` і `/contact`, 10 запитів за 60 с з IP, HTTP 429) і змінні середовища Production.
- [x] Перевірити доставку на живому сайті: тестова заявка надійшла на пошту, звичайна відправка проходить.
- [x] Перевірити Firewall на живому сайті: 429 з 11-го запиту за 60 с, форма показує збій, не зависає, дані зберігаються. Для `/contact` перевірено 20 грудня 2026 (429 з 11-го запиту).
- [x] `TextLink`: світлий варіант для фону `accent`, із видимим фокусом; правило футера в CLAUDE.md оновлено.
- [x] LinkedIn: адреса в `src/lib/profiles.ts`, використана у `sections/Footer.tsx` і на сторінці Contact.
- [x] Сторінка `/contact` ([contact.md](contact.md)): форма винесена в спільний `EnquiryForm`; пункт Contact у шапці веде на `/contact`, секція Contact на головній лишається.
- [x] Каркас: секції з id, без Selected work, без кнопки `Get in touch` у My design approach, основна кнопка в hero, заголовки About me та Contact.
- [x] Сторінка: вміст About me.
- [x] Сторінка: вміст My design approach.
- [x] Сторінка: вміст Contact, новий склад футера.
- [x] Сторінка `/about`: чотири секції `AboutIntro`, `AboutExperience`, `AboutFacts`, `AboutCta` у `src/components/sections/`, склад у `src/app/(site)/about/page.tsx`; фінальний дизайн затверджено й опубліковано (типографіка Introduction, список проєктів в Experience, стрілка й колонки в Beyond design, CTA `Let's connect.` з кнопкою `Contact me`).
- [x] Після зняття Selected work перерахувати підказки в описі `text-tooltip` у CLAUDE.md.
- [x] Selected work повернуто на головну (дані з Keystatic), сторінки `/work` і `/work/[slug]`, пункт Work у навігації.
