import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

type CopyCredentialProps = {
  label: string;
  value: string;
};

function copyWithSelection(value: string) {
  if (typeof document.execCommand !== "function") {
    return false;
  }

  const field = document.createElement("textarea");
  field.value = value;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.left = "-9999px";
  document.body.appendChild(field);
  field.select();
  const copied = document.execCommand("copy");
  field.remove();
  return copied;
}

export function CopyCredential({ label, value }: CopyCredentialProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }

    const timeout = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  async function copyValue() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      return;
    } catch {
      setCopied(copyWithSelection(value));
    }
  }

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0">
        <p className="text-xs tracking-[0.14em] text-clay uppercase">{label}</p>
        <p className="mt-1 truncate text-sm text-ink">{value}</p>
      </div>
      <button
        type="button"
        onClick={() => void copyValue()}
        aria-label={copied ? `${label} copied` : `Copy ${label}`}
        className="inline-flex shrink-0 items-center gap-1.5 text-sage transition-colors duration-200 hover:text-sage-deep"
      >
        {copied ? <Check size={16} strokeWidth={1.75} aria-hidden="true" /> : <Copy size={16} strokeWidth={1.75} aria-hidden="true" />}
        <span className="text-xs">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
