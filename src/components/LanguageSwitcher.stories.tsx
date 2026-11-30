import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LanguageSwitcher } from "./LanguageSwitcher";

const description = `
Список мов сайту (EN, PL, UA) з виділеною поточною.

### Параметри

| Параметр | Що задає | За замовчуванням |
| --- | --- | --- |
| \`current\` | поточна мова: \`EN\`, \`PL\` або \`UA\` | \`EN\` |

### Варіанти і стани

Поточна мова: \`accent\` з підкресленням. Інші: \`ink-muted\`. Мови поки не клікаються, бо перекладів ще немає, тому станів hover, focus і disabled немає.

### Токени

\`accent\`, \`ink-muted\`, \`text-body\`.

### Коли використовувати

У шапці сайту. Не використовуйте для інших перемикачів.

### Як брати в код

\`\`\`tsx
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

<LanguageSwitcher current="EN" />
\`\`\`
`;

const meta = {
  title: "Components/LanguageSwitcher",
  component: LanguageSwitcher,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    current: { control: "select", options: ["EN", "PL", "UA"] },
  },
  args: { current: "EN" },
} satisfies Meta<typeof LanguageSwitcher>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
