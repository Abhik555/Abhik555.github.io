---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# Surface Brief: Portfolio (`/`, `/projects`, `/projects/[slug]`, `/experience`, `/about`, `/contact`)

- **Scope & Visitor Mode:** Experience (primary portfolio showcase for Abhik Ghosh, AI/ML engineer & full-stack developer, graduating 2027).
- **Audience & Job:** Technical recruiters and hiring engineers deciding within 10 seconds whether Abhik ships high-craft AI/ML and full-stack work, then drilling into case studies, timeline, résumé, and contact.
- **Constraints:** Static Next.js App Router (`cacheComponents: true`), GSAP (`SplitText`, `Flip`, `DrawSVGPlugin`, `ScrollTrigger`, `CustomEase`, `Observer`) + Lenis, no phone number anywhere, strict truthfulness (no fabricated metrics/URLs; suppress empty `TODO` fields), WCAG AA contrast, `prefers-reduced-motion` parity, Lighthouse mobile Perf >= 90 / A11y >= 95.
- **Unresolved Decisions:** User-supplied `TODO` values in `portfolio-master-prompt.md` Section 3.1 (Appiness Interactive role details, LinkedIn/GitHub/LeetCode URLs, domain, form endpoint, location label) and optional assets (`public/Abhik_Ghosh_Resume.pdf`, `public/portrait.jpg`, `public/projects/<slug>/` screenshots).

## Direction contract

THESIS: "The Index" — a precision engineering lab notebook crossed with an editorial monograph that indexes one AI/ML & full-stack engineer's shipped systems (`001`–`004`) rather than a generic card-grid developer portfolio or "archive" clone.
OWN-WORLD: Alternating deep ink (`oklch(0.16 0.01 150)`) and warm bone paper (`oklch(0.95 0.012 95)`) bands with a single vermilion signal accent (`oklch(0.67 0.20 38)`), Bricolage Grotesque display type, Hanken Grotesk body, Geist Mono tabular index labels, 12-column 8px-unit grid, and procedural project art (sketch-to-face contours, waveform, hand-landmark skeleton, weather geometry).
STORY: In the first viewport the visitor immediately reads Abhik Ghosh's name, AI/ML + full-stack positioning, availability, and interactive gradient-descent contour field, then downloads the résumé, initiates contact, or scrolls through velocity-reactive stack, selected entries (`001`–`004`), experience, and bio.
FIRST VIEWPORT: Full-bleed ink canvas with persistent 12-column header (monogram + 01–04 nav + Résumé pill), oversized SplitText character-masked `<h1>` ("ABHIK GHOSH") spanning the viewport width above role line, availability line, and two magnetic CTAs (`Download résumé`, `Say hello`), backed by a faint GPU-cheap cursor-reactive gradient-descent contour canvas.
FORM: Pinned whole by `portfolio-master-prompt.md` Section 6 ("The Index") on a code-led build path (no image comp generation requested; prompt specifies SVG/CSS/canvas procedural art). seed: none (pinned) — "Concept: 'The Index' ... dark-first. Alternate deep ink sections with warm bone ('paper') sections for rhythm ... ink oklch(0.16 0.01 150), paper oklch(0.95 0.012 95), vermilion oklch(0.67 0.20 38), Bricolage Grotesque / Hanken Grotesk / Geist Mono" (cross-checked against roll seed:407febc09b913024, reinforced by contour-layer discipline).
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
