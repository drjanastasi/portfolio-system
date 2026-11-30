import type { Metadata } from "next";
import { manrope, unbounded } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anastasiia Romashchenko — Product Designer",
  description: "Product designer focused on e-commerce and mobile.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${unbounded.variable}`}>
      <body>{children}</body>
    </html>
  );
}
