type LogoMarkProps = {
  className?: string;
};

export function LogoMark({ className = "h-9 w-9" }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <rect
        x="1.25"
        y="1.25"
        width="29.5"
        height="29.5"
        rx="7"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <rect x="8" y="7" width="3.2" height="18" rx="0.4" fill="currentColor" />
      <rect x="20.8" y="7" width="3.2" height="12.2" rx="0.4" fill="currentColor" />
      <rect x="8" y="14.4" width="16" height="3.2" rx="0.4" fill="currentColor" />
      <rect x="20.8" y="21.8" width="3.2" height="3.2" className="fill-brand" />
    </svg>
  );
}

type LogoProps = {
  tone?: "navy" | "light";
};

export function Logo({ tone = "navy" }: LogoProps) {
  const name = tone === "light" ? "text-white" : "text-navy-900";
  const sub = tone === "light" ? "text-mist" : "text-muted";

  return (
    <span className={`flex items-center gap-3 ${name}`}>
      <LogoMark />
      <span className="leading-none">
        <span className="block text-[0.95rem] font-semibold tracking-[0.16em]">
          HDA
        </span>
        <span className={`mt-1 block text-[0.68rem] tracking-[0.22em] uppercase ${sub}`}>
          Innovations
        </span>
      </span>
    </span>
  );
}
