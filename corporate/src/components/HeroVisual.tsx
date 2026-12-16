export function HeroVisual() {
  return (
    <div className="relative" aria-hidden="true">
      <svg viewBox="0 0 440 460" className="h-auto w-full text-navy-900">
        <rect x="16" y="16" width="408" height="428" rx="4" fill="#ffffff" stroke="#d9e1ea" />
        <path d="M16 16 H92" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 16 V92" stroke="currentColor" strokeWidth="1.5" />
        <path d="M424 444 H348" stroke="currentColor" strokeWidth="1.5" />
        <path d="M424 444 V368" stroke="currentColor" strokeWidth="1.5" />
        <text x="40" y="58" fill="#445468" fontSize="12" fontFamily="Outfit Variable, sans-serif" letterSpacing="2">
          SYSTEM
        </text>
        <line x1="40" y1="78" x2="400" y2="78" stroke="#d9e1ea" />
        <rect x="40" y="104" width="168" height="72" fill="#f4f7f9" stroke="#d9e1ea" />
        <rect x="224" y="104" width="176" height="72" fill="#f4f7f9" stroke="#d9e1ea" />
        <rect x="40" y="192" width="360" height="72" fill="#ffffff" stroke="#d9e1ea" />
        <circle cx="72" cy="228" r="6" fill="#1f5c86" />
        <line x1="86" y1="228" x2="360" y2="228" stroke="#d9e1ea" />
        <circle cx="120" cy="320" r="18" fill="#ffffff" stroke="currentColor" />
        <circle cx="220" cy="360" r="18" fill="#ffffff" stroke="currentColor" />
        <circle cx="320" cy="312" r="18" fill="#e7f1f7" stroke="#1f5c86" />
        <path
          className="schema-path"
          d="M138 320 C170 320 180 360 202 360 M238 352 C270 336 286 324 302 318"
          stroke="#1f5c86"
          strokeWidth="1.5"
          fill="none"
        />
        <rect x="40" y="400" width="72" height="6" fill="#0c1b2a" />
        <rect x="120" y="400" width="40" height="6" fill="#d9e1ea" />
      </svg>
    </div>
  );
}
