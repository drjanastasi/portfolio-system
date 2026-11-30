"use client";

import { useEffect, useId, useRef, useState } from "react";

type NavigationItem = {
  label: string;
  href: string;
};

const siteItems: NavigationItem[] = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "CV", href: "#cv" },
];

type NavigationProps = {
  /** Пункти меню */
  items?: NavigationItem[];
  /** Адреса активного пункту */
  activeHref?: string;
};

/** Меню сайту. На вузькому екрані згортається в кнопку. */
export function Navigation({ items = siteItems, activeHref }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      // Фокус повертається на кнопку, щоб не загубитися в прихованому меню
      buttonRef.current?.focus();
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <nav aria-label="Main" className="relative flex w-full justify-end md:w-auto">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-control border-control px-4 py-2 text-button text-ink transition duration-150 hover:border-accent focus-visible:outline-2 focus-visible:outline-accent motion-reduce:transition-none md:hidden"
      >
        <MenuIcon open={open} />
        Menu
      </button>
      {/* Відкрите меню лежить поверх контенту й не зсуває сторінку */}
      <ul
        id={listId}
        className={`${open ? "flex" : "hidden"} flex-col gap-2 max-md:absolute max-md:inset-x-0 max-md:top-full max-md:z-10 max-md:mt-2 max-md:rounded-card max-md:border max-md:border-line max-md:bg-surface max-md:p-4 md:flex md:flex-row md:gap-4`}
      >
        {items.map((item) => {
          const active = item.href === activeHref;
          return (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`block rounded-control px-3 py-2 text-nav transition duration-150 focus-visible:outline-2 focus-visible:outline-accent motion-reduce:transition-none ${
                  active
                    ? "text-ink underline decoration-accent decoration-2 underline-offset-8"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="size-6 shrink-0"
    >
      <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
    </svg>
  );
}
