import type { ReactNode } from "react";

type SectionLabelProps = {
  /** Назва секції */
  children: ReactNode;
};

/** Маленький заголовок секції великими літерами. */
export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <h2 className="text-caption font-bold tracking-label text-ink-muted uppercase">
      {children}
    </h2>
  );
}
