"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { MOTION_MEDIA } from "@/lib/motion";
import { PROFILE_CONTENT } from "@/content/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function SkillsMarquee() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const allSkills = PROFILE_CONTENT.skillGroups.flatMap((group) => group.items);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          active: "(prefers-reduced-motion: no-preference)",
          desktop: MOTION_MEDIA.desktop,
        },
        (ctx) => {
          const { active, desktop } = ctx.conditions ?? {};
          if (!active) return;

          const loop = gsap.to(track, {
            xPercent: -50,
            duration: desktop ? 26 : 32,
            ease: "none",
            repeat: -1,
          });

          const skewTo = gsap.quickTo(track, "skewX", {
            duration: 0.35,
            ease: "power3.out",
          });
          const scaleTo = gsap.quickTo(loop, "timeScale", {
            duration: 0.3,
            ease: "power2.out",
          });

          let resetTimer: number | undefined;

          const st = ScrollTrigger.create({
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            onEnter: () => loop.play(),
            onEnterBack: () => loop.play(),
            onLeave: () => loop.pause(),
            onLeaveBack: () => loop.pause(),
            onUpdate: (self) => {
              const velocity = self.getVelocity();
              const clampedSkew = gsap.utils.clamp(-4, 4, velocity / 420);
              const speedBoost = gsap.utils.clamp(
                1,
                2.6,
                1 + Math.abs(velocity) / 900
              );
              skewTo(clampedSkew);
              scaleTo(speedBoost);

              window.clearTimeout(resetTimer);
              resetTimer = window.setTimeout(() => {
                skewTo(0);
                scaleTo(1);
              }, 140);
            },
          });

          return () => {
            window.clearTimeout(resetTimer);
            st.kill();
            loop.kill();
            gsap.set(track, { clearProps: "transform" });
          };
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Technical stack"
      className="surface-paper border-b border-[var(--paper-border)] py-8 sm:py-10 overflow-hidden"
    >
      <div className="container-grid mb-4 flex items-center justify-between text-xs font-mono-tabular uppercase tracking-[0.14em] text-[var(--paper-muted)]">
        <span>STACK · LANGUAGES, FRAMEWORKS, TOOLS</span>
        <span>{allSkills.length} INSTRUMENTS</span>
      </div>

      {reducedMotion ? (
        <div className="container-grid flex flex-wrap gap-2.5">
          {allSkills.map((skill) => (
            <span
              key={skill}
              className="px-3.5 py-1.5 rounded-full border border-[var(--paper-border)] text-sm font-medium text-[var(--paper-fg)]"
            >
              {skill}
            </span>
          ))}
        </div>
      ) : (
        <div className="relative flex overflow-hidden select-none">
          <div ref={trackRef} className="flex w-max items-center will-change-transform">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1 ? "true" : undefined}
                className="flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10"
              >
                {allSkills.map((skill) => (
                  <span
                    key={`${dup}-${skill}`}
                    className="inline-flex items-center gap-6 sm:gap-10 font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[var(--paper-fg)] whitespace-nowrap"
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
      )}
    </section>
  );
}
