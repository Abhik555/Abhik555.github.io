"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Grid3x3, Search, Sparkles, X } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { MOTION_DURATION, MOTION_EASE, MOTION_STAGGER } from "@/lib/motion";
import { SITE_CONFIG } from "@/content/site";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import { useScroll } from "@/components/motion/ScrollProvider";
import { useUtility } from "@/components/dev/UtilityCommandLayer";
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
  const { openPalette, toggleHud, hudActive, triggerSparkBurst } = useUtility();

  const animateAndClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (reducedMotion || !dialog) {
      onClose();
      return;
    }
    gsap.killTweensOf(dialog);
    gsap.to(dialog, {
      clipPath: "inset(0% 0% 100% 0%)",
      opacity: 0.9,
      duration: 0.24,
      ease: MOTION_EASE.transition,
      onComplete: onClose,
    });
  }, [onClose, reducedMotion]);

  useEffect(() => {
    if (!open) return;
    stop();
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        animateAndClose();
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
  }, [open, animateAndClose, returnFocusRef, start, stop]);

  useGSAP(
    () => {
      if (!open || reducedMotion) return;
      const dialog = dialogRef.current;
      if (dialog) {
        gsap.fromTo(
          dialog,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.36,
            ease: MOTION_EASE.transition,
          }
        );
      }

      const items = dialog?.querySelectorAll("[data-menu-item]");
      if (!items || items.length === 0) return;

      gsap.fromTo(
        items,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: MOTION_DURATION.base,
          ease: MOTION_EASE.expo,
          stagger: MOTION_STAGGER.tight,
          delay: 0.08,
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
        <span className="inline-flex items-center gap-2 font-mono-tabular text-xs tracking-[0.16em] uppercase text-[var(--ink-muted)]">
          <span>{SITE_CONFIG.monogram} · INDEX NAVIGATION</span>
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={animateAndClose}
          aria-label="Close navigation menu"
          className="inline-flex items-center justify-center min-h-11 min-w-11 px-3.5 rounded-full border border-[var(--ink-border)] hover:border-[var(--accent)] active:scale-95 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Overlay navigation" className="my-8 flex flex-col gap-2">
        <TransitionLink
          href="/"
          transitionIndex="00"
          transitionLabel="Index"
          onClick={animateAndClose}
          data-menu-item
          aria-current={pathname === "/" ? "page" : undefined}
          className="flex items-baseline justify-between gap-4 py-3 border-b border-[var(--ink-border)] min-h-12"
        >
          <div className="flex items-baseline gap-4">
            <span className="font-mono-tabular text-xs text-[var(--accent)]">
              00
            </span>
            <span className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
              Index
            </span>
          </div>
          <span className="font-mono-tabular text-xs text-[var(--ink-muted)]">
            00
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
              onClick={animateAndClose}
              data-menu-item
              aria-current={active ? "page" : undefined}
              className="flex items-baseline justify-between gap-4 py-3 border-b border-[var(--ink-border)] min-h-12"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono-tabular text-xs text-[var(--accent)]">
                  {item.index}
                </span>
                <span className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
                  {item.label}
                </span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[var(--ink-muted)]" aria-hidden="true" />
            </TransitionLink>
          );
        })}
      </nav>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              animateAndClose();
              window.setTimeout(openPalette, 240);
            }}
            className="inline-flex items-center gap-2 min-h-11 px-3.5 rounded-[3px] border border-[var(--ink-border)] font-mono-tabular text-xs text-[var(--ink-fg)] hover:border-[var(--accent)] active:scale-95 cursor-pointer"
          >
            <span aria-hidden="true" className="text-[var(--accent)]">[</span>
            <Search className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Quick Jump</span>
            <span aria-hidden="true" className="text-[var(--accent)]">]</span>
          </button>
          <button
            type="button"
            onClick={() => {
              toggleHud();
              animateAndClose();
            }}
            className="inline-flex items-center gap-2 min-h-11 px-3.5 rounded-[3px] border border-[var(--ink-border)] font-mono-tabular text-xs text-[var(--ink-fg)] hover:border-[var(--accent)] active:scale-95 cursor-pointer"
          >
            <span aria-hidden="true" className="text-[var(--accent)]">[</span>
            <Grid3x3 className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>{hudActive ? "Hide Grid" : "12-Col Grid"}</span>
            <span aria-hidden="true" className="text-[var(--accent)]">]</span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              triggerSparkBurst(r.left + r.width / 2, r.top);
            }}
            className="inline-flex items-center gap-2 min-h-11 px-3.5 rounded-[3px] border border-[var(--ink-border)] font-mono-tabular text-xs text-[var(--accent)] hover:border-[var(--accent)] active:scale-95 cursor-pointer"
          >
            <span aria-hidden="true">[</span>
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Spark FX</span>
            <span aria-hidden="true">]</span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[var(--ink-border)]">
        <a
          href={SITE_CONFIG.resumeHref}
          download
          className="inline-flex items-center gap-2 min-h-11 px-4 rounded-[3px] bg-[var(--accent)] text-[var(--ink)] font-mono-tabular font-medium text-xs sm:text-sm w-fit"
        >
          <span aria-hidden="true" className="text-[var(--ink)]/70">[</span>
          <span>Download résumé</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          <span aria-hidden="true" className="text-[var(--ink)]/70">]</span>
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
    </div>
  );
}
