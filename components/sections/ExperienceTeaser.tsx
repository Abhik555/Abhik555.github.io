import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE_ENTRIES } from "@/content/experience";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import { isTodoValue } from "@/lib/utils";

export function ExperienceTeaser() {
  const workEntries = EXPERIENCE_ENTRIES.filter((entry) => entry.kind === "work");

  return (
    <section
      aria-labelledby="experience-teaser-heading"
      className="surface-paper py-20 sm:py-24 border-b border-[var(--paper-border)]"
    >
      <div className="container-grid grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4 flex flex-col gap-4">
          <h2
            id="experience-teaser-heading"
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight"
          >
            Experience
          </h2>
          <p className="text-base text-[var(--paper-muted)] leading-relaxed max-w-[38ch]">
            Production engineering and applied AI internships alongside final-year
            undergraduate study.
          </p>
          <TransitionLink
            href="/experience"
            transitionIndex="02"
            transitionLabel="Experience"
            data-cursor="link"
            className="mt-2 inline-flex items-center gap-2 min-h-11 px-5 rounded-full border border-[var(--paper-border)] text-sm font-medium hover:border-[var(--surface-accent)] hover:text-[var(--surface-accent)] transition-colors w-fit"
          >
            <span>Full timeline & credentials</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </TransitionLink>
        </div>

        <div className="lg:col-span-8 divide-y divide-[var(--paper-border)] border-y border-[var(--paper-border)]">
          {workEntries.map((entry) => {
            const hasTitle = !isTodoValue(entry.title);
            const hasStart = !isTodoValue(entry.start);
            const hasLocation = !isTodoValue(entry.location);
            const period = hasStart
              ? `${entry.start} – ${entry.end}`
              : entry.end === "Present"
                ? "Current"
                : "";

            return (
              <div
                key={entry.id}
                className="py-6 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-2 font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--surface-accent)]">
                  {entry.index} · {entry.end === "Present" ? "Current" : "Prior"}
                </span>

                <div className="sm:col-span-6 flex flex-col gap-1">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight">
                    {entry.org}
                  </h3>
                  {hasTitle ? (
                    <p className="text-base text-[var(--paper-fg)]">{entry.title}</p>
                  ) : (
                    entry.summary && (
                      <p className="text-sm text-[var(--paper-muted)]">
                        {entry.summary}
                      </p>
                    )
                  )}
                </div>

                <div className="sm:col-span-4 sm:text-right font-mono-tabular text-xs text-[var(--paper-muted)]">
                  {period && <div>{period}</div>}
                  {hasLocation && <div className="mt-0.5">{entry.location}</div>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
