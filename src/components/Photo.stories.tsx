import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import photo from "@/assets/photo.jpg";
import { Photo } from "./Photo";

const description = `
Фото зі світінням і заокругленими кутами в пропорції \`aspect-portrait\`.

### Параметри

| Параметр | Що задає | За замовчуванням |
| --- | --- | --- |
| \`src\` | картинка, імпортована з \`src/assets\` | обов'язковий |
| \`alt\` | опис фото | обов'язковий |
| \`position\` | яку частину фото лишати в кадрі | по центру |
| \`preload\` | завантажувати наперед | \`false\` |
| \`sizes\` | ширина фото на екрані | вся ширина екрана |

### Варіанти і стани

Один вигляд. Фото не клікається, тому станів hover, focus і disabled немає. Займає всю ширину контейнера: обмежуйте ширину на сторінці.

### Токени

\`aspect-portrait\`, \`rounded-card\`, \`shadow-photo\`.

### Коли використовувати

Для фото на першому екрані. Для обкладинки роботи цей компонент не підходить: там інша пропорція.

### Як брати в код

\`\`\`tsx
import photo from "@/assets/photo.jpg";
import { Photo } from "@/components/Photo";

<Photo src={photo} alt="Anastasiia Romashchenko" preload />
\`\`\`
`;

const meta = {
  title: "Components/Photo",
  component: Photo,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    src: { control: false },
    alt: { control: "text" },
    position: { control: "text" },
    preload: { control: false },
    sizes: { control: false },
  },
  args: { src: photo, alt: "Anastasiia Romashchenko", position: "50% 55%" },
} satisfies Meta<typeof Photo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
