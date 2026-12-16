type LogoMarkProps = {
  className?: string;
};

export function LogoMark({ className = "h-10 w-10" }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" fill="none">
      <rect x="1" y="1" width="38" height="38" rx="19" stroke="currentColor" strokeWidth="1.25" />
      <rect x="19" y="10" width="2" height="20" fill="currentColor" />
      <path d="M12 27.5c2.8 2.4 5.2 3.2 8 3.2s5.2-.8 8-3.2" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

type LogoProps = {
  tone?: "ink" | "light";
};

export function Logo({ tone = "ink" }: LogoProps) {
  const name = tone === "light" ? "text-foam" : "text-ink";
  const sub = tone === "light" ? "text-sage-soft" : "text-muted";

  return (
    <span className={`flex items-center gap-3 ${name}`}>
      <LogoMark className={`h-10 w-10 ${tone === "light" ? "text-foam" : "text-sage"}`} />
      <span className="leading-none">
        <span className="block font-serif text-[1.65rem] font-medium tracking-tight">
          Simple Salon
        </span>
        <span className={`mt-1 block text-[0.68rem] tracking-[0.16em] uppercase ${sub}`}>
          by HDA Innovations
        </span>
      </span>
    </span>
  );
}
