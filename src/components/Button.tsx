"use client";

import { useId, type MouseEvent, type ReactNode } from "react";

const variants = {
  primary:
    "cursor-pointer border border-accent bg-accent text-canvas drop-shadow-accent hover:border-ink hover:bg-ink active:border-accent active:bg-accent active:drop-shadow-none",
  secondary:
    "cursor-pointer border-control text-ink hover:border-accent active:border-accent active:text-accent",
};

const sizes = {
  md: "px-6 py-3 text-body font-semibold",
  lg: "px-8 py-4 text-button",
};

const disabledStyle =
  "cursor-not-allowed border border-line bg-surface text-ink-muted";

type ButtonProps = {
  /** Напис на кнопці */
  children: ReactNode;
  /** Вигляд кнопки */
  variant?: keyof typeof variants;
  /** Розмір: звичайний або великий */
  size?: keyof typeof sizes;
  /** Вимкнена кнопка: лишається у фокусі, але нічого не робить */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою */
  disabledReason?: string;
  /** Якщо задано, кнопка стає посиланням */
  href?: string;
  /** Тип елемента button, коли href не задано */
  type?: "button" | "submit" | "reset";
  /** Дія на натискання; з серверного компонента не передається */
  onClick?: (event: MouseEvent<HTMLElement>) => void;
};

/** Кнопка дизайн-системи у формі пігулки. */
export function Button({
  children,
  variant = "secondary",
  size = "md",
  disabled = false,
  disabledReason = "This action isn’t available yet.",
  href,
  type = "button",
  onClick,
}: ButtonProps) {
  const reasonId = useId();

  const shared = {
    className: `inline-flex items-center justify-center rounded-control whitespace-nowrap transition duration-150 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-accent ${sizes[size]} ${disabled ? disabledStyle : variants[variant]}`,
    "aria-disabled": disabled || undefined,
    "aria-describedby": disabled ? reasonId : undefined,
    // aria-disabled сам не блокує натискання, тому блокуємо тут
    onClick: (event: MouseEvent<HTMLElement>) => {
      if (disabled) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
    },
  };

  return (
    <span className="inline-flex flex-col items-start gap-2">
      {href === undefined ? (
        <button type={type} {...shared}>
          {children}
        </button>
      ) : (
        // Вимкнене посилання втрачає href, але лишається в порядку Tab
        <a
          {...shared}
          href={disabled ? undefined : href}
          role={disabled ? "link" : undefined}
          tabIndex={disabled ? 0 : undefined}
        >
          {children}
        </a>
      )}
      {disabled && (
        <span id={reasonId} className="text-caption text-ink-muted">
          {disabledReason}
        </span>
      )}
    </span>
  );
}
