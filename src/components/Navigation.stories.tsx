import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const description = `
Меню сайту з посиланнями на розділи. Від ширини \`md\` пункти стоять у рядок, на вузькому екрані згортаються в кнопку \`Menu\`.

### Параметри

| Параметр | Що задає | За замовчуванням |
| --- | --- | --- |
| \`items\` | пункти меню: напис \`label\` і адреса \`href\` | \`Work\`, \`Process\`, \`About\`, \`CV\` |
| \`activeHref\` | адреса активного пункту | не задано |

### Варіанти і стани

| Стан пункту | Вигляд |
| --- | --- |
| default | текст \`ink-muted\` |
| hover | текст \`ink\` |
| focus | контур \`accent\` |
| активний | текст \`ink\`, підкреслення \`accent\`, \`aria-current\` |

| Меню на вузькому екрані | Поведінка |
| --- | --- |
| закрите | видно лише кнопку з межею \`ink-muted\`; hover змінює межу на \`accent\` |
| відкрите | панель \`surface\` лежить поверх контенту й не зсуває сторінку |
| закриття | клавіша Escape, повторне натискання кнопки або вибір пункту; після Escape фокус повертається на кнопку |

Контраст контуру \`accent\` до фону не менше 3:1. Вузький екран перемикається кнопкою Viewport у тулбарі.

### Токени

\`accent\`, \`ink\`, \`ink-muted\`, \`surface\`, \`line\`, \`rounded-control\`, \`rounded-card\`, \`text-nav\`, \`text-button\`, \`border-control\`.

### Коли використовувати

- Для головного меню сайту в шапці.
- Одне меню на сторінку.

Не використовуйте для кнопок дій, посилань усередині тексту чи перемикача мови.

### Як брати в код

\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation activeHref="#work" />
\`\`\`
`;

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    activeHref: {
      control: {
        type: "select",
        labels: {
          "": "немає",
          "#work": "Work",
          "#process": "Process",
          "#about": "About",
          "#cv": "CV",
        },
      },
      options: ["", "#work", "#process", "#about", "#cv"],
    },
    items: { control: false },
  },
  args: { activeHref: "#work" },
  // Текст під меню показує, що відкрите меню лягає поверх контенту
  decorators: [
    (Story) => (
      <div className="flex flex-col gap-8">
        <Story />
        <div className="flex flex-col gap-4 text-body text-ink-muted">
          <p>Focused on e-commerce and mobile.</p>
          <p>I design the path from the first click to the purchase.</p>
          <p>And the everyday flows people come back to.</p>
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
