---
name: Abhik Ghosh — The Index
description: Precision lab-notebook and editorial monograph portfolio indexing AI/ML and full-stack engineering work.
colors:
  vermilion-accent: "oklch(0.67 0.20 38)"
  vermilion-on-paper: "oklch(0.48 0.19 36)"
  deep-ink: "oklch(0.16 0.01 150)"
  ink-elevated: "oklch(0.21 0.012 150)"
  ink-border: "oklch(0.30 0.012 150)"
  ink-muted: "oklch(0.73 0.012 130)"
  warm-bone: "oklch(0.95 0.012 95)"
  paper-elevated: "oklch(0.91 0.014 95)"
  paper-border: "oklch(0.82 0.015 95)"
  paper-muted: "oklch(0.41 0.014 130)"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.15rem, 11.2vw, 9.25rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.2vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.2vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.14em"
rounded:
  sm: "0.25rem"
  md: "0.75rem"
  lg: "1rem"
  pill: "9999px"
spacing:
  unit: "8px"
  section-y: "5rem"
  section-y-lg: "7rem"
  container-max: "90rem"
components:
  button-primary:
    backgroundColor: "{colors.vermilion-accent}"
    textColor: "{colors.deep-ink}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
    height: "44px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.warm-bone}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
    height: "44px"
  chip-filter:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
    height: "44px"
  chip-filter-active:
    backgroundColor: "{colors.vermilion-accent}"
    textColor: "{colors.deep-ink}"
  card-entry:
    backgroundColor: "{colors.ink-elevated}"
    textColor: "{colors.warm-bone}"
    rounded: "{rounded.lg}"
    padding: "32px"
---

# Design System: Abhik Ghosh — The Index

## Overview

**Creative North Star: "The Index"**

This portfolio pairs a precision AI/ML lab notebook with an editorial monograph. Full-width bands alternate rhythmically between deep forest-charcoal ink (`colors.deep-ink`) and warm bone paper (`colors.warm-bone`), anchored by a single vermilion accent and tabular numbering (`001`–`004` for work entries, `01`–`04` for primary navigation).

Motion acts as material: a session-scoped ML loss-curve preloader (`000`–`100`), a cursor-driven multi-mode gradient field (`Attract`, `Repel`, `Vortex`) with `Physics2D` vector bursts and `SplitText` spring glyphs in the hero, GSAP sliding nav pills and clipped route curtains, `Draggable` inertia skill tickers, and an interactive `DrawSVG` training simulator in the About lab workbench.

**Key Characteristics:**
- Dark-first polarity alternating deep ink and warm bone paper per section band.
- Three-family typography pairing Bricolage Grotesque display, Hanken Grotesk body, and JetBrains Mono tabular indices.
- Procedural geometric SVG covers per project rendered natively via `ProjectCover`.
- Strict `prefers-reduced-motion`, `prefers-reduced-transparency`, and 44px minimum touch-target parity.

## Colors

### Primary
- **Vermilion Accent** (`colors.vermilion-accent`): Active navigation states, primary pill fills, DrawSVG loss curves, focus outlines (`outline: 2px solid`), and index numerals on dark bands.
- **Vermilion On Paper** (`colors.vermilion-on-paper`): Darkened vermilion variant for numerals and links on warm bone bands (`>= 4.5:1` contrast).

### Neutral
- **Deep Ink** (`colors.deep-ink`), **Ink Elevated** (`colors.ink-elevated`), **Ink Border** (`colors.ink-border`), **Ink Muted** (`colors.ink-muted`).
- **Warm Bone** (`colors.warm-bone`), **Paper Elevated** (`colors.paper-elevated`), **Paper Border** (`colors.paper-border`), **Paper Muted** (`colors.paper-muted`).

**The Alternating Band Rule.** Adjacent full-width bands never share the same surface polarity (`.surface-ink` vs `.surface-paper`).
**The Single Signal Rule.** Vermilion is the sole chromatic accent across surfaces.

## Typography

- **Display / Headline / Title:** `Bricolage Grotesque` (bold condensed headings, `-0.02em` to `-0.03em` tracking, balanced wrapping).
- **Body:** `Hanken Grotesk` (`1rem`–`1.125rem`, `65ch` max measure).
- **Label:** `JetBrains Mono` (`0.75rem`, tabular numerals for indices, epochs, and IST timestamps).

**The Mono Restraint Rule.** `JetBrains Mono` is reserved for indices, counters, and technical readouts—never prose.
**The Direct Heading Rule.** Sections open directly with their heading; never place tracked eyebrows above `<h1>` or `<h2>`.

## Layout

12-column responsive container (`max-width: 90rem`, inline gutter `clamp(1rem, 3.2vw, 3.5rem)`). Desktop (`1024px+`) enables sticky project stacking, 3D cover tilt, `quickTo` cover previews on `/projects`, and sliding nav indicator pills; touch/mobile (`< 1024px`) flows as clean single-column sections with a full-screen clip-path nav drawer.

## Elevation & Depth

**The Flat-By-Default Rule.** Surfaces separate via 1px hairline borders and stepped tones (`--ink-elevated`, `--paper-elevated`) rather than drop shadows. Only floating overlays (`Quick Jump` dialog and `/projects` cursor preview) cast elevation shadows (`shadow-2xl`).

## Shapes

1px structural dividers contrast with `16px` (`rounded-2xl`) entry cards, `12px` (`rounded-xl`) media frames, and `9999px` (`rounded-full`) pill actions and filter chips.

## Components

- **Buttons (`MagneticButton`, `CopyEmailButton`):** Full pills (`min-h-11`), subtle `active:scale-[0.98]` feedback, spring copy confirmation.
- **Navigation (`Header`, `MenuOverlay`, `UtilityCommandLayer`):** Sticky glass header with `AG` monogram, GSAP sliding nav pill, `ScrollTrigger` bottom progress gauge, centered `<Search /> + Command K` Quick Jump trigger (`Ctrl/Cmd + K`), and full-screen focus-trapped mobile drawer.
- **Interactive Modules (`HomeHero`, `SelectedWork`, `SkillsMarquee`, `TuiWorkbench`):** Interactive vector field canvas, `SplitText` glyph physics, `DrawSVG` cover & training curve animations, and `Draggable` inertia skill bands.

## Do's and Don'ts

### Do:
- **Do** source all portfolio content from `/content/*.ts` modules.
- **Do** alternate `.surface-ink` and `.surface-paper` bands and preserve `prefers-reduced-motion` parity.
- **Do** scope GSAP animations cleanly inside `useGSAP()`.

### Don'ts:
- **Don't** place eyebrow kickers above headings, phone numbers, fabricated metrics, or raw `TODO` strings.
- **Don't** shift a hovered hit target container itself (animate only inner elements or keep frames steady).
