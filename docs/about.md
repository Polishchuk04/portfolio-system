# Сторінка About: затверджений опис

Адреса: `/about`. Шапка (`nav`) і футер (`footer`) спільні для всіх сторінок і описані в [layout.md](layout.md); сторінка їх не повторює й віддає лише `<main>`. Текст сторінки англійською (British English), звернення до читача `you`, біо від першої особи. Англомовні тексти нижче затверджені й переносяться дослівно; тексти Experience, Beyond design і CTA оновлені за затвердженими референсами.

Візуально сторінка продовжує головну: та сама типографіка, кольорові токени, сітка й відступи. Нових компонентів системи, кольорів і токенів немає; декоративна графіка (лінія з крапкою, короткі бордові розділювачі, стрілки) лише з розмірів, дозволених у CLAUDE.md. З компонентів системи використовується лише `Button` primary (у `about-cta`); решта секцій — розмітка з наявними токенами. Секції, як і на головній, окремі компоненти в `src/components/sections/`, `src/app/(site)/about/page.tsx` їх лише складає. Посилань на CV й окремі кейси поки немає. Пункт About у шапці веде на `/about`; CTA сторінки веде на `/contact`.

## Загальне

**Розподіл ролей.** Сторінка About розкриває особистість, досвід, проєкти та інтереси; головна показує підхід, інструменти й освіту ([homepage.md](homepage.md)). Інструменти й освіта на цій сторінці не повторюються. З головної (секція About me) сюди веде посилання `More about me`. CTA цієї сторінки веде на сторінку `/contact`, а не якорем, бо форми тут немає.

| № | Секція | id | Заголовок (id) |
| --- | --- | --- | --- |
| 1 | Introduction | `about-intro` | `h1`, `about-intro-heading` |
| 2 | Experience | `about-experience` | `h2`, `about-experience-heading` |
| 3 | Beyond design | `about-facts` | `h2`, `about-facts-heading` |
| 4 | Contact CTA | `about-cta` | без заголовка; `aria-labelledby` вказує на текст, `about-cta-text` |

- Кожна секція — `<section id=… aria-labelledby=…>`.
- Відстані: як на головній. Перша секція — `pt-layout-hero-top pb-layout-section-gap` (як hero); Experience, Beyond design і Contact CTA — `border-t border-line pt-8 pb-layout-section-gap` (як секції головної).
- Ширини перевірки: 320, 375, 768, 1024, 1200 і 1440 px, без горизонтального скролу. Брейкпоінти: `md` (768) і `lg` (1024); `hero:` не використовується.
- Усі id унікальні й не збігаються з id головної (`about`, `contact`).

## 1. Introduction

**id:** `about-intro`

**Зміст**

- Заголовок `h1`: `Helping people find their way through digital products` (`font-serif text-display`, насиченість як у h1 Hero, `accent`; другий рядок `find their way` курсивом окремим рядком)
- Біо у двох абзацах (`text-lead`, `ink`, `max-w-lead`, `gap-6`, як lead у Hero головної) з короткою бордовою лінією між ними (`aria-hidden`, `h-px w-8 bg-accent`). Виділення: `Vladyslava Polishchuk` і `UI/UX designer` — `font-semibold`, `accent`; `navigation, user flows`, `the logic` і `ready to join a product team` — `font-serif text-heading leading-6 font-normal italic`, `accent` (більші за lead-текст, як виділення на головній більші за body):

> I'm Vladyslava Polishchuk, a UI/UX designer based in London. I design the structure of digital products: navigation, user flows and the logic that connects them.

> I'm particularly interested in where users lose their way and how interface design can help. I'm ready to join a product team and to deepen my practice in UI/UX and product design.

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
- Два блоки в сітці `grid gap-8`, від `lg` `lg:grid-cols-5` і `lg:gap-layout-hero-gap` (`min-w-0` на елементах сітки, щоб не було горизонтального скролу):
  - Ліворуч (`lg:col-span-2`, `max-w-lead`, `text-body`, `ink`, `gap-6`) з тією самою короткою бордовою лінією між абзацами, що в Introduction (`aria-hidden`, `h-px w-8 bg-accent`):

> My portfolio spans mobile and web experiences across different products and audiences.

> I focus on *clear structure and navigation* that fit each product and its audience.

  - Виділена фраза `clear structure and navigation`: `font-serif text-lead leading-6 font-normal italic`, `accent`, як виділення на головній (Playfair курсивом).
  - Праворуч (`lg:col-span-3`) список проєктів (`ul`), верх списку на одному рівні з першим рядком тексту (без верхньої лінії). Кожен проєкт — рядок `flex items-end justify-between gap-6`, між рядками `border-b border-line`, `py-6` (у першого без верхнього відступу): ліворуч тип (`text-caption uppercase`, `ink-muted`) над назвою (`font-serif text-heading font-normal`, `accent`), праворуч опис (`text-body italic`, `ink-muted`) із бордовою стрілкою ← перед ним.
  - Проєкти: `FixItMate` (Mobile app, `Home services`), `BookwormHub` (Web service, `Reading platform`), `The KIDS Place` (Website redesign, `Children's centre`).
  - Стрілка ←: пряма, `accent`, штрих 1,5px; від `md` наконечник `size-4` і лінія `h-4 w-8`, нижче `md` лише наконечник (інакше горизонтальний скрол на 320px). Опис вирівняний по нижньому краю рядка.
- Проєкти названі лише portfolio projects, без комерційного статусу. Посилань на кейси немає.

**Поведінка**

- **320px, 375px, 768px:** один стовпець: слоган на всю ширину контенту, текст, під ним список проєктів; у рядку проєкту опис праворуч, стрілка лише наконечником
- **1024px, 1200px, 1440px:** слоган `lg:w-3/5`; під ним п'ять колонок: текст ліворуч (2), список проєктів праворуч (3)

## 3. Beyond design

**id:** `about-facts`

**Зміст**

- Секція без рамки, як решта: `border-t border-line pt-8 pb-layout-section-gap`, щоб бокові відступи й відстані між секціями збігалися на всій сторінці.
- Підпис `h2`: `Beyond design` (`text-caption uppercase`, `ink-muted`).
- Слоган (`font-serif text-display font-normal`, `accent`, від `lg` `lg:w-3/5`): `Digital products should be both` і курсивом `usable and secure.`
- Помітка `equally important` (`font-serif text-card-title italic`, `ink-muted`) із бордовою заокругленою стрілкою (`accent`, штрих 1,5px, закруглені кінці): одна крива лінія 64×32px з двох половинок `size-8`, що стикуються; починається майже вертикально під нотаткою, плавно загинається вліво й закінчується наконечником, симетричним відносно напрямку кривої. Від `lg` помітка праворуч від слогана (`lg:pl-6`, `lg:pb-4`), стрілка під нею веде вниз-ліворуч до кінця `usable and secure.`; нижче `lg` помітка під слоганом праворуч, стрілка над нею віддзеркалена по вертикалі (веде вгору до слогана).
- Дві колонки з заголовками `font-serif text-heading font-normal`, `accent`:
  - `Technology`: `Alongside design, I study Computer Science, with an interest in` і результат `Cybersecurity and its role in digital products.`
  - `Personal interests`: `Outside my studies and design, I like to spend my free time` і результат `Reading and exploring new places & cultures.`
- Під кожним заголовком лінія з крапкою, як у My design approach: крапка `size-2 rounded-full bg-accent` і тонка лінія `h-px bg-line`; відступ від заголовка `mt-4`, до тексту `mt-6`. Від `lg` лінія наскрізна: одна безперервна лінія через обидві колонки, крапка на початку кожної; відступ `lg:pr-8` має лише текст під лінією, не сама лінія.
- Розміри ті самі, що в етапах My design approach: заголовок колонки `font-serif text-heading font-normal`, текст `text-body`, `ink`, результат `font-serif text-lead italic`, `accent`, зі стрілкою ↳ (`size-4`, штрих 1,5px) перед ним; відступ до результату `mt-6`.

**Поведінка**

- **320px, 375px, 768px:** одна колонка, `gap-8`; помітка `equally important` під слоганом; `secure.` стоїть в окремому рядку, а коротка заокруглена стрілка `size-8` перед поміткою піднімається до кінця цього слова
- **1024px, 1200px, 1440px:** дві колонки (`lg:grid-cols-2`, `gap-0`), помітка праворуч від слогана

## 4. Contact CTA

**id:** `about-cta`

**Зміст**

- Текст (`font-serif text-heading font-normal`, `ink`, фраза `Let's connect.` окремим рядком курсивом `text-display font-normal`, `accent`, як курсивна відповідь у слогані Contact на головній; id `about-cta-text`): `Open to new opportunities in UI/UX and product design. Let's connect.`
- Кнопка: `Button` primary `Contact me`, `href="/contact"`. Додаткового кольорового фону немає.

**Поведінка**

- **320px, 375px:** вертикально, вирівнювання ліворуч; кнопка на всю ширину (`fullWidth`)
- **768px:** вертикально, вирівнювання ліворуч; кнопка за шириною вмісту
- **1024px, 1200px, 1440px:** текст ліворуч, кнопка праворуч (`justify-between`, по нижньому краю блоку, `lg:items-end`); кнопка за шириною вмісту

## Компоненти

`Button` primary з `href` (`about-cta`). Решта секцій без компонентів системи.

## Остаточні вимоги

Затверджено, діють як частина опису:

- Біо в Introduction: `text-lead`, як lead у Hero; виділення в ньому `text-heading`. Текст в Experience: `text-body`, виділення `text-lead`, як в About на головній.
- Текст CTA: `font-serif text-heading font-normal`, `ink`; фраза `Let's connect.` окремим рядком, `text-display font-normal` курсивом `accent`.
- Beyond design: без рамки, дві колонки з лінією й крапкою над кожною, як у My design approach (див. розділ 3).
- Experience і Beyond design: тексти й розкладка за затвердженими референсами (слоган, текст під ним).
- Секція CTA без заголовка: `aria-labelledby` вказує на текст (`about-cta-text`); в усіх інших секціях `aria-labelledby` вказує на id заголовка.
