"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { MOTION_MEDIA } from "@/lib/motion";
import { PROFILE_CONTENT } from "@/content/profile";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import { TuiWorkbench } from "@/components/dev/TuiWorkbench";

export function AboutTeaser() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const words = PROFILE_CONTENT.homeAboutTeaser.split(" ");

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

          const wordEls = gsap.utils.toArray<HTMLElement>("[data-scrub-word]");
          if (wordEls.length === 0) return;

          gsap.fromTo(
            wordEls,
            { opacity: 0.56 },
            {
              opacity: 1,
              stagger: 0.04,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top 75%",
                end: "center 48%",
                scrub: true,
              },
            }
          );
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-teaser-heading"
      className="surface-ink py-20 sm:py-28 border-b border-[var(--ink-border)]"
    >
      <div className="container-grid grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <h2
              id="about-teaser-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight"
            >
              About
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-muted)] max-w-[34ch] leading-relaxed">
              Bennett University · B.Tech CSE (Artificial Intelligence)
            </p>
          </div>

          <p className="font-display text-xl sm:text-2xl leading-[1.32] tracking-tight text-[var(--ink-fg)]">
            {words.map((word, idx) => (
              <span key={idx} data-scrub-word className="inline-block mr-[0.26em]">
                {word}
              </span>
            ))}
          </p>

          <TransitionLink
            href="/about"
            transitionIndex="03"
            transitionLabel="About"
            data-cursor="link"
            className="inline-flex items-center gap-2 min-h-11 px-5 rounded-full border border-[var(--ink-border)] text-sm font-medium hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.98] transition-[colors,transform] w-fit"
          >
            <span>Read background & stack</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </TransitionLink>
        </div>

        <div className="lg:col-span-7">
          <TuiWorkbench />
        </div>
      </div>
    </section>
  );
}
