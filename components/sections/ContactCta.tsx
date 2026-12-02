import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import { isRealUrl } from "@/lib/utils";

export function ContactCta() {
  const activeSocials = SITE_CONFIG.socials.filter((s) => isRealUrl(s.href));

  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="surface-paper py-20 sm:py-28"
    >
      <div className="container-grid flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2
            id="contact-cta-heading"
            className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--surface-accent)]"
          >
            04 · CONTACT
          </h2>
          <p className="text-sm text-[var(--paper-muted)]">
            {SITE_CONFIG.availabilityLine}
          </p>
        </div>

        <a
          href={`mailto:${SITE_CONFIG.email}`}
          data-cursor="link"
          className="font-display text-[clamp(1.75rem,5.4vw,4.5rem)] font-bold tracking-tight leading-[1.05] text-[var(--paper-fg)] hover:text-[var(--surface-accent)] transition-colors break-all"
        >
          {SITE_CONFIG.email}
        </a>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <CopyEmailButton email={SITE_CONFIG.email} />

          <TransitionLink
            href="/contact"
            transitionIndex="04"
            transitionLabel="Contact"
            data-cursor="link"
            className="inline-flex items-center gap-2 min-h-11 px-5 rounded-full bg-[var(--ink)] text-[var(--ink-fg)] text-sm font-medium hover:bg-[var(--surface-accent)] hover:text-[var(--ink)] transition-colors"
          >
            <span>Open contact page</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </TransitionLink>

          {activeSocials.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              className="inline-flex items-center gap-1.5 min-h-11 px-4 rounded-full border border-[var(--paper-border)] text-sm font-medium hover:border-[var(--surface-accent)] hover:text-[var(--surface-accent)] transition-colors"
            >
              <span>{social.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
