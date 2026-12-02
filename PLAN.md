# Implementation Plan — Abhik Ghosh Portfolio ("The Index")

## Phase 0: Context and Plan
- [x] Run `impeccable context` and inspect Next.js 16 docs in `node_modules/next/dist/docs/`
- [x] Run single reference inspection of `https://mridul.design/` (1440px & 390px) and record `docs/reference-notes.md`
- [x] Create `PRODUCT.md`, run `concept-seed`, and write surface brief + Direction contract (`app/page.tsx`)
- [x] Create `ASSUMPTIONS.md` and `PLAN.md`

## Phase 1: Foundation
- [x] Install `gsap`, `@gsap/react`, `lenis`, `lucide-react` in one command and log exact versions
- [x] Verify/initialize CodeGraph (`codegraph init -i`, `codegraph status`, `codegraph hooks install`)
- [x] Configure `app/globals.css` OKLCH design tokens, `next/font` (`Bricolage_Grotesque`, `Hanken_Grotesk`, `Geist_Mono`), selection/scrollbar/focus styling
- [x] Create `lib/gsap.ts` (register `ScrollTrigger`, `SplitText`, `Flip`, `DrawSVGPlugin`, `CustomEase`, `Observer`), `lib/motion.ts`, `lib/utils.ts`
- [x] Create hooks (`useReducedMotion`, `useIsFinePointer`, `useIsomorphicLayoutEffect`, `useMagnetic`)
- [x] Create typed `/content/` schemas (`site.ts`, `profile.ts`, `experience.ts`, `projects.ts`, `certifications.ts`)
- [x] Build `ScrollProvider` (Lenis + GSAP ticker), `TransitionProvider` (`TransitionLink` + `TransitionHost`), `Preloader`, `Cursor`, `Header`, `MenuOverlay`, `Footer`, `SkipLink`
- [x] Run `tsc --noEmit`, `eslint .`, `next build`, and commit Phase 1

## Phase 2: Home (`/`)
- [x] Hero with viewport-wide `SplitText` character rise, role/availability lines, two magnetic CTAs, cursor-reactive gradient-descent contour canvas
- [x] Velocity-reactive infinite `SkillsMarquee` (`Observer` / `ScrollTrigger` skew + pause under reduced motion)
- [x] Selected work (`001`–`004`) stacked/pinned showcase with procedural SVG covers (`TransSketchGAN`, `SeriniBot`, `HandGesture`, `MaterialWeather`)
- [x] Experience teaser (Appiness + EXTION INFOTECH), scroll-scrubbed word-by-word About teaser, and Contact CTA with copy-to-clipboard email
- [x] Run `tsc --noEmit` and `eslint .`, commit Phase 2

## Phase 3: Projects (`/projects` & `/projects/[slug]`)
- [x] Build `/projects` index with category filter chips (`All`, `Machine learning`, `Full-stack`, `Mobile`) using GSAP `Flip`
- [x] Fine-pointer floating preview following cursor with `gsap.quickTo` and clip-path reveal; touch tap-to-open inline cover
- [x] Build `/projects/[slug]` with `generateStaticParams` for all 4 projects, Flip/curtain cover entry, meta grid, narrative sections, asset slot fallback, and Next Project hover-preview footer
- [x] Run `tsc --noEmit` and `eslint .`, commit Phase 3

## Phase 4: Experience & About (`/experience`, `/about`)
- [x] Build `/experience` with vertical scroll-scrubbed progress timeline (Appiness Interactive emphasized, EXTION INFOTECH, B.Tech), interactive certifications grid, one-shot stat count-ups (`9.8`, `4×`, `1st`), and résumé download
- [x] Build `/about` with 3-paragraph bio, portrait/monogram fallback, grouped interactive skill chips, and availability block
- [x] Run `tsc --noEmit` and `eslint .`, commit Phase 4

## Phase 5: Contact, 404, SEO (`/contact`, `/not-found`, metadata)
- [x] Build `/contact` with large copyable email, magnetic social links (suppressed cleanly when `TODO`), conditional form, live `Asia/Kolkata` clock, location label
- [x] Build on-brand `/not-found` with return link
- [x] Add per-page metadata, `app/opengraph-image.tsx`, `app/icon.tsx`, `app/apple-icon.tsx`, `app/sitemap.ts`, `app/robots.ts`, JSON-LD `Person` schema
- [x] Run `tsc --noEmit`, `eslint .`, `next build`, commit Phase 5

## Phase 6: Impeccable Refinement Passes
- [ ] Execute `typeset`, `layout`, `animate`, `adapt`, `harden`, `optimize`, `audit`, `critique`, `polish` in strict sequence with `impeccable detect` and fixes committed per step

## Phase 7: Final Verification & Handoff
- [ ] Run production server + browser pass across all routes at `1440px` and `390px` (preloader once, transitions, reduced motion, interactive states, no console errors)
- [ ] Run Lighthouse mobile on `/`, `/projects`, `/projects/transsketchgan`
- [ ] Write `DESIGN.md` (+ `.impeccable/design.json`) and `README.md`, tick `PLAN.md`, final commit, output <250-word final report
