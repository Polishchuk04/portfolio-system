# Сторінка About: затверджений опис

Адреса: `/about`. Шапка (`nav`) і футер (`footer`) спільні для всіх сторінок і описані в [layout.md](layout.md); сторінка їх не повторює й віддає лише `<main>`. Текст сторінки англійською (British English), звернення до читача `you`, біо від першої особи. Англомовні тексти нижче затверджені й переносяться дослівно.

Візуально сторінка продовжує головну: та сама типографіка, кольорові токени, сітка й відступи. Нових компонентів системи, кольорів, токенів і декоративних елементів немає. З компонентів системи використовується лише `Button` primary (у `about-cta`); решта секцій — розмітка з наявними токенами. Секції, як і на головній, окремі компоненти в `src/components/sections/`, `src/app/about/page.tsx` їх лише складає. Посилань на CV й окремі кейси поки немає. Головна на `/about` поки не посилається; статус реалізації в `docs/homepage.md` оновлюється після створення сторінки.

## Загальне

| № | Секція | id | Заголовок (id) |
| --- | --- | --- | --- |
| 1 | Introduction | `about-intro` | `h1`, `about-intro-heading` |
| 2 | Experience | `about-experience` | `h2`, `about-experience-heading` |
| 3 | Beyond design | `about-facts` | `h2`, `about-facts-heading` |
| 4 | Contact CTA | `about-cta` | без заголовка; `aria-labelledby` вказує на текст, `about-cta-text` |

- Кожна секція — `<section id=… aria-labelledby=…>`.
- Відстані: як на головній. Перша секція — `pt-layout-hero-top pb-layout-section-gap` (як hero); решта — `border-t border-line pt-8 pb-layout-section-gap` (як секції головної).
- Ширини перевірки: 320, 375, 768, 1024, 1200 і 1440 px, без горизонтального скролу. Брейкпоінти: `md` (768) і `lg` (1024); `hero:` не використовується.
- Усі id унікальні й не збігаються з id головної (`about`, `contact`).

## 1. Introduction

**id:** `about-intro`

**Зміст**

- Заголовок `h1`: `Helping people find their way through digital products` (`font-serif text-display`, `accent`, як h1 у Hero)
- Біо (`text-lead`, `ink`, `max-w-lead`, як lead у Hero):

> I'm Vladyslava Polishchuk, a UX/UI designer based in London. I design the structure of digital products: navigation, user flows and the logic that connects them. I'm particularly interested in where users lose their way and how interface design can help. I'm ready to join a product team and to deepen my practice in UX/UI and product design.

- Фото: `src/assets/portrait.jpg`, `aspect-portrait`, `max-w-portrait`, `rounded-card`, `object-cover`. Оригінал і його вигляд у Hero не змінюються.
- Alt: `Portrait of Vladyslava Polishchuk, smiling slightly with her chin resting on her hand, in a black coat by a window onto a tree-lined street.`

**Поведінка.** Текст першим у DOM і візуально; фото після нього.

- **320px, 375px:** вертикально: текст, під ним фото на всю доступну ширину контенту (до `max-w-portrait`), ліворуч
- **768px:** вертикально: текст, під ним фото шириною в половину контенту, ліворуч
- **1024px, 1200px, 1440px:** дві колонки (від `lg`): текст ліворуч, фото праворуч шириною приблизно в чверть контенту, з обмеженням `max-w-portrait`; відступ між колонками `gap-layout-hero-gap`

## 2. Experience

**id:** `about-experience`

**Зміст**

- Заголовок `h2`: `Experience` (`font-serif text-heading font-normal`, `accent`)
- Текст (`text-body`, `ink`, `max-w-lead`):

> My portfolio projects cover three products: FixItMate, a mobile app for finding home services; BookwormHub, a web service for readers; and a redesign of the website for The KIDS Place, a children's centre. Working across mobile and web, I focus on clear structure and navigation that fit each product and its audience.

- Проєкти названі лише portfolio projects, без комерційного статусу. Посилань на кейси немає.

**Поведінка**

- **320px, 375px:** текст на всю ширину контенту
- **768px, 1024px, 1200px, 1440px:** ширина тексту обмежена `max-w-lead`, вирівнювання ліворуч

## 3. Beyond design

**id:** `about-facts`

**Зміст**

- Заголовок `h2`: `Beyond design` (`font-serif text-heading font-normal`, `accent`)
- Простий семантичний список `ul` без маркерів, карток та іконок (`text-body`, `ink`):
  - `Travelling and getting to know new cultures`
  - `Reading`
  - `Learning French`
- Оформлення: тонка лінія `line` (`border-t border-line`) над кожним пунктом, відступ між лінією й текстом `pt-4`.

**Поведінка**

- **320px, 375px, 768px:** одна колонка
- **1024px, 1200px, 1440px:** три пункти в один ряд, три колонки з `gap-6`

## 4. Contact CTA

**id:** `about-cta`

**Зміст**

- Текст (`text-lead`, `ink`, id `about-cta-text`): `Looking for a designer for your product team? I'd be glad to talk.`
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
- Текст CTA: `text-lead`.
- Розділювачі в Beyond design: `border-t border-line` над кожним пунктом, однаково в одну колонку й у три в ряд, з відступом `pt-4`.
- Секція CTA без заголовка: `aria-labelledby` вказує на текст (`about-cta-text`); в усіх інших секціях `aria-labelledby` вказує на id заголовка.
