"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { MOTION_EASE, MOTION_MEDIA } from "@/lib/motion";
import { useIsFinePointer } from "@/hooks/useIsFinePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type CursorMode = "default" | "link" | "view" | "drag" | "hidden";

export function Cursor() {
  const isFine = useIsFinePointer();
  const reducedMotion = useReducedMotion();
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);

  useGSAP(
    () => {
      if (!isFine || reducedMotion) return;
      const ring = ringRef.current;
      if (!ring) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_MEDIA.desktop, () => {
        const xTo = gsap.quickTo(ring, "x", {
          duration: 0.18,
          ease: MOTION_EASE.expo,
        });
        const yTo = gsap.quickTo(ring, "y", {
          duration: 0.18,
          ease: MOTION_EASE.expo,
        });

        const onMove = (e: PointerEvent) => {
          setVisible(true);
          xTo(e.clientX);
          yTo(e.clientY);
        };

        const onOver = (e: PointerEvent) => {
          const target = (e.target as HTMLElement | null)?.closest(
            "[data-cursor], a, button"
          );
          if (!target) {
            setMode("default");
            return;
          }
          const attr = target.getAttribute("data-cursor") as CursorMode | null;
          if (attr) {
            setMode(attr);
          } else {
            setMode("link");
          }
        };

        const onLeaveDoc = () => setVisible(false);

        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerover", onOver, { passive: true });
        document.addEventListener("mouseleave", onLeaveDoc);

        return () => {
          window.removeEventListener("pointermove", onMove);
          document.removeEventListener("pointerover", onOver);
          document.removeEventListener("mouseleave", onLeaveDoc);
        };
      });
    },
    { scope: ringRef, dependencies: [isFine, reducedMotion] }
  );

  if (!isFine || reducedMotion) return null;

  const isView = mode === "view";
  const isDrag = mode === "drag";
  const isLink = mode === "link";
  const isHidden = mode === "hidden";

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[90] pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-[opacity,width,height,background-color,border-color] duration-200 flex items-center justify-center rounded-full"
      style={{
        opacity: visible && !isHidden ? 1 : 0,
        width: isView || isDrag ? 68 : isLink ? 36 : 14,
        height: isView || isDrag ? 68 : isLink ? 36 : 14,
        backgroundColor:
          isView || isDrag
            ? "var(--accent)"
            : isLink
              ? "transparent"
              : "var(--accent)",
        border: isLink ? "1.5px solid var(--accent)" : "1px solid transparent",
        color: "var(--ink)",
      }}
    >
      {(isView || isDrag) && (
        <span className="font-mono-tabular text-[11px] font-medium tracking-[0.14em] uppercase">
          {isDrag ? "Drag" : "View"}
        </span>
      )}
    </div>
  );
}
