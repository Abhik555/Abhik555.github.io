# MASTER PROMPT — Abhik Ghosh Portfolio (GSAP · Next.js · Impeccable · CodeGraph)

> Paste everything below the line into the Antigravity agent as the first message.
> Before pasting, fill the **FILL BEFORE RUNNING** block in section 3 (Appiness role details + your links). Everything else is ready.

---

## 0. ROLE AND MISSION

You are a senior creative developer and motion designer. Build a production-grade, animated, interactive personal portfolio website for **Abhik Ghosh**, a final-year B.Tech Computer Science (AI) student seeking his first full-time role in AI/ML engineering and full-stack development.

The site must make a recruiter or hiring engineer think "this person ships and has taste" within ten seconds, and must make his work, experience, background and contact details trivially easy to reach.

Deliver a finished, deployable site in one continuous run. Do not stop to ask questions. When something is ambiguous, apply the documented default, log it in `ASSUMPTIONS.md` (one line each), and continue.

---

## 1. NON-NEGOTIABLE OPERATING RULES (token and time discipline)

These rules exist to keep the run cheap, fast and correct. Follow them for the entire run.

1. **Use CodeGraph for all code exploration once code exists.**
   - Setup (do this right after scaffolding in Phase 1, not before; an empty repo has nothing to index): follow the installer in the CodeGraph README (github.com/colbymchenry/codegraph). It auto-detects Antigravity and configures the MCP server. Then run `codegraph init -i` in the project root, confirm with `codegraph status`, and install the git hook (`codegraph hooks install`) so the graph stays in sync.
   - Afterwards, prefer the CodeGraph MCP tools (`codegraph_search`, `codegraph_context`, `codegraph_node`, `codegraph_callers`, `codegraph_callees`, `codegraph_impact`, `codegraph_explore`) over grep, glob, directory listings or whole-file reads. Read a full file only when you are about to edit it and CodeGraph's node view is insufficient.
   - If CodeGraph fails to install or index after one retry, log it in `ASSUMPTIONS.md` and continue with targeted file reads. Never loop on tooling problems.
2. **Plan once, then execute.** Phase 0 produces `PLAN.md` (a checklist of milestones). Tick items off as you go. Do not re-plan unless a blocker forces it.
3. **Content lives in typed data files, components only render.** Never inline copy into components. This keeps edits cheap and prevents re-reading large files.
4. **Edit, do not rewrite.** Use targeted edits for changes. Never regenerate a whole file to change a few lines. Never re-read a file you just wrote.
5. **Batch.** Create related files in a single step. Install all dependencies in a single command.
6. **Silence in chat.** No running commentary, no pasting file contents into chat, no restating this prompt. Report only at milestone boundaries (one or two lines) and at the end (section 14).
7. **Minimal testing policy** (see section 12). No unit test suites, no e2e suites, no per-component browser checks. Static checks every milestone; one visual/browser pass at the end.
8. **Commit at every milestone** with a conventional message (`feat: ...`, `chore: ...`). Initialise git in Phase 1.
9. **If you ever need to show me code in chat, show the complete file, never a diff.**
10. **Never fabricate.** No invented metrics, clients, testimonials, quotes, links, dates or project outcomes. If a fact is not in section 3 or the resume content below, leave a clearly marked `TODO` in the data file and list it in the final report.

---

## 2. TOOLS AND HOW TO USE THEM

### 2.1 Impeccable (design skill)
Impeccable is installed as a skill and exposes its commands through `/impeccable <command> [target]`. Run `/impeccable` alone once to list the commands available in the installed version; if a command named below does not exist, use the closest equivalent and log it.

Use this exact sequence (do not run every command together; Impeccable's own guidance warns that stacking enhancement commands produces overwhelming designs):

| Step | Command | Purpose |
|---|---|---|
| 1 | `/impeccable init` (older versions: `/teach-impeccable`) | Capture design context once. Use sections 4, 5 and 6 of this prompt as the answers. Do not ask me; answer from this prompt. |
| 2 | `/impeccable shape portfolio` | Produce the structured design brief for the site before any UI code. |
| 3 | `/impeccable craft` | Build the foundation and pages against the brief (Phases 1 to 5). |
| 4 | `/impeccable typeset` | Verify type scale, pairing, fluid sizing, hierarchy. |
| 5 | `/impeccable layout` | Fix spacing rhythm and composition. |
| 6 | `/impeccable animate` | Review motion for purpose, easing consistency, choreography. This is the single enhancement command allowed. Skip `bolder`, `colorize`, `delight`, `overdrive` unless the critique step shows a specific gap. |
| 7 | `/impeccable adapt` | Responsive and touch behaviour. |
| 8 | `/impeccable harden` | Edge cases: reduced motion, no-JS, slow network, long text, missing images, route changes. |
| 9 | `/impeccable optimize` | Performance pass. |
| 10 | `/impeccable audit` | Accessibility, performance, theming, responsive and anti-pattern checks. Fix every P0/P1 finding. |
| 11 | `/impeccable critique` | UX review. Fix only the top 5 findings. |
| 12 | `/impeccable polish` | Final pass. Run last, once. |

Pass a focused target to each command (for example `/impeccable audit projects-index`) when the output would otherwise be broad. Respect Impeccable's anti-pattern list; section 6.4 adds site-specific bans.

### 2.2 GSAP
- Install the `gsap` package (GSAP is now fully free including its former Club plugins; confirm the installed version exposes `SplitText`, `Flip`, `DrawSVGPlugin`, `ScrollTrigger`, `CustomEase`, `Observer` and log the version).
- Use `@gsap/react` and its `useGSAP()` hook for every component animation (scoped, auto-cleaned).
- Register plugins exactly once in `lib/gsap.ts`.

### 2.3 Reference-site study (browser)
The reference site renders on the client, so static fetching yields almost nothing. Use the browser tool for **one** structured inspection of `https://mridul.design/` (desktop viewport, then once at 390px width). See section 5. Record findings in `docs/reference-notes.md` (max 60 lines), then close the tab and do not revisit it.

---

## 3. CANDIDATE DATA (source of truth)

### 3.1 FILL BEFORE RUNNING (the user completes this block; if any field still reads `TODO`, build with the placeholder, mark it in the data file, and list it in the final report)

```
APPINESS_ROLE_TITLE:      TODO   (exact title from LinkedIn)
APPINESS_EMPLOYMENT_TYPE: TODO   (Full-time / Intern / Contract)
APPINESS_START:           TODO   (Mon YYYY) – Present
APPINESS_LOCATION_MODE:   TODO   (e.g., Bengaluru, India · On-site/Hybrid/Remote)
APPINESS_BULLETS:         TODO   (3 to 5 outcome-first bullets copied from LinkedIn; no client names unless I confirm they are public)
APPINESS_STACK:           TODO   (tools and technologies used)
LINKEDIN_URL:             TODO
GITHUB_URL:               TODO
LEETCODE_URL:             TODO
PERSONAL_SITE_URL:        TODO   (optional)
SITE_DOMAIN:              TODO   (used for canonical URLs and OG; default http://localhost:3000 until set)
CONTACT_FORM_ENDPOINT:    TODO   (optional Formspree/Web3Forms URL; if blank, use mailto + copy-email only)
LOCATION_LABEL:           TODO   (shown on contact page, e.g., "Bengaluru, India")
AVAILABILITY_LINE:        Open to full-time roles in AI/ML and full-stack engineering.
```

Context you may rely on for Appiness Interactive (public information only): Bengaluru-based digital product, UX and marketing agency, founded 2011. Do not claim anything about its clients or my work there beyond what I list above. If you can open my public LinkedIn without a login wall, you may use it to confirm the fields above; if you hit a login wall, do not retry or work around it. Use the placeholders.

### 3.2 Identity
- Name: **Abhik Ghosh** (online handle: Abthedev; use it only where a handle reads naturally, such as the footer colophon or monogram)
- Positioning: AI/ML engineer and full-stack developer, final-year B.Tech, graduating 2027
- Email: abhik555@hotmail.com
- **Do not display my phone number anywhere on the site** (spam and privacy). Email, LinkedIn, GitHub and LeetCode only.
- Résumé: copy the provided `Abhik_Ghosh_Resume.pdf` to `public/Abhik_Ghosh_Resume.pdf` and link it as the download.

### 3.3 Education
- B.Tech, Computer Science and Engineering (Artificial Intelligence), Bennett University, Greater Noida, Uttar Pradesh. Sep 2023 to Sep 2027 (expected).
- CGPA 9.8. Four-time Dean's List award winner.
- (School-level education is intentionally omitted from the site.)

### 3.4 Experience
1. **Current:** Appiness Interactive, from the FILL block above.
2. **Artificial Intelligence Intern**, EXTION INFOTECH, Remote, June 2024 to July 2024. Developed projects using deep learning and machine learning with Python, TensorFlow and PyTorch.

### 3.5 Projects (all four become case studies; order shown is the display order)
1. **TransSketchGAN: A Sketch-to-Image Generator** (March 2026). Python, PyTorch, PyTorch Lightning, FastAPI, React.
   - Multi-modal GAN that generates faces from sketches plus text descriptions using AdaIN conditioning.
   - Stable GAN training with hinge loss, spectral normalisation, EMA, gradient accumulation and FP16 mixed precision on PyTorch Lightning.
   - Full-stack inference app with FastAPI and React.
2. **SeriniBot** (April 2025). Python, PyTorch, FastAPI, React (Next.js).
   - AI-powered, empathetic support assistant using a fine-tuned transformer model.
   - Full-stack: React frontend, FastAPI backend. Designed to be lightweight and easy to deploy locally.
3. **Hand Gesture Recognition and Survey Application** (December 2024). Python, PyTorch, Dart, Flutter.
   - CNN models for hand gesture classification trained on the HaGRID dataset, with a companion mobile app that collects survey data.
   - On-device private inference and a CNN for real-time image classification.
4. **Material Weather** (July 2025). Flutter, Dart, Bloc.
   - Modern, Material-design-inspired weather app. Bloc state-management architecture with GetX dependency injection.

Case-study copy rule: expand only from the bullets above (problem, approach, stack, what I built, links). No invented numbers. Where results, screenshots, demo videos or repository links are missing, render an elegant "in progress" slot that disappears automatically once the asset exists in `public/projects/<slug>/` or the URL is filled in the data file.

### 3.6 Skills
- Languages: Java, Python, C/C++, SQL (MySQL), JavaScript, HTML/CSS, Go, Dart
- Frameworks: React, Node.js, FastAPI, TensorFlow, PyTorch, Flutter, Bloc
- Tools: Git, VS Code, PyCharm, IntelliJ, Eclipse, Docker, AWS
- Soft skills: omit from the site (low signal). Show them nowhere.

### 3.7 Certifications (newest first)
- AWS Certified Cloud Practitioner, Amazon Web Services, Apr 2026
- Introduction to Docker and Containers, Coursera/Pearson, Jan 2026
- Generative AI Engineering with LLMs Specialization, Coursera/IBM, Jul 2025
- Machine Learning Specialization, Coursera, Dec 2024
- Programming in C++ Specialization, Coursera, Sep 2024
- Artificial Intelligence A-Z (PyTorch), Udemy, Jul 2024

### 3.8 Achievements
- 9.8 CGPA at Bennett University
- Four-time Dean's List Award Winner
- First place, Bug Spray (bug identification and rectification contest)

### 3.9 Voice for all written copy
First person, plain, confident, specific, short sentences. No buzzwords ("passionate", "results-driven", "synergy", "cutting-edge"). No greeting emoji. No exclamation marks. Write the hero line, about bio, section intros and microcopy yourself within these constraints, drawing only on facts in this section.

---

## 4. SITE MAP AND PAGE REQUIREMENTS

Routes (Next.js App Router, statically generated):

| Route | Purpose |
|---|---|
| `/` | Home: hero, skills marquee, selected work, experience teaser, about teaser, contact call-to-action |
| `/projects` | Project index with filter and hover preview |
| `/projects/[slug]` | Case study (4 pages via `generateStaticParams`) |
| `/experience` | Timeline of work, education, certifications, achievements |
| `/about` | Bio, stack, interests/what I am looking for |
| `/contact` | Email, links, optional form, local time |
| `/not-found` | On-brand 404 with a route back |

Global elements: persistent header (wordmark, numbered nav, résumé button), full-screen menu overlay on small screens, footer with links and colophon, skip link, custom cursor (fine pointers only), page-transition layer, preloader (once per session).

### 4.1 Home
1. **Hero:** oversized name as the dominant typographic element, split into characters with SplitText masks for a staggered rise; role line ("AI/ML engineer · Full-stack developer"); availability line; two magnetic buttons (Download résumé, Say hello); subtle ambient motion element tied to the concept in section 6.1 (not a generic particle field).
2. **Skills marquee:** infinite horizontal marquee whose speed and skew respond to scroll velocity (ScrollTrigger velocity or Observer). Pauses under reduced motion.
3. **Selected work:** the four projects as large stacked cards or rows with scroll-driven scale/parallax; each links to its case study through the shared transition. Desktop may pin; mobile must not pin.
4. **Experience teaser:** current role plus the intern role as two lines with an arrow to `/experience`.
5. **About teaser:** one paragraph with word-by-word scroll-scrubbed reveal, link to `/about`.
6. **Contact call-to-action:** huge email link, copy-to-clipboard micro-interaction, social links.

### 4.2 Projects index
- List rows: index number, title, stack, year. Hover (fine pointer) dims siblings and shows a floating cover preview that follows the cursor with `gsap.quickTo` and a clip-path reveal. Touch devices get tap-to-open with an inline cover.
- Filter chips (All, Machine learning, Full-stack, Mobile) reorder/filter with GSAP Flip.
- Each project is tagged with categories in the data file (TransSketchGAN: ML + Full-stack; SeriniBot: ML + Full-stack; Hand Gesture: ML + Mobile; Material Weather: Mobile).

### 4.3 Case study
- Hero with cover (Flip-transitioned from the index when navigating from `/projects`; plain fade otherwise), title, one-line summary.
- Meta grid: role, year, stack, links (GitHub, live demo when present).
- Narrative sections: overview, what I built, technical decisions, stack. Scroll-triggered text and image reveals.
- Footer block: "Next project" large link that previews the next cover on hover.

### 4.4 Experience
- Vertical timeline with a scroll-scrubbed progress line (ScrollTrigger scrub). Entries: Appiness Interactive (current, visually emphasised), EXTION INFOTECH, B.Tech.
- Certifications as a compact interactive grid (hover lifts and reveals issuer/date).
- Achievements as three large stat blocks with count-up (CGPA 9.8, "4×" Dean's List, "1st" Bug Spray). Count-up triggers once on enter.
- Résumé download button.

### 4.5 About
- Bio (three short paragraphs: who I am and what I build, how I work, what I am looking for next), portrait slot (graceful monogram fallback if no image exists at `public/portrait.jpg`), skills grouped by category as interactive chips, a short "what I am looking for" block that reuses the availability line.

### 4.6 Contact
- Large copyable email, LinkedIn/GitHub/LeetCode links with magnetic hover, optional form (only rendered if `CONTACT_FORM_ENDPOINT` is set; client-side validation, accessible error and success states), live local-time clock using `Intl.DateTimeFormat` with `timeZone: "Asia/Kolkata"`, location label.

### 4.7 Stretch (build only if all must-haves pass and budget remains; otherwise skip silently)
Command palette on `/` or `Cmd/Ctrl+K` for navigation; font-variation hover effect on the wordmark.

---

## 5. REFERENCE: WHAT TO TAKE FROM mridul.design (concept only)

### 5.1 What I could verify without rendering the site
The static page exposes only: a branded loading screen reading "Loading the archive", a notice "Best experienced on desktop. You can still explore everything here.", a very large two-part name wordmark, two header actions (Résumé and Let's talk), and a year footer. Everything else is client-rendered. The concept this implies: an immersive, desktop-first, motion-led "archive" with a deliberate entrance, huge typography, and a minimal header.

### 5.2 Your inspection task (once, in the browser)
Inspect the live site on desktop and note, in `docs/reference-notes.md`, the interaction patterns only (never colors, fonts, copy, imagery, code or exact layout): preloader behaviour and duration; hero entrance choreography; cursor behaviour; scroll feel (smooth scroll, pinning, parallax); how navigation and page transitions work; project browsing mechanics; hover states; mobile fallback. Mark each as `observed` or `inferred`. If something cannot be determined, write `unknown` and design your own.

### 5.3 Originality rules
- Do **not** reuse its color scheme, typefaces, copy, layout grid, imagery, asset names, or code.
- Do **not** reuse its wording ("archive", "Let's talk"). Use this site's own language (section 6.1).
- The takeaway is the *category of experience*: a theatrical entrance, giant type, a smooth, choreographed, cursor-aware browsing experience with seamless page transitions. Execute that with this site's own identity.

---

## 6. DESIGN DIRECTION

### 6.1 Concept: "The Index"
The site is a precision instrument that indexes one engineer's work: a cross between a research lab notebook and an editorial magazine. It must feel authored, not templated.
- Numbering everywhere (001 to 004 for projects, 01 to 04 for nav) with mono metadata labels.
- The ML motif is quiet and meaningful, not decorative: the preloader is a training run (an epoch counter climbing 000 to 100 while a loss curve draws itself with DrawSVG, then settles); the hero's ambient element is a faint generative field that reacts to cursor position (a gradient-descent-style contour or dot-grid that warps toward the pointer). Keep it GPU-cheap (CSS/SVG or a single small canvas; no WebGL unless profiling shows headroom).
- Vocabulary for microcopy: "Index", "Entry", "Run", "Log", "Contact". No "archive".

### 6.2 Visual system (defaults; refine through `/impeccable shape`, but log any departure and why)
- **Theme:** dark-first. Alternate deep ink sections with warm bone ("paper") sections for rhythm. No theme toggle.
- **Color (OKLCH tokens in CSS variables):** ink `oklch(0.16 0.01 150)`, paper `oklch(0.95 0.012 95)`, muted text tones derived from these, one signal accent vermilion `oklch(0.67 0.20 38)` used sparingly (cursor states, active nav, key numerals, focus ring). Verify WCAG AA contrast for every text/background pair, including the accent on both ink and paper.
- **Type:** display and body from a distinctive variable grotesque pair (default: Bricolage Grotesque for display; Hanken Grotesk for body), mono for metadata (default: Geist Mono). Load through `next/font` (self-hosted, subset, no layout shift). Fluid type scale with `clamp()`. Hero name sized to fill the viewport width. `/impeccable typeset` may swap families if it finds a better fit; keep to at most three families.
- **Spacing and grid:** 12-column grid, 8px base unit, generous negative space, strong alignment to a few vertical rails.
- **Imagery:** no stock photos. Project covers are procedural, per-project generated art (SVG/CSS/canvas) that hints at each project (sketch-to-face morph lines for TransSketchGAN; conversational waveform for SeriniBot; gesture landmark skeleton for Hand Gesture; weather-card geometry for Material Weather). Real screenshots replace them automatically when present.

### 6.3 Motion language (define once in `lib/motion.ts`, use everywhere)
- Three durations (fast 0.3s, base 0.7s, slow 1.2s) and a small easing set (one expressive `expo.out`-style ease defined via `CustomEase`, one `power3.inOut` for transitions, one linear for scrubbed motion).
- Choreography rules: one hero moment per view; stagger 0.04 to 0.08s; entrances rise 24 to 60px with mask or clip reveal; exits are faster than entrances; nothing animates without a purpose (orientation, feedback, hierarchy, or delight at a key moment).
- **Animate only `transform`, `opacity`, `clip-path` and `filter` where unavoidable.** Never animate `width`, `height`, `top`, `left`, `margin` or box-shadow blur on scroll.

### 6.4 Bans (in addition to Impeccable's anti-patterns)
Purple-to-blue gradients, glassmorphism card stacks, glowing neon on black, emoji as icons, "Hi, I'm Abhik 👋", lorem ipsum, fake testimonials, generic bento grids, floating 3D blobs, Inter/Roboto/Arial/system defaults as display type, identical card grids repeated down the page, parallax on everything, any text under 14px that is not a mono label, autoplaying sound.

---

## 7. TECHNICAL ARCHITECTURE

### 7.1 Stack (pin exact versions at install time; log them)
- Next.js (latest stable, App Router) + TypeScript (strict) + React
- Tailwind CSS (v4) with design tokens in CSS variables, or CSS Modules if you judge it cleaner; choose one and stay consistent
- `gsap` and `@gsap/react`; `lenis` for smooth scrolling
- `next/font`, `next/image`, `next/og` (OG image), `next-sitemap` or the built-in sitemap/robots route handlers
- ESLint + Prettier with the Next.js config
- No heavy UI libraries. No Framer Motion. No Three.js unless the section 6.1 ambient element clearly requires it.

### 7.2 Folder structure
```
/app                (routes, layout.tsx, template or transition host)
/components         (ui/, layout/, sections/, motion/, covers/)
/content            (profile.ts, experience.ts, projects.ts, certifications.ts, site.ts)
/lib                (gsap.ts, motion.ts, lenis.ts, utils.ts)
/hooks              (useReducedMotion, useIsFinePointer, useIsomorphicLayoutEffect)
/public             (Abhik_Ghosh_Resume.pdf, projects/<slug>/, favicon)
/docs               (reference-notes.md)
PLAN.md  ASSUMPTIONS.md  README.md
```
All typed content in `/content`. Components receive typed props; no string literals of copy in components except UI labels.

### 7.3 Animation architecture
- `lib/gsap.ts`: register `ScrollTrigger`, `SplitText`, `Flip`, `DrawSVGPlugin`, `CustomEase`, `Observer` once. Export the configured `gsap`.
- Smooth scroll: Lenis with `autoRaf: false`, driven by `gsap.ticker.add`, `gsap.ticker.lagSmoothing(0)`, and `lenis.on("scroll", ScrollTrigger.update)`. Provide a `ScrollProvider` that creates and destroys Lenis, exposes `scrollTo` and stop/start (used by the preloader, menu overlay and transitions). Disable Lenis smoothing entirely under `prefers-reduced-motion`.
- All component animations use `useGSAP(() => {...}, { scope })`; event-driven animations use `contextSafe`. No bare `gsap.to` in effects. Everything is cleaned up automatically on unmount.
- Responsive and accessibility branches use `gsap.matchMedia()` with named conditions: `desktop (min-width: 1024px) and (pointer: fine)`, `mobile`, and `reduceMotion`. Under `reduceMotion`, replace motion with simple opacity fades of 0.2s or no animation, never leave content hidden.
- `SplitText` usage: split after `document.fonts.ready`, use `autoSplit` + `onSplit` so resize re-splits cleanly, `aria-label` on the original element with split output `aria-hidden` where needed, and revert on cleanup.
- Cursor: one `Cursor` component using `gsap.quickTo` for x/y, state changes (default, link, project "View", drag, hidden on touch) driven by `data-cursor` attributes via event delegation (a single listener, not one per element). Render only on `(pointer: fine)`.
- Magnetic buttons: shared `useMagnetic` hook with `quickTo`, strength capped, disabled on coarse pointers and reduced motion.
- `ScrollTrigger.config({ ignoreMobileResize: true })`; call `ScrollTrigger.refresh()` after fonts and images that affect layout settle; never create ScrollTriggers outside `useGSAP` scope.
- Pinned sections only on `desktop`. Use `anticipatePin` and `pinSpacing` correctly; no pins nested in transformed parents.

### 7.4 Page transitions (App Router)
Build a `TransitionLink` + `TransitionHost` pattern:
1. `TransitionLink` intercepts same-origin clicks (respecting modifier keys, target, and `download`), starts the exit timeline (curtain wipe in `clip-path` with the destination's numbered label), then calls `router.push`.
2. When `usePathname()` changes, `TransitionHost` scrolls to top instantly (Lenis `immediate`), runs the enter timeline (curtain lifts; hero content staggers in), then kills leftover ScrollTriggers and calls `ScrollTrigger.refresh()`.
3. Project index to case study uses GSAP Flip to carry the cover image from list position to case-study hero when the source element exists; otherwise use the curtain.
4. Guard against double-clicks and rapid navigation (a lock flag); browser back/forward must also play a shortened enter transition and never leave the curtain stuck.
5. Move focus to the page `<h1>` (tabindex -1) after each transition and announce the new page title through an `aria-live="polite"` region.
6. Under `reduceMotion`, skip the curtain and do a 0.2s crossfade.

### 7.5 Preloader
- Once per session (`sessionStorage`); never on repeat navigations. Max visible duration 2.2s (real asset readiness may shorten it; never extend it artificially). Skip button visible after 0.6s. Under `reduceMotion` or when the flag is set, render nothing.
- The first paint must contain real, crawlable HTML content (the h1 and primary copy); the preloader is an overlay on top of it, so LCP and SEO are not blocked. Scroll is locked while it plays and always released, including on error.

### 7.6 Responsive strategy
Desktop-first for the choreography, but **every page must be fully usable and visually finished** at 360px, 390px, 768px, 1024px, 1440px and 1920px. On touch: no hover dependencies, no custom cursor, no pinned sections, simplified marquee, tap targets at least 44px, menu overlay with staggered links. Fluid type and spacing via `clamp()`.

### 7.7 Performance budget (enforced in section 12)
- Lighthouse mobile: Performance at least 90, Accessibility at least 95, Best Practices at least 95, SEO at least 95. (A preloader and heavy motion make 100 unrealistic; do not sacrifice motion quality for the last few points, but do not miss these thresholds.)
- LCP under 2.5s, CLS under 0.1, INP under 200ms on a mid-range mobile profile.
- Initial JS (gzipped) as small as practical; dynamic-import non-critical GSAP plugins and below-the-fold sections; no layout-affecting animation; images through `next/image` in AVIF/WebP with explicit dimensions and `priority` only on the hero asset; fonts via `next/font` with `display: swap` and subsetting.
- Maintain 60fps feel: if any scroll effect drops frames in the end-of-run check, simplify it rather than optimise it endlessly.

### 7.8 Accessibility (built in, then verified by `/impeccable audit`)
Semantic landmarks, one `h1` per page, visible focus states using the accent, full keyboard navigation (menu overlay traps focus and closes on Escape), skip link, `prefers-reduced-motion` honoured everywhere, motion never conveys information alone, all interactive elements have accessible names, alt text for every image, color contrast AA, form errors announced, no content that exists only on hover.

### 7.9 SEO and sharing
Per-page `metadata` (title template, description, canonical, Open Graph, Twitter card), generated OG image via `next/og` (name, role, accent mark), JSON-LD `Person` schema on the home page, `sitemap.xml`, `robots.txt`, favicon and Apple touch icon as a monogram (AG), `theme-color`.

---

## 8. PHASED EXECUTION PLAN (milestones; commit after each)

**Phase 0: Context and plan (no UI code).**
Run `/impeccable init` and `/impeccable shape portfolio` using sections 4 to 6 as answers. Perform the single reference inspection (section 5.2). Write `PLAN.md` (milestones as a checklist), `ASSUMPTIONS.md`, and `docs/reference-notes.md`.

**Phase 1: Foundation.**
Scaffold Next.js (TypeScript, Tailwind, ESLint, App Router, no `src/` directory unless you prefer it), install all dependencies in one command, initialise git, install and index CodeGraph, create folder structure, design tokens, fonts, `lib/gsap.ts`, `lib/motion.ts`, Lenis provider, `useGSAP` conventions, header, footer, menu overlay, cursor, preloader, `TransitionLink`/`TransitionHost`, skip link, `/content` typed schemas populated from section 3. Static checks, commit.

**Phase 2: Home.** Sections 4.1 in order, with procedural covers for all four projects. Static checks, commit.

**Phase 3: Projects.** Index with hover preview and Flip filter; `[slug]` case studies with `generateStaticParams`; next-project footer. Static checks, commit.

**Phase 4: Experience and About.** Timeline with scrubbed progress, certifications grid, stat count-ups, bio, chips. Static checks, commit.

**Phase 5: Contact, 404, SEO.** Contact page and form logic, 404, metadata, OG image, JSON-LD, sitemap, robots, icons. Static checks, commit.

**Phase 6: Impeccable refinement passes.** Run steps 4 to 12 from section 2.1 in order, applying fixes after each. Commit after each command's fixes.

**Phase 7: Final verification and handoff.** Section 12 checks, `README.md` (how to run, how to edit content, how to add a project, how to deploy to Vercel, environment variables), final report (section 14).

---

## 9. CONTENT FILE CONTRACT (so edits stay one-file changes)

`/content/projects.ts` exports a typed array with: `slug`, `index` (001 to 004), `title`, `summary`, `year`, `categories[]`, `stack[]`, `role`, `sections[]` (title + paragraphs), `links` (`github?`, `demo?`), `cover` (`{ type: "procedural", variant } | { type: "image", src }`), `featured` (boolean). The UI checks for optional fields and renders graceful placeholders.

`/content/experience.ts` exports typed entries (`org`, `title`, `type`, `start`, `end | "Present"`, `location`, `bullets[]`, `stack[]`, `todo?: string[]`). Any entry with `todo` shows no visible "TODO" text on the live site: it simply omits the empty parts. The final report lists them.

`/content/site.ts`: name, handle, role line, availability line, email, social URLs, location label, domain, form endpoint, nav items.

---

## 10. QUALITY BAR (what "perfect" means here)

- It looks designed by a person with a point of view, not generated.
- Every animation has a reason, a consistent ease and duration, and degrades gracefully.
- Nothing flickers, jumps, double-fires, or leaves content invisible, even on fast navigation, resize, back/forward, hot reload, or reduced motion.
- All four case studies, the experience page, about page and contact page are real, complete, and truthful.
- Lighthouse and accessibility thresholds in 7.7 are met.
- No console errors or warnings in production build.

---

## 11. DEFAULTS FOR AMBIGUITY (apply, log, continue)

- Missing portrait: monogram fallback.
- Missing GitHub/demo links: hide those buttons.
- Missing Appiness details: render the entry with title "TODO" suppressed, omit empty fields; list in final report.
- Missing domain: use `http://localhost:3000` for canonical, and flag it.
- Conflicting instruction between this prompt and Impeccable's guidance: prefer this prompt on content, scope and performance; prefer Impeccable on typography, spacing and anti-patterns.
- A feature risks the performance budget: simplify the feature.

---

## 12. MINIMAL TESTING POLICY

Run only these, and only at the times stated:

1. **Every milestone:** `tsc --noEmit` and `eslint .` (fix errors only; ignore stylistic warnings you cannot justify).
2. **After Phases 1 and 5:** `next build` (confirms static generation and catches runtime-only errors).
3. **End of Phase 7, once:** start the production build locally, then a single browser pass covering: `/`, `/projects`, one case study, `/experience`, `/about`, `/contact`, and the 404, at 1440px and 390px. Check: preloader runs once then never again in the session, transitions work forward and back, no layout shift, no console errors, menu overlay works, résumé downloads, copy-email works, reduced-motion emulation leaves all content visible.
4. **End of Phase 7, once:** one Lighthouse mobile run per key route (`/`, `/projects`, one case study). Fix only threshold misses.

Do not write unit tests, snapshot tests or e2e suites. Do not take repeated screenshots to "check" changes mid-build.

---

## 13. DEFINITION OF DONE

- All routes in section 4 implemented and linked.
- All four projects have case studies; Appiness Interactive entry present (with real data if provided).
- Résumé download works; no phone number visible anywhere.
- Section 7.7 and 7.8 thresholds met.
- `README.md`, `PLAN.md` (fully ticked), `ASSUMPTIONS.md` present.
- Git history clean with milestone commits; production build passes.

---

## 14. FINAL REPORT (the only substantial message you send)

Keep it under 250 words, in this order: (1) one-sentence summary of what was built and the concept; (2) how to run and deploy (3 commands max); (3) Lighthouse scores for the three routes; (4) the list of remaining `TODO` items I must supply (Appiness details, links, portrait, screenshots, domain, form endpoint); (5) any departures from this prompt with one-line reasons; (6) installed versions of Next.js, GSAP, Lenis and whether CodeGraph was active.

Begin now with Phase 0.
