"use client";

import { useEffect, useRef } from "react";
import { useIsFinePointer } from "@/hooks/useIsFinePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function GradientFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isFine = useIsFinePointer();
  const reducedMotion = useReducedMotion();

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
      draw();
    };

    const draw = () => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const cx = pointer.x * width;
      const cy = pointer.y * height;

      // Subtle contour rings around local minimum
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
            ? "rgba(235, 114, 71, 0.24)"
            : `rgba(235, 232, 224, ${0.085 - i * 0.009})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Sparse warped gradient-descent lattice
      const cols = width < 640 ? 10 : 18;
      const rows = width < 640 ? 7 : 10;
      const stepX = width / (cols + 1);
      const stepY = height / (rows + 1);

      for (let r = 1; r <= rows; r++) {
        for (let c = 1; c <= cols; c++) {
          const bx = c * stepX;
          const by = r * stepY;
          const dx = cx - bx;
          const dy = cy - by;
          const dist = Math.hypot(dx, dy) || 1;
          const pull = Math.exp(-dist / 260) * 18;
          const px = bx + (dx / dist) * pull;
          const py = by + (dy / dist) * pull;

          ctx.fillStyle =
            dist < 220
              ? "rgba(235, 114, 71, 0.34)"
              : "rgba(235, 232, 224, 0.14)";
          ctx.fillRect(px - 1, py - 1, 2, 2);
        }
      }
    };

    const animate = () => {
      if (!active) return;
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      draw();
      if (
        Math.abs(pointer.tx - pointer.x) > 0.0008 ||
        Math.abs(pointer.ty - pointer.y) > 0.0008
      ) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (document.hidden) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.tx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      pointer.ty = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      if (!rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    if (isFine && !reducedMotion) {
      window.addEventListener("pointermove", onMove, { passive: true });
    }

    return () => {
      active = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [isFine, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-90"
    />
  );
}
