"use client";

import { useEffect, useRef } from "react";
import { useIsFinePointer } from "@/hooks/useIsFinePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export type FieldMode = "attract" | "repel" | "vortex";

interface GradientFieldCanvasProps {
  mode?: FieldMode;
  pulseSignal?: { x: number; y: number; id: number } | null;
}

interface Ripple {
  x: number;
  y: number;
  born: number;
}

export function GradientFieldCanvas({
  mode = "attract",
  pulseSignal = null,
}: GradientFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<FieldMode>(mode);
  const ripplesRef = useRef<Ripple[]>([]);
  const triggerRef = useRef<(() => void) | null>(null);
  const isFine = useIsFinePointer();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    modeRef.current = mode;
    triggerRef.current?.();
  }, [mode]);

  useEffect(() => {
    if (!pulseSignal || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    ripplesRef.current.push({
      x: pulseSignal.x - rect.left,
      y: pulseSignal.y - rect.top,
      born: performance.now(),
    });
    triggerRef.current?.();
  }, [pulseSignal, reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let active = true;

    const pointer = {
      x: 0.72,
      y: 0.42,
      tx: 0.72,
      ty: 0.42,
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };

    const draw = (now: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const cx = pointer.x * width;
      const cy = pointer.y * height;
      const modeNow = modeRef.current;
      const polarity = modeNow === "repel" ? -1 : 1;
      const tNow = performance.now();
      // Match clock source with ripple `born` timestamps to prevent negative ages
      const clock = Math.max(now, tNow);

      // Clean expired ripples (> 1400ms)
      ripplesRef.current = ripplesRef.current.filter(
        (r) => clock - r.born < 1400
      );

      // Gradient-descent contour rings
      const rings = 7;
      for (let i = 1; i <= rings; i++) {
        const radius = i * Math.max(width, height) * 0.075;
        ctx.beginPath();
        ctx.ellipse(
          cx,
          cy,
          radius * 1.18,
          radius * 0.82,
          -0.18,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle =
          i === 1
            ? "rgba(246, 91, 37, 0.36)"
            : `rgba(241, 239, 230, ${0.12 - i * 0.011})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw expanding click shockwaves (guarded against negative radius)
      for (const r of ripplesRef.current) {
        const age = Math.max(0, Math.min(1, (clock - r.born) / 1400));
        const rad = age * 460;
        if (rad <= 0.5) continue;
        ctx.beginPath();
        ctx.arc(r.x, r.y, rad, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(246, 91, 37, ${(1 - age) * 0.55})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Sparse warped gradient-descent lattice
      const cols = width < 640 ? 11 : 22;
      const rows = width < 640 ? 8 : 12;
      const stepX = width / (cols + 1);
      const stepY = height / (rows + 1);

      for (let r = 1; r <= rows; r++) {
        for (let c = 1; c <= cols; c++) {
          const bx = c * stepX;
          const by = r * stepY;
          const dx = cx - bx;
          const dy = cy - by;
          const dist = Math.hypot(dx, dy) || 1;
          let pull = Math.exp(-dist / 260) * 22 * polarity;
          let waveBoost = 0;

          for (const rip of ripplesRef.current) {
            const age = Math.max(0, Math.min(1, (clock - rip.born) / 1400));
            const ripRadius = age * 460;
            const rdx = bx - rip.x;
            const rdy = by - rip.y;
            const rDist = Math.hypot(rdx, rdy) || 1;
            const band = Math.exp(-Math.abs(rDist - ripRadius) / 48);
            const push = band * (1 - age) * 20;
            pull += push;
            waveBoost = Math.max(waveBoost, band * (1 - age));
          }

          let px = bx + (dx / dist) * pull;
          let py = by + (dy / dist) * pull;
          if (modeNow === "vortex") {
            const swirl = Math.exp(-dist / 260) * 32;
            const tangX = -dy / dist;
            const tangY = dx / dist;
            px += tangX * swirl * Math.cos(clock * 0.002 + dist * 0.015);
            py += tangY * swirl * Math.sin(clock * 0.002 + dist * 0.015);
          }
          const isHot = dist < 220 || waveBoost > 0.25;

          ctx.fillStyle = isHot
            ? `rgba(246, 91, 37, ${Math.min(0.88, 0.38 + waveBoost * 0.5)})`
            : "rgba(241, 239, 230, 0.16)";
          ctx.fillRect(px - 1.25, py - 1.25, isHot ? 3 : 2, isHot ? 3 : 2);
        }
      }
    };

    const animate = (now: number) => {
      if (!active) return;
      pointer.x += (pointer.tx - pointer.x) * 0.1;
      pointer.y += (pointer.ty - pointer.y) * 0.1;
      draw(now);
      if (
        ripplesRef.current.length > 0 ||
        Math.abs(pointer.tx - pointer.x) > 0.0008 ||
        Math.abs(pointer.ty - pointer.y) > 0.0008
      ) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const kick = () => {
      if (!rafId) rafId = window.requestAnimationFrame(animate);
    };
    triggerRef.current = kick;

    const onMove = (e: PointerEvent) => {
      if (document.hidden) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.tx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      pointer.ty = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      kick();
    };

    resize();
    window.addEventListener("resize", resize);

    if (isFine && !reducedMotion) {
      window.addEventListener("pointermove", onMove, { passive: true });
    }

    return () => {
      active = false;
      triggerRef.current = null;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [isFine, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-95"
    />
  );
}
