import type { ComponentProps } from "react";
import { Button } from "./Button";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import { Navigation } from "./Navigation";

type HeaderProps = {
  /** Пункти меню */
  items?: ComponentProps<typeof Navigation>["items"];
  /** Поточна мова сайту */
  language?: ComponentProps<typeof LanguageSwitcher>["current"];
  /** Напис на кнопці зв'язку */
  contactLabel?: string;
  /** Куди веде кнопка зв'язку */
  contactHref?: string;
};

/** Шапка сайту: логотип, меню, мови й кнопка зв'язку. */
export function Header({
  items,
  language,
  contactLabel = "Let’s talk",
  contactHref = "#contact",
}: HeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-6">
      <Logo />
      <div className="order-last flex w-full lg:order-0 lg:w-auto">
        <Navigation items={items} />
      </div>
      <div className="flex items-center gap-6">
        <LanguageSwitcher current={language} />
        <Button href={contactHref} size="lg">
          {contactLabel}
        </Button>
      </div>
    </header>
  );
}
