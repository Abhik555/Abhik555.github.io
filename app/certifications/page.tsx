import type { Metadata } from "next";
import { CERTIFICATIONS } from "@/content/certifications";
import { CertificationsSection } from "@/components/sections/CertificationsSection";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Verified credentials earned by Abhik Ghosh across AWS cloud architecture, generative AI, machine learning, operating systems, C++, Go, and Flutter.",
  alternates: { canonical: "/certifications" },
};

export default function CertificationsPage() {
  return (
    <>
      <section
        data-shader-surface="ink"
        className="surface-ink-stage py-16 sm:py-24 border-b border-[var(--ink-border)]"
      >
        <div className="container-grid flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <h1
              tabIndex={-1}
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight focus:outline-none"
            >
              Certifications
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[var(--ink-muted)] max-w-[60ch] leading-relaxed">
              Verified credentials across cloud infrastructure, generative AI
              engineering, machine learning, operating systems, algorithms, and
              full-stack tooling.
            </p>
          </div>

          <span className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            {String(CERTIFICATIONS.length).padStart(2, "0")} CREDENTIALS · 2024–2026
          </span>
        </div>
      </section>

      <CertificationsSection showHeading={false} showDivider={false} />
    </>
  );
}
