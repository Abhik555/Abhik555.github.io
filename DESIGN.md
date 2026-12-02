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
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, monospace"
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

This design system models an engineer's body of work as a precision lab notebook crossed with an editorial monograph. Rather than using generic dark-mode glow or developer card templates, pages alternate rhythmically between deep forest-charcoal ink bands and warm bone paper bands, anchored by a single vermilion signal color and strict tabular numbering (`001`–`004` for work entries, `01`–`04` for primary navigation).

Motion is authored as material: a session-scoped ML training-run preloader draws a loss curve from epoch `000` to `100`, an interactive gradient-descent contour field reacts to fine pointer position in the hero, and page navigations run clipped curtain wipes or GSAP `Flip` cover handoffs.

**Key Characteristics:**
- Dark-first polarity alternating deep ink and warm bone paper per section band.
- Three-family typography pairing Bricolage Grotesque display, Hanken Grotesk UI/body, and Geist Mono tabular indices.
- Procedural geometric SVG covers per project that automatically yield to real screenshots in `public/projects/<slug>/`.
- Strict `prefers-reduced-motion` parity and 44px minimum touch targets across all controls.

## Colors

A restrained two-surface neutral system built in OKLCH with one high-chroma vermilion accent reserved for active navigation, index numerals, primary CTAs, and focus states.

### Primary
- **Vermilion Accent** (`colors.vermilion-accent`): Active navigation items, primary pill CTA fills, cursor states, DrawSVG loss curve, focus outlines (`outline: 2px solid`), and index numerals on dark ink bands.
- **Vermilion On Paper** (`colors.vermilion-on-paper`): Darkened vermilion variant used for index numerals and hover/active highlights on warm bone paper bands to preserve WCAG AA >= 4.5:1 text contrast.

### Neutral
- **Deep Ink** (`colors.deep-ink`): Primary canvas background, header/footer surface, transition curtain, and button foreground on accent pills.
- **Ink Elevated** (`colors.ink-elevated`): Elevated surface for stacked project entry cards, subject plate, and achievement stat blocks.
- **Ink Border** (`colors.ink-border`): 1px structural hairline dividers and pill outlines on dark bands.
- **Ink Muted** (`colors.ink-muted`): Secondary descriptions, inactive nav items, and metadata captions on ink surfaces.
- **Warm Bone** (`colors.warm-bone`): Primary foreground text on ink bands and alternating light paper band ground.
- **Paper Elevated** (`colors.paper-elevated`): Highlighted current-role timeline card and form field surfaces on paper bands.
- **Paper Border** (`colors.paper-border`): 1px structural dividers and chip outlines on paper bands.
- **Paper Muted** (`colors.paper-muted`): Secondary descriptions and dates on warm bone paper bands.

### Named Rules
**The Alternating Band Rule.** Adjacent full-width bands never share the same ground polarity; sections alternate between `.surface-ink` and `.surface-paper` so page rhythm reads without heavy drop shadows.
**The Single Signal Rule.** Vermilion is the only chromatic accent; never introduce secondary gradients, neon glows, or decorative halos.

## Typography

**Display Font:** `Bricolage Grotesque` (with system sans fallback)
**Body Font:** `Hanken Grotesk` (with system sans fallback)
**Label/Mono Font:** `Geist Mono` (with monospace fallback)

**Character:** Expressive, slightly condensed geometric display headings paired with crisp grotesque prose and tabular monospace reserved exclusively for numeric indices, epoch counters, and IST timestamps.

### Hierarchy
- **Display** (700, `clamp(3.15rem, 11.2vw, 9.25rem)`, `lineHeight: 0.9`, `-0.03em`): Home hero `<h1>` ("Abhik Ghosh").
- **Headline** (700, `clamp(2.25rem, 4.2vw, 4.5rem)`, `lineHeight: 1.05`, `-0.025em`): Route `<h1>` headings (`Projects`, `Experience`, `Contact`) and section headers.
- **Title** (600, `clamp(1.5rem, 2.2vw, 2.25rem)`, `lineHeight: 1.15`, `-0.02em`): Project entry titles, organization names, and case-study subsections.
- **Body** (400, `1rem`–`1.125rem`, `lineHeight: 1.65`, `65ch` max measure): Case-study prose, summaries, experience bullets, and technology stack pills.
- **Label** (500, `0.75rem`, `letterSpacing: 0.14em`, uppercase, `font-variant-numeric: tabular-nums`): Numeric indices (`001`–`004`, `01`–`04`), epoch counters, and live IST time.

### Named Rules
**The Mono Restraint Rule.** `Geist Mono` is reserved for index numerals, counters, and timestamps—never used as decorative costume for prose or technology stack tags.
**The Direct Heading Rule.** Headings open their section directly; never place tracked uppercase eyebrow kickers above `<h1>` or `<h2>`.

## Layout

12-column responsive grid (`max-width: 90rem`, fluid inline gutter `clamp(1rem, 3.2vw, 3.5rem)`) built on an 8px base unit. Desktop (`1024px+`, fine pointer) supports sticky stacked project cards on `/` and floating `quickTo` cover previews on `/projects`; mobile (`360px`–`1023px`) flows as an unpinned single-column stack with an inline preview disclosure on `/projects` and full-screen focus-trapped menu overlay.

## Elevation & Depth

Surface depth is flat and architectural—conveyed through 1px border hairlines (`--ink-border`, `--paper-border`) and surface stepping (`--ink` -> `--ink-elevated`, `--paper` -> `--paper-elevated`) rather than drop shadows. Only the floating cursor-tracking preview on `/projects` uses an elevation shadow (`shadow-2xl`) because it floats above document flow.

### Named Rules
**The Flat-By-Default Rule.** Rest-state cards use a single 1px border and stepped surface tone with zero box shadows.

## Shapes

Sharp structural rules (horizontal `1px` dividers across lists and timelines) contrast with rounded `16px` (`rounded-2xl`) editorial entry cards, `12px` (`rounded-xl`) project cover frames, and full `9999px` (`rounded-full`) pill buttons and filter chips.

## Components

### Buttons
- **Shape:** Full pill (`9999px` radius), minimum `44px` height for touch accessibility.
- **Primary:** Solid vermilion fill with deep ink text (`padding: 10px 20px`), paired with subtle magnetic pull on fine pointers (`useMagnetic`).
- **Secondary:** Transparent fill with 1px `--surface-border` hairline; shifts border and text to `--surface-accent` on hover/focus.

### Chips
- **Style:** Pill outline (`1px solid`), `12px`–`14px` text in `Hanken Grotesk`.
- **State:** Selected category filter (`aria-pressed="true"`) fills solid vermilion (`--accent`) with ink text; skill stack tags remain passive bordered pills.

### Cards / Containers
- **Corner Style:** `16px` (`rounded-2xl`) for stacked project entries, timeline cards, and stat blocks; `12px` (`rounded-xl`) for project cover frames.
- **Border:** `1px solid` semantic border (`--ink-border` or `--paper-border`), highlighting to `--surface-accent` on emphasized current-role entry or hover.
- **Internal Padding:** `24px` mobile to `32px` desktop.

### Navigation
- **Style:** Sticky top bar (`h-16 sm:h-[4.5rem]`) with `AG` monogram box, `Abhik Ghosh` wordmark, numbered `01`–`04` links (`aria-current="page"` in vermilion), and Résumé download pill. Mobile opens a focus-trapped full-screen ink overlay with staggered link entrance.

### Procedural Project Covers (`ProjectCover`)
- Vector geometric artworks (`16:10` or `16:9` aspect) tailored per project (`transsketchgan` split face contours, `serinibot` dialogue harmonics, `hand-gesture` 21-keypoint topology, `material-weather` isobar geometry) with top-left `00X` badge; automatically replaced when `public/projects/<slug>/cover.*` exists.

## Do's and Don'ts

### Do:
- **Do** keep all written copy in `/content/*.ts` data modules and pass typed props into components.
- **Do** alternate `.surface-ink` and `.surface-paper` bands across routes and respect `prefers-reduced-motion` with `>= 0.56` text contrast at rest.
- **Do** animate only `transform`, `opacity`, and `clip-path` inside `useGSAP()` scopes.

### Don't:
- **Don't** place tracked uppercase kickers or eyebrows above headings.
- **Don't** display phone numbers, fabricated metrics, or raw `TODO` strings in rendered UI.
- **Don't** move a hovered card container itself on hover (`hover:-translate-y-*` belongs only on an inner surface child, never the hit target).
