"use client";

import { useCallback, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Flip, gsap } from "@/lib/gsap";
import { MOTION_DURATION, MOTION_EASE, MOTION_MEDIA } from "@/lib/motion";
import { PROJECT_CATEGORIES, type ProjectCategory } from "@/content/projects";
import type { ProjectWithAsset } from "@/components/sections/SelectedWork";
import { ProjectCover } from "@/components/covers/ProjectCover";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useIsFinePointer } from "@/hooks/useIsFinePointer";
import { cn } from "@/lib/utils";

interface ProjectsIndexClientProps {
  projects: ProjectWithAsset[];
}

export function ProjectsIndexClient({ projects }: ProjectsIndexClientProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const yToRef = useRef<gsap.QuickToFunc | null>(null);

  const reducedMotion = useReducedMotion();
  const isFine = useIsFinePointer();

  const visibleProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(activeCategory));

  const hoveredProject =
    projects.find((p) => p.slug === hoveredSlug) ?? visibleProjects[0] ?? null;

  const handleFilter = (category: "All" | ProjectCategory) => {
    if (category === activeCategory) return;
    if (!reducedMotion && containerRef.current) {
      flipStateRef.current = Flip.getState(
        containerRef.current.querySelectorAll("[data-flip-row]")
      );
    }
    setHoveredSlug(null);
    setActiveCategory(category);
  };

  useIsomorphicLayoutEffect(() => {
    const state = flipStateRef.current;
    if (!state || reducedMotion) {
      flipStateRef.current = null;
      return;
    }
    flipStateRef.current = null;

    Flip.from(state, {
      duration: 0.5,
      ease: MOTION_EASE.expo,
      stagger: 0.035,
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: MOTION_DURATION.base,
            ease: MOTION_EASE.expo,
            clearProps: "transform,opacity",
          }
        ),
      onLeave: (elements) =>
        gsap.to(elements, {
          opacity: 0,
          duration: 0.2,
        }),
    });
  }, [activeCategory, reducedMotion]);

  useGSAP(
    () => {
      const preview = previewRef.current;
      if (!preview || !isFine || reducedMotion) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_MEDIA.desktop, () => {
        xToRef.current = gsap.quickTo(preview, "x", {
          duration: 0.28,
          ease: MOTION_EASE.expo,
        });
        yToRef.current = gsap.quickTo(preview, "y", {
          duration: 0.28,
          ease: MOTION_EASE.expo,
        });
        return () => {
          xToRef.current = null;
          yToRef.current = null;
        };
      });
    },
    { scope: containerRef, dependencies: [isFine, reducedMotion] }
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isFine || reducedMotion) return;
      xToRef.current?.(e.clientX + 28);
      yToRef.current?.(e.clientY - 120);
    },
    [isFine, reducedMotion]
  );

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      className="relative"
    >
      {/* Filter chips */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2.5 pb-8 border-b border-[var(--ink-border)]"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => handleFilter(category)}
              data-cursor="link"
              className={cn(
                "min-h-11 px-3.5 rounded-[3px] border font-mono-tabular text-xs sm:text-sm font-medium transition-[colors,transform,opacity] duration-150 active:scale-[0.98] active:opacity-85 cursor-pointer inline-flex items-center gap-1.5",
                active
                  ? "bg-[var(--accent)] text-[var(--ink)] border-[var(--accent)]"
                  : "border-[var(--ink-border)] text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--ink-fg)]"
              )}
            >
              <span aria-hidden="true">{active ? ">" : "·"}</span>
              <span>{category}</span>
            </button>
          );
        })}
        <span className="ml-auto font-mono-tabular text-xs text-[var(--ink-muted)]">
          {String(visibleProjects.length).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")} ENTRIES
        </span>
      </div>

      {/* Project rows */}
      {visibleProjects.length === 0 ? (
        <div className="py-14 flex flex-col items-start gap-4 border-b border-[var(--ink-border)]">
          <p className="text-base text-[var(--ink-muted)]">
            No entries match the selected category.
          </p>
          <button
            type="button"
            onClick={() => handleFilter("All")}
            className="min-h-11 px-4 rounded-[3px] border border-[var(--ink-border)] font-mono-tabular text-xs sm:text-sm font-medium hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer inline-flex items-center gap-1.5"
          >
            <span aria-hidden="true" className="text-[var(--accent)]">[</span>
            <span>Show all entries</span>
            <span aria-hidden="true" className="text-[var(--accent)]">]</span>
          </button>
        </div>
      ) : (
      <div className="divide-y divide-[var(--ink-border)]">
        {visibleProjects.map((project) => {
          const isHovered = hoveredSlug === project.slug;
          const isDimmed = hoveredSlug !== null && !isHovered;
          const isExpanded = expandedSlug === project.slug;

          return (
            <article
              key={project.slug}
              data-flip-row
              data-flip-id={project.slug}
              onPointerEnter={() => {
                if (isFine) setHoveredSlug(project.slug);
              }}
              onPointerLeave={() => {
                if (isFine) setHoveredSlug(null);
              }}
              className={cn(
                "py-7 sm:py-9 transition-opacity duration-200",
                isDimmed ? "lg:opacity-60" : "opacity-100"
              )}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
                <div className="lg:col-span-2 flex items-center justify-between lg:justify-start gap-4">
                  <span className="font-mono-tabular text-xs tracking-[0.16em] uppercase text-[var(--accent)]">
                    {project.index}
                  </span>
                  <span className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                    {project.year}
                  </span>
                </div>

                <div className="lg:col-span-5">
                  <TransitionLink
                    href={`/projects/${project.slug}`}
                    transitionIndex={project.index}
                    transitionLabel={project.shortTitle}
                    flipSlug={project.slug}
                    flipSelector={`[data-project-row-cover="${project.slug}"]`}
                    data-cursor="view"
                    className="group block"
                  >
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight group-hover:text-[var(--accent)] transition-colors">
                      {project.title}
                    </h2>
                  </TransitionLink>
                  <p className="mt-2 text-base text-[var(--ink-muted)] max-w-[52ch] leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full border border-[var(--ink-border)] text-xs font-medium text-[var(--ink-fg)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="lg:col-span-1 flex items-center justify-between lg:justify-end">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-label={`${isExpanded ? "Hide" : "Preview"} ${project.shortTitle} cover`}
                    onClick={() =>
                      setExpandedSlug(isExpanded ? null : project.slug)
                    }
                    className="lg:hidden inline-flex items-center gap-1.5 min-h-11 px-3.5 rounded-full border border-[var(--ink-border)] text-xs font-mono-tabular uppercase tracking-[0.12em] text-[var(--ink-muted)]"
                  >
                    <span>Preview</span>
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 transition-transform",
                        isExpanded && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <TransitionLink
                    href={`/projects/${project.slug}`}
                    transitionIndex={project.index}
                    transitionLabel={project.shortTitle}
                    flipSlug={project.slug}
                    flipSelector={`[data-project-row-cover="${project.slug}"]`}
                    data-cursor="view"
                    aria-label={`Open ${project.shortTitle} case study`}
                    className="hidden lg:inline-flex items-center justify-center min-h-11 min-w-11 rounded-full border border-[var(--ink-border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </TransitionLink>
                </div>
              </div>

              {/* Touch / small-screen inline cover preview */}
              {isExpanded && (
                <div className="lg:hidden mt-5 pt-5 border-t border-[var(--ink-border)] flex flex-col gap-4">
                  <div data-project-row-cover={project.slug}>
                    <ProjectCover
                      variant={
                        project.cover.type === "procedural"
                          ? project.cover.variant
                          : "transsketchgan"
                      }
                      title={project.title}
                      index={project.index}
                      imageSrc={project.resolvedCoverImage}
                    />
                  </div>
                  <TransitionLink
                    href={`/projects/${project.slug}`}
                    transitionIndex={project.index}
                    transitionLabel={project.shortTitle}
                    className="inline-flex items-center gap-2 min-h-11 px-5 rounded-full bg-[var(--accent)] text-[var(--ink)] text-sm font-medium w-fit"
                  >
                    <span>Open case study</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </TransitionLink>
                </div>
              )}
            </article>
          );
        })}
      </div>
      )}

      {/* Fine-pointer floating cover preview */}
      {isFine && !reducedMotion && hoveredProject && (
        <div
          ref={previewRef}
          aria-hidden="true"
          data-project-row-cover={hoveredProject.slug}
          className="hidden lg:block fixed top-0 left-0 z-40 pointer-events-none w-[22rem] transition-[opacity,clip-path] duration-300"
          style={{
            opacity: hoveredSlug ? 1 : 0,
            clipPath: hoveredSlug
              ? "inset(0% 0% 0% 0%)"
              : "inset(12% 0% 12% 0%)",
          }}
        >
          <ProjectCover
            variant={
              hoveredProject.cover.type === "procedural"
                ? hoveredProject.cover.variant
                : "transsketchgan"
            }
            title={hoveredProject.title}
            index={hoveredProject.index}
            imageSrc={hoveredProject.resolvedCoverImage}
            className="shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
