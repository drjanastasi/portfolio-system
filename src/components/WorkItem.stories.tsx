import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { WorkItem } from "./WorkItem";

const description = `
Рядок у списку «Selected work» на першому екрані: номер, назва проєкту і тип.

### Параметри

| Параметр | Що задає | За замовчуванням |
| --- | --- | --- |
| \`number\` | порядковий номер | обов'язковий |
| \`title\` | назва проєкту | обов'язковий |
| \`meta\` | тип проєкту | обов'язковий |

### Варіанти і стани

Один вигляд. Рядок не клікається, тому станів hover, focus і disabled немає. На вузькому екрані тип переноситься під назву.

### Токени

\`accent\`, \`ink\`, \`ink-muted\`, \`line\`, \`font-display\`, \`text-index\`, \`text-heading\`, \`text-nav\`.

### Коли використовувати

Для короткого списку проєктів. Для картки з обкладинкою цей компонент не підходить.

### Як брати в код

Це елемент списку, тому кладіть його всередину \`ul\`.

\`\`\`tsx
import { WorkItem } from "@/components/WorkItem";

<ul>
  <WorkItem number="01" title="Old Lion Publishing" meta="Web · E-commerce" />
</ul>
\`\`\`
`;

const meta = {
  title: "Components/WorkItem",
  component: WorkItem,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    number: { control: "text" },
    title: { control: "text" },
    meta: { control: "text" },
  },
  args: { number: "01", title: "Old Lion Publishing", meta: "Web · E-commerce" },
  decorators: [
    (Story) => (
      <ul>
        <Story />
      </ul>
    ),
  ],
} satisfies Meta<typeof WorkItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
