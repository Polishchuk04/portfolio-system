# Сторінка Contact: затверджений опис

Адреса: `/contact`. Шапка (`nav`) і футер (`footer`) спільні для всіх сторінок ([layout.md](layout.md)); сторінка їх не повторює й віддає лише `<main>`. Текст англійською. Візуальний орієнтир: затверджений скриншот концепції (композиція, пропорції, типографіка). Де скриншот розходиться з цим описом (лічильник символів, вигляд полів, текст біля кнопки, кути панелі), діє цей файл.

Це рішення відображено в `docs/site-plan.html` (сторінка `/contact` у переліку реалізованих). Секція Contact на головній лишається, форма на обох сторінках спільна.

## Загальне

| № | Секція | id | Заголовок (id) |
| --- | --- | --- | --- |
| 1 | Intro (бордова панель) | `contact-intro` | `h1`, `contact-intro-heading` |
| 2 | Форма | `contact-form` | `h2`, `contact-form-heading` |

- Кожна секція: `<section id=… aria-labelledby=…>`. id не збігаються з id головної (`contact`) й About.
- Порядок у DOM: Intro, потім Form (на вузьких екранах так само вертикально).
- Відступи як у About/Hero: зверху `pt-layout-hero-top`, знизу `pb-layout-section-gap`.
- `title`: `Contact — Vladyslava Polishchuk`; `description` у `metadata` сторінки.
- Ширини перевірки: 320, 375, 768, 1024, 1200 і 1440px, без горизонтального скролу.

## 1. Intro

**id:** `contact-intro`

**Зміст**

- Панель: фон `accent`, текст `canvas`, `rounded-card`, внутрішні відступи `p-6`, від `xl` `p-8`; висота за рядком сітки (панель і форма однакової висоти на десктопі).
- Мітка: `CONTACT` усередині панелі (`text-caption uppercase`, суцільний `canvas`, без прозорості).
- `h1`: `Let's turn ideas` і курсивом `into possibilities.` (`font-serif text-display font-normal`, `canvas`).
- Курсивний рядок: `Open to new opportunities` (`font-serif text-card-title italic`) із круглим маркером перед ним (кільце `size-4 rounded-full border border-canvas/40`, усередині крапка `size-2 bg-canvas`, `aria-hidden`).
- Текст: `I'd welcome the opportunity to discuss UI/UX and product design.` (`text-body`, `max-w-lead`; від `xl` шириною `w-2/3` панелі, природно на два рядки).
- Курсивний рядок і основний текст розподілені рівномірно між `h1` і блоком посилань: три однакові проміжки (автоматичні відступи, мінімум `pt-6`/`py-6`); блок посилань притиснутий до низу панелі, усередині її відступу.
- Мітка `FIND ME ONLINE` над посиланнями (`text-caption uppercase text-canvas/70`, звичайна вага, `mb-2`).
- Посилання (`ul`, `aria-label="Profiles"`): `LinkedIn` і `Behance`, окремі рядки на всю ширину панелі, `text-body`, стрілка ↗ праворуч, тонкий розділювач `border-canvas/30` над кожним рядком і під останнім. Кожен рядок ≥48px.
  - LinkedIn: https://www.linkedin.com/in/vladyslavapolishchuk/
  - Behance: https://www.behance.net/v_polishchuk
  - Зовнішні, відкриваються в новій вкладці (`target="_blank"`, `rel="noopener noreferrer"`).
  - Адреси зберігаються в одному місці й використовуються також у Footer (замість `linkedinHref = null`).
- Блок `EMAIL` між текстом і `FIND ME ONLINE` (`CopyEmail`, `src/components/sections/CopyEmail.tsx`; адреса `contactEmail` у `src/lib/profiles.ts`): мітка `EMAIL` (`text-caption uppercase text-canvas/70`), адреса посиланням `mailto:` (`text-card-title`, `canvas`, підкреслена, ціль ≥48px, на вузьких екранах переноситься) і кнопка `Copy email` (контур `border-canvas/40`, hover — суцільний `canvas`, `rounded-control`, `min-h-12`, іконка `size-4`; після копіювання `Copied`, 2,5 с, `role="status"` для скрінрідерів; при відмові `Copy failed`). Адреса і кнопка в одному рядку, якщо вистачає місця, інакше кнопка під адресою. Переходи 200 мс: на hover підкреслення адреси плавно зникає, а контур кнопки стає суцільним; натискання — `opacity-80`; контур фокуса зʼявляється одразу. Це секційна розмітка, не компонент системи. Нових токенів немає: контур кнопки — наявний `canvas/40`.
- Email відвідувача в формі — окремо; адреса власниці показана лише на `/contact` (не на головній, не в метаданих).

**Компонент:** `TextLink` з новим варіантом `layout="row"` (на всю ширину, розділювач, стрілка праворуч; `tone="light"`). Недоступний стан і `Tooltip` `Coming soon` зберігаються як запасний, якщо адресу буде прибрано. Зміна компонента йде разом з історією, mdx і таблицею в `CLAUDE.md`.

## 2. Form

**id:** `contact-form`

**Зміст**

- `h2`: `Get in touch` (`font-serif text-display font-normal`, `accent`; як `h1` панелі). Верх заголовка вирівняний з верхом `h1` панелі, а не з міткою `CONTACT`: невидима копія мітки над заголовком (`xl:pt-8` як відступ панелі) дає ту саму висоту без довільних відступів; оптичний верх літер різних кеглів збігається приблизно.
- Форма: спільний компонент `EnquiryForm` (`src/components/sections/EnquiryForm.tsx`, проп `headingId`), той самий, що в Contact на головній, без дублювання коду. Поля `FormField` `tone="accent"`: Name, Email, Message з placeholder і підказкою `Maximum 1,000 characters.`; кнопка `Send enquiry` / `Sending…`; поруч `I aim to respond within two working days.`; тексти помилок, успіху й збою, валідація, honeypot `website`, Server Function `submitEnquiry`, Resend, обмеження частоти: без змін ([homepage.md](homepage.md), розділ Contact).
- Лічильник `0 / 1000` зі скриншота не додається: лишається підказка.
- Розкладка полів у спільній формі визначається шириною самої форми (container query, поріг близько 42rem): у вузькій колонці Name і Email одне під одним, у широкій (головна) поруч, як зараз.

**Компоненти:** `FormField`, `Button`, `ErrorSummary`, `StatusMessage` (усередині `EnquiryForm`).

## Поведінка на ширинах

- **320px, 375px, 768px, 1024px, 1200px:** вертикально: панель, під нею форма на всю ширину контенту. На 320px і 375px панель з `p-6`; `possibilities.` вміщується в панель, горизонтального скролу немає (перевірено).
- **1280px (`xl`) і 1440px:** дві рівні колонки: панель ліворуч, форма праворуч, `gap-layout-hero-gap`; Name і Email одне під одним.
- Кнопка `Send enquiry` на всю ширину нижче `md`, далі за шириною вмісту.

## Звʼязок з рештою сайту

- `Navigation`: пункт `Contact` веде на `/contact` (було `/#contact`). Активний пункт визначається за маршрутом: на `/contact` він підкреслений і має `aria-current="page"` ([layout.md](layout.md)).
- CTA `Contact me` на About веде на `/contact`.
- Кнопка `Get in touch` у hero лишається `#contact` (секція на головній).
- Footer без змін, крім адреси LinkedIn. На цій сторінці LinkedIn виходить двічі (панель і футер), це свідоме рішення.

## Безпека та інфраструктура

- Server Function викликається з адреси сторінки, тому правило Vercel Firewall `Rate limit POST to root` має дві групи умов: POST `/` і POST `/contact` (fixed window 60 с, 10 запитів з однієї IP, HTTP 429). Конфігурацію перевірено через Vercel CLI 20 грудня 2026. Лімітер у памʼяті (`src/lib/rate-limit.ts`) лишається додатковим рівнем.
- Тестові відправки з реальною доставкою на пошту лише після окремої згоди.

## Токени

Нових токенів немає. Потребує запису в `CLAUDE.md` лише напівпрозорі `canvas/30` (розділювачі рядків), `canvas/40` (контур маркера) і `canvas/70` (мітка `FIND ME ONLINE`, контраст ≈5,7:1) (як `accent-darkened` і `accent-glow`); круглий маркер `size-4`/`size-2` додається в перелік декоративної графіки.

## Стан реалізації

- Сторінка, `EnquiryForm`, `TextLink layout="row"` (історія, mdx), `Navigation` (`/contact`), CTA на About, адреси профілів у `src/lib/profiles.ts` (також у Footer) реалізовані.
- Документація синхронізована: `CLAUDE.md`, `homepage.md`, `layout.md`, `about.md`, `site-plan.html`.
- Правило Vercel Firewall для POST `/contact`: налаштоване, перевірене через Vercel CLI і на живому сайті 20 грудня 2026 (запити 1–10 отримали 200, з 11-го HTTP 429).
- Тестові відправки з живого сайту (20 грудня 2026): по одному повідомленню з `/contact` і з головної, обидві показали успіх.
