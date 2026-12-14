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
- Текст: `text-caption`, `text-body`, `text-card-title`, `text-brand`, `text-lead`, `text-heading`, `text-display`.
- Шрифти (`src/app/fonts.ts`): `font-sans` (Inter), `font-serif` (Playfair Display, для `text-heading` і `text-display`).
- Радіуси: `rounded-control`, `rounded-card`.
- Пропорції: `aspect-cover`, `aspect-portrait`.
- Layout, лише на рівні сторінки, не в компонентах: `layout-gutter`, `layout-hero-gap`, `layout-hero-top`, `layout-hero-bottom`, `layout-header-height`, `max-w-layout`.
- Відступи: стандартні кроки Tailwind `2`, `3`, `4`, `6`, `8` (8, 12, 16, 24, 32px). Висота основних кнопок і полів: `h-12`.
- Стандартні кольори, розміри тексту й радіуси Tailwind скинуті.
- На ≤1000px: `text-display` 40px, `layout-gutter` 24px.

## Компоненти

Кожен має поруч історію `*.stories.tsx` і docs `*.mdx`.

- `Button` (`src/components/Button/Button.tsx`): кнопка або посилання-кнопка (`href`); `variant` `primary`/`secondary`, `size` `md`/`lg`, `disabled` з поясненням `disabledReason`.
- `FormField` (`src/components/FormField/FormField.tsx`): однорядкове поле з підписом; `label`, `placeholder`, `error` з `errorText`, `disabled` з поясненням `disabledReason`.

## Правила

- Другорядна кнопка (`Button`, `variant="secondary"`): бордові текст і межа (`text-accent`, `border-accent`), без заливки, як у макеті. Це дизайнерське рішення: не замінюй на `ink` чи `ink-muted`.
- Hover основної кнопки: `accent`, затемнений на 20% (`hover:accent-darkened`), з плавним переходом. Не `ink` і не новий колірний токен.
- Межа полів форм: `ink-muted`.
- Стани `FormField` (затверджено): hover — межа `accent`; focus — одна бордова рамка 2px і м'яка підсвітка `accent` 22% (`focus-visible:accent-glow`), без подвійного контуру; помилка — `danger`; disabled — пунктирна межа, приглушений текст і пояснення під полем.

## Посилання

- План сайту: `docs/site-plan.html`
