type LogoProps = {
  /** Куди веде логотип */
  href?: string;
};

/** Логотип «AR.» з посиланням. */
export function Logo({ href = "#" }: LogoProps) {
  return (
    <a
      href={href}
      aria-label="AR — home"
      className="font-display text-heading font-bold text-ink"
    >
      AR<span className="text-accent">.</span>
    </a>
  );
}
