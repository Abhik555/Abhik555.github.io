"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface CopyEmailButtonProps {
  email: string;
  className?: string;
}

export function CopyEmailButton({ email, className }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const input = document.createElement("textarea");
        input.value = email;
        input.setAttribute("readonly", "");
        input.style.position = "absolute";
        input.style.left = "-9999px";
        document.body.appendChild(input);
        input.select();
        ok = document.execCommand("copy");
        document.body.removeChild(input);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      data-cursor="link"
      aria-live="polite"
      className={cn(
        "inline-flex items-center gap-2 min-h-11 px-4 rounded-full border border-[var(--surface-border)] text-sm font-medium text-[var(--surface-fg)] hover:border-[var(--surface-accent)] hover:text-[var(--surface-accent)] transition-colors cursor-pointer",
        className
      )}
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-[var(--surface-accent)]" aria-hidden="true" />
          <span>Copied email</span>
        </>
      ) : (
        <>
          <Copy className="w-4 h-4" aria-hidden="true" />
          <span>Copy email</span>
        </>
      )}
    </button>
  );
}
