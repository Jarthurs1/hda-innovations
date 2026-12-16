type ConfirmListProps = {
  items: readonly string[];
};

export function ConfirmList({ items }: ConfirmListProps) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="border-l border-brand pl-4 text-sm leading-6 text-muted">
          {item}
        </li>
      ))}
    </ul>
  );
}
