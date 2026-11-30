const variants = {
  primary:
    "bg-accent text-canvas drop-shadow-accent hover:bg-ink active:bg-accent active:drop-shadow-none",
  secondary:
    "border-control bg-surface text-ink hover:border-accent active:border-accent active:text-accent",
};

type ButtonProps = {
  /** Куди веде кнопка */
  href: string;
  /** Вигляд кнопки */
  variant?: keyof typeof variants;
  /** Напис на кнопці */
  children: React.ReactNode;
};

/** Pill button. Primary = ice-blue fill with glow; Secondary = outlined. */
export function Button({ href, variant = "secondary", children }: ButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center rounded-control px-7 py-4 text-button whitespace-nowrap transition duration-150 active:translate-y-px motion-reduce:transition-none ${variants[variant]}`}
    >
      {children}
    </a>
  );
}
