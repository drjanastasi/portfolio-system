type WorkItemProps = {
  /** Порядковий номер */
  number: string;
  /** Назва проєкту */
  title: string;
  /** Тип проєкту */
  meta: string;
};

/** Row in the Selected work list on the hero. */
export function WorkItem({ number, title, meta }: WorkItemProps) {
  return (
    <li className="flex flex-wrap items-baseline gap-x-3 border-b border-line py-2">
      <span className="font-display text-index text-accent">
        {number}
      </span>
      <span className="text-heading">{title}</span>
      <span className="text-nav text-ink-muted">
        {meta}
      </span>
    </li>
  );
}
