import type { ReactNode } from "react";

type BadgeProps = {
  /** Текст позначки */
  children: ReactNode;
};

/** Позначка-пігулка з коротким статусом. */
export function Badge({ children }: BadgeProps) {
  return (
    <p className="rounded-control border border-line bg-surface px-4 py-2 text-caption text-ink">
      {children}
    </p>
  );
}
