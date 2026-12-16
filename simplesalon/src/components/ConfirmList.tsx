export function ConfirmList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="border-l border-sage pl-4 text-sm leading-6 text-muted">
          {item}
        </li>
      ))}
    </ul>
  );
}
