"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { MOTION_EASE, MOTION_STAGGER } from "@/lib/motion";
import {
  CERTIFICATION_CATEGORIES,
  CERTIFICATIONS,
  type CertificationCategory,
} from "@/content/certifications";
import { cn } from "@/lib/utils";

interface CertificationsSectionProps {
  showDivider?: boolean;
  showHeading?: boolean;
}

export function CertificationsSection({
  showDivider = true,
  showHeading = true,
}: CertificationsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | CertificationCategory
  >("all");

  const visibleCerts =
    selectedCategory === "all"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === selectedCategory);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rows = gsap.utils.toArray<HTMLElement>("[data-cert-row]");
        if (rows.length === 0) return;

        gsap.fromTo(
          rows,
          { y: 20, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: MOTION_STAGGER.tight,
            ease: MOTION_EASE.expo,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
              once: true,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="certifications"
      aria-labelledby={showHeading ? "certifications-heading" : undefined}
      aria-label={showHeading ? undefined : "Verified certifications"}
      data-shader-surface="paper"
      className={cn(
        "surface-paper-stage perspective-stage py-20 sm:py-24",
        showDivider && "border-b border-[var(--paper-border)]"
      )}
    >
      <div className="container-grid">
        <div
          className={cn(
            "flex flex-col gap-6 pb-8 sm:pb-10",
            showHeading
              ? "lg:flex-row lg:items-end justify-between"
              : "sm:flex-row sm:items-center justify-between"
          )}
        >
          {showHeading ? (
            <div>
              <h2
                id="certifications-heading"
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight"
              >
                Certifications
              </h2>
              <p className="mt-2.5 text-base text-[var(--paper-muted)] max-w-[56ch] leading-relaxed">
                Verified credentials across cloud infrastructure, generative AI,
                machine learning, systems, and software engineering.
              </p>
            </div>
          ) : null}

          <div
            className={cn(
              "flex flex-col gap-3",
              showHeading ? "sm:items-end" : "w-full sm:flex-row sm:items-center sm:justify-between"
            )}
          >
            <span className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--paper-muted)]">
              NEWEST FIRST · {String(visibleCerts.length).padStart(2, "0")}/
              {String(CERTIFICATIONS.length).padStart(2, "0")} VERIFIED
            </span>

            <div
              role="group"
              aria-label="Filter certifications by domain"
              className="flex flex-wrap gap-2"
            >
              {CERTIFICATION_CATEGORIES.map(({ id, label }) => {
                const active = selectedCategory === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(id)}
                    data-cursor="link"
                    className={cn(
                      "min-h-11 px-3.5 rounded-[3px] border font-mono-tabular text-xs sm:text-sm font-medium transition-[colors,transform,opacity] duration-150 active:scale-[0.98] cursor-pointer inline-flex items-center gap-1.5",
                      active
                        ? "bg-[var(--ink)] text-[var(--ink-fg)] border-[var(--ink)]"
                        : "border-[var(--paper-border)] bg-[var(--paper)]/75 text-[var(--paper-muted)] hover:border-[var(--surface-accent)] hover:text-[var(--paper-fg)]"
                    )}
                  >
                    <span aria-hidden="true">{active ? ">" : "·"}</span>
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <ol className="rounded-2xl border border-[var(--paper-border)] bg-[var(--paper)]/85 divide-y divide-[var(--paper-border)] px-5 sm:px-8">
          {visibleCerts.map((cert) => (
            <li
              key={cert.id}
              data-cert-row
              className="py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center"
            >
              <div className="md:col-span-2 flex items-center md:flex-col md:items-start gap-3 md:gap-1 font-mono-tabular text-xs">
                <span className="text-[var(--surface-accent)] font-semibold">
                  {cert.index}
                </span>
                <span className="text-[var(--paper-muted)]">{cert.date}</span>
              </div>

              <div className="md:col-span-6 flex flex-col gap-1">
                <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight leading-snug text-[var(--paper-fg)]">
                  {cert.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[var(--paper-muted)]">
                  <span className="font-medium text-[var(--paper-fg)]/80">
                    {cert.issuer}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular text-xs uppercase tracking-[0.1em]">
                    {cert.categoryLabel}
                  </span>
                </div>
              </div>

              <div className="md:col-span-4 flex md:justify-end">
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify ${cert.title} credential`}
                    data-cursor="link"
                    className="group inline-flex items-center gap-1.5 min-h-11 px-3.5 rounded-[3px] border border-[var(--paper-border)] bg-[var(--paper-elevated)]/70 font-mono-tabular text-xs font-medium text-[var(--paper-fg)] hover:border-[var(--surface-accent)] hover:text-[var(--surface-accent)] active:scale-[0.98] transition-[colors,transform]"
                  >
                    <span aria-hidden="true" className="text-[var(--surface-accent)]">
                      [
                    </span>
                    <span>Verify credential</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                    <span aria-hidden="true" className="text-[var(--surface-accent)]">
                      ]
                    </span>
                  </a>
                ) : (
                  <span className="inline-flex items-center min-h-11 px-3 font-mono-tabular text-xs text-[var(--paper-muted)]">
                    Credential on record
                  </span>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
