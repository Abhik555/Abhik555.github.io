"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const ABHIK_BANNER = [
  " █████╗ ██████╗ ██╗  ██╗██╗██╗  ██╗",
  "██╔══██╗██╔══██╗██║  ██║██║██║ ██╔╝",
  "███████║██████╔╝███████║██║█████╔╝ ",
  "██╔══██║██╔══██╗██╔══██║██║██╔═██╗ ",
  "██║  ██║██████╔╝██║  ██║██║██║  ██╗",
  "╚═╝  ╚═╝╚═════╝ ╚═╝  ╚═╝╚═╝╚═╝  ╚═╝",
].join("\n");

const INDEX_BANNER = [
  "██╗███╗   ██╗██████╗ ███████╗██╗  ██╗",
  "██║████╗  ██║██╔══██╗██╔════╝╚██╗██╔╝",
  "██║██╔██╗ ██║██║  ██║█████╗   ╚███╔╝ ",
  "██║██║╚██╗██║██║  ██║██╔══╝   ██╔██╗ ",
  "██║██║ ╚████║██████╔╝███████╗██╔╝ ██╗",
  "╚═╝╚═╝  ╚═══╝╚═════╝ ╚══════╝╚═╝  ╚═╝",
].join("\n");

const PIXEL_MASCOT = [
  "    ▄▄████▄▄    ",
  "  ▄██▀▀  ▀▀██▄  ",
  " ██▀ ▄█  █▄ ▀██ ",
  " ██  ▀▀  ▀▀  ██ ",
  " ▀██▄▄▄▄▄▄▄▄██▀ ",
  "    ▀▀▀▀▀▀▀▀    ",
].join("\n");

interface CliAsciiWindowProps {
  variant: "abhik" | "index";
  windowTitle: string;
  badgeText: string;
  eyebrowLine: string;
  subtitleLine: string;
  statusLine: string;
  branchLine: string;
  promptCommand: string;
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
  progressBarRef,
  commandTextRef,
  progressPct,
  headerAction,
  className,
}: CliAsciiWindowProps) {
  const banner = variant === "abhik" ? ABHIK_BANNER : INDEX_BANNER;

  return (
    <div
      className={cn(
        "w-full max-w-2xl rounded-lg border border-[var(--ink-border)] bg-[var(--ink)] text-[var(--ink-fg)] shadow-2xl overflow-hidden font-mono-tabular",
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
                aria-hidden="true"
                className="text-[8px] sm:text-[11px] leading-[1.1] text-[var(--accent)] whitespace-pre select-none"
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
