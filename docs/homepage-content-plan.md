# Homepage content plan — заняття 7

Зведення затверджених рішень і текстів для головної сторінки порт­фоліо (Vladyslava Polishchuk). Усі формулювання — узгоджені в межах заняття 7, нічого не додано від себе понад затверджене.

Остаточний опис головної — [homepage.md](homepage.md); якщо цей план із ним розходиться, діє `homepage.md`.

## Цільова аудиторія та головна дія

- **Головний відвідувач:** рекрутер або hiring manager продуктової команди (орієнтація — Велика Британія).
- **Мова сайту:** англійська.
- **Головна дія:** звернутися щодо вакансії або співпраці через контактну форму на головній сторінці.

## Остаточна структура головної сторінки (тиждень 4)

1. **Navigation** — ім'я ліворуч, посилання на розділи сторінки; кнопка Download CV підключається автоматично, коли зʼявиться PDF. Пункт **Work тимчасово прибрано** з навігації — повернеться після реалізації Selected work.
2. **Hero** — головна дія: кнопка **Get in touch**, веде до контактної форми. Кнопку «Explore my work» тимчасово прибрано разом із секцією Selected work.
3. **About me** — реалізовано: заголовок і три картки (My focus з інструментами, How I think, Education). Без фото (щоб не дублювати портрет із Hero).
4. **My design approach** — реалізовано й затверджено: три етапи з діями та результатами, помітка `review & improve`.
5. **Contact** — форма Name, Email, Message. Email публічно не показується.
6. **Footer** — ім'я, позиція, LinkedIn як альтернативний спосіб зв'язку.

**Відкладено до тижнів 5–6:** Selected work — прев'ю трьох кейсів у порядку FixItMate → BookwormHub → The KIDS Place. Компонент `WorkCard`, зображення та матеріали проєктів зберігаються.

## Тексти Hero

- Eyebrow: `UI/UX Designer · Based in London`
- Headline: `Making feature-rich digital products easier to navigate`
- Lead: `I help product teams create intuitive interfaces, simplify user journeys and bring ideas to life through interactive prototypes.`
- CTA: кнопка **Get in touch** (веде до секції Contact); на 375px — на всю ширину.

## Текст About me

*Остаточний текст з реалізації. Оформлення описане в [homepage.md](homepage.md#3-about-me).*

- Мітка: `ABOUT ME`
- Заголовок: `Before the interface, there is a task to understand.` (другий рядок курсивом, `understand.` в рукописному овалі)
- Помітка зі стрілкою, від 768px: `start here`

**MY FOCUS**

> My work focuses on information architecture, navigation and interactive prototyping for web platforms and mobile applications.
>
> My process starts with understanding the *people using a product*, moves into structuring content and user flows, and ends with interactive prototypes I test and refine.

**TOOLS** (у картці My focus): Figma · Photoshop · Illustrator

**HOW I THINK**

> I pay attention to how information is organised, how users move through an interface, and where they might get confused.
>
> I look for *simpler ways to design interactions* without losing functionality and stay open to feedback.

**EDUCATION:** UI/UX Design · GoIT

Без фото-портрета (фото лише в Hero).

## Тексти My design approach

*Остаточний затверджений текст. Оформлення описане в [homepage.md](homepage.md#4-my-design-approach).*

- Мітка: `MY DESIGN APPROACH`
- Заголовок: `From problem to prototype` (`prototype` курсивом)
- Помітка зі стрілкою до дії `Test and refine prototypes`: `review & improve`

| Етап | Дії | Результат |
|---|---|---|
| 01 Understand | Explore the problem · Review existing solutions · Identify what needs to change | A clearly defined problem |
| 02 Structure | Define key screens · Establish visual hierarchy · Create wireframes | A coherent interface structure |
| 03 Prototype | Connect screens · Explore interaction states · Test and refine prototypes | An interactive prototype |

## Контактна форма — тексти та стани

| Поле / ситуація | Текст |
|---|---|
| Мітка поля Name | Name |
| Placeholder Name | Your name |
| Мітка поля Email | Email |
| Placeholder Email | you@example.com |
| Мітка поля Message | Message |
| Placeholder Message | Tell me about the role or project |
| Підказка про ліміт повідомлення | Maximum 1,000 characters. |
| Заголовок секції | Get in touch |
| Заголовок зведення помилок | There is a problem |
| Опис секції | Have a role or project in mind? I'd love to hear from you. |
| Текст кнопки | Send enquiry |
| Рядок про час відповіді | I aim to respond within two working days. |
| Помилка: порожнє поле Name | Enter your name |
| Помилка: порожнє поле Email | Enter your email address |
| Помилка: порожнє поле Message | Enter your message |
| Помилка: неправильний формат email | Enter an email address like name@example.com |
| Помилка: перевищено ліміт повідомлення | Shorten your message to 1,000 characters or fewer |
| Повідомлення про успішне надсилання | Thanks — your message is on its way. I aim to respond within two working days. |
| Повідомлення про збій надсилання | Something went wrong and the message didn't send. Try again in a moment. |
| Текст кнопки під час надсилання | Sending… |

Обов'язкові поля: Name, Email, Message. Ліміт повідомлення — 1000 символів. Email адреса на сайті публічно не показується.

### Поведінка форми

- Усі три поля (Name, Email, Message) обов'язкові.
- Помилки показуються після натискання «Send enquiry», не раніше.
- Над формою з'являється зведення помилок; біля відповідного поля — текст і іконка помилки.
- Введені дані зберігаються після помилки (поля не очищаються).
- Під час надсилання повторне натискання кнопки заблоковане.
- Серверна валідація та захист від спаму — заплановано на заняття 8, у поточному плані не описані.

## Фінальна таблиця адаптивності (375 / 768 / 1024 / 1200 / 1440px)

| Секція | 375px | 768px | 1024px | 1200px | 1440px |
|---|---|---|---|---|---|
| Navigation | Ім'я і hamburger в один рядок (tap target ≥48px); на ще вужчих екранах ім'я може переноситись, без горизонтальної прокрутки | Горизонтальна навігація | Горизонтальна навігація | Горизонтальна навігація | Горизонтальна навігація |
| Hero | Вертикально: eyebrow → заголовок → підзаголовок → кнопка Get in touch (на всю ширину) → фотографія по центру | Вертикально, той самий порядок елементів | Вертикально, той самий порядок елементів | Дві колонки: текст ліворуч, фотографія праворуч | Дві колонки: текст ліворуч, фотографія праворуч |
| About me | Картки в одну колонку: My focus → How I think → Education; `understand.` з нового рядка, без `start here` | Картки в одну колонку, той самий порядок; `understand.` у потоці заголовка, зі `start here` | Дві колонки 60/40: ліворуч My focus, праворуч How I think і під нею Education | Дві колонки 60/40: ліворуч My focus, праворуч How I think і під нею Education | Дві колонки 60/40: ліворуч My focus, праворуч How I think і під нею Education |
| My design approach | Три етапи вертикально, у кожного своя лінія; `review & improve` над стрілкою | Три етапи вертикально, у кожного своя лінія; `review & improve` праворуч від стрілки | Три етапи в ряд, спільна лінія зі стрілкою; `review & improve` над стрілкою | Три етапи в ряд, спільна лінія зі стрілкою; `review & improve` над стрілкою | Три етапи в ряд, спільна лінія зі стрілкою; `review & improve` праворуч від стрілки (так від 1280px) |
| Contact | Заголовок і форма вертикально; поля форми вертикально; поля й кнопка на всю ширину | Одна колонка, обмежена ширина форми; поля форми вертикально | Текст ліворуч, форма праворуч; поля форми вертикально | Текст ліворуч, форма праворуч; поля форми вертикально | Текст ліворуч, форма праворуч; поля форми вертикально |
| Footer | Елементи вертикально | Горизонтально, якщо достатньо простору | Горизонтально | Горизонтально | Горизонтально |

Примітки:
- My design approach: на екранах вужче 368px (контент менше 320px, `@xs`) нотатка `review & improve` зі стрілкою прихована.
- Selected work тимчасово прибрано з усіх ширин, порожнього місця під секцію немає; компонент `WorkCard`, зображення й матеріали проєктів залишаються в коді.
- Нових брейкпоінтів і токенів не додано: використано лише наявні `md` (768), `lg` (1024), `hero` (1200), стандартний `xl` (1280) і поріг ≤1000px.
