export const MOTION_DURATION = {
  fast: 0.3,
  base: 0.7,
  slow: 1.2,
  reduced: 0.2,
} as const;

export const MOTION_EASE = {
  expo: "indexExpo",
  transition: "power3.inOut",
  scrub: "none",
} as const;

export const MOTION_STAGGER = {
  tight: 0.04,
  base: 0.06,
  loose: 0.08,
} as const;

export const MOTION_OFFSET = {
  riseSm: 24,
  riseMd: 36,
  riseLg: 56,
} as const;

export const MOTION_MEDIA = {
  desktop: "(min-width: 1024px) and (pointer: fine)",
  mobile: "(max-width: 1023px), (pointer: coarse)",
  reduceMotion: "(prefers-reduced-motion: reduce)",
} as const;
