import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const description = `
Кнопка у формі пігулки для дій на сторінці. З \`href\` це посилання, без нього елемент \`button\`.

### Параметри

| Параметр | Що задає | За замовчуванням |
| --- | --- | --- |
| \`children\` | напис | обов'язковий |
| \`variant\` | вигляд: \`primary\` або \`secondary\` | \`secondary\` |
| \`size\` | розмір: \`md\` (звичайний) або \`lg\` (великий) | \`md\` |
| \`disabled\` | вимикає кнопку | \`false\` |
| \`disabledReason\` | пояснення під вимкненою кнопкою | \`This action isn’t available yet.\` |
| \`href\` | адреса, якщо кнопка веде кудись | не задано |
| \`type\` | тип елемента \`button\` | \`button\` |
| \`onClick\` | дія на натискання, лише з клієнтського компонента | не задано |

### Варіанти і стани

| Стан | primary | secondary |
| --- | --- | --- |
| default | заливка \`accent\`, текст \`canvas\`, світіння | без заливки, текст \`ink\`, межа \`ink-muted\` |
| hover | заливка й межа \`ink\` | межа \`accent\` |
| focus | контур \`accent\` | контур \`accent\` |
| active | заливка \`accent\`, без світіння | межа й текст \`accent\` |
| disabled | фон \`surface\`, текст \`ink-muted\`, межа \`line\`, пояснення під кнопкою | так само |

Контраст тексту \`canvas\` на \`accent\` 10.16:1. Hover бачимо мишею, focus клавішею Tab.

Вимкнена кнопка позначається через \`aria-disabled\`, а не атрибутом \`disabled\`: вона лишається в порядку Tab, а пояснення зв'язане з нею через \`aria-describedby\`. Натискання блокує сам компонент.

### Розміри

- \`md\`: \`text-body\`, відступи кроками 6 і 3.
- \`lg\`: \`text-button\`, відступи кроками 8 і 4.

### Токени

\`accent\`, \`canvas\`, \`surface\`, \`line\`, \`ink\`, \`ink-muted\`, \`rounded-control\`, \`text-body\`, \`text-button\`, \`text-caption\`, \`drop-shadow-accent\`, \`border-control\`.

### Коли використовувати

- \`primary\`: одна головна дія на екрані.
- \`secondary\`: другорядні дії поруч.
- \`disabled\`: дія тимчасово недоступна, і ви можете пояснити чому.

Не використовуйте для пунктів меню та посилань усередині тексту.

### Як брати в код

\`\`\`tsx
import { Button } from "@/components/Button";

<Button href="#work" variant="primary" size="lg">View case studies</Button>

<Button disabled disabledReason="CV is coming soon.">Download CV</Button>
\`\`\`
`;

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary"] },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    children: { control: "text" },
    href: { control: "text" },
    type: { control: false },
    onClick: { control: false },
  },
  args: {
    children: "View case studies",
    variant: "primary",
    size: "md",
    disabled: false,
    disabledReason: "This action isn’t available yet.",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
