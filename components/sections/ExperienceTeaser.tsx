"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { MOTION_EASE, MOTION_MEDIA, MOTION_STAGGER } from "@/lib/motion";
import { EXPERIENCE_ENTRIES } from "@/content/experience";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import { isTodoValue } from "@/lib/utils";

export function ExperienceTeaser() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const workEntries = EXPERIENCE_ENTRIES.filter((entry) => entry.kind === "work");

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          active: "(prefers-reduced-motion: no-preference)",
          desktop: MOTION_MEDIA.desktop,
        },
        (ctx) => {
          const { active } = ctx.conditions ?? {};
          if (!active) return;

          const intro = section.querySelector("[data-exp-intro]");
          const rows = gsap.utils.toArray<HTMLElement>("[data-exp-row]");

          if (intro) {
            gsap.set(intro, { transformPerspective: 1200 });
            gsap.fromTo(
              intro,
              { rotateY: -8, z: -90, y: 24 },
              {
                rotateY: 0,
                z: 0,
                y: 0,
                duration: 0.85,
                ease: MOTION_EASE.expo,
                clearProps: "transform",
                scrollTrigger: {
                  trigger: section,
                  start: "top 82%",
                  once: true,
                },
              }
            );
          }

          if (rows.length > 0) {
            gsap.set(rows, { transformPerspective: 1200 });
            gsap.fromTo(
              rows,
              { rotateX: 12, rotateY: 5, z: -110, y: 36 },
              {
                rotateX: 0,
                rotateY: 0,
                z: 0,
                y: 0,
                duration: 0.8,
                stagger: MOTION_STAGGER.base,
                ease: MOTION_EASE.expo,
                clearProps: "transform",
                scrollTrigger: {
                  trigger: section,
                  start: "top 78%",
                  once: true,
                },
              }
            );
          }
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      data-shader-surface="paper"
      aria-labelledby="experience-teaser-heading"
      className="surface-paper-stage perspective-stage py-20 sm:py-24 border-b border-[var(--paper-border)]"
    >
      <div className="container-grid grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div data-exp-intro className="lg:col-span-4 flex flex-col gap-4">
          <h2
            id="experience-teaser-heading"
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight"
          >
            Experience
          </h2>
          <p className="text-base text-[var(--paper-muted)] leading-relaxed max-w-[38ch]">
            Production engineering and applied AI internships alongside final-year
            undergraduate study.
          </p>
          <TransitionLink
            href="/experience"
            transitionIndex="02"
            transitionLabel="Experience"
            data-cursor="link"
            className="group mt-2 inline-flex items-center gap-2 min-h-11 px-4 rounded-[3px] border border-[var(--paper-border)] bg-[var(--paper)]/85 font-mono-tabular text-xs sm:text-sm font-medium hover:border-[var(--surface-accent)] hover:text-[var(--surface-accent)] transition-colors w-fit"
          >
            <span aria-hidden="true" className="text-[var(--surface-accent)]">[</span>
            <span>Full timeline & credentials</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            <span aria-hidden="true" className="text-[var(--surface-accent)]">]</span>
          </TransitionLink>
        </div>

        <div className="lg:col-span-8 divide-y divide-[var(--paper-border)] border-y border-[var(--paper-border)] bg-[var(--paper)]/70 rounded-2xl px-6 backdrop-blur-xs">
          {workEntries.map((entry) => {
            const hasTitle = !isTodoValue(entry.title);
            const hasStart = !isTodoValue(entry.start);
            const hasLocation = !isTodoValue(entry.location);
            const period = hasStart
              ? `${entry.start} – ${entry.end}`
              : entry.end === "Present"
                ? "Current"
                : "";

            return (
              <div
                key={entry.id}
                data-exp-row
                className="py-6 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-2 font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--surface-accent)]">
                  {entry.index} · {entry.end === "Present" ? "Current" : "Prior"}
                </span>

                <div className="sm:col-span-6 flex flex-col gap-1">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight">
                    {entry.org}
                  </h3>
                  {hasTitle ? (
                    <p className="text-base text-[var(--paper-fg)]">{entry.title}</p>
                  ) : (
                    entry.summary && (
                      <p className="text-sm text-[var(--paper-muted)]">
                        {entry.summary}
                      </p>
                    )
                  )}
                </div>

                <div className="sm:col-span-4 sm:text-right font-mono-tabular text-xs text-[var(--paper-muted)]">
                  {period && <div>{period}</div>}
                  {hasLocation && <div className="mt-0.5">{entry.location}</div>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
