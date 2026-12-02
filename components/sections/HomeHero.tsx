"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Sparkles, Terminal } from "lucide-react";
import { gsap, SplitText } from "@/lib/gsap";
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_MEDIA,
  MOTION_OFFSET,
  MOTION_STAGGER,
} from "@/lib/motion";
import { SITE_CONFIG } from "@/content/site";
import { PROFILE_CONTENT } from "@/content/profile";
import {
  GradientFieldCanvas,
  type FieldMode,
} from "@/components/motion/GradientFieldCanvas";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import { useUtility } from "@/components/dev/UtilityCommandLayer";
import { useIsFinePointer } from "@/hooks/useIsFinePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HomeHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const roleRef = useRef<HTMLParagraphElement | null>(null);
  const cliReadoutRef = useRef<HTMLDivElement | null>(null);

  const { openPalette, triggerSparkBurst, toggleMatrix, matrixActive } =
    useUtility();
  const isFine = useIsFinePointer();
  const reducedMotion = useReducedMotion();

  const [fieldMode, setFieldMode] = useState<FieldMode>("attract");
  const [pulseSignal, setPulseSignal] = useState<{
    x: number;
    y: number;
    id: number;
  } | null>(null);
  const [coords, setCoords] = useState({ x: 720, y: 410 });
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
        (ctx) => {
          const { desktop, reduce } = ctx.conditions ?? {};
          if (reduce) return;

          let split: SplitText | null = null;
          let cancelled = false;
          const charListeners: Array<() => void> = [];

          const attachCharToys = (chars: Element[]) => {
            if (!desktop) return;
            chars.forEach((ch) => {
              const el = ch as HTMLElement;
              const onEnter = () => {
                gsap.to(el, {
                  y: -14,
                  rotate: gsap.utils.random(-7, 7),
                  color: "oklch(0.67 0.20 38)",
                  duration: 0.24,
                  ease: MOTION_EASE.expo,
                });
              };
              const onLeave = () => {
                gsap.to(el, {
                  y: 0,
                  rotate: 0,
                  color: "oklch(0.95 0.012 95)",
                  duration: 0.5,
                  ease: "elastic.out(1, 0.5)",
                  clearProps: "color",
                });
              };
              el.addEventListener("pointerenter", onEnter);
              el.addEventListener("pointerleave", onLeave);
              charListeners.push(() => {
                el.removeEventListener("pointerenter", onEnter);
                el.removeEventListener("pointerleave", onLeave);
              });
            });
          };

          const playEntrance = () => {
            if (cancelled || !headingRef.current) return;
            document.fonts.ready.then(() => {
              if (cancelled || !headingRef.current) return;

              split?.revert();
              charListeners.splice(0).forEach((fn) => fn());

              split = SplitText.create(headingRef.current, {
                type: "chars,words",
                mask: "chars",
                autoSplit: true,
                onSplit(self) {
                  self.chars.forEach((ch) => {
                    ch.setAttribute("aria-hidden", "true");
                  });
                  attachCharToys(self.chars);
                  return gsap.from(self.chars, {
                    yPercent: 110,
                    duration: MOTION_DURATION.base,
                    ease: MOTION_EASE.expo,
                    stagger: 0.025,
                    clearProps: "transform",
                  });
                },
              });
            });

            const details = section.querySelectorAll("[data-hero-reveal]");
            if (details.length > 0) {
              gsap.from(details, {
                y: MOTION_OFFSET.riseSm,
                opacity: 0,
                duration: MOTION_DURATION.base,
                ease: MOTION_EASE.expo,
                stagger: MOTION_STAGGER.base,
                delay: 0.12,
                clearProps: "transform,opacity",
              });
            }

            if (roleRef.current) {
              gsap.to(roleRef.current, {
                duration: 0.42,
                delay: 0.08,
                scrambleText: {
                  text: SITE_CONFIG.roleLine,
                  chars: "01_/<>{}",
                  speed: 0.9,
                },
              });
            }
          };

          let preloaderActive = false;
          try {
            preloaderActive = !window.sessionStorage.getItem(
              "ag_index_preloader_seen"
            );
          } catch {
            preloaderActive = false;
          }

          if (preloaderActive) {
            const onDone = () => {
              window.removeEventListener("ag:preloader-done", onDone);
              playEntrance();
            };
            window.addEventListener("ag:preloader-done", onDone);
            return () => {
              cancelled = true;
              window.removeEventListener("ag:preloader-done", onDone);
              charListeners.forEach((fn) => fn());
              split?.revert();
            };
          }

          playEntrance();

          return () => {
            cancelled = true;
            charListeners.forEach((fn) => fn());
            split?.revert();
          };
        }
      );
    },
    { scope: sectionRef }
  );

  const handleSectionClick = (e: React.MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    pulseCounterRef.current += 1;
    setPulseSignal({ x: e.clientX, y: e.clientY, id: pulseCounterRef.current });
  };

  return (
    <section
      ref={sectionRef}
      onClick={handleSectionClick}
      onPointerMove={(e) => {
        if (!isFine || reducedMotion) return;
        setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY) });
      }}
      className="surface-ink relative min-h-[calc(100svh-4.5rem)] flex flex-col justify-between py-8 sm:py-12 lg:py-14 border-b border-[var(--ink-border)] overflow-hidden"
    >
      <GradientFieldCanvas mode={fieldMode} pulseSignal={pulseSignal} />

      <div className="container-grid relative z-10 flex items-center justify-between gap-4 text-xs font-mono-tabular tracking-[0.14em] uppercase text-[var(--ink-muted)]">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[var(--accent)]"
          />
          <span>TTY0 · ABHIK@INDEX</span>
        </span>
        <span className="text-right">{SITE_CONFIG.gradLine}</span>
      </div>

      <div className="container-grid relative z-10 my-auto py-8 sm:py-12">
        <h1
          ref={headingRef}
          tabIndex={-1}
          aria-label={SITE_CONFIG.name}
          className="font-display font-bold tracking-[-0.03em] leading-[0.9] text-[clamp(3.15rem,1.5rem+7.5vw,9.25rem)] text-[var(--ink-fg)] select-none focus:outline-none"
        >
          {SITE_CONFIG.name}
        </h1>

        <div className="mt-6 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end">
          <div className="lg:col-span-7 flex flex-col gap-4" data-hero-reveal>
            <div className="flex flex-col gap-2.5 sm:gap-3">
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

            <div className="flex flex-wrap items-center gap-3 pt-1">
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

          <div
            ref={cliReadoutRef}
            className="lg:col-span-5 rounded-xl border border-[var(--ink-border)] bg-[var(--ink)]/82 backdrop-blur-sm overflow-hidden"
            data-hero-reveal
          >
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-[var(--ink-border)] bg-[var(--ink-elevated)]/70 font-mono-tabular text-xs text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>session://abhik</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  if (reducedMotion || !cliReadoutRef.current) return;
                  const rows = cliReadoutRef.current.querySelectorAll("[data-cli-val]");
                  rows.forEach((el) => {
                    const target = el.getAttribute("data-cli-val") || "";
                    gsap.to(el, {
                      duration: 0.36,
                      scrambleText: { text: target, chars: "01_/*", speed: 0.9 },
                    });
                  });
                }}
                data-cursor="link"
                className="text-[var(--accent)] hover:underline active:scale-95 cursor-pointer"
              >
                $ env --refresh
              </button>
            </div>

            <dl className="p-3.5 space-y-2 font-mono-tabular text-xs">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[var(--ink-muted)] shrink-0">DEGREE</dt>
                <dd
                  data-cli-val={`${PROFILE_CONTENT.education.institution} · ${PROFILE_CONTENT.education.highlights[0]}`}
                  className="text-[var(--ink-fg)] text-right truncate"
                >
                  {PROFILE_CONTENT.education.institution} ·{" "}
                  {PROFILE_CONTENT.education.highlights[0]}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[var(--ink-muted)] shrink-0">STACK</dt>
                <dd
                  data-cli-val="PyTorch · Next.js · FastAPI · Flutter"
                  className="text-[var(--ink-fg)] text-right truncate"
                >
                  PyTorch · Next.js · FastAPI · Flutter
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[var(--ink-muted)] shrink-0">STATUS</dt>
                <dd
                  data-cli-val="Ready for AI/ML & Full-Stack"
                  className="text-[var(--accent)] text-right truncate"
                >
                  Ready for AI/ML & Full-Stack
                </dd>
              </div>
            </dl>

            <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-t border-[var(--ink-border)] bg-[var(--ink)]/60 font-mono-tabular text-xs">
              <TransitionLink
                href="/projects"
                transitionIndex="01"
                transitionLabel="Projects"
                data-cursor="link"
                className="inline-flex items-center gap-1 min-h-9 text-[var(--ink-fg)] hover:text-[var(--accent)] transition-colors"
              >
                <span>cd ~/projects</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
              </TransitionLink>
              <button
                type="button"
                onClick={toggleMatrix}
                data-cursor="link"
                className="min-h-9 px-2.5 rounded border border-[var(--ink-border)] text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95 transition-colors cursor-pointer"
              >
                {matrixActive ? "TTY:ON" : "TTY:RAIN"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Adaptive 1-Line Modern TUI Utility Status Strip */}
      <div className="container-grid relative z-10 pt-3.5 border-t border-[var(--ink-border)] flex flex-wrap items-center justify-between lg:justify-start lg:gap-4 gap-2.5 text-xs font-mono-tabular text-[var(--ink-muted)]">
        <div className="flex items-center gap-2.5 sm:gap-4">
          <span className="hidden sm:inline">
            XY:{String(coords.x).padStart(4, "0")},
            {String(coords.y).padStart(4, "0")}
          </span>
          <button
            type="button"
            onClick={() =>
              setFieldMode((m) => (m === "attract" ? "repel" : "attract"))
            }
            data-cursor="link"
            className="min-h-11 lg:min-h-8 px-3 rounded-full border border-[var(--ink-border)] hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95 transition-[colors,transform] cursor-pointer"
          >
            FIELD:{fieldMode.toUpperCase()}
          </button>
          <span className="hidden md:inline text-[var(--ink-muted)]">
            CLICK CANVAS FOR WAVE
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              triggerSparkBurst(r.left + r.width / 2, r.top);
            }}
            data-cursor="link"
            className="inline-flex items-center gap-1.5 min-h-11 lg:min-h-8 px-3 rounded-full border border-[var(--ink-border)] text-[var(--accent)] hover:border-[var(--accent)] active:scale-95 transition-[colors,transform] cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>SPARK</span>
          </button>
          <button
            type="button"
            onClick={openPalette}
            data-cursor="link"
            className="min-h-11 lg:min-h-8 px-3 rounded-full border border-[var(--ink-border)] hover:border-[var(--accent)] hover:text-[var(--ink-fg)] active:scale-95 transition-[colors,transform] cursor-pointer"
          >
            ⌘K PALETTE
          </button>
        </div>
      </div>
    </section>
  );
}
