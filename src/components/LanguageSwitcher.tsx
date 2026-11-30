const languages = ["EN", "PL", "UA"] as const;

type LanguageSwitcherProps = {
  /** Поточна мова сайту */
  current?: (typeof languages)[number];
};

/** Список мов сайту. Поки лише показує поточну: перекладів ще немає. */
export function LanguageSwitcher({ current = "EN" }: LanguageSwitcherProps) {
  return (
    <ul aria-label="Language" className="flex gap-4 text-body font-semibold text-ink-muted">
      {languages.map((language) => {
        const active = language === current;
        return (
          <li
            key={language}
            aria-current={active ? "true" : undefined}
            className={active ? "text-accent underline" : undefined}
          >
            {language}
          </li>
        );
      })}
    </ul>
  );
}
