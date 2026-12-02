"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { gsap, SplitText } from "@/lib/gsap";
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_MEDIA,
  MOTION_OFFSET,
  MOTION_STAGGER,
} from "@/lib/motion";
import { SITE_CONFIG } from "@/content/site";
import {
  GradientFieldCanvas,
  type FieldMode,
} from "@/components/motion/GradientFieldCanvas";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useUtility } from "@/components/dev/UtilityCommandLayer";
import { useIsFinePointer } from "@/hooks/useIsFinePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const FIELD_MODES: { id: FieldMode; label: string }[] = [
  { id: "attract", label: "Attract" },
  { id: "repel", label: "Repel" },
  { id: "vortex", label: "Vortex" },
];

export function HomeHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const roleRef = useRef<HTMLParagraphElement | null>(null);
  const charsRef = useRef<HTMLElement[]>([]);

  const { triggerSparkBurst } = useUtility();
  const isFine = useIsFinePointer();
  const reducedMotion = useReducedMotion();

  const [fieldMode, setFieldMode] = useState<FieldMode>("attract");
  const [pulseSignal, setPulseSignal] = useState<{
    x: number;
    y: number;
    id: number;
  } | null>(null);
  const pulseCounterRef = useRef(0);

  useGSAP(
    () => {
      const heading = headingRef.current;
      const section = sectionRef.current;
      if (!heading || !section) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: MOTION_MEDIA.desktop,
          mobile: MOTION_MEDIA.mobile,
          reduce: MOTION_MEDIA.reduceMotion,
        },
        (context) => {
          const { reduce, desktop } = context.conditions ?? {};
          const reveals = section.querySelectorAll("[data-hero-reveal]");

          if (reduce) {
            gsap.set(heading, { opacity: 1, y: 0 });
            gsap.set(reveals, { opacity: 1, y: 0 });
            return;
          }

          let split: SplitText | undefined;
          let cancelled = false;
          const charCleanups: Array<() => void> = [];

          const playEntrance = () => {
            if (cancelled) return;
            split = SplitText.create(heading, {
              type: "chars,words",
              aria: "none",
            });
            charsRef.current = split.chars as HTMLElement[];

            if (desktop && split.chars.length > 0) {
              split.chars.forEach((ch) => {
                const el = ch as HTMLElement;
                el.style.display = "inline-block";
                el.style.willChange = "transform";

                const onEnter = () => {
                  gsap.killTweensOf(el);
                  gsap
                    .timeline()
                    .to(el, {
                      y: gsap.utils.random(-18, -10),
                      rotation: gsap.utils.random(-8, 8),
                      scale: 1.09,
                      color: "oklch(0.67 0.20 38)",
                      duration: 0.2,
                      ease: "power2.out",
                    })
                    .to(el, {
                      y: 0,
                      rotation: 0,
                      scale: 1,
                      color: "oklch(0.95 0.012 95)",
                      duration: 0.65,
                      ease: "elastic.out(1, 0.42)",
                    });
                };

                el.addEventListener("pointerenter", onEnter);
                charCleanups.push(() =>
                  el.removeEventListener("pointerenter", onEnter)
                );
              });
            }

            const tl = gsap.timeline({ defaults: { ease: MOTION_EASE.expo } });
            tl.fromTo(
              split.chars,
              { yPercent: 32, opacity: 0, rotateX: -18 },
              {
                yPercent: 0,
                opacity: 1,
                rotateX: 0,
                duration: MOTION_DURATION.base,
                stagger: MOTION_STAGGER.tight,
                clearProps: "transform",
              }
            ).fromTo(
              reveals,
              { y: MOTION_OFFSET.riseSm, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: MOTION_DURATION.base,
                stagger: MOTION_STAGGER.base,
                clearProps: "transform,opacity",
              },
              "-=0.45"
            );

            if (roleRef.current) {
              gsap.fromTo(
                roleRef.current,
                { opacity: 0.75 },
                {
                  opacity: 1,
                  duration: 0.5,
                  delay: 0.14,
                  scrambleText: {
                    text: SITE_CONFIG.roleLine,
                    chars: "01_/<>{}",
                    speed: 0.85,
                  },
                }
              );
            }
          };

          const preloaderDone =
            document.documentElement.dataset.preloaderDone === "1";

          if (!preloaderDone) {
            const onDone = () => {
              window.removeEventListener("ag:preloader-done", onDone);
              playEntrance();
            };
            window.addEventListener("ag:preloader-done", onDone);
            return () => {
              cancelled = true;
              window.removeEventListener("ag:preloader-done", onDone);
              charCleanups.forEach((fn) => fn());
              split?.revert();
            };
          }

          playEntrance();

          return () => {
            cancelled = true;
            charCleanups.forEach((fn) => fn());
            split?.revert();
          };
        }
      );
    },
    { scope: sectionRef }
  );

  const triggerHeadlineWave = () => {
    if (reducedMotion || charsRef.current.length === 0) return;
    gsap.fromTo(
      charsRef.current,
      { y: 0, color: "oklch(0.67 0.20 38)" },
      {
        y: -14,
        color: "oklch(0.95 0.012 95)",
        duration: 0.22,
        stagger: { each: 0.025, from: "center", yoyo: true, repeat: 1 },
        ease: "power2.out",
      }
    );
  };

  const handleSectionClick = (e: React.MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    pulseCounterRef.current += 1;
    setPulseSignal({ x: e.clientX, y: e.clientY, id: pulseCounterRef.current });
    window.dispatchEvent(
      new CustomEvent("ag:shader-pulse", {
        detail: { x: e.clientX, y: e.clientY },
      })
    );
    if (isFine && !reducedMotion) {
      triggerSparkBurst(e.clientX, e.clientY);
    }
  };

  return (
    <section
      ref={sectionRef}
      data-shader-surface="ink"
      onClick={handleSectionClick}
      className="surface-ink-stage perspective-stage relative min-h-[calc(100svh-4.5rem)] flex flex-col justify-between py-8 sm:py-12 lg:py-14 border-b border-[var(--ink-border)] overflow-hidden"
    >
      <GradientFieldCanvas mode={fieldMode} pulseSignal={pulseSignal} />

      <div className="container-grid relative z-10 flex items-center justify-between gap-4 text-xs font-mono-tabular tracking-[0.14em] uppercase text-[var(--ink-muted)]">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[var(--accent)]"
          />
          <span>Portfolio Index</span>
        </span>
        <span className="text-right">{SITE_CONFIG.gradLine}</span>
      </div>

      <div className="container-grid relative z-10 my-auto py-10 sm:py-14">
        <h1
          ref={headingRef}
          onClick={triggerHeadlineWave}
          tabIndex={-1}
          aria-label={SITE_CONFIG.name}
          className="font-display font-bold tracking-[-0.03em] leading-[0.9] text-[clamp(3.15rem,1.5rem+7.5vw,9.25rem)] text-[var(--ink-fg)] select-none focus:outline-none cursor-default"
        >
          {SITE_CONFIG.name}
        </h1>

        <div className="mt-6 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end">
          <div className="lg:col-span-7 flex flex-col gap-2.5 sm:gap-3" data-hero-reveal>
            <p
              ref={roleRef}
              onClick={() => {
                if (reducedMotion || !roleRef.current) return;
                gsap.to(roleRef.current, {
                  duration: 0.4,
                  scrambleText: {
                    text: SITE_CONFIG.roleLine,
                    chars: "01_/<>{}",
                    speed: 0.9,
                  },
                });
              }}
              className="font-display text-xl sm:text-2xl lg:text-3xl font-medium tracking-tight text-[var(--ink-fg)] cursor-pointer"
            >
              {SITE_CONFIG.roleLine}
            </p>
            <p className="text-base sm:text-lg text-[var(--ink-muted)] max-w-[60ch] leading-relaxed">
              {SITE_CONFIG.availabilityLine}
            </p>
          </div>

          <div
            className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-3"
            data-hero-reveal
          >
            <MagneticButton
              href={SITE_CONFIG.resumeHref}
              download
              variant="primary"
              data-hero-resume
            >
              <span>Download résumé</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton
              href="/contact"
              variant="secondary"
              transitionIndex="04"
              transitionLabel="Contact"
            >
              <span>Say hello</span>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Cohesive ASCII CLI Field Physics Rail */}
      <div className="container-grid relative z-10 pt-4 border-t border-[var(--ink-border)] flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Vector field physics mode"
          className="inline-flex items-center p-1 rounded-[3px] border border-[var(--ink-border)] bg-[var(--ink-elevated)]/85 font-mono-tabular"
        >
          {FIELD_MODES.map((m) => {
            const active = fieldMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setFieldMode(m.id);
                  window.dispatchEvent(
                    new CustomEvent("ag:field-mode", { detail: { mode: m.id } })
                  );
                }}
                data-cursor="link"
                className={cn(
                  "min-h-11 sm:min-h-8 px-3 rounded-[2px] text-xs font-medium tracking-tight transition-colors cursor-pointer active:scale-95 inline-flex items-center gap-1",
                  active
                    ? "bg-[var(--accent)] text-[var(--ink)] font-semibold"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-fg)]"
                )}
              >
                <span aria-hidden="true">{active ? ">" : "·"}</span>
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden md:inline text-xs font-mono-tabular text-[var(--ink-muted)]">
            Hover headline glyphs or click field to ripple
          </span>
          <button
            type="button"
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const cx = r.left + r.width / 2;
              const cy = r.top;
              pulseCounterRef.current += 1;
              setPulseSignal({ x: cx, y: cy, id: pulseCounterRef.current });
              window.dispatchEvent(
                new CustomEvent("ag:shader-pulse", { detail: { x: cx, y: cy } })
              );
              triggerSparkBurst(cx, cy);
            }}
            data-cursor="link"
            className="group inline-flex items-center gap-1.5 min-h-11 sm:min-h-9 px-3.5 rounded-[3px] border border-[var(--ink-border)] bg-[var(--ink-elevated)]/75 font-mono-tabular text-xs font-medium text-[var(--accent)] hover:border-[var(--accent)] active:scale-95 transition-[colors,transform] cursor-pointer"
          >
            <span aria-hidden="true">[</span>
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Vector burst</span>
            <span aria-hidden="true">]</span>
          </button>
        </div>
      </div>
    </section>
  );
}
