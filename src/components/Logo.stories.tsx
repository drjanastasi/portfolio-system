import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Logo } from "./Logo";

const description = `
Текстовий логотип «AR.» з посиланням на початок сайту.

### Параметри

| Параметр | Що задає | За замовчуванням |
| --- | --- | --- |
| \`href\` | куди веде логотип | \`#\` |

### Варіанти і стани

Один вигляд. Hover не змінює вигляд, focus клавішею Tab показує контур \`accent\`.

### Токени

\`ink\`, \`accent\`, \`font-display\`, \`text-heading\`.

### Коли використовувати

У шапці сайту. Не використовуйте як заголовок сторінки.

### Як брати в код

\`\`\`tsx
import { Logo } from "@/components/Logo";

<Logo />
\`\`\`
`;

const meta = {
  title: "Components/Logo",
  component: Logo,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    href: { control: "text" },
  },
  args: { href: "#" },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
