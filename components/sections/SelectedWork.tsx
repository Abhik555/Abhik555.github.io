"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, SlidersHorizontal } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { MOTION_EASE, MOTION_MEDIA } from "@/lib/motion";
import type { ProjectEntry } from "@/content/projects";
import { ProjectCover } from "@/components/covers/ProjectCover";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import { cn } from "@/lib/utils";

export interface ProjectWithAsset extends ProjectEntry {
  resolvedCoverImage: string | null;
}

interface SelectedWorkProps {
  projects: ProjectWithAsset[];
}

export function SelectedWork({ projects }: SelectedWorkProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [openSpecSlug, setOpenSpecSlug] = useState<string | null>(null);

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
          const cleanups: Array<() => void> = [];

          cards.forEach((card, i) => {
            gsap.set(card, { transformPerspective: 1400, transformOrigin: "50% 25%" });

            // Seamless 3D fly-in from Z-depth (keep opacity: 1 so stacked cards never bleed through)
            gsap.fromTo(
              card,
              {
                rotateX: 11,
                rotateY: i % 2 === 0 ? -4 : 4,
                y: 56,
                z: -160,
                scale: 0.92,
              },
              {
                rotateX: 0,
                rotateY: 0,
                y: 0,
                z: 0,
                scale: 1,
                duration: 0.9,
                ease: MOTION_EASE.expo,
                clearProps: "rotateY,y",
                scrollTrigger: {
                  trigger: card,
                  start: "top 88%",
                  once: true,
                },
              }
            );

            if (i < cards.length - 1) {
              gsap.to(card, {
                scale: 0.95,
                rotateX: -3,
                ease: MOTION_EASE.scrub,
                scrollTrigger: {
                  trigger: card,
                  start: "top 16%",
                  end: "bottom top",
                  scrub: true,
                },
              });
            }

            // DrawSVG schematic reveal on procedural cover SVG strokes
            const strokes = card.querySelectorAll(
              "svg path, svg line, svg rect, svg polyline, svg circle[stroke]"
            );
            if (strokes.length > 0) {
              gsap.from(strokes, {
                drawSVG: "0%",
                duration: 0.85,
                ease: MOTION_EASE.expo,
                stagger: 0.025,
                scrollTrigger: {
                  trigger: card,
                  start: "top 82%",
                  once: true,
                },
              });
            }

            // Subtle 3D tilt + targeting reticle inside cover frame
            const coverSurface =
              card.querySelector<HTMLElement>("[data-cover-tilt]");
            const reticle =
              card.querySelector<HTMLElement>("[data-cover-reticle]");

            if (coverSurface) {
              gsap.set(coverSurface, { transformPerspective: 1100 });
              const rxTo = gsap.quickTo(coverSurface, "rotateX", {
                duration: 0.32,
                ease: MOTION_EASE.expo,
              });
              const ryTo = gsap.quickTo(coverSurface, "rotateY", {
                duration: 0.32,
                ease: MOTION_EASE.expo,
              });
              const retX = reticle
                ? gsap.quickTo(reticle, "x", { duration: 0.16, ease: "power2.out" })
                : null;
              const retY = reticle
                ? gsap.quickTo(reticle, "y", { duration: 0.16, ease: "power2.out" })
                : null;

              const onMove = (e: PointerEvent) => {
                const rect = coverSurface.getBoundingClientRect();
                const nx = (e.clientX - rect.left) / (rect.width || 1) - 0.5;
                const ny = (e.clientY - rect.top) / (rect.height || 1) - 0.5;
                rxTo(gsap.utils.clamp(-3.5, 3.5, -ny * 6.5));
                ryTo(gsap.utils.clamp(-3.5, 3.5, nx * 6.5));
                if (reticle && retX && retY) {
                  reticle.style.opacity = "1";
                  retX(e.clientX - rect.left);
                  retY(e.clientY - rect.top);
                }
              };

              const onLeave = () => {
                rxTo(0);
                ryTo(0);
                if (reticle) reticle.style.opacity = "0";
              };

              coverSurface.addEventListener("pointermove", onMove);
              coverSurface.addEventListener("pointerleave", onLeave);
              cleanups.push(() => {
                coverSurface.removeEventListener("pointermove", onMove);
                coverSurface.removeEventListener("pointerleave", onLeave);
                gsap.set(coverSurface, { clearProps: "transform" });
              });
            }
          });

          return () => {
            cleanups.forEach((fn) => fn());
          };
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      data-shader-surface="ink"
      aria-labelledby="selected-work-heading"
      className="surface-ink-stage perspective-stage py-20 sm:py-28 border-b border-[var(--ink-border)]"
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
              Four shipped builds spanning generative vision, transformer
              inference, on-device computer vision, and mobile architecture.
            </p>
          </div>

          <TransitionLink
            href="/projects"
            transitionIndex="01"
            transitionLabel="Projects"
            data-cursor="link"
            className="group inline-flex items-center gap-2 min-h-11 px-4 rounded-[3px] border border-[var(--ink-border)] bg-[var(--ink-elevated)]/70 font-mono-tabular text-xs sm:text-sm font-medium hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.98] transition-[colors,transform] w-fit"
          >
            <span aria-hidden="true" className="text-[var(--accent)]">[</span>
            <span>All entries (001–004)</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            <span aria-hidden="true" className="text-[var(--accent)]">]</span>
          </TransitionLink>
        </div>

        <div className="mt-10 sm:mt-14 flex flex-col gap-10 sm:gap-14">
          {projects.map((project, idx) => {
            const specOpen = openSpecSlug === project.slug;
            const decisionNote =
              project.sections[project.sections.length - 1]?.paragraphs[0] ??
              project.summary;

            return (
              <article
                key={project.slug}
                data-work-card
                className="lg:sticky rounded-2xl border border-[var(--ink-border)] bg-[var(--ink-elevated)] p-6 sm:p-8 transition-colors hover:border-[var(--accent)]/60"
                style={{
                  top: `calc(5.25rem + ${idx * 1.1}rem)`,
                  zIndex: idx + 1,
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <TransitionLink
                    href={`/projects/${project.slug}`}
                    transitionIndex={project.index}
                    transitionLabel={project.shortTitle}
                    flipSlug={project.slug}
                    flipSelector={`[data-home-cover="${project.slug}"]`}
                    data-cursor="view"
                    data-home-cover={project.slug}
                    data-cover-tilt
                    className="lg:col-span-6 relative block group"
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
                    <div
                      data-cover-reticle
                      aria-hidden="true"
                      className="hidden lg:block pointer-events-none absolute top-0 left-0 w-7 h-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--accent)]/80 opacity-0 transition-opacity duration-150"
                    />
                  </TransitionLink>

                  <div className="lg:col-span-6 flex flex-col gap-5">
                    <div className="flex items-center justify-between gap-4 font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      <span className="text-[var(--accent)]">
                        ENTRY {project.index} · {project.categories.join(" / ")}
                      </span>
                      <span>{project.dateLabel}</span>
                    </div>

                    <TransitionLink
                      href={`/projects/${project.slug}`}
                      transitionIndex={project.index}
                      transitionLabel={project.shortTitle}
                      flipSlug={project.slug}
                      flipSelector={`[data-home-cover="${project.slug}"]`}
                      data-cursor="view"
                      className="group"
                    >
                      <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight group-hover:text-[var(--accent)] transition-colors">
                        {project.title}
                      </h3>
                    </TransitionLink>

                    <p className="text-base text-[var(--ink-muted)] leading-relaxed max-w-[54ch]">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full border border-[var(--ink-border)] text-xs font-medium text-[var(--ink-fg)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <TransitionLink
                        href={`/projects/${project.slug}`}
                        transitionIndex={project.index}
                        transitionLabel={project.shortTitle}
                        flipSlug={project.slug}
                        flipSelector={`[data-home-cover="${project.slug}"]`}
                        data-cursor="view"
                        className="group inline-flex items-center gap-2 min-h-11 px-4 rounded-[3px] bg-[var(--accent)] text-[var(--ink)] font-mono-tabular text-xs sm:text-sm font-medium active:scale-[0.98] transition-transform"
                      >
                        <span aria-hidden="true" className="text-[var(--ink)]/70">[</span>
                        <span>Open case study</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        <span aria-hidden="true" className="text-[var(--ink)]/70">]</span>
                      </TransitionLink>

                      <button
                        type="button"
                        aria-expanded={specOpen}
                        onClick={() =>
                          setOpenSpecSlug(specOpen ? null : project.slug)
                        }
                        data-cursor="link"
                        className={cn(
                          "group inline-flex items-center gap-2 min-h-11 px-4 rounded-[3px] border font-mono-tabular text-xs font-medium active:scale-[0.98] transition-[colors,transform] cursor-pointer",
                          specOpen
                            ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--ink)]"
                            : "border-[var(--ink-border)] bg-[var(--ink)]/60 text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--ink-fg)]"
                        )}
                      >
                        <span aria-hidden="true" className="text-[var(--accent)]">[</span>
                        <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{specOpen ? "Hide note" : "Architecture"}</span>
                        <span aria-hidden="true" className="text-[var(--accent)]">]</span>
                      </button>
                    </div>

                    {specOpen && (
                      <div className="mt-1 rounded-xl border border-[var(--ink-border)] bg-[var(--ink)] p-4 text-xs space-y-2 text-[var(--ink-muted)]">
                        <div className="flex justify-between font-mono-tabular uppercase tracking-[0.12em] text-[var(--accent)]">
                          <span>{project.role}</span>
                          <span>{project.year}</span>
                        </div>
                        <p className="text-[var(--ink-fg)]/90 leading-relaxed text-sm">
                          {decisionNote}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
