import Image from "next/image";
import type { ProceduralCoverVariant } from "@/content/projects";
import { cn } from "@/lib/utils";

interface ProjectCoverProps {
  variant: ProceduralCoverVariant;
  title: string;
  index: string;
  imageSrc?: string | null;
  priority?: boolean;
  className?: string;
}

function ProceduralArtwork({ variant }: { variant: ProceduralCoverVariant }) {
  switch (variant) {
    case "transsketchgan":
      return (
        <svg
          viewBox="0 0 640 400"
          className="w-full h-full"
          aria-hidden="true"
        >
          <rect width="640" height="400" fill="oklch(0.18 0.011 150)" />
          {/* Coordinate grid */}
          <g stroke="oklch(0.27 0.012 150)" strokeWidth="1">
            <line x1="320" y1="24" x2="320" y2="376" strokeDasharray="4 4" />
            <line x1="48" y1="200" x2="592" y2="200" />
            <line x1="160" y1="24" x2="160" y2="376" opacity="0.5" />
            <line x1="480" y1="24" x2="480" y2="376" opacity="0.5" />
          </g>
          {/* Left: structural sketch contour */}
          <g
            fill="none"
            stroke="oklch(0.95 0.012 95)"
            strokeWidth="1.5"
            opacity="0.85"
          >
            <path d="M 320 76 C 245 76, 206 132, 208 202 C 210 274, 256 322, 320 330" />
            <path d="M 232 162 C 254 148, 282 150, 298 164" />
            <path d="M 244 176 Q 266 168 288 176 Q 266 184 244 176 Z" />
            <path d="M 320 172 L 304 232 L 320 238" />
            <path d="M 274 268 Q 297 278 320 274" />
          </g>
          {/* Right: synthesized harmonic contour rings */}
          <g fill="none" stroke="oklch(0.67 0.20 38)" strokeWidth="1.5">
            <path d="M 320 76 C 395 76, 434 132, 432 202 C 430 274, 384 322, 320 330" />
            <path
              d="M 320 96 C 382 96, 414 144, 412 202 C 410 262, 372 304, 320 310"
              opacity="0.65"
            />
            <path
              d="M 320 116 C 368 116, 394 156, 392 202 C 390 250, 360 284, 320 290"
              opacity="0.35"
            />
            <path d="M 408 162 C 386 148, 358 150, 342 164" />
            <path d="M 396 176 Q 374 168 352 176 Q 374 184 396 176 Z" />
            <path d="M 366 268 Q 343 278 320 274" />
          </g>
          {/* AdaIN conditioning bridge */}
          <g fill="oklch(0.67 0.20 38)">
            <circle cx="320" cy="76" r="4" />
            <circle cx="320" cy="200" r="4" />
            <circle cx="320" cy="330" r="4" />
          </g>
        </svg>
      );

    case "serinibot":
      return (
        <svg
          viewBox="0 0 640 400"
          className="w-full h-full"
          aria-hidden="true"
        >
          <rect width="640" height="400" fill="oklch(0.18 0.011 150)" />
          <line
            x1="48"
            y1="200"
            x2="592"
            y2="200"
            stroke="oklch(0.30 0.012 150)"
            strokeWidth="1"
          />
          {/* Phase-shifted empathetic dialogue harmonics */}
          <path
            d="M 48 200 C 120 92, 192 92, 264 200 C 336 308, 408 308, 480 200 C 520 140, 560 140, 592 200"
            fill="none"
            stroke="oklch(0.95 0.012 95)"
            strokeWidth="1.5"
            opacity="0.45"
          />
          <path
            d="M 48 200 C 128 128, 200 128, 280 200 C 360 272, 432 272, 512 200 C 544 170, 568 170, 592 200"
            fill="none"
            stroke="oklch(0.95 0.012 95)"
            strokeWidth="1.5"
            opacity="0.75"
          />
          <path
            d="M 48 200 C 140 162, 212 238, 304 200 C 396 162, 468 238, 592 200"
            fill="none"
            stroke="oklch(0.67 0.20 38)"
            strokeWidth="2.2"
          />
          {/* Attention-head inflection nodes */}
          {[
            [156, 178],
            [264, 200],
            [376, 222],
            [480, 200],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <line
                x1={cx}
                y1="96"
                x2={cx}
                y2="304"
                stroke="oklch(0.30 0.012 150)"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              <circle cx={cx} cy={cy} r="5" fill="oklch(0.67 0.20 38)" />
            </g>
          ))}
        </svg>
      );

    case "hand-gesture":
      return (
        <svg
          viewBox="0 0 640 400"
          className="w-full h-full"
          aria-hidden="true"
        >
          <rect width="640" height="400" fill="oklch(0.18 0.011 150)" />
          {/* Bounding box */}
          <rect
            x="176"
            y="48"
            width="288"
            height="304"
            fill="none"
            stroke="oklch(0.30 0.012 150)"
            strokeWidth="1"
            strokeDasharray="6 4"
          />
          {/* HaGRID 21-landmark topology skeleton */}
          <g
            stroke="oklch(0.95 0.012 95)"
            strokeWidth="1.6"
            fill="none"
            opacity="0.88"
          >
            {/* Thumb */}
            <polyline points="320,320 264,292 232,248 210,206" />
            {/* Index */}
            <polyline points="320,320 286,238 274,174 268,124 264,84" />
            {/* Middle */}
            <polyline points="320,320 318,228 318,158 318,104 318,64" />
            {/* Ring */}
            <polyline points="320,320 350,236 362,172 368,122 372,86" />
            {/* Pinky */}
            <polyline points="320,320 380,254 402,204 416,164 426,134" />
            {/* Palm bridge */}
            <polyline points="264,292 286,238 318,228 350,236 380,254" opacity="0.5" />
          </g>
          {/* Fingertip classification anchors */}
          {[
            [210, 206],
            [264, 84],
            [318, 64],
            [372, 86],
            [426, 134],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle
                cx={cx}
                cy={cy}
                r="8"
                fill="none"
                stroke="oklch(0.67 0.20 38)"
                strokeWidth="1.4"
              />
              <circle cx={cx} cy={cy} r="3.5" fill="oklch(0.67 0.20 38)" />
            </g>
          ))}
          <circle cx="320" cy="320" r="5" fill="oklch(0.95 0.012 95)" />
        </svg>
      );

    case "material-weather":
      return (
        <svg
          viewBox="0 0 640 400"
          className="w-full h-full"
          aria-hidden="true"
        >
          <rect width="640" height="400" fill="oklch(0.18 0.011 150)" />
          {/* Isobar arcs */}
          <g fill="none" stroke="oklch(0.32 0.012 150)" strokeWidth="1.2">
            <circle cx="320" cy="200" r="160" />
            <circle cx="320" cy="200" r="118" />
            <circle cx="320" cy="200" r="76" />
          </g>
          {/* Solar disc + horizon datum */}
          <circle
            cx="320"
            cy="176"
            r="46"
            fill="oklch(0.67 0.20 38)"
            opacity="0.92"
          />
          <line
            x1="88"
            y1="236"
            x2="552"
            y2="236"
            stroke="oklch(0.95 0.012 95)"
            strokeWidth="1.6"
          />
          <line
            x1="140"
            y1="260"
            x2="500"
            y2="260"
            stroke="oklch(0.95 0.012 95)"
            strokeWidth="1.2"
            opacity="0.6"
          />
          <line
            x1="208"
            y1="284"
            x2="432"
            y2="284"
            stroke="oklch(0.95 0.012 95)"
            strokeWidth="1.2"
            opacity="0.35"
          />
          {/* Barometric ticks */}
          <g stroke="oklch(0.95 0.012 95)" strokeWidth="1.2" opacity="0.6">
            <line x1="320" y1="40" x2="320" y2="54" />
            <line x1="480" y1="200" x2="466" y2="200" />
            <line x1="160" y1="200" x2="174" y2="200" />
          </g>
        </svg>
      );
  }
}

export function ProjectCover({
  variant,
  title,
  index,
  imageSrc,
  priority = false,
  className,
}: ProjectCoverProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-[var(--surface-border)] bg-[var(--ink-elevated)] aspect-[16/10]",
        className
      )}
    >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={`${title} preview`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          priority={priority}
          className="object-cover"
        />
      ) : (
        <ProceduralArtwork variant={variant} />
      )}
      <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded bg-[var(--ink)]/85 border border-[var(--ink-border)] font-mono-tabular text-[11px] tracking-[0.14em] uppercase text-[var(--ink-fg)]">
        {index}
      </span>
    </div>
  );
}
