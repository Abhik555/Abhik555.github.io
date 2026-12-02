"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ScrollTrigger } from "@/lib/gsap";
import { useIsFinePointer } from "@/hooks/useIsFinePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const VERT_SRC = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

// Domain-warped CLI architectural coordinate lattice & vector pulse shader
const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform vec2 uRes;
uniform float uTime;
uniform float uScroll;
uniform float uVelocity;
uniform vec2 uPointer;
uniform float uMode;      // 0 = attract, 1 = repel, 2 = vortex
uniform float uPaperMix;  // 0 = deep ink, 1 = warm bone paper
uniform vec4 uPulse;      // xy = normalized coords, z = age (0..1), w = strength

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 p = (vUv - 0.5) * aspect;
  vec2 ptr = (uPointer - 0.5) * aspect;

  // Continuous perspective scroll & velocity shearing
  float scrollPhase = uScroll * 4.2;
  float vel = clamp(uVelocity, -2.0, 2.0);
  float depth = 1.0 + p.y * 0.14;
  vec2 q = vec2(p.x / depth, (p.y + scrollPhase * 0.32) / depth);

  // Domain warp wave driven by time + scroll velocity
  q.x += sin(q.y * 3.8 + uTime * 0.45) * (0.045 + abs(vel) * 0.045);
  q.y += cos(q.x * 3.4 - uTime * 0.35 + scrollPhase) * (0.04 + vel * 0.04);

  // Pointer Attract / Repel / Vortex lens warp
  vec2 dVec = p - ptr;
  float d = length(dVec) + 0.0001;
  float lens = exp(-d * 3.2);
  if (uMode < 0.5) {
    q -= normalize(dVec) * lens * 0.14;
  } else if (uMode < 1.5) {
    q += normalize(dVec) * lens * 0.18;
  } else {
    float ang = lens * 1.65;
    float s = sin(ang);
    float c = cos(ang);
    q += (mat2(c, -s, s, c) * dVec - dVec) * 0.85;
  }

  // Click radial shockwave ripple in coordinate grid
  float pulseWave = 0.0;
  if (uPulse.w > 0.01) {
    vec2 pp = (vUv - uPulse.xy) * aspect;
    float pd = length(pp);
    float rad = uPulse.z * 1.4;
    float band = exp(-abs(pd - rad) * 22.0) * (1.0 - uPulse.z) * uPulse.w;
    q += normalize(pp + 0.0001) * band * 0.09;
    pulseWave = band;
  }

  // CLI Coordinate Grid & Intersection Crosshairs (+)
  float density = 9.0;
  vec2 gUv = q * density;
  vec2 cell = floor(gUv);
  vec2 f = fract(gUv) - 0.5;

  // Hairline orthogonal grid lines
  float lineX = 1.0 - smoothstep(0.0, 0.045, abs(f.x));
  float lineY = 1.0 - smoothstep(0.0, 0.045, abs(f.y));
  float gridLine = max(lineX, lineY) * 0.42;

  // Precision (+) crosshairs at lattice intersections
  float crossArm = step(abs(f.x), 0.11) * (1.0 - smoothstep(0.0, 0.032, abs(f.y)))
                 + step(abs(f.y), 0.11) * (1.0 - smoothstep(0.0, 0.032, abs(f.x)));
  float crossMask = clamp(crossArm, 0.0, 1.0);

  // Subtle deterministic active CLI cell nodes scrolling by
  float cellRand = hash(cell);
  float pulseScan = smoothstep(0.4, 1.0, sin(cell.y * 0.55 - uTime * 1.4 + scrollPhase * 3.0));
  float activeNode = step(0.86, cellRand) * pulseScan * step(length(f), 0.14);

  // Subtle scanline micro-texture matching terminal aesthetics
  float scan = 0.965 + 0.035 * sin(vUv.y * uRes.y * 0.55);

  // Palette (DESIGN.md)
  vec3 deepInk = vec3(0.088, 0.098, 0.091);       // #161917
  vec3 warmBone = vec3(0.945, 0.937, 0.902);      // #f1efe6
  vec3 boneHair = vec3(0.24, 0.25, 0.23);
  vec3 inkHair = vec3(0.76, 0.74, 0.69);
  vec3 vermilion = vec3(0.965, 0.357, 0.145);     // #f65b25
  vec3 vermilionDark = vec3(0.750, 0.260, 0.100);

  float hotSpot = clamp(lens * 0.85 + pulseWave * 1.25, 0.0, 1.0);

  vec3 inkScene = deepInk * scan;
  inkScene = mix(inkScene, boneHair, gridLine);
  inkScene = mix(inkScene, mix(boneHair * 1.45, vermilion, hotSpot), crossMask * 0.75);
  inkScene = mix(inkScene, vermilion, activeNode * 0.65 + pulseWave * gridLine * 0.8);

  vec3 paperScene = warmBone * scan;
  paperScene = mix(paperScene, inkHair, gridLine * 0.55);
  paperScene = mix(paperScene, mix(inkHair * 0.8, vermilionDark, hotSpot), crossMask * 0.55);
  paperScene = mix(paperScene, vermilionDark, activeNode * 0.45 + pulseWave * gridLine * 0.55);

  vec3 col = mix(inkScene, paperScene, clamp(uPaperMix, 0.0, 1.0));
  outColor = vec4(col, 1.0);
}
`;

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function WarpingShaderBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pathname = usePathname();
  const isFine = useIsFinePointer();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const state = {
      pointerX: 0.7,
      pointerY: 0.42,
      targetPtrX: 0.7,
      targetPtrY: 0.42,
      mode: 0,
      scrollProgress: 0,
      velocity: 0,
      targetVel: 0,
      paperMix: 0,
      targetPaperMix: 0,
      pulseX: 0.5,
      pulseY: 0.5,
      pulseBorn: 0,
      pulseStrength: 0,
    };

    const sampleSurfacePolarity = () => {
      const bands = document.querySelectorAll<HTMLElement>("[data-shader-surface]");
      const probeY = window.innerHeight * 0.48;
      let nextMix = 0;
      bands.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          nextMix = el.dataset.shaderSurface === "paper" ? 1 : 0;
        }
      });
      state.targetPaperMix = nextMix;
    };

    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        state.scrollProgress = self.progress;
        state.targetVel = Math.max(-2.2, Math.min(2.2, self.getVelocity() / 1200));
        sampleSurfacePolarity();
      },
    });
    sampleSurfacePolarity();

    const onMove = (e: PointerEvent) => {
      if (!isFine) return;
      state.targetPtrX = e.clientX / Math.max(window.innerWidth, 1);
      state.targetPtrY = 1 - e.clientY / Math.max(window.innerHeight, 1);
    };

    const onFieldMode = (ev: Event) => {
      const custom = ev as CustomEvent<{ mode?: string }>;
      const m = custom.detail?.mode;
      state.mode = m === "repel" ? 1 : m === "vortex" ? 2 : 0;
    };

    const onPulse = (ev: Event) => {
      const custom = ev as CustomEvent<{ x?: number; y?: number }>;
      const x = custom.detail?.x ?? window.innerWidth * 0.5;
      const y = custom.detail?.y ?? window.innerHeight * 0.5;
      state.pulseX = x / Math.max(window.innerWidth, 1);
      state.pulseY = 1 - y / Math.max(window.innerHeight, 1);
      state.pulseBorn = performance.now();
      state.pulseStrength = 1;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("ag:field-mode", onFieldMode);
    window.addEventListener("ag:shader-pulse", onPulse);

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });

    if (gl) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      const program = vs && fs ? gl.createProgram() : null;

      if (program && vs && fs) {
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);

        if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
          gl.useProgram(program);

          const buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW
          );

          const posLoc = gl.getAttribLocation(program, "aPos");
          gl.enableVertexAttribArray(posLoc);
          gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

          const uRes = gl.getUniformLocation(program, "uRes");
          const uTime = gl.getUniformLocation(program, "uTime");
          const uScroll = gl.getUniformLocation(program, "uScroll");
          const uVelocity = gl.getUniformLocation(program, "uVelocity");
          const uPointer = gl.getUniformLocation(program, "uPointer");
          const uMode = gl.getUniformLocation(program, "uMode");
          const uPaperMix = gl.getUniformLocation(program, "uPaperMix");
          const uPulse = gl.getUniformLocation(program, "uPulse");

          let rafId = 0;
          let active = true;
          const start = performance.now();

          const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.4);
            canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
            canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
            gl.viewport(0, 0, canvas.width, canvas.height);
          };
          resize();

          const renderFrame = (now: number) => {
            state.pointerX += (state.targetPtrX - state.pointerX) * 0.08;
            state.pointerY += (state.targetPtrY - state.pointerY) * 0.08;
            state.velocity += (state.targetVel - state.velocity) * 0.1;
            state.targetVel *= 0.9;
            state.paperMix += (state.targetPaperMix - state.paperMix) * 0.1;

            const pulseAge = Math.max(0, Math.min(1, (now - state.pulseBorn) / 1100));
            if (pulseAge >= 1) state.pulseStrength = 0;

            gl.uniform2f(uRes, canvas.width, canvas.height);
            gl.uniform1f(uTime, reducedMotion ? 0 : (now - start) * 0.001);
            gl.uniform1f(uScroll, state.scrollProgress);
            gl.uniform1f(uVelocity, state.velocity);
            gl.uniform2f(uPointer, state.pointerX, state.pointerY);
            gl.uniform1f(uMode, state.mode);
            gl.uniform1f(uPaperMix, state.paperMix);
            gl.uniform4f(
              uPulse,
              state.pulseX,
              state.pulseY,
              pulseAge,
              state.pulseStrength
            );
            gl.drawArrays(gl.TRIANGLES, 0, 6);
          };

          const loop = (now: number) => {
            if (!active) return;
            if (!document.hidden) renderFrame(now);
            if (!reducedMotion) {
              rafId = window.requestAnimationFrame(loop);
            }
          };

          renderFrame(performance.now());
          if (!reducedMotion) {
            rafId = window.requestAnimationFrame(loop);
          }

          window.addEventListener("resize", resize);
          return () => {
            active = false;
            window.cancelAnimationFrame(rafId);
            window.removeEventListener("resize", resize);
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("ag:field-mode", onFieldMode);
            window.removeEventListener("ag:shader-pulse", onPulse);
            st.kill();
            gl.deleteProgram(program);
            gl.deleteShader(vs);
            gl.deleteShader(fs);
            gl.deleteBuffer(buf);
          };
        }
      }
    }

    // Graceful Canvas 2D warped coordinate grid fallback
    const ctx2d = canvas.getContext("2d");
    let rafFallback = 0;
    let mounted = true;

    const draw2d = (now: number) => {
      if (!ctx2d || !mounted) return;
      const w = (canvas.width = window.innerWidth);
      const h = (canvas.height = window.innerHeight);
      state.paperMix += (state.targetPaperMix - state.paperMix) * 0.1;

      const isPaper = state.paperMix > 0.5;
      ctx2d.fillStyle = isPaper ? "#f1efe6" : "#161917";
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.strokeStyle = isPaper
        ? "rgba(24, 28, 25, 0.08)"
        : "rgba(246, 91, 37, 0.14)";
      ctx2d.lineWidth = 1;

      const t = reducedMotion ? 0 : now * 0.001;
      const spacing = 56;
      for (let x = 0; x <= w; x += spacing) {
        ctx2d.beginPath();
        for (let y = 0; y <= h; y += 28) {
          const dx = Math.sin(y * 0.01 + t + state.scrollProgress * 6) * 14;
          if (y === 0) ctx2d.moveTo(x + dx, y);
          else ctx2d.lineTo(x + dx, y);
        }
        ctx2d.stroke();
      }
      if (!reducedMotion) {
        rafFallback = window.requestAnimationFrame(draw2d);
      }
    };

    draw2d(performance.now());

    return () => {
      mounted = false;
      window.cancelAnimationFrame(rafFallback);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("ag:field-mode", onFieldMode);
      window.removeEventListener("ag:shader-pulse", onPulse);
      st.kill();
    };
  }, [isFine, reducedMotion, pathname]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 w-full h-full pointer-events-none"
    />
  );
}
