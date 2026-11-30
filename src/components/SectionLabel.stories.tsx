import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SectionLabel } from "./SectionLabel";

const description = `
Маленький заголовок секції великими літерами, наприклад «Selected work».

### Параметри

| Параметр | Що задає | За замовчуванням |
| --- | --- | --- |
| \`children\` | назва секції | обов'язковий |

### Варіанти і стани

Один вигляд. Це заголовок другого рівня (\`h2\`), він не клікається.

### Токени

\`ink-muted\`, \`text-caption\`, \`tracking-label\`.

### Коли використовувати

Над списком або групою в межах секції. Не використовуйте як головний заголовок сторінки.

### Як брати в код

\`\`\`tsx
import { SectionLabel } from "@/components/SectionLabel";

<SectionLabel>Selected work</SectionLabel>
\`\`\`
`;

const meta = {
  title: "Components/SectionLabel",
  component: SectionLabel,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    children: { control: "text" },
  },
  args: { children: "Selected work" },
} satisfies Meta<typeof SectionLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
