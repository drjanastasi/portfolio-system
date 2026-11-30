import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const description = `
Текстове поле з підписом над ним. Підпис завжди видимий, а помилка показується під полем з іконкою.

### Параметри

| Параметр | Що задає | За замовчуванням |
| --- | --- | --- |
| \`label\` | підпис над полем | обов'язковий |
| \`defaultValue\` | початкове значення | порожньо |
| \`placeholder\` | підказка в порожньому полі | не задано |
| \`error\` | показати помилку | \`false\` |
| \`errorText\` | текст помилки | \`Check this field.\` |
| \`disabled\` | вимикає поле | \`false\` |
| \`type\` | тип поля, наприклад \`email\` | \`text\` |

Інші атрибути \`input\` (\`name\`, \`required\`, \`autoComplete\`, \`onChange\`) передаються полю. \`onChange\` задається лише з клієнтського компонента.

### Варіанти і стани

Вигляд один.

| Стан | Поле | Підпис і текст під полем |
| --- | --- | --- |
| default | фон \`surface\`, межа \`ink-muted\` | підпис \`ink\` |
| hover | межа \`ink\` | без змін |
| focus | контур \`accent\` | без змін |
| заповнене | значення \`ink\`, підказка зникає | без змін |
| помилка | межа \`danger\` | іконка й текст \`danger\` |
| disabled | межа \`line\`, значення \`ink-muted\` | підпис \`ink-muted\`, помилка не показується |

Контраст межі \`ink-muted\` і контуру \`accent\` до фону не менше 3:1. Hover бачимо мишею, focus мишею або клавішею Tab. Заповнений стан вмикається значенням \`defaultValue\` у Controls.

Помилка позначається через \`aria-invalid\`, а її текст зв'язаний із полем через \`aria-describedby\`. Вимкнене поле має атрибут \`disabled\` і випадає з порядку Tab.

### Токени

\`surface\`, \`line\`, \`accent\`, \`ink\`, \`ink-muted\`, \`danger\`, \`rounded-control\`, \`text-caption\`, \`text-body\`, \`border-control\`.

### Коли використовувати

- Для короткого однорядкового тексту: ім'я, пошта, тема.
- Помилку показуйте після перевірки й пишіть, що саме виправити.

Не використовуйте для довгих повідомлень, вибору зі списку та прапорців. Не замінюйте підпис підказкою.

### Як брати в код

\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Email" type="email" name="email" autoComplete="email" />

<FormField label="Email" type="email" error errorText="Enter a valid email address." />
\`\`\`
`;

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    label: { control: "text" },
    defaultValue: { control: "text" },
    placeholder: { control: "text" },
    error: { control: "boolean" },
    errorText: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Email",
    defaultValue: "",
    placeholder: "name@example.com",
    error: false,
    errorText: "Enter a valid email address.",
    disabled: false,
  },
  // key перемальовує поле, коли значення змінюють у Controls
  render: (args) => <FormField key={args.defaultValue} {...args} />,
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
