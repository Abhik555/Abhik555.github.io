"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Command, Menu, Search } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { SITE_CONFIG } from "@/content/site";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import { MenuOverlay } from "@/components/layout/MenuOverlay";
import { useUtility } from "@/components/dev/UtilityCommandLayer";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const pillRef = useRef<HTMLSpanElement | null>(null);
  const scrollGaugeRef = useRef<HTMLDivElement | null>(null);
  const { openPalette } = useUtility();

  const movePillTo = useCallback(
    (target: HTMLElement | null, immediate = false) => {
      const pill = pillRef.current;
      const nav = navRef.current;
      if (!pill || !nav) return;

      if (!target) {
        gsap.to(pill, {
          opacity: 0,
          duration: reducedMotion || immediate ? 0 : 0.18,
        });
        return;
      }

      const navRect = nav.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const x = targetRect.left - navRect.left;
      const width = targetRect.width;

      gsap.killTweensOf(pill);
      if (reducedMotion || immediate) {
        gsap.set(pill, { x, width, opacity: 1 });
      } else {
        gsap.to(pill, {
          x,
          width,
          opacity: 1,
          duration: 0.28,
          ease: "power3.out",
        });
      }
    },
    [reducedMotion]
  );

  // Sync active nav pill and continuous ScrollTrigger progress gauge
  useEffect(() => {
    const syncActive = () => {
      const activeEl = navRef.current?.querySelector<HTMLElement>(
        '[aria-current="page"]'
      );
      movePillTo(activeEl ?? null, true);
    };

    syncActive();
    window.addEventListener("resize", syncActive);

    const gauge = scrollGaugeRef.current;
    const st = gauge
      ? ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            gsap.set(gauge, { scaleX: self.progress });
          },
        })
      : null;

    return () => {
      window.removeEventListener("resize", syncActive);
      st?.kill();
    };
  }, [pathname, movePillTo]);

  return (
    <>
      <header className="header-glass sticky top-0 z-50 border-b border-[var(--ink-border)] bg-[var(--ink)]/92 backdrop-blur-md text-[var(--ink-fg)] relative">
        <div className="container-grid flex items-center justify-between h-16 sm:h-[4.5rem] gap-3">
          <TransitionLink
            href="/"
            transitionIndex="00"
            transitionLabel="Index"
            className="inline-flex items-center gap-2.5 min-h-11 pr-1 group shrink-0"
            data-cursor="link"
          >
            <span className="font-mono-tabular text-xs tracking-[0.16em] uppercase px-2 py-1 rounded border border-[var(--ink-border)] text-[var(--accent)] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]/10 transition-colors">
              {SITE_CONFIG.monogram}
            </span>
            <span className="font-display font-semibold tracking-tight text-base sm:text-lg whitespace-nowrap">
              {SITE_CONFIG.name}
            </span>
          </TransitionLink>

          <nav
            ref={navRef}
            aria-label="Primary"
            onMouseLeave={() => {
              const activeEl = navRef.current?.querySelector<HTMLElement>(
                '[aria-current="page"]'
              );
              movePillTo(activeEl ?? null);
            }}
            className="hidden lg:flex items-center relative p-1 rounded-[3px] border border-[var(--ink-border)] bg-[var(--ink-elevated)]/70"
          >
            <span
              ref={pillRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-[2px] bg-[var(--ink)] border border-[var(--accent)]/60 opacity-0"
            />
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
                  onMouseEnter={(e) => {
                    movePillTo(e.currentTarget);
                    if (!reducedMotion) {
                      const idxEl = e.currentTarget.querySelector("[data-nav-idx]");
                      if (idxEl) {
                        gsap.fromTo(
                          idxEl,
                          { opacity: 0.6 },
                          {
                            opacity: 1,
                            duration: 0.25,
                            scrambleText: {
                              text: item.index,
                              chars: "0123456789#",
                              speed: 1,
                            },
                          }
                        );
                      }
                    }
                  }}
                  onFocus={(e) => movePillTo(e.currentTarget)}
                  className={cn(
                    "relative z-10 inline-flex items-baseline gap-2 min-h-9 px-3.5 py-1.5 rounded-[2px] text-sm transition-colors",
                    active
                      ? "text-[var(--ink-fg)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink-fg)]"
                  )}
                >
                  <span
                    data-nav-idx
                    className="font-mono-tabular text-xs text-[var(--accent)]"
                  >
                    {item.index}
                  </span>
                  <span className="font-medium tracking-tight">{item.label}</span>
                </TransitionLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openPalette}
              aria-label="Open quick jump palette (Ctrl or Cmd + K)"
              data-cursor="link"
              className="group inline-flex items-center justify-center gap-1.5 min-h-11 min-w-11 px-3 sm:px-3.5 rounded-[3px] border border-[var(--ink-border)] bg-[var(--ink-elevated)]/60 font-mono-tabular text-xs text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--ink-fg)] active:scale-[0.98] transition-[colors,transform] duration-150 cursor-pointer"
            >
              <span aria-hidden="true" className="text-[var(--accent)]">[</span>
              <Search className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline-flex items-center gap-1 leading-none">
                <Command className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>K</span>
              </span>
              <span aria-hidden="true" className="text-[var(--accent)]">]</span>
            </button>

            <a
              href={SITE_CONFIG.resumeHref}
              download
              data-cursor="link"
              className="group hidden sm:inline-flex items-center gap-1.5 min-h-11 px-3.5 rounded-[3px] border border-[var(--ink-border)] bg-[var(--ink-elevated)]/60 font-mono-tabular text-xs font-medium text-[var(--ink-fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.98] transition-[colors,transform] duration-150"
            >
              <span aria-hidden="true" className="text-[var(--accent)]">[</span>
              <span>Résumé</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span aria-hidden="true" className="text-[var(--accent)]">]</span>
            </a>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              aria-label="Index navigation menu"
              data-cursor="link"
              className="lg:hidden inline-flex items-center gap-2 min-h-11 min-w-11 px-3 rounded-[3px] border border-[var(--ink-border)] bg-[var(--ink-elevated)]/60 font-mono-tabular text-xs font-medium hover:border-[var(--accent)] active:scale-[0.98] transition-[colors,transform] duration-150 cursor-pointer"
            >
              <span aria-hidden="true" className="text-[var(--accent)]">[</span>
              <Menu className="w-4 h-4" aria-hidden="true" />
              <span className="uppercase tracking-[0.12em]">
                Index
              </span>
              <span aria-hidden="true" className="text-[var(--accent)]">]</span>
            </button>
          </div>
        </div>

        {/* Continuous ScrollTrigger hairline progress gauge */}
        <div
          ref={scrollGaugeRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[var(--accent)]/85"
          style={{ transform: "scaleX(0)" }}
        />
      </header>

      <MenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        returnFocusRef={triggerRef}
      />
    </>
  );
}
