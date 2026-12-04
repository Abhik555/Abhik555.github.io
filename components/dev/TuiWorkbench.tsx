"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useGSAP } from "@gsap/react";
import { Play, RotateCcw, Sparkles, Terminal } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { MOTION_EASE } from "@/lib/motion";
import { PROFILE_CONTENT } from "@/content/profile";
import { PROJECTS } from "@/content/projects";
import { SITE_CONFIG } from "@/content/site";
import { usePageTransition } from "@/components/motion/TransitionProvider";
import { useUtility } from "@/components/dev/UtilityCommandLayer";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type TabId = "bash" | "train" | "btop" | "ascii";

interface LogEntry {
  id: number;
  cmd: string;
  lines: string[];
}

const TABS: Array<{ id: TabId; code: string; title: string }> = [
  { id: "bash", code: "01", title: "bash" },
  { id: "train", code: "02", title: "train_sim.py" },
  { id: "btop", code: "03", title: "stack.btop" },
  { id: "ascii", code: "04", title: "ascii_field" },
];

const QUICK_CMDS = [
  "whoami",
  "ls",
  "stack",
  "awards",
  "party",
  "matrix",
  "contact",
] as const;

const ALL_AUTOCOMPLETE = [
  "help",
  "whoami",
  "ls",
  "cat transsketchgan",
  "cat serinibot",
  "cat hand-gesture-recognition",
  "cat material-weather",
  "stack",
  "awards",
  "contact",
  "party",
  "matrix",
  "hud",
  "goto projects",
  "goto experience",
  "goto about",
  "goto certifications",
  "goto contact",
  "clear",
];

function buildLossCurvePath(lr: number, opt: "AdamW" | "SGD"): string {
  const decay = opt === "AdamW" ? 0.032 + lr * 0.45 : 0.018 + lr * 0.25;
  const ripple = lr > 0.05 ? 6 : 1.5;
  const pts: string[] = [];
  for (let i = 0; i <= 24; i++) {
    const x = 6 + (i / 24) * 348;
    const norm = Math.exp(-decay * i * 2.4);
    const osc = Math.sin(i * 1.4) * ripple * norm;
    const y = Math.min(82, Math.max(10, 76 - norm * 62 + osc));
    pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

export function TuiWorkbench() {
  const { navigate } = usePageTransition();
  const { triggerSparkBurst, toggleMatrix, toggleHud } = useUtility();
  const reducedMotion = useReducedMotion();

  const rootRef = useRef<HTMLDivElement | null>(null);
  const lossPathRef = useRef<SVGPathElement | null>(null);
  const simEpochRef = useRef<HTMLSpanElement | null>(null);
  const nextLogIdRef = useRef(2);

  const [tab, setTab] = useState<TabId>("bash");

  // Tab 1: bash state
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>(["whoami"]);
  const [histIdx, setHistIdx] = useState<number>(-1);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 1,
      cmd: "whoami",
      lines: [
        `${SITE_CONFIG.name} (${SITE_CONFIG.handle}) — ${SITE_CONFIG.roleLine}`,
        `${PROFILE_CONTENT.education.institution} · 9.8 CGPA · Class of 2027`,
      ],
    },
  ]);

  // Tab 2: train_sim state
  const [lr, setLr] = useState<number>(0.01);
  const [optimizer, setOptimizer] = useState<"AdamW" | "SGD">("AdamW");
  const [runCount, setRunCount] = useState<number>(1);
  const curvePath = useMemo(
    () => buildLossCurvePath(lr, optimizer),
    [lr, optimizer]
  );

  // Tab 3: btop skill inspector state
  const [selectedSkill, setSelectedSkill] = useState<string>("PyTorch");
  const matchingProjects = useMemo(
    () =>
      PROJECTS.filter((p) =>
        p.stack.some((s) => s.toLowerCase().includes(selectedSkill.toLowerCase()))
      ),
    [selectedSkill]
  );

  // Tab 4: ascii wave toy state
  const [waveTick, setWaveTick] = useState(0);
  const [waveCenter, setWaveCenter] = useState({ c: 14, r: 4 });

  const latestLogId = logs.length > 0 ? logs[logs.length - 1].id : 0;

  // Animate new bash output lines
  useGSAP(
    () => {
      if (tab !== "bash" || reducedMotion || !latestLogId) return;
      const lines = rootRef.current?.querySelectorAll(
        `[data-tui-log="${latestLogId}"] [data-tui-line]`
      );
      if (!lines || lines.length === 0) return;

      gsap.fromTo(
        lines,
        { opacity: 0, x: -6 },
        {
          opacity: 1,
          x: 0,
          duration: 0.28,
          ease: MOTION_EASE.expo,
          stagger: 0.04,
          clearProps: "transform,opacity",
        }
      );
    },
    { scope: rootRef, dependencies: [latestLogId, tab, reducedMotion] }
  );

  // Animate DrawSVG loss curve in train_sim.py
  useGSAP(
    () => {
      if (tab !== "train" || reducedMotion) return;
      const path = lossPathRef.current;
      if (path) {
        gsap.fromTo(
          path,
          { drawSVG: "0%" },
          {
            drawSVG: "100%",
            duration: 0.85,
            ease: MOTION_EASE.expo,
          }
        );
      }
      if (simEpochRef.current) {
        gsap.to(simEpochRef.current, {
          duration: 0.42,
          scrambleText: {
            text: `EPOCH 100/100 · ${optimizer.toUpperCase()} LR=${lr}`,
            chars: "0123456789",
            speed: 0.9,
          },
        });
      }
    },
    { scope: rootRef, dependencies: [tab, runCount, lr, optimizer, reducedMotion] }
  );

  // Animate ASCII field gently while active
  useEffect(() => {
    if (tab !== "ascii" || reducedMotion) return;
    const id = window.setInterval(() => setWaveTick((t) => t + 1), 120);
    return () => window.clearInterval(id);
  }, [tab, reducedMotion]);

  const asciiRows = useMemo(() => {
    const glyphs = ["·", ":", "+", "*", "#"];
    const rows = 8;
    const cols = 32;
    const out: string[] = [];
    for (let r = 0; r < rows; r++) {
      let line = "";
      for (let c = 0; c < cols; c++) {
        const d = Math.hypot(c - waveCenter.c, (r - waveCenter.r) * 2);
        const v = Math.sin(d * 0.55 - waveTick * 0.35);
        const idx = Math.min(
          glyphs.length - 1,
          Math.max(0, Math.floor(((v + 1) / 2) * glyphs.length))
        );
        line += glyphs[idx] + " ";
      }
      out.push(line);
    }
    return out;
  }, [waveCenter, waveTick]);

  const executeBash = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const cmd = trimmed.toLowerCase();
    setHistory((h) => [...h.slice(-15), trimmed]);
    setHistIdx(-1);

    if (cmd === "clear") {
      setLogs([]);
      return;
    }

    if (cmd === "party") {
      const rect = rootRef.current?.getBoundingClientRect();
      triggerSparkBurst(
        rect ? rect.left + rect.width / 2 : undefined,
        rect ? rect.top + 80 : undefined
      );
      const id = nextLogIdRef.current++;
      setLogs((prev) => [
        ...prev.slice(-3),
        { id, cmd: trimmed, lines: ["[FX] Physics2D spark burst dispatched."] },
      ]);
      return;
    }

    if (cmd === "matrix") {
      toggleMatrix();
      const id = nextLogIdRef.current++;
      setLogs((prev) => [
        ...prev.slice(-3),
        { id, cmd: trimmed, lines: ["[TTY] Toggled matrix telemetry rain."] },
      ]);
      return;
    }

    if (cmd === "hud") {
      toggleHud();
      const id = nextLogIdRef.current++;
      setLogs((prev) => [
        ...prev.slice(-3),
        { id, cmd: trimmed, lines: ["[GRID] Toggled 12-col blueprint HUD."] },
      ]);
      return;
    }

    if (cmd.startsWith("goto ")) {
      const dest = cmd.replace("goto ", "").trim();
      const match = SITE_CONFIG.nav.find(
        (n) => n.label.toLowerCase() === dest || n.href === `/${dest}`
      );
      if (match) {
        navigate(match.href, { index: match.index, label: match.label });
        return;
      }
    }

    let lines: string[];
    if (cmd === "help") {
      lines = [
        "Commands: whoami | ls | cat <slug> | stack | awards | contact | party | matrix | hud | goto <page> | clear",
      ];
    } else if (cmd === "whoami") {
      lines = [
        `${SITE_CONFIG.name} (${SITE_CONFIG.handle}) — ${SITE_CONFIG.roleLine}`,
        `${PROFILE_CONTENT.education.degree}, ${PROFILE_CONTENT.education.institution}`,
        SITE_CONFIG.availabilityLine,
      ];
    } else if (cmd === "ls") {
      lines = PROJECTS.map(
        (p) => `${p.index}  ${p.slug.padEnd(28, " ")} [${p.year}]`
      );
    } else if (cmd.startsWith("cat ")) {
      const slug = cmd.replace("cat ", "").trim();
      const proj = PROJECTS.find((p) => p.slug === slug);
      lines = proj
        ? [
            `${proj.index} · ${proj.title}`,
            proj.summary,
            `Stack: ${proj.stack.join(" · ")}`,
          ]
        : [`Entry "${slug}" not found. Run "ls" to list slugs.`];
    } else if (cmd === "stack") {
      lines = PROFILE_CONTENT.skillGroups.map(
        (g) => `${g.label.padEnd(11, " ")} :: ${g.items.join(", ")}`
      );
    } else if (cmd === "awards") {
      lines = PROFILE_CONTENT.achievements.map(
        (a) => `${a.display.padEnd(4, " ")} — ${a.label}`
      );
    } else if (cmd === "contact") {
      lines = [`Email: ${SITE_CONFIG.email}`, SITE_CONFIG.availabilityLine];
    } else {
      lines = [`Unknown command "${trimmed}". Type "help" or press Tab.`];
    }

    const id = nextLogIdRef.current++;
    setLogs((prev) => [...prev.slice(-3), { id, cmd: trimmed, lines }]);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    executeBash(input);
    setInput("");
  };

  return (
    <div
      ref={rootRef}
      className="rounded-2xl border border-[var(--ink-border)] bg-[var(--ink-elevated)] overflow-hidden"
    >
      {/* TUI Top Window Bar + Pane Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--ink-border)] bg-[var(--ink)]">
        <div className="flex items-center gap-2 font-mono-tabular text-xs text-[var(--ink-muted)]">
          <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>tui://abhik-index</span>
        </div>

        <div role="tablist" aria-label="Terminal workbench panes" className="flex flex-wrap gap-1.5">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                data-cursor="link"
                className={cn(
                  "min-h-11 lg:min-h-8 px-3 rounded-lg border font-mono-tabular text-xs transition-[colors,transform] active:scale-95 cursor-pointer",
                  active
                    ? "border-[var(--accent)] bg-[var(--ink-elevated)] text-[var(--ink-fg)]"
                    : "border-[var(--ink-border)] text-[var(--ink-muted)] hover:text-[var(--ink-fg)]"
                )}
              >
                <span className="text-[var(--accent)] mr-1.5">{t.code}</span>
                <span>{t.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Pane 1: Interactive Bash */}
      {tab === "bash" && (
        <div>
          <div className="flex flex-wrap gap-1.5 px-4 py-2.5 border-b border-[var(--ink-border)] bg-[var(--ink)]/50">
            {QUICK_CMDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => executeBash(cmd)}
                data-cursor="link"
                className="min-h-11 lg:min-h-8 px-2.5 rounded-md border border-[var(--ink-border)] font-mono-tabular text-xs text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--ink-fg)] active:scale-95 transition-colors cursor-pointer"
              >
                {cmd}
              </button>
            ))}
          </div>

          <div
            aria-live="polite"
            className="p-4 sm:p-5 space-y-4 font-mono-tabular text-xs sm:text-sm min-h-[14rem]"
          >
            {logs.length === 0 ? (
              <p className="text-[var(--ink-muted)]">
                Buffer cleared. Click any pill above or type &quot;help&quot;.
              </p>
            ) : (
              logs.map((entry) => (
                <div key={entry.id} data-tui-log={entry.id} className="space-y-1">
                  <div className="flex items-center gap-2 text-[var(--accent)]">
                    <span>$</span>
                    <span>{entry.cmd}</span>
                  </div>
                  {entry.lines.map((line, idx) => (
                    <div
                      key={idx}
                      data-tui-line
                      className="text-[var(--ink-fg)]/90 leading-relaxed whitespace-pre-wrap break-words pl-4"
                    >
                      {line}
                    </div>
                  ))}
                </div>
              ))
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 px-4 py-2 border-t border-[var(--ink-border)] bg-[var(--ink)]/75"
          >
            <label
              htmlFor="tui-bash-input"
              className="font-mono-tabular text-xs text-[var(--accent)]"
            >
              $
            </label>
            <input
              id="tui-bash-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Tab") {
                  e.preventDefault();
                  const q = input.trim().toLowerCase();
                  if (!q) return;
                  const hit = ALL_AUTOCOMPLETE.find((c) => c.startsWith(q));
                  if (hit) setInput(hit);
                } else if (e.key === "ArrowUp" && history.length > 0) {
                  e.preventDefault();
                  const next =
                    histIdx === -1 ? history.length - 1 : Math.max(0, histIdx - 1);
                  setHistIdx(next);
                  setInput(history[next]);
                } else if (e.key === "ArrowDown" && histIdx !== -1) {
                  e.preventDefault();
                  if (histIdx >= history.length - 1) {
                    setHistIdx(-1);
                    setInput("");
                  } else {
                    const next = histIdx + 1;
                    setHistIdx(next);
                    setInput(history[next]);
                  }
                }
              }}
              placeholder="try party, matrix, cat transsketchgan, Tab to autocomplete..."
              aria-label="Terminal command input"
              className="w-full min-h-11 bg-transparent font-mono-tabular text-base text-[var(--ink-fg)] placeholder:text-[var(--ink-muted)] focus:outline-none"
            />
            <button
              type="submit"
              data-cursor="link"
              className="min-h-11 px-3.5 rounded-full border border-[var(--ink-border)] font-mono-tabular text-xs uppercase tracking-[0.12em] text-[var(--ink-fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95 transition-colors cursor-pointer"
            >
              Run
            </button>
          </form>
        </div>
      )}

      {/* Pane 2: Interactive DrawSVG Training Simulator */}
      {tab === "train" && (
        <div className="p-4 sm:p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono-tabular text-xs">
            <span ref={simEpochRef} className="text-[var(--accent)]">
              EPOCH 100/100 · {optimizer.toUpperCase()} LR={lr}
            </span>
            <span className="text-[var(--ink-muted)]">SIMULATION</span>
          </div>

          <svg
            viewBox="0 0 360 92"
            className="w-full h-28 rounded-xl border border-[var(--ink-border)] bg-[var(--ink)] p-2"
            aria-label="Simulated training loss curve"
          >
            <line
              x1="6"
              y1="82"
              x2="354"
              y2="82"
              stroke="oklch(0.30 0.012 150)"
              strokeWidth="1"
            />
            <line
              x1="6"
              y1="10"
              x2="6"
              y2="82"
              stroke="oklch(0.30 0.012 150)"
              strokeWidth="1"
            />
            <path
              ref={lossPathRef}
              d={curvePath}
              fill="none"
              stroke="oklch(0.67 0.20 38)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {([0.001, 0.01, 0.05, 0.1] as const).map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => {
                    setLr(rate);
                    setRunCount((c) => c + 1);
                  }}
                  className={cn(
                    "min-h-11 lg:min-h-8 px-3 rounded-lg border font-mono-tabular text-xs cursor-pointer active:scale-95",
                    lr === rate
                      ? "border-[var(--accent)] bg-[var(--ink)] text-[var(--accent)]"
                      : "border-[var(--ink-border)] text-[var(--ink-muted)] hover:text-[var(--ink-fg)]"
                  )}
                >
                  lr={rate}
                </button>
              ))}
              {(["AdamW", "SGD"] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setOptimizer(opt);
                    setRunCount((c) => c + 1);
                  }}
                  className={cn(
                    "min-h-11 lg:min-h-8 px-3 rounded-lg border font-mono-tabular text-xs cursor-pointer active:scale-95",
                    optimizer === opt
                      ? "border-[var(--accent)] bg-[var(--ink)] text-[var(--ink-fg)]"
                      : "border-[var(--ink-border)] text-[var(--ink-muted)] hover:text-[var(--ink-fg)]"
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setRunCount((c) => c + 1)}
              className="inline-flex items-center gap-1.5 min-h-11 px-4 rounded-full bg-[var(--accent)] text-[var(--ink)] font-mono-tabular text-xs font-semibold uppercase tracking-wider active:scale-95 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Re-run</span>
            </button>
          </div>
        </div>
      )}

      {/* Pane 3: btop Skill-to-Project Matrix */}
      {tab === "btop" && (
        <div className="p-4 sm:p-5 space-y-5">
          <div className="flex flex-wrap gap-2">
            {PROFILE_CONTENT.skillGroups.flatMap((g) => g.items).map((skill) => {
              const active = selectedSkill === skill;
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => setSelectedSkill(skill)}
                  className={cn(
                    "min-h-11 lg:min-h-8 px-3 rounded-lg border text-xs font-medium cursor-pointer active:scale-95 transition-colors",
                    active
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--ink)]"
                      : "border-[var(--ink-border)] bg-[var(--ink)] text-[var(--ink-fg)] hover:border-[var(--accent)]/60"
                  )}
                >
                  {skill}
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-[var(--ink-border)] bg-[var(--ink)] p-4 font-mono-tabular text-xs space-y-2">
            <div className="flex justify-between text-[var(--accent)]">
              <span>INSTRUMENT :: {selectedSkill}</span>
              <span>{matchingProjects.length} LINKED ENTRIES</span>
            </div>
            {matchingProjects.length > 0 ? (
              matchingProjects.map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() =>
                    navigate(`/projects/${p.slug}`, {
                      index: p.index,
                      label: p.shortTitle,
                    })
                  }
                  className="w-full flex items-center justify-between py-1.5 text-left text-[var(--ink-fg)] hover:text-[var(--accent)] cursor-pointer"
                >
                  <span>
                    {p.index} · {p.shortTitle}
                  </span>
                  <span className="text-[var(--ink-muted)]">{p.year} ↗</span>
                </button>
              ))
            ) : (
              <p className="text-[var(--ink-muted)] font-sans text-sm">
                Core engineering tool used across workflows and coursework.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Pane 4: Interactive ASCII Wave Grid */}
      {tab === "ascii" && (
        <div
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const c = Math.floor(((e.clientX - rect.left) / (rect.width || 1)) * 32);
            const r = Math.floor(((e.clientY - rect.top) / (rect.height || 1)) * 8);
            setWaveCenter({ c, r });
          }}
          onClick={(e) => {
            triggerSparkBurst(e.clientX, e.clientY);
          }}
          className="p-4 sm:p-5 bg-[var(--ink)] font-mono-tabular text-xs sm:text-sm leading-snug select-none cursor-crosshair"
        >
          <div className="flex items-center justify-between text-xs text-[var(--ink-muted)] mb-3">
            <span>ASCII FIELD · SWEEP POINTER OR CLICK TO BURST</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setWaveCenter({ c: 16, r: 4 });
              }}
              className="inline-flex items-center gap-1 hover:text-[var(--accent)] cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Center</span>
            </button>
          </div>
          <pre
            aria-label="Interactive ASCII wave field"
            className="overflow-hidden text-[var(--accent)]/90 tracking-widest"
          >
            {asciiRows.join("\n")}
          </pre>
          <div className="mt-3 flex items-center gap-2 text-xs text-[var(--ink-muted)]">
            <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Origin ({waveCenter.c}, {waveCenter.r})</span>
          </div>
        </div>
      )}
    </div>
  );
}
