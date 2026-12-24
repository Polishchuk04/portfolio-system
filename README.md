# portfolio-system

Сайт-портфоліо з дизайн-системою: Next.js (App Router), TypeScript, Tailwind CSS.

```bash
npm install
npm run dev
```

Сайт відкривається на `http://localhost:3000`. Dev-сервер доступний лише з цього компʼютера.

## Адмінка кейсів (Keystatic)

| Де | Адреса | Куди зберігає |
| --- | --- | --- |
| Живий сайт | `https://portfolio-system-blue.vercel.app/keystatic` | коміт у `main` на GitHub |
| Локально (local mode) | `http://127.0.0.1:3000/keystatic` | файли на диску |
| Локально в GitHub-режимі | `http://127.0.0.1:3000/keystatic` | коміт у `main` на GitHub |

Локальний запуск у GitHub-режимі:

```bash
NEXT_PUBLIC_KEYSTATIC_GITHUB=1 npm run dev
```

У GitHub-режимі потрібен вхід через GitHub з правом запису в репозиторій.

### Чернетка, превʼю, публікація

1. Створіть або відкрийте кейс і позначте `Draft`.
2. Натисніть `Save`, потім `Preview` (значок зі стрілкою вгорі запису). Превʼю є лише в GitHub-режимі й показує тільки збережене.
3. Перегляньте кейс і натисніть `Exit preview`.
4. Щоб опублікувати, зніміть `Draft` і збережіть. На живому сайті кейс зʼявиться після деплою.

Відвідувачі чернеток та їхніх зображень на сайті не бачать. Репозиторій публічний, тому на GitHub вони видимі.

Після збереження через GitHub підтягніть зміни локально:

```bash
git pull --ff-only
```

### Змінні середовища

`KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`: локально у файлі `.env`, для живого сайту в налаштуваннях Vercel. Файли `.env*` не комітяться.

## Документація

Документи проєкту лежать у [docs](docs), правила роботи — у [CLAUDE.md](CLAUDE.md).
