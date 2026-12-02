"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_MEDIA,
  MOTION_OFFSET,
} from "@/lib/motion";
import type { ProjectEntry } from "@/content/projects";
import { ProjectCover } from "@/components/covers/ProjectCover";
import {
  TransitionLink,
  usePageTransition,
} from "@/components/motion/TransitionProvider";
import { useIsFinePointer } from "@/hooks/useIsFinePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { isRealUrl } from "@/lib/utils";

interface CaseStudyViewProps {
  project: ProjectEntry;
  nextProject: ProjectEntry;
  coverImage: string | null;
  nextCoverImage: string | null;
  galleryImages: string[];
}

export function CaseStudyView({
  project,
  nextProject,
  coverImage,
  nextCoverImage,
  galleryImages,
}: CaseStudyViewProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const heroCoverRef = useRef<HTMLDivElement | null>(null);
  const { consumeFlip } = usePageTransition();
  const isFine = useIsFinePointer();
  const reducedMotion = useReducedMotion();
  const [nextHover, setNextHover] = useState(false);

  const hasGithub = isRealUrl(project.links.github);
  const hasDemo = isRealUrl(project.links.demo);

  useGSAP(
    () => {
      const root = rootRef.current;
      const cover = heroCoverRef.current;
      if (!root) return;

      const flipPayload = consumeFlip(project.slug);
      const mm = gsap.matchMedia();
      mm.add(
        {
          active: "(prefers-reduced-motion: no-preference)",
          desktop: MOTION_MEDIA.desktop,
        },
        (ctx) => {
          const { active } = ctx.conditions ?? {};
          if (!active) return;

          if (cover && flipPayload) {
            const targetRect = cover.getBoundingClientRect();
            const dx = flipPayload.rect.left - targetRect.left;
            const dy = flipPayload.rect.top - targetRect.top;
            const sx = flipPayload.rect.width / (targetRect.width || 1);
            const sy = flipPayload.rect.height / (targetRect.height || 1);

            gsap.fromTo(
              cover,
              {
                x: dx,
                y: dy,
                scaleX: sx,
                scaleY: sy,
                transformOrigin: "top left",
              },
              {
                x: 0,
                y: 0,
                scaleX: 1,
                scaleY: 1,
                duration: MOTION_DURATION.base,
                ease: MOTION_EASE.expo,
                clearProps: "transform",
              }
            );
          }

          const blocks = gsap.utils.toArray<HTMLElement>("[data-case-reveal]");
          blocks.forEach((block) => {
            gsap.set(block, { transformPerspective: 1300 });
            gsap.fromTo(
              block,
              { y: MOTION_OFFSET.riseSm, rotateX: 10, z: -100, opacity: 0.25 },
              {
                y: 0,
                rotateX: 0,
                z: 0,
                opacity: 1,
                duration: MOTION_DURATION.base,
                ease: MOTION_EASE.expo,
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: block,
                  start: "top 86%",
                  once: true,
                },
              }
            );
          });
        }
      );
    },
    { scope: rootRef, dependencies: [project.slug] }
  );

  return (
    <div ref={rootRef}>
      {/* Hero */}
      <section
        data-shader-surface="ink"
        className="surface-ink-stage perspective-stage py-14 sm:py-20 border-b border-[var(--ink-border)]"
      >
        <div className="container-grid">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[var(--ink-border)] text-xs text-[var(--ink-muted)]">
            <TransitionLink
              href="/projects"
              transitionIndex="01"
              transitionLabel="Projects"
              data-cursor="link"
              className="inline-flex items-center gap-2 min-h-11 text-sm text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to projects index</span>
            </TransitionLink>
            <div className="flex items-center gap-4 font-mono-tabular">
              <span className="text-[var(--accent)]">{project.index}</span>
              <span className="font-sans text-sm text-[var(--ink-muted)]">
                {project.dateLabel}
              </span>
            </div>
          </div>

          <h1
            tabIndex={-1}
            className="font-display text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight max-w-[20ch] focus:outline-none"
          >
            {project.title}
          </h1>

          <p className="mt-5 text-lg sm:text-xl text-[var(--ink-muted)] max-w-[62ch] leading-relaxed">
            {project.summary}
          </p>

          <div ref={heroCoverRef} className="mt-10 sm:mt-12">
            <ProjectCover
              variant={
                project.cover.type === "procedural"
                  ? project.cover.variant
                  : "transsketchgan"
              }
              title={project.title}
              index={project.index}
              imageSrc={coverImage}
              priority
              className="aspect-[16/9]"
            />
          </div>

          {/* Meta grid */}
          <dl className="mt-10 pt-8 border-t border-[var(--ink-border)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <dt className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Role
              </dt>
              <dd className="mt-1.5 text-sm sm:text-base font-medium">
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Year
              </dt>
              <dd className="mt-1.5 font-mono-tabular text-sm sm:text-base">
                {project.dateLabel}
              </dd>
            </div>
            <div>
              <dt className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Stack
              </dt>
              <dd className="mt-1.5 text-sm sm:text-base">
                {project.stack.join(" · ")}
              </dd>
            </div>
            <div>
              <dt className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Links
              </dt>
              <dd className="mt-1.5 flex flex-wrap gap-3">
                {hasGithub && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                {hasDemo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline"
                  >
                    <span>Live demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                {!hasGithub && !hasDemo && (
                  <span className="text-sm text-[var(--ink-muted)]">
                    Repository link pending
                  </span>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Narrative sections */}
      <section
        data-shader-surface="paper"
        className="surface-paper-stage perspective-stage py-16 sm:py-24 border-b border-[var(--paper-border)]"
      >
        <div className="container-grid flex flex-col gap-12 sm:gap-16">
          {project.sections.map((sec, idx) => (
            <div
              key={sec.title}
              data-case-reveal
              className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 pt-8 border-t border-[var(--paper-border)] first:pt-0 first:border-t-0"
            >
              <div className="lg:col-span-4 flex items-baseline gap-3">
                <span className="font-mono-tabular text-xs text-[var(--surface-accent)]">
                  0{idx + 1}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                  {sec.title}
                </h2>
              </div>
              <div className="lg:col-span-8 flex flex-col gap-4">
                {sec.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-base sm:text-lg text-[var(--paper-fg)] leading-relaxed max-w-[65ch]"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          ))}

          {/* Stack breakdown */}
          <div
            data-case-reveal
            className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 pt-8 border-t border-[var(--paper-border)]"
          >
            <div className="lg:col-span-4 flex items-baseline gap-3">
              <span className="font-mono-tabular text-xs text-[var(--surface-accent)]">
                0{project.sections.length + 1}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                Stack
              </h2>
            </div>
            <div className="lg:col-span-8 flex flex-wrap gap-2.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full border border-[var(--paper-border)] text-sm font-medium text-[var(--paper-fg)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Screenshots or automatic asset slot */}
          <div
            data-case-reveal
            className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 pt-8 border-t border-[var(--paper-border)]"
          >
            <div className="lg:col-span-4 flex items-baseline gap-3">
              <span className="font-mono-tabular text-xs text-[var(--surface-accent)]">
                0{project.sections.length + 2}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                Visual Artifacts
              </h2>
            </div>
            <div className="lg:col-span-8">
              {galleryImages.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {galleryImages.map((src, idx) => (
                    <div
                      key={src}
                      className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[var(--paper-border)]"
                    >
                      <Image
                        src={src}
                        alt={`${project.shortTitle} artifact ${idx + 1}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 40vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-[var(--paper-border)] p-6 sm:p-8 text-sm text-[var(--paper-muted)]">
                  Capture artifacts in progress. Screenshots placed under{" "}
                  <code className="font-mono-tabular text-[var(--paper-fg)]">
                    public/projects/{project.slug}/
                  </code>{" "}
                  populate here automatically.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Next project */}
      <section
        data-shader-surface="ink"
        className="surface-ink-stage perspective-stage py-16 sm:py-24 relative overflow-hidden"
      >
        <div className="container-grid grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              NEXT ENTRY · {nextProject.index}
            </span>
            <TransitionLink
              href={`/projects/${nextProject.slug}`}
              transitionIndex={nextProject.index}
              transitionLabel={nextProject.shortTitle}
              data-cursor="view"
              onPointerEnter={() => {
                if (isFine && !reducedMotion) setNextHover(true);
              }}
              onPointerLeave={() => {
                if (isFine) setNextHover(false);
              }}
              className="mt-3 group inline-flex items-baseline gap-4"
            >
              <span className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight group-hover:text-[var(--accent)] transition-colors">
                {nextProject.shortTitle}
              </span>
              <ArrowUpRight
                className="w-7 h-7 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent)] transition-colors"
                aria-hidden="true"
              />
            </TransitionLink>
            <p className="mt-3 text-base text-[var(--ink-muted)] max-w-[52ch]">
              {nextProject.summary}
            </p>
          </div>

          <div
            className="lg:col-span-5 transition-opacity duration-300"
            style={{ opacity: nextHover ? 1 : 0.72 }}
          >
            <ProjectCover
              variant={
                nextProject.cover.type === "procedural"
                  ? nextProject.cover.variant
                  : "transsketchgan"
              }
              title={nextProject.title}
              index={nextProject.index}
              imageSrc={nextCoverImage}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
