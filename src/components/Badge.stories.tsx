import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge } from "./Badge";

const description = `
Позначка-пігулка з коротким статусом, наприклад про відкритість до роботи.

### Параметри

| Параметр | Що задає | За замовчуванням |
| --- | --- | --- |
| \`children\` | текст позначки | обов'язковий |

### Варіанти і стани

Один вигляд. Позначка не клікається, тому станів hover, focus і disabled немає. Довгий текст переноситься на другий рядок.

### Токени

\`surface\`, \`line\`, \`ink\`, \`rounded-control\`, \`text-caption\`.

### Коли використовувати

Для одного короткого статусу над заголовком. Не використовуйте як кнопку.

### Як брати в код

\`\`\`tsx
import { Badge } from "@/components/Badge";

<Badge>Open to full-time roles</Badge>
\`\`\`
`;

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    children: { control: "text" },
  },
  args: { children: "Open to full-time roles · Remote or hybrid in Poland" },
  decorators: [
    (Story) => (
      <div className="flex">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
