"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { MOTION_EASE, MOTION_MEDIA } from "@/lib/motion";
import type { ProjectEntry } from "@/content/projects";
import { ProjectCover } from "@/components/covers/ProjectCover";
import { TransitionLink } from "@/components/motion/TransitionProvider";

export interface ProjectWithAsset extends ProjectEntry {
  resolvedCoverImage: string | null;
}

interface SelectedWorkProps {
  projects: ProjectWithAsset[];
}

export function SelectedWork({ projects }: SelectedWorkProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: MOTION_MEDIA.desktop,
          reduce: MOTION_MEDIA.reduceMotion,
        },
        (ctx) => {
          const { desktop, reduce } = ctx.conditions ?? {};
          if (!desktop || reduce) return;

          const cards = gsap.utils.toArray<HTMLElement>("[data-work-card]");
          cards.forEach((card, i) => {
            if (i === cards.length - 1) return;
            gsap.to(card, {
              scale: 0.96,
              opacity: 0.72,
              ease: MOTION_EASE.scrub,
              scrollTrigger: {
                trigger: card,
                start: "top 16%",
                end: "bottom top",
                scrub: true,
              },
            });
          });
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="selected-work-heading"
      className="surface-ink py-20 sm:py-28 border-b border-[var(--ink-border)]"
    >
      <div className="container-grid">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 sm:pb-14 border-b border-[var(--ink-border)]">
          <div>
            <h2
              id="selected-work-heading"
              className="font-display text-4xl sm:text-6xl font-bold tracking-tight"
            >
              Selected Work
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[var(--ink-muted)] max-w-[54ch]">
              Four shipped builds spanning generative vision, transformer inference,
              on-device computer vision, and mobile architecture.
            </p>
          </div>

          <TransitionLink
            href="/projects"
            transitionIndex="01"
            transitionLabel="Projects"
            data-cursor="link"
            className="inline-flex items-center gap-2 min-h-11 px-5 rounded-full border border-[var(--ink-border)] text-sm font-medium hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors w-fit"
          >
            <span>All entries (001–004)</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </TransitionLink>
        </div>

        <div className="mt-10 sm:mt-14 flex flex-col gap-10 sm:gap-14">
          {projects.map((project, idx) => (
            <article
              key={project.slug}
              data-work-card
              className="lg:sticky rounded-2xl border border-[var(--ink-border)] bg-[var(--ink-elevated)] p-6 sm:p-8 lg:p-10 transition-colors hover:border-[var(--accent)]/60"
              style={{
                top: `calc(5.5rem + ${idx * 1.25}rem)`,
              }}
            >
              <TransitionLink
                href={`/projects/${project.slug}`}
                transitionIndex={project.index}
                transitionLabel={project.shortTitle}
                flipSlug={project.slug}
                flipSelector={`[data-home-cover="${project.slug}"]`}
                data-cursor="view"
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group"
              >
                <div
                  data-home-cover={project.slug}
                  className="lg:col-span-6"
                >
                  <ProjectCover
                    variant={
                      project.cover.type === "procedural"
                        ? project.cover.variant
                        : "transsketchgan"
                    }
                    title={project.title}
                    index={project.index}
                    imageSrc={project.resolvedCoverImage}
                    priority={idx === 0}
                    className="transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                </div>

                <div className="lg:col-span-6 flex flex-col gap-5">
                  <div className="flex items-center justify-between gap-4 font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    <span className="text-[var(--accent)]">
                      ENTRY {project.index}
                    </span>
                    <span>{project.dateLabel}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight group-hover:text-[var(--accent)] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-base text-[var(--ink-muted)] leading-relaxed max-w-[54ch]">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full border border-[var(--ink-border)] font-mono-tabular text-xs text-[var(--ink-fg)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-fg)] group-hover:text-[var(--accent)] transition-colors">
                    <span>Open case study</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>
              </TransitionLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
