"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { MOTION_EASE } from "@/lib/motion";
import { useScroll } from "@/components/motion/ScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SITE_CONFIG } from "@/content/site";
import { CliAsciiWindow } from "@/components/ui/CliAsciiWindow";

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
  const windowRef = useRef<HTMLDivElement | null>(null);

  const shouldShowOnMount = useSyncExternalStore(
    noopSubscribe,
    getInitialShouldShow,
    () => false
  );
  const [dismissed, setDismissed] = useState(false);
  const [progress, setProgress] = useState(0);

  const visible = shouldShowOnMount && !dismissed && !reducedMotion;

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage failures
    }
    const overlay = overlayRef.current;
    const win = windowRef.current;
    if (!overlay) {
      start();
      setDismissed(true);
      window.dispatchEvent(new CustomEvent("ag:preloader-done"));
      return;
    }

    gsap.killTweensOf([overlay, win]);
    const tl = gsap.timeline({
      onComplete: () => {
        start();
        setDismissed(true);
        window.dispatchEvent(new CustomEvent("ag:preloader-done"));
      },
    });
    if (win) {
      tl.to(win, {
        scale: 0.95,
        rotateX: 8,
        opacity: 0,
        duration: 0.24,
        ease: MOTION_EASE.transition,
      });
    }
    tl.to(
      overlay,
      {
        opacity: 0,
        duration: 0.26,
        ease: "power2.out",
      },
      0.04
    );
  }, [start]);

  useGSAP(
    () => {
      if (!visible) return;
      const overlay = overlayRef.current;
      const win = windowRef.current;
      if (!overlay) return;

      stop();

      const hardCap = window.setTimeout(() => dismiss(), 1200);

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          e.preventDefault();
          dismiss();
        }
      };
      window.addEventListener("keydown", onKeyDown);

      if (win) {
        gsap.set(win, { transformPerspective: 1200 });
        gsap.fromTo(
          win,
          { scale: 0.94, rotateX: -6, opacity: 0.4 },
          { scale: 1, rotateX: 0, opacity: 1, duration: 0.3, ease: MOTION_EASE.expo }
        );
      }

      const counter = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(hardCap);
          dismiss();
        },
      });

      tl.to(counter, {
        val: 100,
        duration: 0.65,
        ease: "power2.out",
        onUpdate: () => {
          setProgress(Math.round(counter.val));
        },
      });

      tl.to({}, { duration: 0.08 });

      return () => {
        window.clearTimeout(hardCap);
        window.removeEventListener("keydown", onKeyDown);
        start();
      };
    },
    { scope: overlayRef, dependencies: [visible] }
  );

  if (!visible) return null;

  const pctStr = String(progress).padStart(3, "0");

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Initializing portfolio index"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-[var(--ink)]/94 backdrop-blur-md text-[var(--ink-fg)]"
    >
      <div ref={windowRef} className="w-full max-w-2xl">
        <CliAsciiWindow
          variant="abhik"
          windowTitle="abhik@index :: init"
          badgeText={`EPOCH ${pctStr}/100`}
          eyebrowLine="Welcome to Abhik Ghosh's Portfolio"
          subtitleLine={`${SITE_CONFIG.roleLine} · AI/ML & Full-Stack CLI`}
          statusLine={`Session active as user: ${SITE_CONFIG.handle}`}
          branchLine="~/portfolio-index [⎇ main]"
          promptCommand={`boot --weights-epoch ${pctStr} --env production`}
          progressPct={progress}
          headerAction={
            <button
              type="button"
              onClick={dismiss}
              className="min-h-8 px-2.5 rounded-xs border border-[var(--ink-border)] text-xs font-mono-tabular text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95 transition-colors cursor-pointer"
            >
              [Esc] Skip
            </button>
          }
        />
      </div>
    </div>
  );
}
