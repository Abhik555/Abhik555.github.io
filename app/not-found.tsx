import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/motion/TransitionProvider";

export default function NotFound() {
  return (
    <section className="surface-ink py-24 sm:py-32">
      <div className="container-grid flex flex-col gap-6">
        <span className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
          404 · ENTRY NOT FOUND
        </span>
        <h1
          tabIndex={-1}
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight max-w-[16ch] focus:outline-none"
        >
          Route missing from index
        </h1>
        <p className="text-base sm:text-lg text-[var(--ink-muted)] max-w-[52ch] leading-relaxed">
          The page you requested does not match any indexed route. Return to the
          main index or browse the four project case studies.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <TransitionLink
            href="/"
            transitionIndex="00"
            transitionLabel="Index"
            data-cursor="link"
            className="inline-flex items-center gap-2 min-h-11 px-5 rounded-full bg-[var(--accent)] text-[var(--ink)] text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to index</span>
          </TransitionLink>

          <TransitionLink
            href="/projects"
            transitionIndex="01"
            transitionLabel="Projects"
            data-cursor="link"
            className="inline-flex items-center gap-2 min-h-11 px-5 rounded-full border border-[var(--ink-border)] text-sm font-medium hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <span>Browse projects</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
