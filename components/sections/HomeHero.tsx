"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { gsap, SplitText } from "@/lib/gsap";
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_MEDIA,
  MOTION_OFFSET,
  MOTION_STAGGER,
} from "@/lib/motion";
import { SITE_CONFIG } from "@/content/site";
import { GradientFieldCanvas } from "@/components/motion/GradientFieldCanvas";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HomeHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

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
          const { reduce } = ctx.conditions ?? {};
          if (reduce) return;

          let split: SplitText | null = null;
          let cancelled = false;

          const playEntrance = () => {
            if (cancelled || !headingRef.current) return;
            document.fonts.ready.then(() => {
              if (cancelled || !headingRef.current) return;

              split?.revert();
              split = SplitText.create(headingRef.current, {
                type: "chars,words",
                mask: "chars",
                autoSplit: true,
                onSplit(self) {
                  self.chars.forEach((ch) => {
                    ch.setAttribute("aria-hidden", "true");
                  });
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
              split?.revert();
            };
          }

          playEntrance();

          return () => {
            cancelled = true;
            split?.revert();
          };
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="surface-ink relative min-h-[calc(100svh-4.5rem)] flex flex-col justify-between py-8 sm:py-14 lg:py-16 border-b border-[var(--ink-border)] overflow-hidden"
    >
      <GradientFieldCanvas />

      <div className="container-grid relative z-10 flex items-center justify-between gap-4 text-xs font-mono-tabular tracking-[0.14em] uppercase text-[var(--ink-muted)]">
        <span>00 · INDEX</span>
        <span className="text-right">{SITE_CONFIG.gradLine}</span>
      </div>

      <div className="container-grid relative z-10 my-auto py-6 sm:py-10">
        <h1
          ref={headingRef}
          tabIndex={-1}
          aria-label={SITE_CONFIG.name}
          className="font-display font-bold tracking-[-0.03em] leading-[0.9] text-[clamp(3.15rem,11.2vw,9.25rem)] text-[var(--ink-fg)] select-none focus:outline-none"
        >
          {SITE_CONFIG.name}
        </h1>

        <div className="mt-6 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end">
          <div className="lg:col-span-7 flex flex-col gap-2.5 sm:gap-3" data-hero-reveal>
            <p className="font-display text-xl sm:text-2xl lg:text-3xl font-medium tracking-tight text-[var(--ink-fg)]">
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

      <div className="container-grid relative z-10 flex items-center justify-between text-xs font-mono-tabular text-[var(--ink-muted)]">
        <span>001 — 004 ENTRIES BELOW</span>
        <span>SCROLL TO INSPECT</span>
      </div>
    </section>
  );
}
