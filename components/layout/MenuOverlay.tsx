"use client";

import { useEffect, useRef, type RefObject } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, X } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { MOTION_DURATION, MOTION_EASE, MOTION_STAGGER } from "@/lib/motion";
import { SITE_CONFIG } from "@/content/site";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import { useScroll } from "@/components/motion/ScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { isRealUrl } from "@/lib/utils";

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
}

export function MenuOverlay({ open, onClose, returnFocusRef }: MenuOverlayProps) {
  const pathname = usePathname();
  const { stop, start } = useScroll();
  const reducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    stop();
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const returnTarget = returnFocusRef.current;
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      start();
      returnTarget?.focus();
    };
  }, [open, onClose, returnFocusRef, start, stop]);

  useGSAP(
    () => {
      if (!open || reducedMotion) return;
      const items = dialogRef.current?.querySelectorAll("[data-menu-item]");
      if (!items || items.length === 0) return;

      gsap.fromTo(
        items,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: MOTION_DURATION.base,
          ease: MOTION_EASE.expo,
          stagger: MOTION_STAGGER.tight,
        }
      );
    },
    { scope: dialogRef, dependencies: [open, reducedMotion] }
  );

  if (!open) return null;

  const activeSocials = SITE_CONFIG.socials.filter((s) => isRealUrl(s.href));

  return (
    <div
      id="mobile-nav-overlay"
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-[75] flex flex-col justify-between bg-[var(--ink)] text-[var(--ink-fg)] p-6 sm:p-10 overflow-y-auto"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono-tabular text-xs tracking-[0.16em] uppercase text-[var(--ink-muted)]">
          {SITE_CONFIG.monogram} · INDEX NAVIGATION
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex items-center justify-center min-h-11 min-w-11 px-3.5 rounded-full border border-[var(--ink-border)] hover:border-[var(--accent)] transition-colors"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Overlay navigation" className="my-10 flex flex-col gap-3">
        <TransitionLink
          href="/"
          transitionIndex="00"
          transitionLabel="Index"
          onClick={onClose}
          data-menu-item
          aria-current={pathname === "/" ? "page" : undefined}
          className="flex items-baseline gap-4 py-2 border-b border-[var(--ink-border)]"
        >
          <span className="font-mono-tabular text-xs text-[var(--accent)]">
            00
          </span>
          <span className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
            Index
          </span>
        </TransitionLink>

        {SITE_CONFIG.nav.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <TransitionLink
              key={item.href}
              href={item.href}
              transitionIndex={item.index}
              transitionLabel={item.label}
              onClick={onClose}
              data-menu-item
              aria-current={active ? "page" : undefined}
              className="flex items-baseline gap-4 py-2 border-b border-[var(--ink-border)]"
            >
              <span className="font-mono-tabular text-xs text-[var(--accent)]">
                {item.index}
              </span>
              <span className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
                {item.label}
              </span>
            </TransitionLink>
          );
        })}
      </nav>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[var(--ink-border)]">
        <a
          href={SITE_CONFIG.resumeHref}
          download
          className="inline-flex items-center gap-2 min-h-11 px-5 rounded-full bg-[var(--accent)] text-[var(--ink)] font-medium text-sm w-fit"
        >
          <span>Download résumé</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>

        <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--ink-muted)]">
          <a href={`mailto:${SITE_CONFIG.email}`} className="min-h-11 inline-flex items-center hover:text-[var(--ink-fg)]">
            {SITE_CONFIG.email}
          </a>
          {activeSocials.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 inline-flex items-center hover:text-[var(--ink-fg)]"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
