const variants = {
  primary: "bg-accent text-canvas drop-shadow-accent",
  secondary: "border-control bg-surface text-ink",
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
      className={`inline-flex items-center rounded-control px-7 py-4 text-label font-semibold whitespace-nowrap md:text-body ${variants[variant]}`}
    >
      {children}
    </a>
  );
}
