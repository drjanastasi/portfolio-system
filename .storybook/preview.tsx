import type { Preview } from "@storybook/nextjs-vite";
import { themes } from "storybook/theming";
import { manrope, unbounded } from "../src/app/fonts";
import "../src/app/globals.css";

const fontVariables = [manrope.variable, unbounded.variable];

// Сторінки MDX не проходять через декоратор, тому шрифти потрібні й на <html>
document.documentElement.classList.add(...fontVariables);

const preview: Preview = {
  decorators: [
    (Story) => (
      <div className={`${fontVariables.join(" ")} bg-canvas p-8 font-sans text-ink`}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      theme: themes.dark,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
