import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Header } from "./Header";

const description = `
Шапка сайту. Складається з \`Logo\`, \`Navigation\`, \`LanguageSwitcher\` і \`Button\`.

### Параметри

| Параметр | Що задає | За замовчуванням |
| --- | --- | --- |
| \`items\` | пункти меню | пункти з \`Navigation\` |
| \`language\` | поточна мова | \`EN\` |
| \`contactLabel\` | напис на кнопці | \`Let’s talk\` |
| \`contactHref\` | куди веде кнопка | \`#contact\` |

### Варіанти і стани

На широкому екрані все в одному рядку. На вужчому меню переходить на окремий рядок, а на мобільному згортається в кнопку «Menu». Стани hover і focus належать вкладеним компонентам. Мобільний вигляд дивіться через Viewport у тулбарі.

### Токени

Власних кольорів і розмірів тексту немає: їх задають вкладені компоненти. Відступи кроком 6.

### Коли використовувати

Один раз угорі кожної сторінки.

### Як брати в код

\`\`\`tsx
import { Header } from "@/components/Header";

<Header items={[{ label: "Work", href: "#cases" }]} />
\`\`\`
`;

const meta = {
  title: "Components/Header",
  component: Header,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    items: { control: "object" },
    language: { control: "select", options: ["EN", "PL", "UA"] },
    contactLabel: { control: "text" },
    contactHref: { control: "text" },
  },
  args: {
    items: [
      { label: "Work", href: "#cases" },
      { label: "Process", href: "#process" },
      { label: "About", href: "#about" },
      { label: "CV", href: "#cv" },
    ],
    language: "EN",
    contactLabel: "Let’s talk",
    contactHref: "#contact",
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
