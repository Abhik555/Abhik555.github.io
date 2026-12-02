"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { MOTION_EASE, MOTION_STAGGER } from "@/lib/motion";
import { SITE_CONFIG } from "@/content/site";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import { isRealUrl } from "@/lib/utils";

export function ContactCta() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const activeSocials = SITE_CONFIG.socials.filter((s) => isRealUrl(s.href));

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-contact-3d]");
        if (items.length === 0) return;

        gsap.set(items, { transformPerspective: 1300 });
        gsap.fromTo(
          items,
          { rotateX: 16, z: -110, y: 40 },
          {
            rotateX: 0,
            z: 0,
            y: 0,
            duration: 0.85,
            stagger: MOTION_STAGGER.base,
            ease: MOTION_EASE.expo,
            clearProps: "transform",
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
      data-shader-surface="paper"
      aria-labelledby="contact-cta-heading"
      className="surface-paper-stage perspective-stage py-20 sm:py-28"
    >
      <div className="container-grid flex flex-col gap-8">
        <div
          data-contact-3d
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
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
          data-contact-3d
          href={`mailto:${SITE_CONFIG.email}`}
          data-cursor="link"
          className="font-display text-[clamp(1.75rem,5.4vw,4.5rem)] font-bold tracking-tight leading-[1.05] text-[var(--paper-fg)] hover:text-[var(--surface-accent)] transition-colors break-all"
        >
          {SITE_CONFIG.email}
        </a>

        <div data-contact-3d className="flex flex-wrap items-center gap-3 pt-2">
          <CopyEmailButton email={SITE_CONFIG.email} />

          <TransitionLink
            href="/contact"
            transitionIndex="04"
            transitionLabel="Contact"
            data-cursor="link"
            className="group inline-flex items-center gap-2 min-h-11 px-4 rounded-[3px] bg-[var(--ink)] text-[var(--ink-fg)] font-mono-tabular text-xs sm:text-sm font-medium hover:bg-[var(--surface-accent)] hover:text-[var(--ink)] transition-colors"
          >
            <span aria-hidden="true" className="opacity-70">[</span>
            <span>Open contact page</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            <span aria-hidden="true" className="opacity-70">]</span>
          </TransitionLink>

          {activeSocials.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              className="group inline-flex items-center gap-1.5 min-h-11 px-3.5 rounded-[3px] border border-[var(--paper-border)] bg-[var(--paper)]/80 font-mono-tabular text-xs sm:text-sm font-medium hover:border-[var(--surface-accent)] hover:text-[var(--surface-accent)] transition-colors"
            >
              <span aria-hidden="true" className="text-[var(--surface-accent)]">[</span>
              <span>{social.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span aria-hidden="true" className="text-[var(--surface-accent)]">]</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
