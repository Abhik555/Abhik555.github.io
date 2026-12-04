"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type CliAsciiVariant =
  | "abhik"
  | "home"
  | "projects"
  | "project"
  | "experience"
  | "about"
  | "certifications"
  | "contact";

const GLYPH_HEIGHT = 6;

const ANSI_SHADOW_GLYPHS: Record<string, readonly string[]> = {
  A: [
    " █████╗ ",
    "██╔══██╗",
    "███████║",
    "██╔══██║",
    "██║  ██║",
    "╚═╝  ╚═╝",
  ],
  B: [
    "██████╗ ",
    "██╔══██╗",
    "██████╔╝",
    "██╔══██╗",
    "██████╔╝",
    "╚═════╝ ",
  ],
  C: [
    " ██████╗",
    "██╔════╝",
    "██║     ",
    "██║     ",
    "╚██████╗",
    " ╚═════╝",
  ],
  E: [
    "███████╗",
    "██╔════╝",
    "█████╗  ",
    "██╔══╝  ",
    "███████╗",
    "╚══════╝",
  ],
  H: [
    "██╗  ██╗",
    "██║  ██║",
    "███████║",
    "██╔══██║",
    "██║  ██║",
    "╚═╝  ╚═╝",
  ],
  I: [
    "██╗",
    "██║",
    "██║",
    "██║",
    "██║",
    "╚═╝",
  ],
  J: [
    "     ██╗",
    "     ██║",
    "     ██║",
    "██╗  ██║",
    "╚█████╔╝",
    " ╚════╝ ",
  ],
  K: [
    "██╗  ██╗",
    "██║ ██╔╝",
    "█████╔╝ ",
    "██╔═██╗ ",
    "██║  ██╗",
    "╚═╝  ╚═╝",
  ],
  M: [
    "███╗   ███╗",
    "████╗ ████║",
    "██╔████╔██║",
    "██║╚██╔╝██║",
    "██║ ╚═╝ ██║",
    "╚═╝     ╚═╝",
  ],
  N: [
    "███╗   ██╗",
    "████╗  ██║",
    "██╔██╗ ██║",
    "██║╚██╗██║",
    "██║ ╚████║",
    "╚═╝  ╚═══╝",
  ],
  O: [
    " ██████╗ ",
    "██╔═══██╗",
    "██║   ██║",
    "██║   ██║",
    "╚██████╔╝",
    " ╚═════╝ ",
  ],
  P: [
    "██████╗ ",
    "██╔══██╗",
    "██████╔╝",
    "██╔═══╝ ",
    "██║     ",
    "╚═╝     ",
  ],
  R: [
    "██████╗ ",
    "██╔══██╗",
    "██████╔╝",
    "██╔══██╗",
    "██║  ██║",
    "╚═╝  ╚═╝",
  ],
  S: [
    "███████╗",
    "██╔════╝",
    "███████╗",
    "╚════██║",
    "███████║",
    "╚══════╝",
  ],
  T: [
    "████████╗",
    "╚══██╔══╝",
    "   ██║   ",
    "   ██║   ",
    "   ██║   ",
    "   ╚═╝   ",
  ],
  U: [
    "██╗   ██╗",
    "██║   ██║",
    "██║   ██║",
    "██║   ██║",
    "╚██████╔╝",
    " ╚═════╝ ",
  ],
  X: [
    "██╗  ██╗",
    "╚██╗██╔╝",
    " ╚███╔╝ ",
    " ██╔██╗ ",
    "██╔╝ ██╗",
    "╚═╝  ╚═╝",
  ],
};

function buildAsciiBanner(word: string): string {
  const letters = word.toUpperCase().split("");
  const rows: string[] = [];
  for (let row = 0; row < GLYPH_HEIGHT; row++) {
    rows.push(
      letters
        .map((ch) => ANSI_SHADOW_GLYPHS[ch]?.[row] ?? "")
        .join(" ")
    );
  }
  return rows.join("\n");
}

const ASCII_BANNERS: Record<CliAsciiVariant, string> = {
  abhik: buildAsciiBanner("ABHIK"),
  home: buildAsciiBanner("HOME"),
  projects: buildAsciiBanner("PROJECTS"),
  project: buildAsciiBanner("PROJECT"),
  experience: buildAsciiBanner("EXPERIENCE"),
  about: buildAsciiBanner("ABOUT"),
  certifications: buildAsciiBanner("CERTS"),
  contact: buildAsciiBanner("CONTACT"),
};

function getBannerSizeClass(banner: string): string {
  const maxWidth = Math.max(
    ...banner.split("\n").map((line) => line.length)
  );
  if (maxWidth > 76) return "text-[3.2px] sm:text-[5.8px]";
  if (maxWidth > 68) return "text-[3.8px] sm:text-[6.8px]";
  if (maxWidth > 52) return "text-[4.2px] sm:text-[7.2px]";
  if (maxWidth > 40) return "text-[5.8px] sm:text-[9.5px]";
  return "text-[7px] sm:text-[11px]";
}

const PIXEL_MASCOT = [
  "    ▄▄████▄▄    ",
  "  ▄██▀▀  ▀▀██▄  ",
  " ██▀ ▄█  █▄ ▀██ ",
  " ██  ▀▀  ▀▀  ██ ",
  " ▀██▄▄▄▄▄▄▄▄██▀ ",
  "    ▀▀▀▀▀▀▀▀    ",
].join("\n");

export interface CliBootLog {
  step: string;
  detail: string;
  done: boolean;
  active?: boolean;
}

interface CliAsciiWindowProps {
  variant: CliAsciiVariant;
  windowTitle: string;
  badgeText: string;
  eyebrowLine: string;
  subtitleLine: string;
  statusLine: string;
  branchLine: string;
  promptCommand: string;
  bootLogs?: CliBootLog[];
  bannerRef?: React.RefObject<HTMLPreElement | null>;
  progressBarRef?: React.RefObject<HTMLDivElement | null>;
  commandTextRef?: React.RefObject<HTMLSpanElement | null>;
  progressPct?: number;
  headerAction?: ReactNode;
  className?: string;
}

export function CliAsciiWindow({
  variant,
  windowTitle,
  badgeText,
  eyebrowLine,
  subtitleLine,
  statusLine,
  branchLine,
  promptCommand,
  bootLogs,
  bannerRef,
  progressBarRef,
  commandTextRef,
  progressPct,
  headerAction,
  className,
}: CliAsciiWindowProps) {
  const banner = ASCII_BANNERS[variant];
  const bannerSizeClass = getBannerSizeClass(banner);

  return (
    <div
      className={cn(
        "w-full max-w-[46rem] rounded-lg border border-[var(--ink-border)] bg-[var(--ink)] text-[var(--ink-fg)] shadow-2xl overflow-hidden font-mono-tabular",
        className
      )}
    >
      {/* Window Title Chrome */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[var(--ink-border)] bg-[var(--ink-elevated)] text-xs text-[var(--ink-muted)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-xs bg-[var(--accent)] shrink-0"
          />
          <span className="truncate">{windowTitle}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[var(--accent)]">{badgeText}</span>
          {headerAction}
        </div>
      </div>

      {/* Main CLI Viewport with Corner Brackets */}
      <div className="p-5 sm:p-7 space-y-5">
        <div className="relative border border-transparent px-4 py-4 sm:px-6 sm:py-5">
          {/* Corner ASCII box brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 text-sm leading-none text-[var(--ink-muted)]"
          >
            ┌
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 text-sm leading-none text-[var(--ink-muted)]"
          >
            ┐
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 text-sm leading-none text-[var(--ink-muted)]"
          >
            └
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 text-sm leading-none text-[var(--ink-muted)]"
          >
            ┘
          </span>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0 space-y-2">
              <p className="text-xs text-[var(--ink-muted)]">{eyebrowLine}</p>
              <pre
                ref={bannerRef}
                aria-hidden="true"
                className={cn(
                  bannerSizeClass,
                  "leading-[1.15] tracking-normal text-[var(--accent)] whitespace-pre select-none"
                )}
              >
                {banner}
              </pre>
              <p className="text-xs text-[var(--ink-fg)]/85">{subtitleLine}</p>
            </div>

            <pre
              aria-hidden="true"
              className="hidden sm:block text-[10px] leading-[1.12] text-[var(--ink-fg)] shrink-0 select-none opacity-90"
            >
              {PIXEL_MASCOT}
            </pre>
          </div>
        </div>

        {/* Status & Branch Readout */}
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2 text-[var(--ink-fg)]">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0"
            />
            <span>{statusLine}</span>
          </div>
          <div className="text-[var(--ink-muted)] pl-4">{branchLine}</div>
        </div>

        {bootLogs && bootLogs.length > 0 ? (
          <div className="rounded-md border border-[var(--ink-border)]/80 bg-[var(--ink-elevated)]/45 px-3 py-2.5 space-y-1 text-xs">
            {bootLogs.map((entry) => (
              <div
                key={entry.step}
                className={cn(
                  "flex items-center justify-between gap-3 transition-opacity duration-150",
                  entry.done || entry.active ? "opacity-100" : "opacity-40"
                )}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "shrink-0",
                      entry.done
                        ? "text-[var(--accent)]"
                        : entry.active
                          ? "text-[var(--ink-fg)]"
                          : "text-[var(--ink-muted)]"
                    )}
                  >
                    {entry.done ? "[ok]" : entry.active ? "[..]" : "[  ]"}
                  </span>
                  <span className="text-[var(--ink-muted)] shrink-0">
                    {entry.step}
                  </span>
                  <span className="truncate text-[var(--ink-fg)]/90">
                    {entry.detail}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {/* Bordered Command Prompt Input + Progress Bar */}
        <div className="rounded-md border border-[var(--ink-border)] bg-[var(--ink-elevated)] p-3 space-y-2.5">
          <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
            <span aria-hidden="true" className="text-[var(--accent)] shrink-0">
              &gt;
            </span>
            <span
              aria-hidden="true"
              className="inline-block w-2 h-4 bg-[var(--ink-fg)] shrink-0 animate-pulse"
            />
            <span
              ref={commandTextRef}
              className="truncate text-[var(--ink-fg)]"
            >
              {promptCommand}
            </span>
          </div>

          <div className="h-1.5 w-full rounded-xs bg-[var(--ink)] border border-[var(--ink-border)] overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-[var(--accent)] transition-transform duration-75"
              style={
                progressPct !== undefined
                  ? { transform: `scaleX(${Math.max(0, Math.min(1, progressPct / 100))})` }
                  : { transform: "scaleX(0)" }
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
