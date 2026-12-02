"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { MOTION_EASE } from "@/lib/motion";
import { useScroll } from "@/components/motion/ScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SITE_CONFIG } from "@/content/site";

const SESSION_KEY = "ag_index_preloader_seen";
const noopSubscribe = () => () => {};

function getInitialShouldShow(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return !window.sessionStorage.getItem(SESSION_KEY);
  } catch {
    return false;
  }
}

export function Preloader() {
  const reducedMotion = useReducedMotion();
  const { stop, start } = useScroll();
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  const shouldShowOnMount = useSyncExternalStore(
    noopSubscribe,
    getInitialShouldShow,
    () => false
  );
  const [dismissed, setDismissed] = useState(false);
  const [epoch, setEpoch] = useState("000");

  const visible = shouldShowOnMount && !dismissed && !reducedMotion;

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage failures
    }
    const overlay = overlayRef.current;
    if (!overlay) {
      start();
      setDismissed(true);
      window.dispatchEvent(new CustomEvent("ag:preloader-done"));
      return;
    }

    gsap.killTweensOf(overlay);
    gsap.to(overlay, {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: 0.3,
      ease: MOTION_EASE.transition,
      onComplete: () => {
        start();
        setDismissed(true);
        window.dispatchEvent(new CustomEvent("ag:preloader-done"));
      },
    });
  }, [start]);

  useGSAP(
    () => {
      if (!visible) return;
      const overlay = overlayRef.current;
      const lossPath = pathRef.current;
      if (!overlay) return;

      stop();

      const hardCap = window.setTimeout(() => dismiss(), 1100);

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          e.preventDefault();
          dismiss();
        }
      };
      window.addEventListener("keydown", onKeyDown);

      const counter = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(hardCap);
          dismiss();
        },
      });

      if (lossPath) {
        gsap.set(lossPath, { drawSVG: "0%" });
        tl.to(
          lossPath,
          {
            drawSVG: "100%",
            duration: 0.56,
            ease: MOTION_EASE.expo,
          },
          0
        );
      }

      tl.to(
        counter,
        {
          val: 100,
          duration: 0.56,
          ease: "power2.out",
          onUpdate: () => {
            const n = Math.round(counter.val);
            setEpoch(String(n).padStart(3, "0"));
          },
        },
        0
      );

      tl.to({}, { duration: 0.05 });

      return () => {
        window.clearTimeout(hardCap);
        window.removeEventListener("keydown", onKeyDown);
        start();
      };
    },
    { scope: overlayRef, dependencies: [visible] }
  );

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Initializing portfolio index"
      className="fixed inset-0 z-[80] flex flex-col justify-between bg-[var(--ink)] text-[var(--ink-fg)] p-6 sm:p-10"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div className="flex items-center justify-between text-xs font-mono-tabular tracking-[0.16em] uppercase text-[var(--ink-muted)]">
        <span>{SITE_CONFIG.monogram} · INDEX RUN</span>
        <span>EPOCH {epoch} / 100</span>
      </div>

      <div className="mx-auto w-full max-w-md flex flex-col gap-5">
        <div className="flex items-baseline justify-between">
          <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
            {SITE_CONFIG.name}
          </span>
          <span className="font-mono-tabular text-sm text-[var(--accent)]">
            {epoch}%
          </span>
        </div>

        <svg
          viewBox="0 0 360 88"
          className="w-full h-20 overflow-visible"
          aria-hidden="true"
        >
          <line
            x1="0"
            y1="80"
            x2="360"
            y2="80"
            stroke="oklch(0.30 0.012 150)"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="10"
            x2="0"
            y2="80"
            stroke="oklch(0.30 0.012 150)"
            strokeWidth="1"
          />
          <path
            ref={pathRef}
            d="M 4 14 C 48 16, 72 56, 128 62 C 188 68, 232 74, 356 76"
            fill="none"
            stroke="oklch(0.67 0.20 38)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        <div className="flex items-center justify-between text-xs font-mono-tabular text-[var(--ink-muted)]">
          <span>CONVERGING WEIGHTS</span>
          <span>LOSS ··· MIN</span>
        </div>
      </div>

      <div className="flex items-center justify-between min-h-11">
        <span className="text-xs font-mono-tabular text-[var(--ink-muted)]">
          AI/ML · FULL-STACK
        </span>
        <button
          type="button"
          onClick={dismiss}
          className="min-h-11 px-4 border border-[var(--ink-border)] text-xs font-mono-tabular tracking-[0.14em] uppercase transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.98] opacity-100 cursor-pointer"
        >
          Skip run
        </button>
      </div>
    </div>
  );
}
