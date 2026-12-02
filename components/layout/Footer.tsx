import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import { isRealUrl } from "@/lib/utils";

export function Footer() {
  const activeSocials = SITE_CONFIG.socials.filter((s) => isRealUrl(s.href));

  return (
    <footer
      data-shader-surface="ink"
      className="surface-ink-stage relative z-10 border-t border-[var(--ink-border)] pt-14 sm:pt-16 pb-[max(3.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="container-grid grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-5 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="font-mono-tabular text-xs tracking-[0.16em] uppercase px-2 py-0.5 border border-[var(--ink-border)] text-[var(--accent)]">
              {SITE_CONFIG.monogram}
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              {SITE_CONFIG.name}
            </span>
          </div>
          <p className="text-sm text-[var(--ink-muted)] max-w-sm leading-relaxed">
            {SITE_CONFIG.availabilityLine}
          </p>
        </div>

        <div className="md:col-span-4 flex flex-col gap-2">
          <span className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1">
            Index
          </span>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1">
            <TransitionLink
              href="/"
              transitionIndex="00"
              transitionLabel="Index"
              data-cursor="link"
              className="min-h-11 inline-flex items-center text-sm hover:text-[var(--accent)] transition-colors"
            >
              00 · Home
            </TransitionLink>
            {SITE_CONFIG.nav.map((item) => (
              <TransitionLink
                key={item.href}
                href={item.href}
                transitionIndex={item.index}
                transitionLabel={item.label}
                data-cursor="link"
                className="min-h-11 inline-flex items-center text-sm hover:text-[var(--accent)] transition-colors"
              >
                {item.index} · {item.label}
              </TransitionLink>
            ))}
          </div>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2">
          <span className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1">
            Channels
          </span>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            data-cursor="link"
            className="min-h-11 inline-flex items-center gap-1.5 text-sm hover:text-[var(--accent)] transition-colors break-all"
          >
            <span>{SITE_CONFIG.email}</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
          <a
            href={SITE_CONFIG.resumeHref}
            download
            data-cursor="link"
            className="min-h-11 inline-flex items-center gap-1.5 text-sm hover:text-[var(--accent)] transition-colors"
          >
            <span>Download résumé (PDF)</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
          {activeSocials.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              className="min-h-11 inline-flex items-center gap-1.5 text-sm hover:text-[var(--accent)] transition-colors"
            >
              <span>{social.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <div className="container-grid mt-12 pt-6 border-t border-[var(--ink-border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-mono-tabular text-[var(--ink-muted)]">
        <span>
          © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name} ({SITE_CONFIG.handle})
        </span>
        <span>BUILT WITH NEXT.JS · GSAP · LENIS</span>
      </div>
    </footer>
  );
}
