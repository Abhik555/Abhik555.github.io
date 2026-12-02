"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface CopyEmailButtonProps {
  email: string;
  className?: string;
}

export function CopyEmailButton({ email, className }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const iconWrapRef = useRef<HTMLSpanElement | null>(null);
  const reducedMotion = useReducedMotion();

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
      if (!reducedMotion && btnRef.current) {
        gsap.fromTo(
          btnRef.current,
          { scale: 0.96 },
          { scale: 1, duration: 0.28, ease: "back.out(2)" }
        );
      }
      if (!reducedMotion && iconWrapRef.current) {
        gsap.fromTo(
          iconWrapRef.current,
          { scale: 0.5, rotate: -20 },
          { scale: 1, rotate: 0, duration: 0.3, ease: "back.out(2.4)" }
        );
      }
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={handleCopy}
      data-cursor="link"
      aria-live="polite"
      className={cn(
        "group inline-flex items-center gap-2 min-h-11 px-4 rounded-[3px] border border-[var(--surface-border)] bg-[var(--surface-bg)]/80 font-mono-tabular text-xs sm:text-sm font-medium text-[var(--surface-fg)] hover:border-[var(--surface-accent)] hover:text-[var(--surface-accent)] active:scale-[0.98] active:opacity-85 transition-[colors,transform,opacity] duration-150 cursor-pointer",
        copied && "border-[var(--surface-accent)] text-[var(--surface-accent)]",
        className
      )}
    >
      <span aria-hidden="true" className="text-[var(--surface-accent)] transition-transform duration-150 group-hover:-translate-x-0.5">[</span>
      <span ref={iconWrapRef} className="inline-flex items-center justify-center">
        {copied ? (
          <Check className="w-4 h-4 text-[var(--surface-accent)]" aria-hidden="true" />
        ) : (
          <Copy className="w-4 h-4" aria-hidden="true" />
        )}
      </span>
      <span>{copied ? "Copied email" : "Copy email"}</span>
      <span aria-hidden="true" className="text-[var(--surface-accent)] transition-transform duration-150 group-hover:translate-x-0.5">]</span>
    </button>
  );
}
