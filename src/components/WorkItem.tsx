type WorkItemProps = {
  number: string;
  title: string;
  meta: string;
};

/** Row in the Selected work list on the hero. */
export function WorkItem({ number, title, meta }: WorkItemProps) {
  return (
    <li className="flex flex-wrap items-baseline gap-x-3 border-b border-line py-2">
      <span className="font-display text-label font-medium tracking-number text-accent md:text-body">
        {number}
      </span>
      <span className="text-body font-semibold md:text-lead">{title}</span>
      <span className="text-caption font-medium text-ink-muted md:text-body">
        {meta}
      </span>
    </li>
  );
}
