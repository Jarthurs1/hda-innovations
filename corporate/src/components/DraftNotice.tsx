import { Info } from "lucide-react";
import type { ReactNode } from "react";

type DraftNoticeProps = {
  children: ReactNode;
};

export function DraftNotice({ children }: DraftNoticeProps) {
  return (
    <aside className="mt-8 flex gap-3 border border-line bg-paper px-4 py-4 text-sm leading-6 text-ink">
      <Info className="mt-0.5 shrink-0 text-brand" size={18} aria-hidden="true" />
      <div>{children}</div>
    </aside>
  );
}
