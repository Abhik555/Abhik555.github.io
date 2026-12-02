"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";
import { SITE_CONFIG } from "@/content/site";
import { useScroll } from "@/components/motion/ScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface FlipPayload {
  slug: string;
  rect: { top: number; left: number; width: number; height: number };
}

interface TransitionContextValue {
  navigate: (
    href: string,
    meta?: { label?: string; index?: string; flip?: FlipPayload }
  ) => void;
  consumeFlip: (slug: string) => FlipPayload | null;
  isTransitioning: boolean;
}

const TransitionContext = createContext<TransitionContextValue>({
  navigate: () => {},
  consumeFlip: () => null,
  isTransitioning: false,
});

export function usePageTransition() {
  return useContext(TransitionContext);
}

function resolveRouteLabel(href: string): { index: string; label: string } {
  const clean = href.split("?")[0].split("#")[0];
  if (SITE_CONFIG.routeTitles[clean]) {
    return SITE_CONFIG.routeTitles[clean];
  }
  if (clean.startsWith("/projects/")) {
    return { index: "CASE", label: "Entry" };
  }
  return { index: "00", label: "Index" };
}

export function TransitionHost({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { scrollTo, start, stop } = useScroll();
  const reducedMotion = useReducedMotion();

  const curtainRef = useRef<HTMLDivElement | null>(null);
  const curtainLabelRef = useRef<HTMLSpanElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const mainWrapRef = useRef<HTMLDivElement | null>(null);
  const lockRef = useRef(false);
  const pendingNavRef = useRef(false);
  const flipPayloadRef = useRef<FlipPayload | null>(null);
  const prevPathRef = useRef(pathname);

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [curtainMeta, setCurtainMeta] = useState<{
    index: string;
    label: string;
  }>({ index: "00", label: "Index" });
  const [announcement, setAnnouncement] = useState("");

  const consumeFlip = useCallback((slug: string) => {
    const payload = flipPayloadRef.current;
    if (payload && payload.slug === slug) {
      flipPayloadRef.current = null;
      return payload;
    }
    return null;
  }, []);

  const finishTransition = useCallback(() => {
    lockRef.current = false;
    pendingNavRef.current = false;
    setIsTransitioning(false);
    start();
    ScrollTrigger.refresh();
  }, [start]);

  const navigate = useCallback<TransitionContextValue["navigate"]>(
    (href, meta) => {
      if (lockRef.current) return;

      const targetPath = href.split("#")[0] || "/";
      if (targetPath === pathname && !href.includes("#")) {
        scrollTo(0);
        return;
      }

      if (href.startsWith("#")) {
        scrollTo(href);
        return;
      }

      lockRef.current = true;
      pendingNavRef.current = true;
      setIsTransitioning(true);

      const resolved = resolveRouteLabel(targetPath);
      const nextMeta = {
        index: meta?.index ?? resolved.index,
        label: meta?.label ?? resolved.label,
      };
      setCurtainMeta(nextMeta);

      if (meta?.flip) {
        flipPayloadRef.current = meta.flip;
        router.push(href);
        return;
      }

      const curtain = curtainRef.current;
      const mainWrap = mainWrapRef.current;
      const bar = progressBarRef.current;

      if (bar) {
        gsap.killTweensOf(bar);
        gsap.fromTo(
          bar,
          { scaleX: 0, opacity: 1 },
          { scaleX: 0.72, duration: reducedMotion ? 0.14 : 0.36, ease: "power3.out" }
        );
      }

      if (reducedMotion || !curtain) {
        if (mainWrap) {
          gsap.to(mainWrap, {
            opacity: 0.25,
            duration: MOTION_DURATION.reduced,
            ease: "power2.out",
            onComplete: () => router.push(href),
          });
        } else {
          router.push(href);
        }
        return;
      }

      stop();
      gsap.killTweensOf(curtain);
      gsap.set(curtain, {
        visibility: "visible",
        clipPath: "inset(100% 0% 0% 0%)",
      });
      if (curtainLabelRef.current) {
        gsap.to(curtainLabelRef.current, {
          duration: 0.32,
          scrambleText: {
            text: nextMeta.label,
            chars: "01_/<>{}",
            speed: 0.85,
          },
        });
      }
      gsap.to(curtain, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.38,
        ease: MOTION_EASE.transition,
        onComplete: () => {
          router.push(href);
        },
      });
    },
    [pathname, reducedMotion, router, scrollTo, stop]
  );

  // Handle route arrival (both TransitionLink and browser back/forward)
  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    scrollTo(0, { immediate: true });

    const focusHeading = () => {
      const h1 = document.querySelector("main h1");
      if (h1 instanceof HTMLElement) {
        if (!h1.hasAttribute("tabindex")) {
          h1.setAttribute("tabindex", "-1");
        }
        h1.focus({ preventScroll: true });
        setAnnouncement(`Navigated to ${h1.textContent?.trim() || document.title}`);
      } else {
        setAnnouncement(`Navigated to ${document.title}`);
      }
    };

    const curtain = curtainRef.current;
    const mainWrap = mainWrapRef.current;
    const bar = progressBarRef.current;

    if (bar) {
      gsap.killTweensOf(bar);
      gsap.to(bar, {
        scaleX: 1,
        duration: 0.22,
        ease: "power2.out",
        onComplete: () => {
          gsap.to(bar, { opacity: 0, duration: 0.2, delay: 0.08 });
        },
      });
    }

    if (reducedMotion || !curtain) {
      if (curtain) {
        gsap.set(curtain, { visibility: "hidden", clipPath: "inset(0% 0% 100% 0%)" });
      }
      if (mainWrap) {
        gsap.fromTo(
          mainWrap,
          { opacity: 0.25 },
          {
            opacity: 1,
            duration: MOTION_DURATION.reduced,
            ease: "power2.out",
            onComplete: () => {
              finishTransition();
              focusHeading();
            },
          }
        );
      } else {
        finishTransition();
        focusHeading();
      }
      return;
    }

    // If arriving via Flip or browser back/forward without active curtain
    if (!pendingNavRef.current || flipPayloadRef.current) {
      gsap.set(curtain, {
        visibility: "hidden",
        clipPath: "inset(0% 0% 100% 0%)",
      });
      if (mainWrap) {
        gsap.fromTo(
          mainWrap,
          { opacity: 0.85 },
          {
            opacity: 1,
            duration: 0.28,
            ease: MOTION_EASE.expo,
            onComplete: () => {
              finishTransition();
              focusHeading();
            },
          }
        );
      } else {
        finishTransition();
        focusHeading();
      }
      return;
    }

    gsap.killTweensOf(curtain);
    gsap.to(curtain, {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: 0.48,
      delay: 0.04,
      ease: MOTION_EASE.transition,
      onComplete: () => {
        gsap.set(curtain, { visibility: "hidden" });
        finishTransition();
        focusHeading();
      },
    });
  }, [pathname, reducedMotion, scrollTo, finishTransition]);

  // Safety guard: never leave curtain stuck if push fails or pops quickly
  useEffect(() => {
    if (!isTransitioning) return;
    const timer = window.setTimeout(() => {
      if (curtainRef.current) {
        gsap.set(curtainRef.current, {
          visibility: "hidden",
          clipPath: "inset(0% 0% 100% 0%)",
        });
      }
      if (mainWrapRef.current) {
        gsap.set(mainWrapRef.current, { opacity: 1 });
      }
      finishTransition();
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [isTransitioning, finishTransition]);

  return (
    <TransitionContext.Provider
      value={{ navigate, consumeFlip, isTransitioning }}
    >
      {/* Top CLI route progress scanline */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[92] origin-left bg-[var(--accent)] pointer-events-none opacity-0"
        style={{ transform: "scaleX(0)" }}
      />

      <div ref={mainWrapRef} className="min-h-screen flex flex-col">
        {children}
      </div>

      <div
        ref={curtainRef}
        aria-hidden="true"
        className="fixed inset-0 z-[70] pointer-events-none flex items-center justify-center bg-[var(--ink)] text-[var(--ink-fg)] border-y border-[var(--ink-border)]"
        style={{
          visibility: "hidden",
          clipPath: "inset(100% 0% 0% 0%)",
        }}
      >
        <div className="flex flex-col items-start gap-2.5 px-6 max-w-xl">
          <div className="flex items-center gap-2 font-mono-tabular text-xs tracking-[0.16em] uppercase text-[var(--ink-muted)]">
            <span className="text-[var(--accent)]">$ cd</span>
            <span>~/{curtainMeta.label.toLowerCase()}</span>
            <span className="text-[var(--accent)]">· [200 OK]</span>
          </div>
          <div className="flex items-baseline gap-4">
            <span className="font-mono-tabular text-sm tracking-[0.18em] uppercase text-[var(--accent)]">
              {curtainMeta.index}
            </span>
            <span
              ref={curtainLabelRef}
              className="font-display text-4xl sm:text-6xl font-semibold tracking-tight"
            >
              {curtainMeta.label}
            </span>
          </div>
        </div>
      </div>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </TransitionContext.Provider>
  );
}

interface TransitionLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  children: ReactNode;
  transitionLabel?: string;
  transitionIndex?: string;
  flipSlug?: string;
  flipSelector?: string;
  prefetch?: boolean;
}

export function TransitionLink({
  href,
  children,
  onClick,
  transitionLabel,
  transitionIndex,
  flipSlug,
  flipSelector,
  target,
  download,
  prefetch,
  ...rest
}: TransitionLinkProps) {
  const { navigate } = usePageTransition();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      target === "_blank" ||
      download !== undefined ||
      href.startsWith("http") ||
      href.startsWith("mailto:")
    ) {
      return;
    }

    e.preventDefault();

    let flip: FlipPayload | undefined;
    if (flipSlug && flipSelector) {
      const targetEl = document.querySelector(flipSelector);
      if (targetEl instanceof HTMLElement) {
        const rect = targetEl.getBoundingClientRect();
        flip = {
          slug: flipSlug,
          rect: {
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
          },
        };
      }
    }

    navigate(href, {
      label: transitionLabel,
      index: transitionIndex,
      flip,
    });
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      target={target}
      download={download}
      prefetch={prefetch}
      {...rest}
    >
      {children}
    </Link>
  );
}
