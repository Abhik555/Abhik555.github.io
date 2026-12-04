"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PROFILE_CONTENT, type SkillGroup } from "@/content/profile";
import { SITE_CONFIG } from "@/content/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

interface AboutViewProps {
  hasPortrait: boolean;
}

export function AboutView({ hasPortrait }: AboutViewProps) {
  const [selectedGroup, setSelectedGroup] = useState<"all" | SkillGroup["id"]>(
    "all"
  );

  return (
    <>
      {/* Bio + Portrait */}
      <section
        data-shader-surface="ink"
        className="surface-ink-stage py-16 sm:py-24 border-b border-[var(--ink-border)]"
      >
        <div className="container-grid grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h1
              tabIndex={-1}
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight focus:outline-none"
            >
              {SITE_CONFIG.name}
            </h1>
            <p className="font-display text-xl sm:text-2xl text-[var(--ink-fg)] max-w-[44ch] leading-snug">
              {PROFILE_CONTENT.aboutIntro}
            </p>

            <div className="mt-2 flex flex-col gap-4">
              {PROFILE_CONTENT.aboutParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed max-w-[65ch]"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full max-w-md lg:ml-auto overflow-hidden rounded-2xl border border-[var(--ink-border)] bg-[var(--ink-elevated)]">
              {hasPortrait ? (
                <Image
                  src={PROFILE_CONTENT.portraitSrc}
                  alt={`Portrait of ${SITE_CONFIG.name}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  priority
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col justify-between p-8">
                  <div className="flex items-center justify-between font-mono-tabular text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                    <span>SUBJECT PLATE</span>
                    <span className="text-[var(--accent)]">
                      {SITE_CONFIG.handle}
                    </span>
                  </div>
                  <div className="my-auto flex flex-col items-center justify-center gap-3">
                    <div className="w-28 h-28 rounded-full border border-[var(--accent)] flex items-center justify-center">
                      <span className="font-display text-4xl font-bold tracking-tight text-[var(--ink-fg)]">
                        {SITE_CONFIG.monogram}
                      </span>
                    </div>
                    <span className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                      {PROFILE_CONTENT.education.institution}
                    </span>
                  </div>
                  <div className="flex items-center justify-between font-mono-tabular text-xs text-[var(--ink-muted)] border-t border-[var(--ink-border)] pt-4">
                    <span>CLASS OF 2027</span>
                    <span>9.8 CGPA</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Stack */}
      <section
        aria-labelledby="stack-heading"
        data-shader-surface="paper"
        className="surface-paper-stage py-16 sm:py-24 border-b border-[var(--paper-border)]"
      >
        <div className="container-grid">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <h2
                id="stack-heading"
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight"
              >
                Technical Stack
              </h2>
              <p className="mt-2 text-base text-[var(--paper-muted)]">
                Grouped across languages, frameworks, and engineering tools.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter skill groups"
              className="flex flex-wrap gap-3"
            >
              {(
                [
                  { id: "all", label: "All" },
                  { id: "languages", label: "Languages" },
                  { id: "frameworks", label: "Frameworks" },
                  { id: "tools", label: "Tools" },
                ] as const
              ).map(({ id, label }) => {
                const active = selectedGroup === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedGroup(id)}
                    data-cursor="link"
                    className={cn(
                      "min-h-11 px-3.5 rounded-[3px] border font-mono-tabular text-xs sm:text-sm font-medium transition-[colors,transform,opacity] duration-150 active:scale-[0.98] active:opacity-85 cursor-pointer inline-flex items-center gap-1.5",
                      active
                        ? "bg-[var(--ink)] text-[var(--ink-fg)] border-[var(--ink)]"
                        : "border-[var(--paper-border)] text-[var(--paper-muted)] hover:border-[var(--surface-accent)] hover:text-[var(--paper-fg)]"
                    )}
                  >
                    <span aria-hidden="true">{active ? ">" : "·"}</span>
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROFILE_CONTENT.skillGroups.map((group) => {
              const highlighted =
                selectedGroup === "all" || selectedGroup === group.id;

              return (
                <div
                  key={group.id}
                  className={cn(
                    "rounded-2xl border p-6 sm:p-8 transition-opacity duration-200",
                    highlighted
                      ? "opacity-100 border-[var(--paper-border)] bg-[var(--paper)]"
                      : "opacity-65 border-dashed border-[var(--paper-border)]"
                  )}
                >
                  <h3 className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--surface-accent)] mb-5">
                    {group.label}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-3.5 py-1.5 rounded-full border border-[var(--paper-border)] bg-[var(--paper-elevated)] text-sm font-medium text-[var(--paper-fg)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Looking For */}
      <section
        aria-labelledby="looking-for-heading"
        data-shader-surface="ink"
        className="surface-ink-stage py-16 sm:py-24"
      >
        <div className="container-grid grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h2
              id="looking-for-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-[22ch]"
            >
              {SITE_CONFIG.availabilityLine}
            </h2>
            <p className="mt-4 text-base text-[var(--ink-muted)] max-w-[58ch]">
              {PROFILE_CONTENT.education.degree} ·{" "}
              {PROFILE_CONTENT.education.institution} (
              {PROFILE_CONTENT.education.period})
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <MagneticButton
              href="/contact"
              variant="primary"
              transitionIndex="05"
              transitionLabel="Contact"
            >
              <span>Say hello</span>
            </MagneticButton>
            <MagneticButton
              href={SITE_CONFIG.resumeHref}
              download
              variant="secondary"
            >
              <span>Download résumé</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}
