@AGENTS.md

# Портфоліо: дизайн-система і сайт

Портфоліо UI/UX-дизайнерки Vladyslava Polishchuk. Текст сайту й Storybook англійською, спілкування зі мною українською.

## Стек

- Next.js 16.5.1 (App Router, `cacheComponents`), React 19.3.1, TypeScript 5.
- GSAP (`gsap`, `@gsap/react`): поява при скролі та картки; перший екран — CSS. Правила в розділі «Анімації».
- Keystatic (`@keystatic/core`, `@keystatic/next`): адмінка контенту; на живому сайті GitHub-режим, локально за замовчуванням local mode.
- Tailwind CSS 4.3.3: токени в `@theme`, файлу `tailwind.config` немає.
- Storybook 11 (`@storybook/nextjs-vite`, addon-docs, addon-a11y).
- Команди: `npm run dev` (3000, лише на цьому компʼютері: `-H 127.0.0.1`, бо в local mode адмінка пише файли без входу; адмінка на `/keystatic`), `npm run storybook` (6006), `npm run lint`, `npm run build`, `npm run build-storybook` (у `public/storybook`, не комітиться).

## Git і публікація

- Уся робота в гілці `main`. Нових гілок не створюй, поки я прямо не попрошу.
- Коміт лише після мого підтвердження. Перед комітом візуальної зміни покажи превʼю.
- Пуш у `main` публікує сайт (Vercel). Перед кожним пушем окремо питай мене; згода на коміт не є згодою на пуш.
- Продакшн-деплой, promote і rollback лише після мого «так».

## Дизайн-система: головна заборона

- Не додавай довільних кольорів, розмірів шрифту, радіусів і відступів. Жодних hex у компонентах і класів з довільними значеннями (`w-[13px]`).
- Новий чи змінений токен потребує мого погодження. Тоді в тій самій зміні синхронізуй:
  - `src/app/globals.css`;
  - Foundations/Tokens (`src/foundations/Tokens.mdx`);
  - цей файл;
  - розділ «Токени системи» у `.claude/skills/storybook/SKILL.md`;
  - рішення в `docs/design-tokens-draft.md`.
- Джерело значень: `src/app/globals.css`. `docs/design-tokens-draft.md` пояснює рішення; якщо він розходиться з кодом, діє код.

## Токени

### Кольори (стандартні кольори Tailwind скинуті)

| Токен | Значення | Використання |
| --- | --- | --- |
| `accent` | `#800e13` | посилання, заголовки, основна кнопка, фокус |
| `canvas` | `#fefefe` | фон сторінки, текст на `accent` та в підказці |
| `ink` | `#252525` | основний текст |
| `ink-muted` | `#6b625d` | другорядний і недоступний текст, межі полів, фон `Tooltip` |
| `line` | `#ddd2cb` | лише декоративні лінії |
| `surface` | `#f7f3f1` | фон полів, hover і disabled |
| `danger` | `#d71920` | лише помилки |

Похідні від `accent`, не нові кольори: `accent-darkened` (на 20% темніший, hover основної кнопки), `accent-glow` (підсвітка 22%, фокус поля). Також напівпрозорі варіанти `canvas` на фоні `accent` (сторінка Contact): `canvas/30` для розділювачів рядків, `canvas/40` для контуру маркера й кнопки `Copy email`, `canvas/70` для мітки `FIND ME ONLINE` (контраст ≈5,7:1); мітка, текст і маркер на панелі — суцільний `canvas`.

### Текст (стандартні розміри Tailwind скинуті)

| Клас | Розмір / насиченість | Використання |
| --- | --- | --- |
| `text-tooltip` | 13px / 400 | лише підказки |
| `text-caption` | 15px / 400 | описи, пояснення під полями й кнопками |
| `text-body` | 16px / 400 | основний текст, кнопки, меню |
| `text-card-title` | 18px / 400 | назва проєкту |
| `text-brand` | 20px / 600 | імʼя в шапці; у футері з насиченістю 400 |
| `text-lead` | 22px / 400 | вступний абзац |
| `text-heading` | 28px / 600 | заголовки секцій, з `font-serif` |
| `text-display` | 68px (40px на ≤1000px) / 700 | головний заголовок, з `font-serif` |

`text-tooltip` оголошений один раз, у `Tooltip`, але це повторюваний токен: через універсальний компонент його використовують меню, «Download CV», `TextLink`, картки й кнопки.

Шрифти (`src/app/fonts.ts`): `font-sans` Inter, `font-serif` Playfair Display.

У секціях сторінки `font-serif` використовується також: заголовки секцій About me і My design approach — `text-display font-normal`; слоган Contact — питання `text-heading font-normal` (`ink`) і курсивна відповідь `text-display font-normal` (`accent`); на сторінці About: `h1` як у Hero, слогани секцій `text-display font-normal`, виділення в біо Introduction `text-heading`, в Experience `text-lead`, CTA — перший рядок `text-heading` (`ink`) і `Let's connect.` `text-display` курсивом (`accent`), докладніше в [docs/about.md](docs/about.md); назви етапів — `text-heading font-normal`; виділені фрази й результати етапів — `text-lead italic`; номери етапів і помітки зі стрілкою (`start here`, `review & improve`) — `text-card-title italic`; на `/work` і в кейсах (у кейсі без мітки: `h1` — назва `text-display` і підзаголовок `font-serif text-heading italic` `accent` у колонці поруч з обкладинкою (від 1024px 7/5 із 12, від 1280px 6/6; колонка на всю висоту обкладинки: назва й опис угорі, метадані внизу (`mt-auto`))): мітка капсом (`text-caption uppercase`, `ink-muted`) над `h1` `text-display font-normal` (`accent`; так само мітка й `h2` у Selected work на головній), заголовки секцій кейсу — `text-heading font-normal` (`accent`), `Other work` — бордова мітка капсом (`text-caption uppercase`, `accent`), підзаголовки — `text-card-title`, вступ кейсу — `text-lead`.

### Форма та layout

- Радіуси: `rounded-control` 6px (кнопки, поля), `rounded-card` 12px (картки, зображення). `rounded-full` лише для круглих декоративних елементів (крапка етапу в My design approach, фактів на About, колонок Design Solution і пунктів The Challenge кейсу), не для кнопок, полів і карток.
- Пропорції: `aspect-cover` 1230/411, `aspect-portrait` 17/20, `aspect-case-cover` 4/3 (обкладинка `WorkCard`: зображення заповнює рамку, `object-cover`: різниця пропорцій зрізається по краях, без спотворення).
- Брейкпоінт: `hero` 75rem (1200px).
- Лише на рівні сторінки, не в компонентах: `layout-gutter` 80px (24px на ≤1000px), `layout-hero-gap` 80px, `layout-hero-top` 48px, `layout-section-gap` 64px (нижній відступ hero та секцій), `layout-header-height` 84px, `max-w-layout` 1440px, `max-w-lead` 42rem, `max-w-portrait` 24rem.

### Відступи й розміри

- Відступи: кроки `2`, `3`, `4`, `6`, `8` (8, 12, 16, 24, 32px).
- `12` (48px) лише для висоти кнопок, полів і посилань (`h-12`, `min-h-12`).
- Іконки `size-4`, трикутник підказки `size-2`. Виняток: тонка іконка `TextLink` з `compact` (LinkedIn у футері) — `size-3.5` (14px), stroke-width 1.5, без прозорості.
- Декоративна графіка в секціях сторінки (`aria-hidden`, не інтерактивна), лише кроками цієї шкали: рукописні стрілки, овал і значки інструментів `size-8` (32px), знак Figma `h-8 w-6` (24×32px, пропорція знака), стрілка результату етапу `size-4`, крапка етапу `size-2 rounded-full`. Овал і стрілки зміщуються відступами цієї ж шкали. На сторінці About також: короткий розділювач між абзацами `h-px w-8 bg-accent` і заокруглена стрілка біля `equally important` 64×32px з двох половинок `size-8`. На сторінці Contact: круглий маркер перед `Open to new opportunities` на бордовій панелі: кільце `size-4 rounded-full border border-canvas/40` з крапкою `size-2 bg-canvas`. Інших розмірів не вводь. Службові значення позиціонування всередині `Tooltip` не переносити в інші місця.

## Адаптивність

Ширини курсу в класах Tailwind: 375 — без префікса, 768 — `md:`, 1024 — `lg:`, `xl:` — стандартний, від 1280px; 320 і 1440 — ширини перевірки без власного префікса (320 — найвужчий екран). `hero:` (1200px) — лише для hero. `sm:` і `2xl:` не використовуй.

| Поріг | Що змінюється |
| --- | --- |
| ≤1000px | `text-display` 40px, `layout-gutter` 24px |
| `lg` (1024px) | `Navigation`: нижче — мобільне меню, від — меню в шапці; картки проєктів і етапи My design approach: нижче — одна колонка, від — три в ряд |
| `hero` (1200px) | hero: нижче — вертикально, від — дві колонки |

- Hero від 1200px: текст ліворуч, портрет праворуч шириною в чверть, `gap-layout-hero-gap`. Не використовуй для нього `lg:`.
- Hero вужче 1200px: текст, під ним портрет по центру (`max-w-portrait`), `gap-8`.
- Портрет завжди `aspect-portrait`; головний акцент на тексті, він іде першим.
- Перевіряй зміни layout на 320, 375, 768, 1024, 1200 і 1440px, без горизонтального скролу.

## Секції сторінки

Форма Contact — спільний `EnquiryForm` у `src/components/sections/EnquiryForm.tsx` (проп `headingId`), її використовують секція головної й сторінка `/contact`; усю логіку форми змінюй лише там. Рядок `For other ways to get in touch, visit the Contact page.` під формою стоїть лише в секції Contact головної (`Contact.tsx`), не в `EnquiryForm`. Кожна секція головної — окремий компонент у `src/components/sections/`; `page.tsx` лише складає їх. Секції не є компонентами дизайн-системи: історій і сторінок у Storybook для них не створюй. Ширина контенту й відстані між секціями — лише через токени розкладки.

- Шапка і футер — лише в `src/app/site-shell.tsx` (його використовує `src/app/(site)/layout.tsx`), сторінки їх не повторюють. `body` — `flex min-h-dvh flex-col`, обгортка сторінки `flex-1`: на коротких сторінках футер прилягає до низу viewport, на довгих лишається в потоці після контенту (без `fixed`/`absolute`).
- Сторінка 404 — `src/app/(site)/not-found.tsx` (`404`, `h1` `Page not found.` `text-display font-normal` `accent`, `text-lead`, `Button` `Back to home`), докладніше в [docs/layout.md](docs/layout.md).

## Компоненти

Дев'ять компонентів у `src/components/<Назва>/`: `<Назва>.tsx`, `<Назва>.stories.tsx` (одна інтерактивна історія `Playground` з Controls; `Navigation` має ще закріплені стани: `/`, `/work`, `/about`, `/contact`, мобільне меню закрите й відкрите), `<Назва>.mdx`. `className` компоненти не приймають (`Tooltip` теж). Зміна компонента означає оновлення історії, документації й цієї таблиці.

| Компонент | Варіанти та пропси | Стани | Правила |
| --- | --- | --- | --- |
| `Button` | `variant` `primary`/`secondary`, `size` `md`/`lg`, `href`, `disabled`, `disabledReason`, `loading`, `loadingLabel`, `fullWidth` | default, hover, focus, loading, disabled | Одна основна кнопка на екран або секцію. `disabledReason=""` лише коли причину пояснює `Tooltip`. `fullWidth` — на всю ширину нижче `md` |
| `FormField` | `label`, `tone` `neutral`/`accent`, `multiline`, `hint`, `placeholder`, `error`, `errorText`, `disabledReason` та атрибути `input`/`textarea` | default, hover, focus, заповнене, error, disabled | Один рядок, а з `multiline` — багаторядкове поле з розтягуванням лише по вертикалі; `placeholder` не замінює підпис; `accent` — у секції Contact |
| `WorkCard` | `cover` (`{ src, width, height, unoptimized? }`), `coverAlt`, `title`, `description`, `role`, `year`, `tags`, `headingLevel` `2`/`3`, `variant` `default`/`detailed`, `href`, `unavailableReason` | default, hover, focus, disabled (без `href`) | Без вкладених кнопок і посилань; заголовок рівня 3 під заголовком секції рівня 2, рівня 2 одразу під `h1` сторінки. Обкладинка в рамці `aspect-case-cover` 4/3, заповнює її (`object-cover`), краї зрізаються без спотворення; тонка межа `line`, щоб світла обкладинка не зливалася з фоном (так само обкладинка в шапці кейсу) |
| `Navigation` | `active` (необовʼязковий: без нього пункт береться з маршруту через `usePathname`), `unavailable`, `hidden`, `cvHref` (`null`, поки файлу немає); адреси пунктів: `/work`, `/about`, `/contact` | default, hover, pressed, focus, active, unavailable, відкрите меню | Один раз на сторінці; бокові поля задає сторінка |
| `TextLink` | `size` `body`/`caption`, `tone` `default`/`light`, `arrow` `up-right`/`right`/`left`/`none`, `layout` `inline`/`row`, `compact`, `href`, `disabled`, `disabledReason`, `current` | default, hover, pressed, focus, disabled | Окремі дії («Get in touch»); не основна дія й не всередині тексту; `light` — на фоні `accent` (футер); `row` — рядок на всю ширину з розділювачем і стрілкою в кінці (профілі на Contact); адреси `http(s)://` відкриваються в новій вкладці; стрілка за призначенням: `up-right` ↗ (за замовчуванням) — лише для зовнішніх посилань (LinkedIn, Behance), `right` → — для переходів усередині сайту («More about me»), `none` — без стрілки (About і Contact у футері), `left` ← (перед текстом) — повернення назад («All work» у кейсі) |
| `ErrorSummary` | `errors` (`id` поля й `message`), `title`, `ref` | прихований, показаний, фокус | Над формою після невдалої відправки; кожне повідомлення — посилання на поле; текст біля поля дублює `FormField` |
| `StatusMessage` | `status` `success`/`failure`, `children`, `ref` | успіх, збій, фокус | Результат надсилання форми: успіх замінює форму, збій стоїть над нею, дані лишаються |
| `ImageLightbox` | `image` (`{ src, width, height, unoptimized? }`), `alt`, `sizes` | default, hover, pressed, focus, відкритий | Зображення в тексті кейсу: клік відкриває на весь екран (нативний модальний `dialog`, Escape і `Close`, фокус повертається); зображення без обрізання, високі прокручуються |
| `Tooltip` | `id`, `text`, `position` `fixed`/`cursor`, `inset`, `fill` | прихований, показаний, закритий | Лише пояснення недоступного; усередині один фокусований елемент |

## Вигляд і поведінка

- `Button` secondary: бордові текст і межа, без заливки. Це дизайнерське рішення, не замінюй на `ink` чи `ink-muted`. Hover: `surface`.
- `Button` primary hover: `accent-darkened` з плавним переходом.
- `Button` loading: ті самі колір і межа, що в default, без hover, курсор `progress`; напис `loadingLabel`; `aria-busy` і `aria-disabled`, у порядку Tab залишається, повторні натискання заблоковані.
- Форма Contact: помилки лише після `Send enquiry` (`noValidate`, власна перевірка в `src/lib/enquiry.ts`): `ErrorSummary` над формою з фокусом на ньому, біля поля текст з іконкою, `aria-invalid`. Дані при помилці не очищаються. Дані йдуть у Server Function `submitEnquiry` (`src/app/actions.ts`), яка повторно перевіряє всі поля на сервері (`src/lib/enquiry-server.ts`), має honeypot-поле `website` і повертає `sent`/`invalid`/`failed`. Доставка — `deliverEnquiry` (`src/lib/mail.ts`) через Resend; змінні `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` читаються лише на сервері; email відвідувача в `replyTo`; успіх показується лише після відповіді Resend без помилки, інакше збій. Обмеження частоти (`src/lib/rate-limit.ts`): 3 відправки за 10 хвилин з однієї адреси й 30 за годину загалом; лічильники в памʼяті екземпляра сервера, тому на Vercel це негарантований додатковий рівень (скидається при перезапуску, не спільний між екземплярами). Понад ліміт показується той самий збій. Основний ліміт дає правило Vercel Firewall у дашборді (POST `/` або `/contact`, 10 запитів за 60 с з IP, HTTP 429; перевірено на живому сайті для `/` і `/contact`: 429 з 11-го запиту, форма показує збій і зберігає дані), Upstash не підключаємо.
- `FormField`: `neutral` — межа `ink-muted`, фон `surface`, hover — межа `accent`; `accent` (Contact) — межа `accent`, фон `canvas`, підпис `text-caption` капсом `accent`, hover — тонка внутрішня лінія 1px `accent` на 85% поруч із межею, без зміни заливки й без підсвітки; focus — повна внутрішня лінія (рамка 2px разом) і єдиний стан із `accent-glow`; error — `danger`, іконка й повідомлення; disabled — пунктирна межа й пояснення.
- Pressed (`TextLink`, меню, імʼя, «Download CV»): `active:opacity-80`; контраст тексту лишається не менше 4,5:1 (`accent` на `canvas` ≈6,7:1, `canvas` на `accent` ≈7,1:1).
- Меню: hover — тонке підкреслення; активний пункт — постійне бордове підкреслення, насиченість 400, `aria-current="page"`; на сайті активний пункт береться з маршруту (`/about` — About, `/contact` — Contact, на `/` жоден), у шапці й у мобільному меню. Мобільне меню відкривається поверх сторінки, «Download CV» у ньому рядком під лінією.
- `WorkCard` (лише з `href`): у спокої назва й стрілка ↗ бордові; hover лише на самій назві зі стрілкою (не на всій картці) і фокус картки: назва трохи збільшується (`scale-105`) з тонким підкресленням, стрілка збільшується (`scale-125`), як у `TextLink`; з reduced motion масштаб не змінюється.
- `WorkCard` `variant="detailed"` (усі картки проєктів на сайті: Selected work на головній, `/work`, Other work у кейсі): усі теги (категорія перша) й рік над назвою (`text-caption`, `ink-muted`, довгий рядок переноситься), посилання-назва таке саме, як у звичайній картці (повна назва, ↗), опис `text-body` `ink-muted`, роль унизу під лінією `line`; картка в рамці `line` (`rounded-card`, `p-4`).
- `WorkCard` disabled: обкладинка й назва без акцентного кольору, стрілки, підкреслення й збільшення.
- `TextLink` hover: підкреслення лише тексту, стрілка збільшується (і при фокусі). З `compact` замість символу ↗ — лінійна іконка ArrowUpRight з `gap-1` (разом із власними полями іконки ≈8px від тексту; крок `1` лише тут).
- `Tooltip`: фон `ink-muted`, текст `canvas`, без рамки й тіні.
  - `fixed` (кнопка, меню, `TextLink`): під елементом впритул, з трикутником; `inset` — одразу під текстом.
  - `cursor` (картки, рядок «Download CV» у мобільному меню): біля курсора після 200 мс спокою, без трикутника: праворуч на 24px і нижче на 12px, біля краю екрана — з іншого боку. Миша саме на тексті — одразу під ним по центру, з трикутником (якщо знизу немає місця — біля курсора). Клавіатура й дотик — під елементом.
  - Не змінюй позиціонування й затримку `Tooltip` без мого погодження.
- Недоступне на сайті (немає сторінки чи файлу): приглушене, без переходу, без постійних підписів; «Coming soon» лише в `Tooltip`.
- «Download CV» вмикається сам, коли зʼявиться `public/cv.pdf` (перевірка під час збірки).
- Footer (секція `sections/Footer.tsx`, не компонент системи): смуга `accent` на всю ширину, текст `canvas`, без кнопок і закликів до співпраці. Три рівні колонки від 1024px: ліворуч імʼя (`text-brand font-normal`, колір `canvas`; посилання на `/`, верх головної, як імʼя в шапці; hover — підкреслення, фокус — контур `canvas`), посередині роль (`text-caption`, по центру сторінки), праворуч, до правого краю контенту, `About` → `/about`, `Contact` → `/contact` (`TextLink` `tone="light"` `arrow="none"`, без стрілок, у `nav` з `aria-label="Footer"`; посилання на відкриту сторінку має `aria-current="page"` через `current`, без зміни вигляду) і LinkedIn (`TextLink` `tone="light"`; адреса в `src/lib/profiles.ts`, спільна зі сторінкою Contact).

## Анімації (ДЗ7)

- Перед будь-якою зміною анімацій чи переходів використай скіл `portfolio-motion` (`.claude/skills/portfolio-motion/SKILL.md`): фактична реалізація, тривалості, reduced motion, перевірка адаптивності й продуктивності. Зміна реалізації означає оновлення скіла й цього розділу.
- Інструменти: **CSS** (`globals.css`) — поява першого екрана кожної сторінки; **GSAP** — поява при скролі та послідовна поява карток кейсів; **Tailwind** — мікровзаємодії (hover, focus, pressed тощо). Перший екран не переводь на GSAP: скрипт запускається пізно, і на повільному мобільному LCP був 3,3–3,5 с замість ≤1,65 с.
- GSAP імпортуй лише з `src/lib/gsap.ts` (там реєструються `useGSAP` і `ScrollTrigger`), лише в клієнтських компонентах; анімації — через `useGSAP` зі `scope`. Офіційні скіли GSAP — `.agents/skills/gsap-*`.
- Тривалості: поява 500–800 мс, мікровзаємодії 150–300 мс, увесь вихід першого екрана — до 1,5 с, crossfade між сторінками — близько 200 мс.
- Reduced motion (системне налаштування, окремого перемикача на сайті немає): жодного переміщення, масштабування, розкриття чи промальовування; проявлення (opacity), зміна кольору й crossfade лишаються. Як реалізовано:
  - перший екран (CSS): `intro-fade` за замовчуванням, `intro-rise` лише в `prefers-reduced-motion: no-preference`; фото й обкладинки лише проявляються завжди;
  - скрол (`ScrollReveal`, `gsap.matchMedia`): усе, і картки, лише проявляється; лінії не промальовуються; показане не грає вдруге після зміни налаштування;
  - мікровзаємодії: масштаб лише з `motion-safe:`; кнопки не змінюють розмір ніколи; `Tooltip` зберігає коротке проявлення (не став `motion-reduce:transition-none` на прозорість).
- Поява не повинна погіршувати LCP і CLS; початковий PageSpeed: Performance 100 (Mobile і Desktop), LCP 1,7 с / 0,2 с, CLS 0.
- Мікровзаємодії: 200 мс, утиліти `transition-states` (колір, фон, межа, підкреслення, прозорість) і `transition-field` у `globals.css`; контур фокуса без переходу; pressed — `active:opacity-80` (не дублюй на обгортці); масштаб лише з `motion-safe:`; disabled і loading без переходів. Не став `transition-colors`: він анімує й контур.
- Перехід між сторінками: React `ViewTransition` у `components/motion/PageCrossfade.tsx` (лише `(site)` layout), crossfade всього екрана 200 мс без зсувів, лишається з reduced motion; GSAP для цього не використовуй. «Назад»/«вперед» браузера React не анімує. Позначка всередині `ViewTransition` мусить лишатися в потоці й змінювати ширину з кожною адресою (без `absolute`, `sr-only` і `key`): інакше React скасовує перехід і сторінка зʼявляється миттєво. Шапка (`#nav`) має власний `view-transition-name: site-header` без руху групи (`globals.css`) і не блимає.
- Зміна мікровзаємодії компонента означає оновлення Storybook (історія й MDX).
- Перший екран: елементи позначаються `data-intro="word|text|action|image"` і за потреби `data-intro-step="1…6"`; заголовок по словах — серверний `components/motion/Words.tsx` (`start` — скільки слів було перед шматком). Таймінги лише в `globals.css`; на Contact швидший темп (`data-intro-pace="fast"` на `main`, близько 1 с). Фото й обкладинки лише проявляються (без розкриття згори вниз: рішення власниці).
- Поява при скролі: `components/motion/ScrollReveal.tsx` (GSAP + ScrollTrigger, 600–800 мс, без паралаксу, кожен елемент один раз за відвідування). Позначаються окремі елементи, не секції: `data-reveal="text|words|line|image"` (заголовок `words` — з серверним `RevealWords`), `data-reveal-line` — лінія всередині блоку. Елементи в одному ряду йдуть по черзі; видимі при відкритті не чіпаються. Картки кейсів на головній і `/work` (проп `reveal` у `WorkCards`): 600 мс, інтервал 100 мс; на `/work` видимі одразу картки грає CSS (`data-intro="card"`), бо GSAP запізнюється. Other work у кейсі без появи.
- Стан: ДЗ7 завершено 26.12.2026 (GSAP, появу першого екрана, блоків і карток, мікровзаємодії, crossfade, reduced motion і фінальний замір PageSpeed після виправлення crossfade зроблено: Performance 97 Mobile і 100 Desktop, LCP 2,5 с / 0,5 с, CLS 0). Усі заміри: [docs/animation-performance.md](docs/animation-performance.md).

## Доступність

- Контраст тексту не менше 4,5:1, індикатора фокусу не менше 3:1. Перевіряй у всіх робочих станах компонента (default, hover, pressed, focus, active, заповнене, error, відкрите меню, підказка), а не лише default; читабельність disabled теж.
- Фокус видимий: `outline-2` кольору `accent` (`outline-offset-2`; у полі — всередину; у `FormField` `tone="accent"` — `outline-1` під межею 1px, разом 2px, плюс `accent-glow`).
- Ціль натискання кнопок, полів, пунктів меню й `TextLink` не менше 48px.
- Недоступні кнопка, посилання, пункт меню й картка: `aria-disabled`, лишаються в порядку Tab, пояснення через `aria-describedby`. `FormField` використовує нативний `disabled` і виходить з порядку Tab.
- Підказка показується при наведенні, фокусі й дотику; Escape її закриває. Мобільне меню — disclosure: `button` `Menu` з `aria-expanded` і `aria-controls`, без `role="menu"`; закрите меню недосяжне з клавіатури; Escape закриває його й повертає фокус на кнопку; воно закривається також при виборі пункту, зміні маршруту й виході фокуса з шапки; ціль кнопки й пунктів не менша за 44 × 44px (фактично 48px).
- Стан не передається лише кольором. У disabled нічого не рухається. Рух (масштаб, зсув) вмикається лише з `motion-safe:`.
- Декоративні іконки `aria-hidden`; декоративні обкладинки з порожнім `alt`.

## Контент і адмінка (Keystatic)

- Два кореневі layout через route groups: `src/app/(site)/layout.tsx` — сайт (шапка, футер, стилі), `src/app/(keystatic)/layout.tsx` — адмінка на весь екран без шапки, футера й стилів сайту. Адреси не змінюються (групи в URL не входять).
- Оболонка сайту (`<html>`, шапка, футер) — `src/app/site-shell.tsx`; її використовують `(site)/layout.tsx` і `src/app/global-not-found.tsx`. Через кілька кореневих layout 404 для невідомих адрес робить `global-not-found.tsx` (у `next.config.ts` `experimental.globalNotFound`), він рендерить ту саму `(site)/not-found.tsx`.
- Адмінка: `src/app/(keystatic)/keystatic/` (`layout.tsx`, клієнтський `keystatic.tsx`, `[[...params]]/page.tsx`) і API `src/app/api/keystatic/[...params]/route.ts`. Конфіг — `keystatic.config.tsx` у корені.
- Колекція `work` (Work): `title` (slug-поле, обовʼязкове), `slug` (вводиться вручну, лише `a-z`, цифри й дефіси, регулярний вираз), `role`, `year` (ціле), `order` (обовʼязкове ціле), `tags` (список тексту), `shortDescription`, `caseIntro` (необовʼязкове речення під описом у шапці кейсу, відділене рискою `h-px w-8 bg-accent`, на картках не показується), `coverImage`, `coverAlt`, `caseStudy` (`fields.markdoc` із зображеннями, не `fields.document`), `draft` (прапорець, за замовчуванням `false`), `ogImage`. Редактор по центру (`entryLayout: "content"`), решта полів збоку; у списку колонки Order і Draft. Інтерфейс, назви й підказки англійською.
- Акценти в тексті кейсу — лише вручну: Bold або позначка `Accent` (`{% accent %}…{% /accent %}`), обидві виглядають однаково: `font-serif text-lead italic text-accent`, як виділення на About, 1–2 короткі фрази на абзац.
- Файли кейсів: `src/content/work/<slug>/index.mdoc` (`path: "src/content/work/*/"`). Зображення: `public/images/work/<slug>/` (Keystatic сам додає папку зі slug, змінну slug у `directory` не використовуй; `publicPath` — `/images/work/`; у файлі шлях виглядає як `/images/work/<slug>/coverImage.webp`, зображення з тексту кейсу зберігають оригінальне імʼя).
- Режим storage (`keystatic.config.tsx`): у продакшні (`NODE_ENV=production`) GitHub, репозиторій `Polishchuk04/portfolio-system`, кожне збереження — коміт у `main`, отже публікація сайту; у `npm run dev` local (файли на диску). Локальний запуск у GitHub-режимі: `NEXT_PUBLIC_KEYSTATIC_GITHUB=1 npm run dev`. Адмінка `/keystatic` доступна в продакшні, змінювати контент можна лише після входу через GitHub з правом запису в репозиторій. Змінні `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`; поки перших трьох немає, збірка проходить, а `/api/keystatic/*` у продакшні відповідає 503. `next.config.ts` має `allowedDevOrigins: ["127.0.0.1"]` для входу через GitHub локально.
- Превʼю чернеток (лише GitHub-режим): кнопка превʼю в адмінці (`previewUrl`) веде на `/preview/start?slug=…`. Він перевіряє cookie `keystatic-gh-access-token` і право запису в репозиторій (`src/lib/preview.ts`), вмикає Draft Mode і відкриває `/work/<slug>`. Доки є Draft Mode і токен дійсний з правом запису (перевірка на кожен запит), головна, `/work` і кейси читаються з `main` на GitHub разом із чернетками (`getCases`, `getCase` у `src/lib/work.ts`), без кешу й без деплою; нові зображення віддає `/preview/image/…`. Угорі плашка `sections/PreviewBanner.tsx` (`Preview mode`, `Exit preview` → `/preview/exit`). Для всіх інших сайт статичний і без чернеток; окремого GitHub-токена немає. Дані превʼю не кешуй (`"use cache"` лише для опублікованого).
- Публічні сторінки робіт читають колекцію через `createReader` (`src/lib/work.ts`, функції `getPublishedWork` і `getWork` з `"use cache"`): `/work` (список), `/work/[slug]` (кейс), секція Selected work на головній. Усе, що показується (картки, мета, текст кейсу), надходить з Keystatic, нічого не дублюється вручну. Кеш: у production сторінки статичні (`"use cache"`), у dev (local mode) збереження в адмінці скидає тег `work` (`revalidateTag` в обгортці API), тож перезапуск не потрібен. Докладніше в [docs/work.md](docs/work.md).
- Чернетки (`draft: true`) не потрапляють у список, у `generateStaticParams` і в Other work; прямий `/work/<slug>` чернетки дає 404 через `notFound()` у сторінці, а в production ще й `src/proxy.ts` віддає справжній статус 404 (з Cache Components `notFound()` у запиті давав би 200, бо спершу йде готова оболонка): список опублікованих slug збирає `next.config.ts` під час збірки (`env.PUBLISHED_WORK_SLUGS`, папки `src/content/work/*` без `draft: true`). У dev проксі нічого не робить. Сортування за `order` за зростанням. Зображення чернеток (`public/images/work/<slug>/`) у production теж закриті: `src/proxy.ts` дає 404 на пряму адресу, а `images.localPatterns` у `next.config.ts` не дозволяє їх оптимізатору `/_next/image`; превʼю бере їх з GitHub. Репозиторій публічний, тому на GitHub вони лишаються видимими.
- Зображення кейсів: `next/image` зі справжніми `width` і `height` (читає `image-size` під час збірки), без обрізання, `sizes` для адаптивного завантаження; обкладинка кейсу має `preload`. Текст кейсу рендерить `src/components/sections/CaseBody.tsx` (Markdoc 0.4.0, версія Keystatic): заголовки `h2`/`h3` (`h2` — з тонкою лінією `line` зверху й відступом `layout-section-gap` між розділами), абзаци `max-w-lead`, зображення на всю ширину контейнера, крупний перегляд — по кліку (`ImageLightbox`).
- Вигляд розділу кейсу залежить від його назви (`##`) і вмісту. Назви `Overview`, `Design Process`, `Design Solution`, `Outcome` пиши саме так. Повна таблиця «що написати в адмінці — що вийде на сторінці» з розмірами в [docs/work.md](docs/work.md):
  - короткий перший абзац (до 60 символів): слоган `font-serif text-display font-normal` `accent`, назва розділу стає міткою `text-caption uppercase` `ink-muted`;
  - `Overview` без `###` і зображень: дві колонки від `lg`, ліворуч слоган, праворуч перший абзац крупно, крапка з лінією, решта тексту;
  - без зображень, два `###` з абзацами: дві картки одна під одною, перша залита `accent` (ролі FixItMate);
  - без зображень, два `###`, під кожним лише список: дві картки поруч, зліва слова врозкид, справа залита `accent` зі словами стовпчиком (The Challenge BookwormHub);
  - без зображень, інша кількість `###` (від трьох): пункти в ряд з іконками, крапками й лініями (The Challenge FixItMate);
  - `Design Process` (а `Design Solution` з одним зображенням-композицією) з кількома `###`: етапи списком ліворуч, зображення праворуч;
  - кілька зображень: вступ зверху, під ним колонка на кожне зображення з текстом, що йде за ним;
  - одне зображення: текст і зображення поруч;
  - `Outcome`: картка з фоном `accent` і всім текстом `canvas`.
- Шапка кейсу нижче `lg`: обкладинка першою (над назвою), `Role`, `Year`, `Platform` в один рядок (від `md` три колонки); від `lg` обкладинка праворуч.
- Усі розділи з картками мають рамку `line` (`rounded-card`, `p-6`) і відступ `layout-section-gap` між собою. Між шапкою кейсу та текстом лінії немає.
- Стилі тексту кейсу лише з наявних токенів. Новий токен лише `aspect-case-cover` для карток (погоджено). Дозволені в кейсі винятки з розмірів: лінійні іконки `size-6` біля заголовків над крапкою з лінією (набір у `src/components/sections/PointIcon.tsx`: пункти й підзаголовки кейсів, етапи My design approach, факти на About; іконка підбирається за назвою або її першим словом), крапки `size-2 rounded-full`.

## Шляхи

- Сторінки й layout: `src/app/(site)/page.tsx`, `src/app/(site)/work/page.tsx`, `src/app/(site)/work/[slug]/page.tsx`, `src/app/(site)/about/page.tsx`, `src/app/(site)/contact/page.tsx`, `src/app/(site)/not-found.tsx` (404), `src/app/(site)/layout.tsx` (шапка, футер, обгортка через `src/app/site-shell.tsx`), `src/app/global-not-found.tsx`
- GSAP і реєстрація плагінів: `src/lib/gsap.ts`
- Favicon (монограма VP, `canvas` на `accent`): `src/app/icon.svg` і `src/app/favicon.ico`
- `robots.txt` і `sitemap.xml`: `src/app/robots.ts`, `src/app/sitemap.ts` (лише публічні сторінки); canonical кожної сторінки — `path` у `pageMetadata` (`src/lib/metadata.ts`), головної — у `(site)/page.tsx`
- Server Function форми: `src/app/actions.ts`
- Адмінка й превʼю: `keystatic.config.tsx`, `src/app/(keystatic)/`, `src/app/api/keystatic/[...params]/route.ts`, `src/app/preview/` (`start`, `exit`, `image`), `src/lib/preview.ts`, `src/lib/work.ts`, `src/components/sections/PreviewBanner.tsx`, `src/proxy.ts`
- Токени й шрифти: `src/app/globals.css`, `src/app/fonts.ts`
- Компоненти, історії та документація: `src/components/`
- Сторінка токенів Storybook: `src/foundations/Tokens.mdx`
- Налаштування Storybook: `.storybook/`
- Зображення: `src/assets/`
- Затверджений опис головної сторінки (секції, тексти, адаптивність, журнал змін компонентів): [docs/homepage.md](docs/homepage.md)
- План сайту: `docs/site-plan.html`
- Рішення щодо токенів: `docs/design-tokens-draft.md`
- `docs/visual-audit.md`: історичний аудит старої версії, не інструкція

## Посилання

- План сайту (перелік сторінок, статуси, відкладене): [docs/site-plan.html](docs/site-plan.html)
- Опис головної сторінки (`/`): [docs/homepage.md](docs/homepage.md)
- Навігація, футер і сторінка 404, спільні для всіх сторінок: [docs/layout.md](docs/layout.md)
- Опис сторінки About (`/about`): [docs/about.md](docs/about.md)
- Опис сторінки Contact (`/contact`): [docs/contact.md](docs/contact.md)
- Production website: https://portfolio-system-blue.vercel.app
- Published Storybook: https://portfolio-system-blue.vercel.app/storybook/
- GitHub repository: https://github.com/Polishchuk04/portfolio-system
