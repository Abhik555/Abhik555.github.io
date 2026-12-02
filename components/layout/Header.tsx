"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Command, Menu, Terminal } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { SITE_CONFIG } from "@/content/site";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import { MenuOverlay } from "@/components/layout/MenuOverlay";
import { useUtility } from "@/components/dev/UtilityCommandLayer";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

function formatCwd(pathname: string): string {
  if (!pathname || pathname === "/") return "~/";
  return `~${pathname}`;
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const pillRef = useRef<HTMLSpanElement | null>(null);
  const cwdRef = useRef<HTMLSpanElement | null>(null);
  const { openPalette } = useUtility();

  const movePillTo = useCallback(
    (target: HTMLElement | null, immediate = false) => {
      const pill = pillRef.current;
      const nav = navRef.current;
      if (!pill || !nav) return;

      if (!target) {
        gsap.to(pill, { opacity: 0, duration: reducedMotion || immediate ? 0 : 0.18 });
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

  // Sync pill indicator & CLI cwd path on route change
  useEffect(() => {
    const syncActive = () => {
      const activeEl = navRef.current?.querySelector<HTMLElement>(
        '[aria-current="page"]'
      );
      movePillTo(activeEl ?? null, true);
    };

    syncActive();
    window.addEventListener("resize", syncActive);

    if (cwdRef.current && !reducedMotion) {
      gsap.to(cwdRef.current, {
        duration: 0.34,
        scrambleText: {
          text: formatCwd(pathname),
          chars: "01_/~",
          speed: 0.9,
        },
      });
    }

    return () => {
      window.removeEventListener("resize", syncActive);
    };
  }, [pathname, movePillTo, reducedMotion]);

  return (
    <>
      <header className="header-glass sticky top-0 z-50 border-b border-[var(--ink-border)] bg-[var(--ink)]/92 backdrop-blur-md text-[var(--ink-fg)]">
        <div className="container-grid flex items-center justify-between h-16 sm:h-[4.5rem] gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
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

            <span
              ref={cwdRef}
              aria-hidden="true"
              className="hidden sm:inline-flex items-center px-2 py-0.5 rounded bg-[var(--ink-elevated)] border border-[var(--ink-border)] font-mono-tabular text-xs text-[var(--ink-muted)] truncate max-w-[14rem]"
            >
              {formatCwd(pathname)}
            </span>
          </div>

          <nav
            ref={navRef}
            aria-label="Primary"
            onMouseLeave={() => {
              const activeEl = navRef.current?.querySelector<HTMLElement>(
                '[aria-current="page"]'
              );
              movePillTo(activeEl ?? null);
            }}
            className="hidden lg:flex items-center relative p-1 rounded-full border border-[var(--ink-border)] bg-[var(--ink-elevated)]/70"
          >
            <span
              ref={pillRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-[var(--ink)] border border-[var(--accent)]/45 opacity-0"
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
                            scrambleText: { text: item.index, chars: "0123456789#", speed: 1 },
                          }
                        );
                      }
                    }
                  }}
                  onFocus={(e) => movePillTo(e.currentTarget)}
                  className={cn(
                    "relative z-10 inline-flex items-baseline gap-2 min-h-9 px-3.5 py-1.5 rounded-full text-sm transition-colors",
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
              aria-label="Open command palette (Ctrl or Cmd + K)"
              data-cursor="link"
              className="inline-flex items-center gap-1.5 min-h-11 px-3 sm:px-3.5 rounded-full border border-[var(--ink-border)] text-xs font-mono-tabular text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.98] transition-[colors,transform] duration-150 cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5 sm:hidden text-[var(--accent)]" aria-hidden="true" />
              <Command className="hidden sm:inline w-3.5 h-3.5" aria-hidden="true" />
              <span>K</span>
            </button>

            <a
              href={SITE_CONFIG.resumeHref}
              download
              data-cursor="link"
              className="group hidden sm:inline-flex items-center gap-1.5 min-h-11 px-4 rounded-full border border-[var(--ink-border)] text-sm font-medium text-[var(--ink-fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.98] transition-[colors,transform] duration-150"
            >
              <span>Résumé</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              aria-label="Open navigation menu"
              data-cursor="link"
              className="lg:hidden inline-flex items-center gap-2 min-h-11 min-w-11 px-3.5 rounded-full border border-[var(--ink-border)] text-sm font-medium hover:border-[var(--accent)] active:scale-[0.98] transition-[colors,transform] duration-150 cursor-pointer"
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
