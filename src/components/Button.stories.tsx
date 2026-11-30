import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const description = `
Кнопка-пігулка для головних дій. За HTML це посилання.

### Параметри

| Параметр | Що задає | За замовчуванням |
| --- | --- | --- |
| \`href\` | куди веде кнопка | обов'язковий |
| \`variant\` | вигляд: \`primary\` або \`secondary\` | \`secondary\` |
| \`children\` | напис | обов'язковий |

### Варіанти і стани

| Стан | primary | secondary |
| --- | --- | --- |
| default | заливка \`accent\`, текст \`canvas\`, світіння | фон \`surface\`, текст \`ink\`, межа \`ink-muted\` |
| hover | заливка \`ink\` | межа \`accent\` |
| focus | контур \`accent\` | контур \`accent\` |
| active | заливка \`accent\`, без світіння, зсув униз | межа й текст \`accent\`, зсув униз |

Станів disabled і loading немає. Щоб побачити hover, наведіть мишу; focus показує клавіша Tab.

### Токени

\`accent\`, \`canvas\`, \`surface\`, \`ink\`, \`ink-muted\`, \`rounded-control\`, \`text-button\`, \`drop-shadow-accent\`, \`border-control\`.

### Коли використовувати

- \`primary\`: одна головна дія на екрані.
- \`secondary\`: другорядні дії поруч.

Не використовуйте для пунктів меню та посилань усередині тексту. Для відправлення форми цей компонент не підходить.

### Як брати в код

\`\`\`tsx
import { Button } from "@/components/Button";

<Button href="#work" variant="primary">View case studies</Button>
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
    children: { control: "text" },
    href: { control: "text" },
  },
  args: { children: "View case studies", variant: "primary", href: "#work" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
