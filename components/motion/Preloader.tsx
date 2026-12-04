"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { MOTION_EASE } from "@/lib/motion";
import { useScroll } from "@/components/motion/ScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SITE_CONFIG } from "@/content/site";
import {
  CliAsciiWindow,
  type CliBootLog,
} from "@/components/ui/CliAsciiWindow";

const noopSubscribe = () => () => {};

const BOOT_STEPS = [
  { step: "kernel", detail: "Booting Next.js App Router runtime", threshold: 25 },
  { step: "shader", detail: "Compiling WebGL2 gradient contour field", threshold: 55 },
  { step: "routes", detail: "Indexing projects, experience & certs", threshold: 85 },
  { step: "ready ", detail: "Launching portfolio interface", threshold: 100 },
] as const;

function buildAsciiMeter(pct: number): string {
  const total = 8;
  const filled = Math.round((Math.max(0, Math.min(100, pct)) / 100) * total);
  return `[${"█".repeat(filled)}${"░".repeat(total - filled)}]`;
}

export function Preloader() {
  const reducedMotion = useReducedMotion();
  const { stop, start } = useScroll();
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const windowRef = useRef<HTMLDivElement | null>(null);
  const bannerRef = useRef<HTMLPreElement | null>(null);
  const commandRef = useRef<HTMLSpanElement | null>(null);

  const isClientMounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
  const [dismissed, setDismissed] = useState(false);
  const [progress, setProgress] = useState(0);

  const visible = isClientMounted && !dismissed && !reducedMotion;

  const markPreloaderDone = useCallback(() => {
    if (typeof document !== "undefined") {
      document.documentElement.dataset.preloaderDone = "1";
    }
    window.dispatchEvent(new CustomEvent("ag:preloader-done"));
  }, []);

  useEffect(() => {
    if (isClientMounted && reducedMotion) {
      markPreloaderDone();
    }
  }, [isClientMounted, reducedMotion, markPreloaderDone]);

  const dismiss = useCallback(() => {
    const overlay = overlayRef.current;
    const win = windowRef.current;
    if (!overlay) {
      start();
      setDismissed(true);
      markPreloaderDone();
      return;
    }

    gsap.killTweensOf([overlay, win, bannerRef.current, commandRef.current]);
    const tl = gsap.timeline({
      onComplete: () => {
        start();
        setDismissed(true);
        markPreloaderDone();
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
  }, [markPreloaderDone, start]);

  useGSAP(
    () => {
      if (!visible) return;
      const overlay = overlayRef.current;
      const win = windowRef.current;
      if (!overlay) return;

      stop();

      const hardCap = window.setTimeout(() => dismiss(), 2100);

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
          { scale: 0.94, rotateX: -6, opacity: 0.35 },
          {
            scale: 1,
            rotateX: 0,
            opacity: 1,
            duration: 0.34,
            ease: MOTION_EASE.expo,
          }
        );
      }

      if (bannerRef.current) {
        gsap.fromTo(
          bannerRef.current,
          { opacity: 0.2, y: 6 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            delay: 0.08,
            ease: MOTION_EASE.expo,
          }
        );
      }

      if (commandRef.current) {
        gsap.fromTo(
          commandRef.current,
          { opacity: 0.6 },
          {
            opacity: 1,
            duration: 0.48,
            delay: 0.08,
            scrambleText: {
              text: "boot --profile abhik --env production",
              chars: "01_/<>-",
              speed: 0.9,
            },
          }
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
        duration: 1.15,
        ease: "power2.inOut",
        onUpdate: () => {
          setProgress(Math.round(counter.val));
        },
      });

      tl.to({}, { duration: 0.14 });

      return () => {
        window.clearTimeout(hardCap);
        window.removeEventListener("keydown", onKeyDown);
        start();
      };
    },
    { scope: overlayRef, dependencies: [visible] }
  );

  const bootLogs = useMemo<CliBootLog[]>(() => {
    return BOOT_STEPS.map((item, idx) => {
      const prevThreshold = idx === 0 ? 0 : BOOT_STEPS[idx - 1].threshold;
      const done = progress >= item.threshold;
      const active = !done && progress >= prevThreshold;
      return {
        step: item.step,
        detail: item.detail,
        done,
        active,
      };
    });
  }, [progress]);

  if (!visible) return null;

  const pctStr = String(progress).padStart(3, "0");
  const asciiMeter = buildAsciiMeter(progress);

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Initializing portfolio"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-[var(--ink)]/95 backdrop-blur-md text-[var(--ink-fg)]"
    >
      <div ref={windowRef} className="w-full max-w-[46rem]">
        <CliAsciiWindow
          variant="abhik"
          windowTitle="abhik@portfolio :: boot"
          badgeText={`BOOT ${pctStr}%`}
          eyebrowLine="System Boot · Abhik Ghosh"
          subtitleLine={`${SITE_CONFIG.roleLine} · AI/ML & Full-Stack CLI`}
          statusLine={`Session ${SITE_CONFIG.handle} · ${asciiMeter}`}
          branchLine="~/abhik [⎇ main]"
          promptCommand="boot --profile abhik --env production"
          bootLogs={bootLogs}
          bannerRef={bannerRef}
          commandTextRef={commandRef}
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
