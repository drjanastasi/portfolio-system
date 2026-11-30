import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anastasiia Romashchenko — портфоліо",
  description: "Продуктовий дизайнер: e-commerce і мобайл.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
