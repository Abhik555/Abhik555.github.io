"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { Draggable, gsap, ScrollTrigger } from "@/lib/gsap";
import { MOTION_MEDIA } from "@/lib/motion";
import { PROFILE_CONTENT } from "@/content/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function SkillsMarquee() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackARef = useRef<HTMLDivElement | null>(null);
  const trackBRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const rowA = PROFILE_CONTENT.skillGroups[0].items; // Languages
  const rowB = [
    ...PROFILE_CONTENT.skillGroups[1].items,
    ...PROFILE_CONTENT.skillGroups[2].items,
  ]; // Frameworks + Tools

  useGSAP(
    () => {
      const section = sectionRef.current;
      const trackA = trackARef.current;
      const trackB = trackBRef.current;
      if (!section || !trackA || !trackB) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          active: "(prefers-reduced-motion: no-preference)",
          desktop: MOTION_MEDIA.desktop,
        },
        (ctx) => {
          const { active, desktop } = ctx.conditions ?? {};
          if (!active) return;

          const loopA = gsap.to(trackA, {
            xPercent: -50,
            duration: desktop ? 24 : 30,
            ease: "none",
            repeat: -1,
          });

          const loopB = gsap.fromTo(
            trackB,
            { xPercent: -50 },
            {
              xPercent: 0,
              duration: desktop ? 28 : 34,
              ease: "none",
              repeat: -1,
            }
          );

          const skewA = gsap.quickTo(trackA, "skewX", {
            duration: 0.35,
            ease: "power3.out",
          });
          const skewB = gsap.quickTo(trackB, "skewX", {
            duration: 0.35,
            ease: "power3.out",
          });
          const scaleA = gsap.quickTo(loopA, "timeScale", {
            duration: 0.3,
            ease: "power2.out",
          });
          const scaleB = gsap.quickTo(loopB, "timeScale", {
            duration: 0.3,
            ease: "power2.out",
          });

          let resetTimer: number | undefined;

          const st = ScrollTrigger.create({
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            onEnter: () => {
              loopA.play();
              loopB.play();
            },
            onEnterBack: () => {
              loopA.play();
              loopB.play();
            },
            onLeave: () => {
              loopA.pause();
              loopB.pause();
            },
            onLeaveBack: () => {
              loopA.pause();
              loopB.pause();
            },
            onUpdate: (self) => {
              const velocity = self.getVelocity();
              const clampedSkew = gsap.utils.clamp(-4, 4, velocity / 420);
              const speedBoost = gsap.utils.clamp(
                1,
                2.8,
                1 + Math.abs(velocity) / 800
              );
              skewA(clampedSkew);
              skewB(-clampedSkew);
              scaleA(speedBoost);
              scaleB(speedBoost);

              window.clearTimeout(resetTimer);
              resetTimer = window.setTimeout(() => {
                skewA(0);
                skewB(0);
                scaleA(1);
                scaleB(1);
              }, 140);
            },
          });

          const tracksWrap = section.querySelector<HTMLElement>("[data-tracks-3d]");
          if (tracksWrap) {
            gsap.set(tracksWrap, { transformPerspective: 1400 });
            gsap.fromTo(
              tracksWrap,
              { rotateX: 18, z: -140, scale: 0.94 },
              {
                rotateX: 0,
                z: 0,
                scale: 1,
                duration: 0.9,
                ease: "expo.out",
                scrollTrigger: {
                  trigger: section,
                  start: "top 88%",
                  once: true,
                },
              }
            );
          }

          // Interactive grab/throw momentum on desktop
          const dragA = desktop
            ? Draggable.create(trackA, {
                type: "x",
                inertia: true,
                onPress: () => loopA.pause(),
                onRelease: () => loopA.play(),
              })
            : [];

          return () => {
            window.clearTimeout(resetTimer);
            dragA.forEach((d) => d.kill());
            st.kill();
            loopA.kill();
            loopB.kill();
            gsap.set([trackA, trackB], { clearProps: "transform" });
          };
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      data-shader-surface="paper"
      aria-label="Technical stack"
      className="surface-paper-stage perspective-stage border-b border-[var(--paper-border)] py-8 sm:py-10 overflow-hidden"
    >
      <div className="container-grid mb-4 flex items-center justify-between text-xs font-mono-tabular uppercase tracking-[0.14em] text-[var(--paper-muted)]">
        <span>STACK · LANGUAGES, FRAMEWORKS, TOOLS</span>
        <span>{rowA.length + rowB.length} INSTRUMENTS · DRAG OR SCROLL</span>
      </div>

      {reducedMotion ? (
        <div className="container-grid flex flex-wrap gap-2.5">
          {[...rowA, ...rowB].map((skill) => (
            <span
              key={skill}
              className="px-3.5 py-1.5 rounded-full border border-[var(--paper-border)] text-sm font-medium text-[var(--paper-fg)]"
            >
              {skill}
            </span>
          ))}
        </div>
      ) : (
        <div data-tracks-3d className="space-y-3 select-none">
          {/* Row A: Languages (draggable on desktop) */}
          <div className="relative flex overflow-hidden" data-cursor="drag">
            <div ref={trackARef} className="flex w-max items-center will-change-transform">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1 ? "true" : undefined}
                  className="flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10"
                >
                  {rowA.map((skill) => (
                    <span
                      key={`${dup}-${skill}`}
                      className="inline-flex items-center gap-6 sm:gap-10 font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[var(--paper-fg)] whitespace-nowrap hover:text-[var(--surface-accent)] transition-colors"
                    >
                      <span>{skill}</span>
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-[var(--surface-accent)]"
                      />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Row B: Frameworks & Tools counter-scroll */}
          <div className="relative flex overflow-hidden">
            <div ref={trackBRef} className="flex w-max items-center will-change-transform">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1 ? "true" : undefined}
                  className="flex items-center gap-5 sm:gap-8 pr-5 sm:pr-8"
                >
                  {rowB.map((skill) => (
                    <span
                      key={`${dup}-${skill}`}
                      className="inline-flex items-center gap-5 sm:gap-8 font-sans text-lg sm:text-2xl font-medium tracking-tight text-[var(--paper-fg)]/85 whitespace-nowrap hover:text-[var(--paper-fg)] transition-colors"
                    >
                      <span>{skill}</span>
                      <span
                        aria-hidden="true"
                        className="font-mono-tabular text-xs text-[var(--surface-accent)]"
                      >
                        /
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
