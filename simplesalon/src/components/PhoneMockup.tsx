import type { ReactNode } from "react";

type PhoneMockupProps = {
  title: string;
  children: ReactNode;
};

export function PhoneMockup({ title, children }: PhoneMockupProps) {
  return (
    <figure className="mx-auto w-full max-w-[260px]">
      <div className="rounded-[1.75rem] border border-ink/10 bg-ink p-2 shadow-[0_18px_40px_rgba(42,38,34,0.08)]">
        <div className="overflow-hidden rounded-[1.35rem] bg-foam">
          <div className="flex items-center justify-between px-5 pt-3 text-[10px] tracking-wide text-clay">
            <span>9:41</span>
            <span className="h-4 w-14 rounded-full bg-ink" />
            <span aria-hidden="true">•••</span>
          </div>
          <div className="px-4 pt-3 pb-5">
            <p className="font-serif text-[1.7rem] leading-none text-ink">{title}</p>
            <div className="mt-4">{children}</div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs leading-5 text-muted">
        Illustrative interface. Simple Salon is under development.
      </figcaption>
    </figure>
  );
}
