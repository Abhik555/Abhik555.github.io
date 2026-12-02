"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { MOTION_DURATION, MOTION_EASE, MOTION_MEDIA } from "@/lib/motion";

export function useMagnetic<T extends HTMLElement>(strength = 0.24) {
  const ref = useRef<T | null>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          active: MOTION_MEDIA.desktop,
          reduce: MOTION_MEDIA.reduceMotion,
        },
        (ctx) => {
          const { active, reduce } = ctx.conditions ?? {};
          if (!active || reduce) return;

          const maxShift = 14;
          const xTo = gsap.quickTo(el, "x", {
            duration: MOTION_DURATION.fast,
            ease: MOTION_EASE.expo,
          });
          const yTo = gsap.quickTo(el, "y", {
            duration: MOTION_DURATION.fast,
            ease: MOTION_EASE.expo,
          });

          const onMove = (e: PointerEvent) => {
            const rect = el.getBoundingClientRect();
            const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
            const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
            xTo(gsap.utils.clamp(-maxShift, maxShift, dx));
            yTo(gsap.utils.clamp(-maxShift, maxShift, dy));
          };

          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerleave", onLeave);
          return () => {
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerleave", onLeave);
            gsap.set(el, { x: 0, y: 0 });
          };
        }
      );
    },
    { scope: ref }
  );

  return ref;
}
