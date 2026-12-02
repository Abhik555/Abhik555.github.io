"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import { MenuOverlay } from "@/components/layout/MenuOverlay";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[var(--ink-border)] bg-[var(--ink)]/92 backdrop-blur-md text-[var(--ink-fg)]">
        <div className="container-grid flex items-center justify-between h-16 sm:h-[4.5rem]">
          <TransitionLink
            href="/"
            transitionIndex="00"
            transitionLabel="Index"
            className="inline-flex items-center gap-3 min-h-11 pr-2 group"
            data-cursor="link"
          >
            <span className="font-mono-tabular text-xs tracking-[0.16em] uppercase px-2 py-1 border border-[var(--ink-border)] text-[var(--accent)] group-hover:border-[var(--accent)] transition-colors">
              {SITE_CONFIG.monogram}
            </span>
            <span className="font-display font-semibold tracking-tight text-base sm:text-lg">
              {SITE_CONFIG.name}
            </span>
          </TransitionLink>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
            {SITE_CONFIG.nav.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <TransitionLink
                  key={item.href}
                  href={item.href}
                  transitionIndex={item.index}
                  transitionLabel={item.label}
                  aria-current={active ? "page" : undefined}
                  data-cursor="link"
                  className={cn(
                    "inline-flex items-baseline gap-2 min-h-11 py-2 text-sm transition-colors",
                    active
                      ? "text-[var(--accent)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink-fg)]"
                  )}
                >
                  <span className="font-mono-tabular text-xs text-[var(--accent)]">
                    {item.index}
                  </span>
                  <span className="font-medium tracking-tight">{item.label}</span>
                </TransitionLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={SITE_CONFIG.resumeHref}
              download
              data-cursor="link"
              className="hidden sm:inline-flex items-center gap-1.5 min-h-11 px-4 rounded-full border border-[var(--ink-border)] text-sm font-medium text-[var(--ink-fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <span>Résumé</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              aria-label="Open navigation menu"
              data-cursor="link"
              className="lg:hidden inline-flex items-center gap-2 min-h-11 min-w-11 px-3.5 rounded-full border border-[var(--ink-border)] text-sm font-medium hover:border-[var(--accent)] transition-colors"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
              <span className="font-mono-tabular text-xs uppercase tracking-[0.14em]">
                Index
              </span>
            </button>
          </div>
        </div>
      </header>

      <MenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        returnFocusRef={triggerRef}
      />
    </>
  );
}
