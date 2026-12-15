@AGENTS.md

# Портфоліо: дизайн-система і сайт

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Робота з Git

- Уся робота в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Токени

Оголошені в `src/app/globals.css` (`@theme`), значення й ролі: `docs/design-tokens-draft.md`, «Остаточний набір».

- Кольори: `accent`, `canvas`, `ink`, `ink-muted`, `line` (лише декоративні лінії), `surface`, `danger`.
- Текст: `text-tooltip` (лише підказки), `text-caption`, `text-body`, `text-card-title`, `text-brand`, `text-lead`, `text-heading`, `text-display`.
- Шрифти (`src/app/fonts.ts`): `font-sans` (Inter), `font-serif` (Playfair Display, для `text-heading` і `text-display`).
- Радіуси: `rounded-control`, `rounded-card`.
- Пропорції: `aspect-cover`, `aspect-portrait`.
- Layout, лише на рівні сторінки, не в компонентах: `layout-gutter`, `layout-hero-gap`, `layout-hero-top`, `layout-hero-bottom`, `layout-header-height`, `max-w-layout`, `max-w-lead` (вступний абзац), `max-w-portrait` (портрет на вузьких екранах).
- Відступи: стандартні кроки Tailwind `2`, `3`, `4`, `6`, `8` (8, 12, 16, 24, 32px). Крок `12` лише для висоти кнопок, полів і посилань (`h-12`, `min-h-12`).
- Стандартні кольори, розміри тексту й радіуси Tailwind скинуті.
- На ≤1000px: `text-display` 40px, `layout-gutter` 24px.

## Адаптивна розкладка hero

- Від 1200px (брейкпоінт `hero:`, `--breakpoint-hero` у `globals.css`): дві колонки, текст ліворуч, портрет праворуч шириною в чверть, `gap-layout-hero-gap`.
- Вужче 1200px: вертикально, спочатку текстовий блок, під ним портрет по центру (`max-w-portrait`), `gap-8`.
- На всіх ширинах пропорція портрета `aspect-portrait` (17/20), головний акцент на тексті: він іде першим, портрет не розтягується на всю ширину планшета.
- Для hero не використовуй `lg:`; картки проєктів і далі стають у ряд від `lg` (1024px).

## Компоненти

Кожен лежить у `src/components/<Назва>/` і має поруч одну інтерактивну історію `Playground` з Controls та docs `*.mdx`.

| Компонент | Призначення | Пропси та стани | Правила використання |
| --- | --- | --- | --- |
| `Button` | Дія або посилання-кнопка (`href`) | `variant` `primary`/`secondary`, `size` `md`/`lg`; hover, focus, `disabled` з поясненням `disabledReason` | Одна основна кнопка на екран. `disabledReason=""` лише коли причину пояснює `Tooltip` |
| `FormField` | Однорядкове поле з підписом | `label`, `placeholder`; hover, focus, заповнене, `error` з `errorText`, `disabled` з `disabledReason` | Не для довгого тексту; підпис не замінювати на `placeholder` |
| `WorkCard` | Превʼю проєкту: обкладинка, назва, опис | З `href`: уся картка посилання, hover — бордова назва й стрілка ↗. Без `href`: disabled, `Tooltip` у режимі `cursor` (`unavailableReason`) | Обкладинку disabled-картки не затемнювати, колір назви не змінювати |
| `Navigation` | Шапка: імʼя, меню, Download CV; на вузькому екрані мобільне меню | `active`, `unavailable`, `cvHref` (`null`, поки файлу немає); hover, focus, active, відкрите меню | Один раз на сторінці; бокові поля задає сторінка |
| `TextLink` | Окреме текстове посилання зі стрілкою ↗ | `size` `body`/`caption`; hover, focus, `disabled` з `disabledReason` | «Get in touch», «View all projects»; не для основної дії й не всередині тексту |
| `Tooltip` | Коротке пояснення недоступного елемента | `id`, `text`, `position` `fixed`/`cursor`, `inset`, `fill`; прихований/показаний | Не для інформації, потрібної всім; усередині один фокусований елемент |

## Правила

- Другорядна кнопка (`Button`, `variant="secondary"`): бордові текст і межа (`text-accent`, `border-accent`), без заливки, як у макеті. Це дизайнерське рішення: не замінюй на `ink` чи `ink-muted`.
- Hover основної кнопки: `accent`, затемнений на 20% (`hover:accent-darkened`), з плавним переходом. Не `ink` і не новий колірний токен. Hover другорядної: заливка `surface`.
- Межа полів форм: `ink-muted`.
- Стани `FormField` (затверджено): hover — межа `accent`; focus — одна бордова рамка 2px і мʼяка підсвітка `accent` 22% (`focus-visible:accent-glow`), без подвійного контуру; помилка — `danger`; disabled — пунктирна межа, приглушений текст і пояснення під полем.
- Меню: hover — тонке підкреслення; активний пункт — лише постійне бордове підкреслення, насиченість 400, як у решти. Мобільне меню відкривається поверх сторінки, «Download CV» у ньому рядком під лінією.
- Недоступне на сайті (поки немає сторінки чи файлу): приглушені кольори (`ink-muted`; кнопка — стандартний disabled), `aria-disabled`, без переходу, без постійних підписів. Пояснення «Coming soon» лише в `Tooltip`: при наведенні, фокусі й дотику.
- `TextLink`: hover — тонке підкреслення лише тексту, стрілка збільшується, як іконка «Download CV» (і при фокусі).
- У disabled-стані нічого не рухається: іконки без hover-анімацій.
- `Tooltip`: фон `ink-muted`, текст `canvas`, `text-tooltip`, без рамки й тіні. `fixed` (кнопка, меню, текстові посилання): під елементом впритул, з трикутником (`inset` для текстових посилань: підказка одразу під текстом). `cursor` (картки): біля курсора після 200 мс спокою, без трикутника; клавіатура й дотик — під карткою. У режимі `cursor`, коли миша саме на тексті, підказка фіксована: одразу, під цим текстом, з трикутником.
- У мобільному меню недоступний «Download CV» це великий обʼєкт (увесь рядок): підказка в режимі `cursor`, як на картках.
- «Download CV» вмикається сам, коли зʼявиться `public/cv.pdf` (перевірка під час збірки).

## Посилання

- План сайту: `docs/site-plan.html`
