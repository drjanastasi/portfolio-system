@AGENTS.md

# portfolio-system

## Проєкт і стек

Сайт-портфоліо Anastasiia Romashchenko, продуктового дизайнера. Тексти на сайті поки англійською. Зараз є лише головна сторінка (`src/app/page.tsx`).

- Next.js 16 (App Router), React 19, TypeScript.
- Tailwind CSS 4: токени в `src/app/globals.css`, файлу `tailwind.config` немає.
- Storybook 10 (`@storybook/nextjs-vite`) з аддонами docs і a11y.
- Імпорти через `@/`, наприклад `@/components/Button`.
- Команди: `npm run dev`, `npm run lint`, `npm run build`, `npm run storybook`.

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Кольори

Значення живуть лише в `@theme` у `src/app/globals.css`, тут тільки назви. Стандартну палітру Tailwind скинуто.

| Токен | Для чого | Приклади класів |
| --- | --- | --- |
| `canvas` | фон сторінки; текст на `accent` | `bg-canvas`, `text-canvas` |
| `surface` | фон бейджа, полів, меню на вузькому екрані, вимкненої кнопки | `bg-surface` |
| `line` | декоративні лінії, рамки бейджа й карток, межа вимкненого елемента | `border-line` |
| `accent` | головна дія, виділення, фокус | `bg-accent`, `text-accent`, `border-accent` |
| `ink` | основний текст; hover головної кнопки й поля | `text-ink`, `bg-ink`, `border-ink` |
| `ink-muted` | другорядний текст, межі полів і кнопок без заливки | `text-ink-muted`, `border-control` |
| `danger` | помилка | `text-danger`, `border-danger` |

Межа активного поля чи кнопки без заливки: `ink-muted` (клас `border-control`), не `line`.

## Типографіка

Шрифти підключені в `src/app/fonts.ts` (латиниця й кирилиця):

- `font-sans` (Manrope): увесь текст.
- `font-display` (Unbounded): логотип, головний заголовок, номери робіт.

Розмір уже містить висоту рядка й жирність, а `text-display` і `text-index` ще й трекінг. Адаптивні розміри змінюються самі: окремих класів із `md:` не пиши.

| Клас | Де використано | Адаптивний |
| --- | --- | --- |
| `text-caption` | бейдж, мітка секції, підпис поля, помилка | ні |
| `text-body` | поле, кнопка `md`, перемикач мови | ні |
| `text-lead` | вступний абзац | так |
| `text-heading` | логотип, назва роботи | так |
| `text-display` | головний заголовок | так |
| `text-nav` | меню, тип проєкту | так |
| `text-button` | кнопка `lg`, кнопка «Menu» | так |
| `text-index` | номер роботи | так |

Мітка секції: `text-caption font-bold tracking-label text-ink-muted uppercase`.

## Відступи, радіуси й пропорції

- Відступи в компонентах: 8, 12, 16, 24, 32 px, тобто числа 2, 3, 4, 6, 8 (`p-2`, `py-3`, `gap-4`, `px-6`, `px-8`). Окремих токенів відступів немає.
- Радіуси: `rounded-control` (кнопки, поля, бейдж, пункти меню), `rounded-card` (картки, фото, мобільне меню).
- Пропорції: `aspect-cover` (обкладинка роботи, у компонентах ще не використана), `aspect-portrait` (фото).
- Ефекти: `shadow-photo` (фото), `drop-shadow-accent` (головна кнопка), `border-control` (межа кнопки чи поля).
- Токени розкладки, лише для сторінок: `max-w-page`, `max-w-intro`, `max-w-media`.
- Фонові плями, лише для сторінок: `glow-top`, `glow-bottom`.

## Компоненти

Лежать у `src/components`. Поруч із кожним історія `*.stories.tsx`: там параметри, стани й приклад використання.

| Компонент | Що це і варіанти | Стани |
| --- | --- | --- |
| `Button` | кнопка, з `href` посилання; `primary`, `secondary` (типово); `md` (типово), `lg` | default, hover, focus, active, disabled з поясненням |
| `FormField` | текстове поле з підписом | default, hover, focus, заповнене, помилка, disabled |
| `Header` | шапка: `Logo`, `Navigation`, `LanguageSwitcher`, `Button` | стани вкладених компонентів |
| `Logo` | логотип «AR.» з посиланням | default, focus |
| `Navigation` | меню; нижче `md` згортається в кнопку «Menu» | пункт: default, hover, focus, активний; меню: закрите, відкрите |
| `LanguageSwitcher` | EN / PL / UA, лише показує поточну мову | поточна, інші; не клікається |
| `Badge` | пігулка з коротким статусом | не клікається |
| `Photo` | фото зі світінням, `aspect-portrait`; ширину обмежує сторінка | не клікається |
| `SectionLabel` | маленький заголовок секції (`h2`) | не клікається |
| `WorkItem` | рядок списку «Selected work», кладеться всередину `ul` | не клікається |

## Правила

- Кольори, розміри тексту, радіуси й пропорції: тільки з токенів. Нові кольори не додавай.
- Не використовуй класи, яких немає в `@theme` (`text-white`, `bg-black`, `text-sm` тощо): вони мовчки не працюють.
- Відступи в компонентах: тільки кроки 2, 3, 4, 6, 8. Токени розкладки сторінки: тільки на сторінках.
- Довільні значення у квадратних дужках заборонені: `p-[13px]`, `h-[150px]`, `text-[#...]`.
- Бери готові компоненти замість нових.
- Кожен інтерактивний елемент має стани default, hover, focus, disabled, а поле форми ще й помилку.
- Фокус: контур `accent`. Базовий стиль `:focus-visible` вже є в `globals.css`, не прибирай його.
- Вимкнена кнопка: через `aria-disabled` з поясненням (`<Button disabled disabledReason="CV is coming soon.">`), а не атрибутом `disabled`. Це вже вміє `Button`.
- Картинки лежать в `src/assets` та імпортуються: `import photo from "@/assets/photo.jpg"`.
- Після змін у компоненті в тому ж кроці онови його історію й документацію в Storybook. Для нового компонента створи їх і додай його в розділ «Компоненти».
- Одна історія на компонент, стани перемикаються в Controls. Порядок роботи описує скіл `storybook`.

## Посилання

- План сайту: [PLAN.md](PLAN.md)
- Storybook локально: `npm run storybook`, потім http://localhost:6006
- Сторінка токенів у Storybook (`Foundations/Tokens`): [src/Tokens.mdx](src/Tokens.mdx)
