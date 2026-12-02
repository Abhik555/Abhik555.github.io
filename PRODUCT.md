# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users: technical recruiters, engineering hiring managers, and staff/senior engineers evaluating final-year B.Tech Computer Science (AI) candidate **Abhik Ghosh** for his first full-time role in AI/ML engineering and full-stack development. They arrive with seconds to spare, scanning for shipped systems, engineering rigor, stack fluency, and frictionless contact.

## Product Purpose

An authored personal portfolio ("The Index") that lets a recruiter or hiring engineer verify within ten seconds that Abhik Ghosh ships production-grade AI/ML and full-stack software with design taste, and lets them reach his case studies, experience timeline, background, résumé PDF, and contact channels immediately.

## Positioning

Treats an engineer's body of work as a precision research lab notebook and editorial index (`001`–`004` entries, mono metadata, procedural ML/UI cover art, and interactive GSAP choreography) rather than a generic developer template or card grid.

## Operating Context

- Desktop-first motion-led showcase (`1440px`–`1920px`) with full usability and finished layout on mobile (`360px`–`390px`) and tablet (`768px`–`1024px`).
- Static Next.js App Router build with seamless client-side page transitions, session-scoped training-run preloader, copy-to-clipboard email, and downloadable résumé (`public/Abhik_Ghosh_Resume.pdf`).
- Local time reference in Asia/Kolkata (`IST`).

## Capabilities and Constraints

- Routes: `/` (Home), `/projects` (Index + Flip filter + hover/tap preview), `/projects/[slug]` (4 static case studies via `generateStaticParams`), `/experience` (timeline + certifications + stat count-ups), `/about` (bio + portrait fallback + grouped skills), `/contact` (copyable email, social links, optional form if endpoint configured, live IST clock), and `/not-found`.
- Strict truthfulness: no fabricated metrics, clients, testimonials, quotes, dates, or links. Missing Section 3.1 fields (`Appiness Interactive` role details, LinkedIn/GitHub/LeetCode URLs, `SITE_DOMAIN`, `CONTACT_FORM_ENDPOINT`, `LOCATION_LABEL`) and missing assets (`Abhik_Ghosh_Resume.pdf`, `portrait.jpg`, project screenshots) degrade gracefully with suppressed empty fields or clean fallback slots (`inferred/placeholder` until supplied by user).
- Privacy: **never** display any phone number anywhere on the site.
- Voice: first person, plain, confident, specific, short sentences. No buzzwords, no greeting emoji, no exclamation marks.
- Performance & accessibility targets: Lighthouse Mobile Perf >= 90, A11y >= 95, Best Practices >= 95, SEO >= 95; LCP < 2.5s, CLS < 0.1, INP < 200ms; full `prefers-reduced-motion` support and keyboard navigation.

## Brand Commitments

- Name: **Abhik Ghosh** (handle `Abthedev` in footer colophon / monogram only).
- Pinned visual world ("The Index"): dark-first (`oklch(0.16 0.01 150)` ink) alternating with warm bone (`oklch(0.95 0.012 95)` paper), one signal accent vermilion (`oklch(0.67 0.20 38)`), Bricolage Grotesque (display), Hanken Grotesk (body), Geist Mono (metadata), 12-column grid with 8px base unit.
- Vocabulary: `Index`, `Entry`, `Run`, `Log`, `Contact` (never "archive" or "Let's talk").
- Pinned motion stack: GSAP (`SplitText`, `Flip`, `DrawSVGPlugin`, `ScrollTrigger`, `CustomEase`, `Observer`) + `@gsap/react` + `lenis`.

## Evidence on Hand

- Education: B.Tech CSE (AI), Bennett University, Greater Noida, UP (Sep 2023 – Sep 2027 expected), 9.8 CGPA, 4x Dean's List.
- Experience: Appiness Interactive (details pending `TODO` in `content/experience.ts`); Artificial Intelligence Intern, EXTION INFOTECH (Remote, Jun 2024 – Jul 2024).
- Four projects with real scope: `001` TransSketchGAN (Mar 2026), `002` SeriniBot (Apr 2025), `003` Hand Gesture Recognition & Survey App (Dec 2024), `004` Material Weather (Jul 2025).
- Six verified certifications (Apr 2026 back to Jul 2024) and three achievements (9.8 CGPA, 4x Dean's List, 1st place Bug Spray).
- Pending user-supplied files: `public/Abhik_Ghosh_Resume.pdf`, optional `public/portrait.jpg`, optional `public/projects/<slug>/*` screenshots, and Section 3.1 `FILL BEFORE RUNNING` fields.

## Product Principles

1. Proof within ten seconds: lead with authorship, craft, and real engineering artifacts, never fluff.
2. Content in typed data, never hardcoded in components.
3. Motion serves orientation, hierarchy, and tactile feedback; never traps or hides content.
4. Graceful degradation: missing optional assets or pending fields never show broken UI or raw `TODO` strings.
5. Accessibility and 60fps discipline are non-negotiable across desktop and touch devices.
