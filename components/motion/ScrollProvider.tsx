"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ScrollContextValue {
  scrollTo: (
    target: number | string | HTMLElement,
    options?: { immediate?: boolean; offset?: number }
  ) => void;
  stop: () => void;
  start: () => void;
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
});

export function useScroll() {
  return useContext(ScrollContext);
}

export function ScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      autoRaf: false,
    });

    lenisRef.current = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const scrollTo = useCallback<ScrollContextValue["scrollTo"]>(
    (target, options) => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target, {
          immediate: options?.immediate ?? false,
          offset: options?.offset ?? 0,
        });
        return;
      }
      if (typeof target === "number") {
        window.scrollTo({
          top: target,
          behavior: options?.immediate ? "auto" : "smooth",
        });
      } else if (typeof target === "string") {
        document.querySelector(target)?.scrollIntoView({
          behavior: options?.immediate ? "auto" : "smooth",
        });
      } else {
        target.scrollIntoView({
          behavior: options?.immediate ? "auto" : "smooth",
        });
      }
    },
    []
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
    document.documentElement.style.overflow = "hidden";
  }, []);

  const start = useCallback(() => {
    document.documentElement.style.overflow = "";
    lenisRef.current?.start();
  }, []);

  return (
    <ScrollContext.Provider value={{ scrollTo, stop, start }}>
      {children}
    </ScrollContext.Provider>
  );
}
