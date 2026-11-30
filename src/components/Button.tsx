const variants = {
  primary:
    "bg-accent text-canvas drop-shadow-accent hover:bg-ink active:bg-accent active:drop-shadow-none",
  secondary:
    "border-control bg-surface text-ink hover:border-accent active:border-accent active:text-accent",
};

type ButtonProps = {
  href: string;
  variant?: keyof typeof variants;
  children: React.ReactNode;
};

/** Pill button. Primary = ice-blue fill with glow; Secondary = outlined. */
export function Button({ href, variant = "secondary", children }: ButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center rounded-control px-7 py-4 text-label font-semibold whitespace-nowrap transition duration-150 active:translate-y-px motion-reduce:transition-none md:text-body ${variants[variant]}`}
    >
      {children}
    </a>
  );
}
