# Сторінка About: затверджений опис

Адреса: `/about`. Шапка (`nav`) і футер (`footer`) спільні для всіх сторінок і описані в [layout.md](layout.md); сторінка їх не повторює й віддає лише `<main>`. Текст сторінки англійською (British English), звернення до читача `you`, біо від першої особи. Англомовні тексти нижче затверджені й переносяться дослівно; тексти Experience та Beyond design оновлені за затвердженими референсами.

Візуально сторінка продовжує головну: та сама типографіка, кольорові токени, сітка й відступи. Нових компонентів системи, кольорів і токенів немає; декоративна графіка (лінія з крапкою, пряма стрілка) лише з розмірів, дозволених у CLAUDE.md. З компонентів системи використовується лише `Button` primary (у `about-cta`); решта секцій — розмітка з наявними токенами. Секції, як і на головній, окремі компоненти в `src/components/sections/`, `src/app/about/page.tsx` їх лише складає. Посилань на CV й окремі кейси поки немає. Головна на `/about` поки не посилається; статус реалізації в `docs/homepage.md` оновлюється після створення сторінки.

## Загальне

| № | Секція | id | Заголовок (id) |
| --- | --- | --- | --- |
| 1 | Introduction | `about-intro` | `h1`, `about-intro-heading` |
| 2 | Experience | `about-experience` | `h2`, `about-experience-heading` |
| 3 | Beyond design | `about-facts` | `h2`, `about-facts-heading` |
| 4 | Contact CTA | `about-cta` | без заголовка; `aria-labelledby` вказує на текст, `about-cta-text` |

- Кожна секція — `<section id=… aria-labelledby=…>`.
- Відстані: як на головній. Перша секція — `pt-layout-hero-top pb-layout-section-gap` (як hero); Experience і Contact CTA — `border-t border-line pt-8 pb-layout-section-gap` (як секції головної); Beyond design — у рамці (розділ 3).
- Ширини перевірки: 320, 375, 768, 1024, 1200 і 1440 px, без горизонтального скролу. Брейкпоінти: `md` (768) і `lg` (1024); `hero:` не використовується.
- Усі id унікальні й не збігаються з id головної (`about`, `contact`).

## 1. Introduction

**id:** `about-intro`

**Зміст**

- Заголовок `h1`: `Helping people find their way through digital products` (`font-serif text-display`, насиченість як у h1 Hero, `accent`; другий рядок `find their way` курсивом окремим рядком)
- Біо у двох абзацах (`text-lead`, `ink`, `max-w-lead`, `gap-6`, як lead у Hero):

> I'm Vladyslava Polishchuk, a UX/UI designer based in London. I design the structure of digital products: navigation, user flows and the logic that connects them.

> I'm particularly interested in where users lose their way and how interface design can help. I'm ready to join a product team and to deepen my practice in UX/UI and product design.

- Фото: `src/assets/portrait.jpg`, `aspect-portrait`, `rounded-card`, `object-cover`; нижче `md` до `max-w-portrait`, від `md` `w-1/2`, від `lg` `w-1/3`. Оригінал і його вигляд у Hero не змінюються.
- Alt: `Portrait of Vladyslava Polishchuk, smiling slightly with her chin resting on her hand, in a black coat by a window onto a tree-lined street.`

**Поведінка.** Текст першим у DOM і візуально; фото після нього.

- **320px, 375px:** вертикально: текст, під ним фото на всю доступну ширину контенту (до `max-w-portrait`), ліворуч
- **768px:** вертикально: текст, під ним фото шириною в половину контенту, ліворуч
- **1024px, 1200px, 1440px:** дві колонки (від `lg`): текст ліворуч, фото праворуч шириною в третину контенту (`lg:w-1/3`), по центру вертикально; відступ між колонками `gap-layout-hero-gap`

## 2. Experience

**id:** `about-experience`

**Зміст**

- Підпис `h2`: `Experience` (`text-caption uppercase`, `ink-muted`).
- Слоган (`font-serif text-display font-normal`, `accent`, від `lg` `lg:w-3/5`, ширина рядків як у заголовках головної): `I design for clarity across mobile` і курсивом `and web.`
- Текст під слоганом (`text-lead`, `ink`, `max-w-lead`, `gap-4`):

> My portfolio projects cover three products: FixItMate, a mobile app for finding home services; BookwormHub, a web service for readers; and a redesign of the website for The KIDS Place, a children's centre.

> I focus on *clear structure and navigation* that fit each product and its audience.

- Виділена фраза `clear structure and navigation` — `italic`, `accent` (Inter курсивом).
- Проєкти названі лише portfolio projects, без комерційного статусу. Посилань на кейси немає. Рамок і ліній усередині секції немає, лише `border-t` зверху.

**Поведінка**

- Усі ширини: один стовпець, слоган, під ним текст; слоган від `lg` обмежений `lg:w-3/5`, текст — `max-w-lead`
- **320px, 375px, 768px:** слоган на всю ширину контенту

## 3. Beyond design

**id:** `about-facts`

**Зміст**

- Секція в рамці `rounded-card border border-line` (`px-6 pt-8 pb-8`, від `lg` `px-8`).
- Підпис `h2`: `Beyond design` (`text-caption uppercase`, `ink-muted`).
- Слоган (`font-serif text-display font-normal`, `accent`, від `lg` `lg:w-3/5`): `Digital products should be both` і курсивом `usable and secure.`
- Помітка `equally important` (`font-serif text-card-title italic`, `ink-muted`) із прямою бордовою стрілкою (`accent`, штрих 1,5px, як у ↳ й `review & improve`; довжина 48px: наконечник `size-4` і лінія `w-8`). Від `lg` стрілка ліворуч, на тому ж рівні, що й останній рядок слогана, і показує на `usable and secure.`; нижче `lg` помітка під слоганом праворуч, стрілка вгору (лінія `h-8`).
- Дві колонки з заголовками `font-serif text-heading font-normal`, `accent`:
  - `Technology`: `Alongside design, I study Computer Science, with an interest in` і результат `Cybersecurity and its role in digital products.`
  - `Personal interests`: `Outside my studies and design, I like to spend my free time` і результат `Reading and exploring new places and cultures.`
- Під кожним заголовком лінія з крапкою, як у My design approach: крапка `size-2 rounded-full bg-accent` і тонка лінія `h-px bg-line`; відступ від заголовка `mt-4`, до тексту `mt-6`. Від `lg` лінія наскрізна: одна безперервна лінія через обидві колонки, крапка на початку кожної; відступ `lg:pr-8` має лише текст під лінією, не сама лінія.
- Розміри ті самі, що в етапах My design approach: заголовок колонки `font-serif text-heading font-normal`, текст `text-body`, `ink`, результат `font-serif text-lead italic`, `accent`, зі стрілкою ↳ (`size-4`, штрих 1,5px) перед ним; відступ до результату `mt-6`.

**Поведінка**

- **320px, 375px, 768px:** одна колонка, `gap-8`; помітка `equally important` під слоганом праворуч, стрілка вгору
- **1024px, 1200px, 1440px:** дві колонки (`lg:grid-cols-2`, `gap-0`), помітка праворуч від слогана

## 4. Contact CTA

**id:** `about-cta`

**Зміст**

- Текст (`font-serif text-heading font-normal`, `ink`, фраза `I'd be glad to talk.` курсивом `accent`, id `about-cta-text`): `Looking for a designer for your product team? I'd be glad to talk.`
- Кнопка: `Button` primary `Get in touch`, `href="/#contact"`. Однакове з головною `Get in touch` — свідоме рішення. Додаткового кольорового фону немає.

**Поведінка**

- **320px, 375px:** вертикально, вирівнювання ліворуч; кнопка на всю ширину (`fullWidth`)
- **768px:** вертикально, вирівнювання ліворуч; кнопка за шириною вмісту
- **1024px, 1200px, 1440px:** текст ліворуч, кнопка праворуч (`justify-between`, по центру вертикально); кнопка за шириною вмісту

## Компоненти

`Button` primary з `href` (`about-cta`). Решта секцій без компонентів системи.

## Остаточні вимоги

Затверджено, діють як частина опису:

- Біо в Introduction: `text-lead`, як lead у Hero.
- Текст CTA: `font-serif text-heading font-normal`, `ink`; фраза `I'd be glad to talk.` курсивом `accent`.
- Beyond design: у рамці, дві колонки з лінією й крапкою над кожною, як у My design approach (див. розділ 3).
- Experience і Beyond design: тексти й розкладка за затвердженими референсами (слоган, текст під ним).
- Секція CTA без заголовка: `aria-labelledby` вказує на текст (`about-cta-text`); в усіх інших секціях `aria-labelledby` вказує на id заголовка.
