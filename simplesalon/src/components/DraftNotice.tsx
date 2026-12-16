import { Info } from "lucide-react";
import type { ReactNode } from "react";

export function DraftNotice({ children }: { children: ReactNode }) {
  return (
    <aside className="flex gap-3 border border-line bg-sand px-4 py-4 text-sm leading-6 text-ink">
      <Info className="mt-0.5 shrink-0 text-sage" size={18} aria-hidden="true" />
      <div>{children}</div>
    </aside>
  );
}
