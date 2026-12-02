"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { MOTION_EASE } from "@/lib/motion";
import { EXPERIENCE_ENTRIES } from "@/content/experience";
import { CERTIFICATIONS } from "@/content/certifications";
import { PROFILE_CONTENT } from "@/content/profile";
import { SITE_CONFIG } from "@/content/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn, isTodoValue } from "@/lib/utils";

export function ExperienceView() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const line = progressRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (line) {
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              transformOrigin: "top center",
              ease: MOTION_EASE.scrub,
              scrollTrigger: {
                trigger: "[data-timeline-list]",
                start: "top 72%",
                end: "bottom 65%",
                scrub: true,
              },
            }
          );
        }

        const statEls = gsap.utils.toArray<HTMLElement>("[data-stat-value]");
        statEls.forEach((el) => {
          const target = Number(el.dataset.target ?? "0");
          const decimals = Number(el.dataset.decimals ?? "0");
          const suffix = el.dataset.suffix ?? "";
          const counter = { val: 0 };

          gsap.to(counter, {
            val: target,
            duration: 1.0,
            ease: MOTION_EASE.expo,
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${counter.val.toFixed(decimals)}${suffix}`;
            },
          });
        });
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef}>
      {/* Hero */}
      <section className="surface-ink py-16 sm:py-24 border-b border-[var(--ink-border)]">
        <div className="container-grid flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--accent)] mb-4">
              02 · EXPERIENCE & CREDENTIALS
            </div>
            <h1
              tabIndex={-1}
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight focus:outline-none"
            >
              Experience
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[var(--ink-muted)] max-w-[58ch] leading-relaxed">
              Industry engineering, applied AI internship work, undergraduate
              academic standing, and verified certifications.
            </p>
          </div>

          <MagneticButton href={SITE_CONFIG.resumeHref} download variant="primary">
            <span>Download résumé (PDF)</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </MagneticButton>
        </div>
      </section>

      {/* Vertical Timeline */}
      <section
        aria-labelledby="timeline-heading"
        className="surface-paper py-16 sm:py-24 border-b border-[var(--paper-border)]"
      >
        <div className="container-grid">
          <h2
            id="timeline-heading"
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight mb-12"
          >
            Timeline
          </h2>

          <div data-timeline-list className="relative pl-8 sm:pl-12">
            {/* Base track + scroll-scrubbed progress spine */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2.5 sm:left-4 w-px bg-[var(--paper-border)]"
            />
            <div
              ref={progressRef}
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2.5 sm:left-4 w-px bg-[var(--surface-accent)] origin-top"
            />

            <div className="flex flex-col gap-10 sm:gap-12">
              {EXPERIENCE_ENTRIES.map((entry) => {
                const hasTitle = !isTodoValue(entry.title);
                const hasType = !isTodoValue(entry.type);
                const hasStart = !isTodoValue(entry.start);
                const hasLocation = !isTodoValue(entry.location);
                const period = hasStart
                  ? `${entry.start} – ${entry.end}`
                  : entry.end === "Present"
                    ? "Current"
                    : "";

                return (
                  <article
                    key={entry.id}
                    className={cn(
                      "relative rounded-2xl border p-6 sm:p-8",
                      entry.emphasized
                        ? "border-[var(--surface-accent)] bg-[var(--paper-elevated)]"
                        : "border-[var(--paper-border)] bg-[var(--paper)]"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -left-[1.72rem] sm:-left-[2.38rem] top-8 w-3 h-3 rounded-full border-2 border-[var(--paper)]",
                        entry.emphasized
                          ? "bg-[var(--surface-accent)]"
                          : "bg-[var(--paper-fg)]"
                      )}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3 font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--paper-muted)] mb-3">
                      <span className="text-[var(--surface-accent)]">
                        {entry.index} · {entry.kind === "education" ? "Education" : entry.end === "Present" ? "Current Role" : "Experience"}
                      </span>
                      <div className="flex flex-wrap items-center gap-3">
                        {period && <span>{period}</span>}
                        {hasLocation && <span>· {entry.location}</span>}
                      </div>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                      {entry.org}
                    </h3>

                    {(hasTitle || hasType) && (
                      <p className="mt-1.5 text-base font-medium text-[var(--paper-fg)]">
                        {[hasTitle ? entry.title : null, hasType ? entry.type : null]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}

                    {entry.summary && (
                      <p className="mt-3 text-sm sm:text-base text-[var(--paper-muted)] max-w-[65ch] leading-relaxed">
                        {entry.summary}
                      </p>
                    )}

                    {entry.bullets.length > 0 && (
                      <ul className="mt-4 space-y-2 text-sm sm:text-base text-[var(--paper-fg)] max-w-[65ch] list-disc pl-5">
                        {entry.bullets.map((bullet, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}

                    {entry.stack.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {entry.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full border border-[var(--paper-border)] font-mono-tabular text-xs text-[var(--paper-fg)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section
        aria-labelledby="achievements-heading"
        className="surface-ink py-16 sm:py-24 border-b border-[var(--ink-border)]"
      >
        <div className="container-grid">
          <h2
            id="achievements-heading"
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight mb-10"
          >
            Achievements
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROFILE_CONTENT.achievements.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl border border-[var(--ink-border)] bg-[var(--ink-elevated)] p-7 sm:p-8 flex flex-col justify-between gap-4"
              >
                <div
                  data-stat-value
                  data-target={stat.value}
                  data-decimals={stat.decimals}
                  data-suffix={stat.suffix}
                  className="font-display font-bold tracking-tight text-5xl sm:text-6xl text-[var(--accent)] font-mono-tabular"
                >
                  {stat.display}
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight">
                    {stat.label}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--ink-muted)]">
                    {stat.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section
        aria-labelledby="certifications-heading"
        className="surface-paper py-16 sm:py-24"
      >
        <div className="container-grid">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2
              id="certifications-heading"
              className="font-display text-2xl sm:text-4xl font-bold tracking-tight"
            >
              Certifications
            </h2>
            <span className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--paper-muted)]">
              NEWEST FIRST · {String(CERTIFICATIONS.length).padStart(2, "0")} VERIFIED
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.id}
                className="group rounded-2xl border border-[var(--paper-border)] bg-[var(--paper)] transition-colors duration-200 hover:border-[var(--surface-accent)]"
              >
                <div className="p-6 flex flex-col justify-between gap-5 h-full transition-transform duration-200 group-hover:-translate-y-0.5">
                  <div className="flex items-center justify-between font-mono-tabular text-xs text-[var(--paper-muted)]">
                    <span className="text-[var(--surface-accent)]">{cert.index}</span>
                    <span>{cert.date}</span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight leading-snug">
                    {cert.title}
                  </h3>

                  <div className="pt-3 border-t border-[var(--paper-border)] text-sm font-medium text-[var(--paper-muted)] group-hover:text-[var(--paper-fg)] transition-colors">
                    {cert.issuer}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
