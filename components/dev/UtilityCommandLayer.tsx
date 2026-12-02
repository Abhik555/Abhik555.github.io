"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Command,
  Copy,
  Grid3x3,
  Minimize2,
  Search,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { MOTION_DURATION, MOTION_EASE, MOTION_MEDIA, MOTION_STAGGER } from "@/lib/motion";
import { PROJECTS } from "@/content/projects";
import { SITE_CONFIG } from "@/content/site";
import { usePageTransition } from "@/components/motion/TransitionProvider";
import { useScroll } from "@/components/motion/ScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface UtilityContextValue {
  openPalette: () => void;
  closePalette: () => void;
  hudActive: boolean;
  toggleHud: () => void;
  matrixActive: boolean;
  toggleMatrix: () => void;
  triggerSparkBurst: (x?: number, y?: number) => void;
}

const UtilityContext = createContext<UtilityContextValue>({
  openPalette: () => {},
  closePalette: () => {},
  hudActive: false,
  toggleHud: () => {},
  matrixActive: false,
  toggleMatrix: () => {},
  triggerSparkBurst: () => {},
});

export function useUtility() {
  return useContext(UtilityContext);
}

interface PaletteCommand {
  id: string;
  code: string;
  label: string;
  group: "Navigate" | "Entries" | "Utilities" | "Toys";
  keywords: string;
  run: () => void;
}

const DOCK_ROUTES = [
  { code: "00", label: "Index", href: "/" },
  ...SITE_CONFIG.nav.map((n) => ({
    code: n.index,
    label: n.label,
    href: n.href,
  })),
];

export function UtilityCommandLayer({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { navigate } = usePageTransition();
  const { stop, start } = useScroll();
  const reducedMotion = useReducedMotion();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [hudActive, setHudActive] = useState(false);
  const [matrixActive, setMatrixActive] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(1440);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const dockRef = useRef<HTMLElement | null>(null);
  const matrixCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const openPalette = useCallback(() => {
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setActiveIdx(0);
    setOpen(true);
  }, []);

  const closePalette = useCallback(() => {
    setOpen(false);
  }, []);

  const toggleHud = useCallback(() => setHudActive((v) => !v), []);
  const toggleMatrix = useCallback(() => setMatrixActive((v) => !v), []);

  const triggerSparkBurst = useCallback(
    (originX?: number, originY?: number) => {
      if (reducedMotion) return;
      const layer = document.getElementById("utility-spark-layer");
      if (!layer) return;

      const cx = originX ?? window.innerWidth / 2;
      const cy = originY ?? window.innerHeight / 2;
      const glyphs = ["+", "0", "1", "*", ">", "{}"];
      const particles: HTMLSpanElement[] = [];

      for (let i = 0; i < 22; i++) {
        const el = document.createElement("span");
        el.textContent = glyphs[i % glyphs.length];
        el.className =
          "fixed top-0 left-0 pointer-events-none select-none font-mono-tabular text-xs font-bold";
        el.style.color =
          i % 3 === 0 ? "oklch(0.95 0.012 95)" : "oklch(0.67 0.20 38)";
        layer.appendChild(el);
        particles.push(el);

        gsap.set(el, { x: cx, y: cy, scale: gsap.utils.random(0.8, 1.35) });
        gsap.to(el, {
          duration: gsap.utils.random(0.8, 1.35),
          physics2D: {
            velocity: gsap.utils.random(220, 560),
            angle: gsap.utils.random(-150, -30),
            gravity: 780,
          },
          rotation: gsap.utils.random(-180, 180),
          opacity: 0,
          ease: "power1.out",
          onComplete: () => {
            el.remove();
          },
        });
      }
    },
    [reducedMotion]
  );

  const copyEmail = useCallback(async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SITE_CONFIG.email);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const input = document.createElement("textarea");
        input.value = SITE_CONFIG.email;
        input.setAttribute("readonly", "");
        input.style.position = "absolute";
        input.style.left = "-9999px";
        document.body.appendChild(input);
        input.select();
        ok = document.execCommand("copy");
        document.body.removeChild(input);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2000);
    }
  }, []);

  const commands = useMemo<PaletteCommand[]>(() => {
    return [
      ...DOCK_ROUTES.map((r) => ({
        id: `route-${r.href}`,
        code: r.code,
        label: r.href === "/" ? "Index (Home)" : r.label,
        group: "Navigate" as const,
        keywords: `${r.label.toLowerCase()} ${r.href}`,
        run: () => navigate(r.href, { index: r.code, label: r.label }),
      })),
      ...PROJECTS.map((p) => ({
        id: `project-${p.slug}`,
        code: p.index,
        label: p.shortTitle,
        group: "Entries" as const,
        keywords: `${p.title} ${p.stack.join(" ")}`.toLowerCase(),
        run: () =>
          navigate(`/projects/${p.slug}`, {
            index: p.index,
            label: p.shortTitle,
          }),
      })),
      {
        id: "tool-hud",
        code: "GRID",
        label: hudActive
          ? "Disable 12-Col Blueprint & Scroll HUD"
          : "Enable 12-Col Blueprint & Scroll HUD",
        group: "Utilities",
        keywords: "grid blueprint inspect scrolltrigger hud debug",
        run: () => toggleHud(),
      },
      {
        id: "toy-matrix",
        code: "TTY",
        label: matrixActive
          ? "Disable Matrix Telemetry Rain"
          : "Enable Matrix Telemetry Rain",
        group: "Toys",
        keywords: "matrix rain terminal theme fun",
        run: () => toggleMatrix(),
      },
      {
        id: "toy-sparks",
        code: "FX",
        label: "Launch GSAP Physics2D Spark Burst",
        group: "Toys",
        keywords: "party sparks fireworks physics2d gimmick fun",
        run: () => triggerSparkBurst(),
      },
      {
        id: "tool-copy",
        code: "MAIL",
        label: copiedNotice
          ? "Copied abhik555@hotmail.com"
          : `Copy email (${SITE_CONFIG.email})`,
        group: "Utilities",
        keywords: "copy email mailto contact",
        run: () => void copyEmail(),
      },
      {
        id: "tool-resume",
        code: "PDF",
        label: "Download résumé (PDF)",
        group: "Utilities",
        keywords: "resume cv pdf download",
        run: () => {
          const a = document.createElement("a");
          a.href = SITE_CONFIG.resumeHref;
          a.download = "";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        },
      },
    ];
  }, [
    copiedNotice,
    copyEmail,
    hudActive,
    matrixActive,
    navigate,
    toggleHud,
    toggleMatrix,
    triggerSparkBurst,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.keywords.includes(q)
    );
  }, [commands, query]);

  // Global Cmd/Ctrl + K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) closePalette();
        else openPalette();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closePalette, open, openPalette]);

  // Modal keyboard & focus lifecycle
  useEffect(() => {
    if (!open) return;
    stop();
    const raf = window.requestAnimationFrame(() => inputRef.current?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closePalette();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) =>
          filtered.length === 0 ? 0 : (i + 1) % filtered.length
        );
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) =>
          filtered.length === 0
            ? 0
            : (i - 1 + filtered.length) % filtered.length
        );
        return;
      }
      if (e.key === "Enter" && filtered[activeIdx]) {
        e.preventDefault();
        const cmd = filtered[activeIdx];
        closePalette();
        cmd.run();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      start();
      prevFocusRef.current?.focus();
    };
  }, [activeIdx, closePalette, filtered, open, start, stop]);

  // Command palette GSAP entrance
  useGSAP(
    () => {
      if (!open || reducedMotion) return;
      const box = dialogRef.current;
      if (!box) return;

      gsap.fromTo(
        box,
        { opacity: 0, y: 18, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: MOTION_DURATION.fast,
          ease: MOTION_EASE.expo,
          clearProps: "transform,opacity",
        }
      );

      const rows = box.querySelectorAll("[data-cmd-row]");
      if (rows.length > 0) {
        gsap.fromTo(
          rows,
          { opacity: 0, x: -6 },
          {
            opacity: 1,
            x: 0,
            duration: 0.25,
            ease: MOTION_EASE.expo,
            stagger: MOTION_STAGGER.tight / 2,
            clearProps: "transform,opacity",
          }
        );
      }
    },
    { scope: dialogRef, dependencies: [open, reducedMotion] }
  );

  // Hide floating dock smoothly while typing in inputs/textareas so it never covers CLI input bars
  useEffect(() => {
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        setInputFocused(true);
      }
    };
    const onFocusOut = () => {
      window.setTimeout(() => {
        const active = document.activeElement as HTMLElement | null;
        const isTyping =
          active &&
          (active.tagName === "INPUT" ||
            active.tagName === "TEXTAREA" ||
            active.isContentEditable);
        setInputFocused(Boolean(isTyping));
      }, 60);
    };
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  // Floating TUI Dock magnification physics (desktop fine pointer)
  useGSAP(
    () => {
      const dock = dockRef.current;
      if (!dock) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: MOTION_MEDIA.desktop,
          reduce: MOTION_MEDIA.reduceMotion,
        },
        (ctx) => {
          const { desktop, reduce } = ctx.conditions ?? {};
          if (!desktop || reduce) return;

          const items = gsap.utils.toArray<HTMLElement>("[data-dock-item]");
          const scaleFns = items.map((el) =>
            gsap.quickTo(el, "scale", { duration: 0.22, ease: MOTION_EASE.expo })
          );
          const yFns = items.map((el) =>
            gsap.quickTo(el, "y", { duration: 0.22, ease: MOTION_EASE.expo })
          );

          const onMove = (e: PointerEvent) => {
            items.forEach((el, idx) => {
              const rect = el.getBoundingClientRect();
              const center = rect.left + rect.width / 2;
              const dist = Math.abs(e.clientX - center);
              const influence = Math.max(0, 1 - dist / 110);
              scaleFns[idx](1 + influence * 0.28);
              yFns[idx](-influence * 5);
            });
          };

          const onLeave = () => {
            items.forEach((_, idx) => {
              scaleFns[idx](1);
              yFns[idx](0);
            });
          };

          dock.addEventListener("pointermove", onMove);
          dock.addEventListener("pointerleave", onLeave);
          return () => {
            dock.removeEventListener("pointermove", onMove);
            dock.removeEventListener("pointerleave", onLeave);
            items.forEach((el) => gsap.set(el, { clearProps: "transform" }));
          };
        }
      );
    },
    { scope: dockRef, dependencies: [dockCollapsed] }
  );

  // Live ScrollTrigger + viewport telemetry for Blueprint HUD
  useEffect(() => {
    if (!hudActive) return;

    const updateSize = () => setViewportWidth(window.innerWidth);
    updateSize();
    window.addEventListener("resize", updateSize);

    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        setScrollPct(Math.round(self.progress * 100));
      },
    });

    return () => {
      window.removeEventListener("resize", updateSize);
      st.kill();
    };
  }, [hudActive, pathname]);

  // Optional Matrix telemetry rain overlay (toggled by user)
  useEffect(() => {
    if (!matrixActive || reducedMotion) return;
    const canvas = matrixCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let lastTime = 0;
    const chars = "01AG<>/_*+";
    let drops: number[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const cols = Math.floor(canvas.width / 22);
      drops = Array.from({ length: cols }, () => Math.random() * -40);
    };
    resize();
    window.addEventListener("resize", resize);

    const step = (ts: number) => {
      if (ts - lastTime > 65) {
        lastTime = ts;
        ctx.fillStyle = "rgba(10, 15, 11, 0.16)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.font = "13px monospace";

        for (let i = 0; i < drops.length; i++) {
          const ch = chars[Math.floor(Math.random() * chars.length)];
          ctx.fillStyle =
            i % 7 === 0 ? "rgba(246, 91, 37, 0.55)" : "rgba(241, 239, 230, 0.22)";
          ctx.fillText(ch, i * 22, drops[i] * 22);
          if (drops[i] * 22 > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [matrixActive, reducedMotion]);

  return (
    <UtilityContext.Provider
      value={{
        openPalette,
        closePalette,
        hudActive,
        toggleHud,
        matrixActive,
        toggleMatrix,
        triggerSparkBurst,
      }}
    >
      {children}

      {/* Matrix Telemetry Rain (user-toggled toy) */}
      {matrixActive && !reducedMotion && (
        <canvas
          ref={matrixCanvasRef}
          aria-hidden="true"
          className="fixed inset-0 z-30 pointer-events-none opacity-65"
        />
      )}

      {/* GSAP Physics2D Particle Layer */}
      <div
        id="utility-spark-layer"
        aria-hidden="true"
        className="fixed inset-0 z-[95] pointer-events-none overflow-hidden"
      />

      {/* 12-Column Blueprint Grid & Scroll Telemetry HUD */}
      {hudActive && (
        <>
          <div aria-hidden="true" className="fixed inset-0 z-40 pointer-events-none">
            <div className="container-grid h-full grid grid-cols-4 lg:grid-cols-12 gap-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "h-full border-x border-[var(--accent)]/12 bg-[var(--accent)]/[0.025]",
                    i >= 4 && "hidden lg:block"
                  )}
                />
              ))}
            </div>
          </div>

          <aside
            aria-label="Developer telemetry HUD"
            className="fixed bottom-20 right-5 z-[60] flex items-center gap-3 px-3.5 py-2 rounded-full border border-[var(--ink-border)] bg-[var(--ink)]/95 text-[var(--ink-fg)] shadow-xl font-mono-tabular text-xs"
          >
            <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>{pathname}</span>
            <span className="text-[var(--ink-muted)]">·</span>
            <span>{viewportWidth}px</span>
            <span className="text-[var(--ink-muted)]">·</span>
            <span className="text-[var(--accent)]">
              {String(scrollPct).padStart(2, "0")}%
            </span>
            <button
              type="button"
              onClick={toggleHud}
              aria-label="Close developer HUD"
              className="ml-1 p-1 rounded-full hover:text-[var(--accent)] active:scale-95 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </aside>
        </>
      )}

      {/* Floating TUI Utility Dock (desktop, right-anchored & collapsible so center content is never occluded) */}
      <nav
        ref={dockRef}
        aria-label="Quick utility dock"
        className={cn(
          "hidden lg:flex fixed bottom-5 right-5 z-[55] items-center gap-1 px-2 py-1.5 rounded-full border border-[var(--ink-border)] bg-[var(--ink)]/92 backdrop-blur-md text-[var(--ink-fg)] shadow-2xl transition-[transform,opacity] duration-200",
          inputFocused && "translate-y-16 opacity-0 pointer-events-none"
        )}
      >
        {!dockCollapsed ? (
          <>
            {DOCK_ROUTES.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <button
                  key={item.href}
                  type="button"
                  data-dock-item
                  data-cursor="link"
                  onClick={() =>
                    navigate(item.href, { index: item.code, label: item.label })
                  }
                  aria-current={active ? "page" : undefined}
                  aria-label={`Jump to ${item.label}`}
                  className={cn(
                    "min-h-9 px-2.5 rounded-full font-mono-tabular text-xs tracking-wider transition-colors cursor-pointer",
                    active
                      ? "bg-[var(--accent)] text-[var(--ink)] font-semibold"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink-fg)] hover:bg-[var(--ink-elevated)]"
                  )}
                >
                  {item.code}
                </button>
              );
            })}

            <span aria-hidden="true" className="w-px h-4 bg-[var(--ink-border)] mx-0.5" />

            <button
              type="button"
              data-dock-item
              data-cursor="link"
              onClick={openPalette}
              aria-label="Open command palette"
              className="min-h-9 px-2.5 rounded-full font-mono-tabular text-xs text-[var(--ink-muted)] hover:text-[var(--ink-fg)] hover:bg-[var(--ink-elevated)] transition-colors cursor-pointer"
            >
              ⌘K
            </button>

            <button
              type="button"
              data-dock-item
              data-cursor="link"
              onClick={toggleHud}
              aria-pressed={hudActive}
              aria-label="Toggle blueprint grid HUD"
              className={cn(
                "min-h-9 px-2.5 rounded-full transition-colors cursor-pointer",
                hudActive
                  ? "text-[var(--accent)] bg-[var(--ink-elevated)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink-fg)] hover:bg-[var(--ink-elevated)]"
              )}
            >
              <Grid3x3 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              data-dock-item
              data-cursor="link"
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                triggerSparkBurst(r.left + r.width / 2, r.top);
              }}
              aria-label="Trigger Physics2D spark burst"
              className="min-h-9 px-2.5 rounded-full text-[var(--accent)] hover:bg-[var(--ink-elevated)] active:scale-95 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              data-dock-item
              onClick={() => setDockCollapsed(true)}
              aria-label="Collapse quick utility dock"
              className="min-h-9 px-2 rounded-full text-[var(--ink-muted)] hover:text-[var(--ink-fg)] transition-colors cursor-pointer"
            >
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setDockCollapsed(false)}
            aria-label="Expand quick utility dock"
            className="inline-flex items-center gap-1.5 min-h-9 px-3 rounded-full font-mono-tabular text-xs text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>CLI</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </nav>

      {/* Command Palette Dialog */}
      {open && (
        <div
          className="fixed inset-0 z-[85] flex items-start justify-center pt-[12vh] px-4 bg-black/65 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) closePalette();
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-xl rounded-2xl border border-[var(--ink-border)] bg-[var(--ink)] text-[var(--ink-fg)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--ink-border)]">
              <Search
                className="w-4 h-4 text-[var(--accent)] shrink-0"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIdx(0);
                }}
                placeholder="Type a route, project, hud, matrix, or sparks..."
                aria-label="Search commands"
                className="w-full bg-transparent text-base text-[var(--ink-fg)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={closePalette}
                aria-label="Close command palette"
                className="inline-flex items-center justify-center min-h-11 min-w-11 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink-fg)] active:scale-95 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-[var(--ink-muted)]">
                  No matching command. Try &quot;sparks&quot;, &quot;matrix&quot;,
                  &quot;hud&quot;, or &quot;projects&quot;.
                </div>
              ) : (
                filtered.map((cmd, idx) => {
                  const selected = idx === activeIdx;
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      data-cmd-row
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => {
                        closePalette();
                        cmd.run();
                      }}
                      className={cn(
                        "w-full flex items-center justify-between gap-4 min-h-11 px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer active:scale-[0.99]",
                        selected
                          ? "bg-[var(--ink-elevated)] text-[var(--ink-fg)] border border-[var(--accent)]/60"
                          : "border border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-fg)]"
                      )}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono-tabular text-xs uppercase tracking-[0.12em] text-[var(--accent)] w-10 shrink-0">
                          {cmd.code}
                        </span>
                        <span className="text-sm font-medium truncate text-[var(--ink-fg)]">
                          {cmd.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 text-xs text-[var(--ink-muted)]">
                        <span>{cmd.group}</span>
                        {cmd.id === "tool-hud" ? (
                          <Grid3x3 className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : cmd.id === "toy-sparks" ? (
                          <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                        ) : cmd.id === "tool-copy" ? (
                          copiedNotice ? (
                            <Check
                              className="w-3.5 h-3.5 text-[var(--accent)]"
                              aria-hidden="true"
                            />
                          ) : (
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          )
                        ) : (
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between px-4 py-2.5 border-t border-[var(--ink-border)] text-xs text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Command className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>↑↓ Navigate · Enter Run · Esc Close</span>
              </span>
              <span className="font-mono-tabular">⌘K</span>
            </div>
          </div>
        </div>
      )}
    </UtilityContext.Provider>
  );
}
