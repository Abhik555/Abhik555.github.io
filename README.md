# Abhik Ghosh — Portfolio ("The Index")

Production Next.js App Router portfolio for **Abhik Ghosh**, built with TypeScript, Tailwind CSS v4, GSAP (`SplitText`, `Flip`, `DrawSVGPlugin`, `ScrollTrigger`, `CustomEase`, `Observer`), and Lenis smooth scrolling.

## Run Locally

```bash
pnpm install
pnpm dev
```

For production verification:

```bash
pnpm build
pnpm start
```

## Edit Content

All portfolio copy and metadata live in typed data files under `content/`:

- `content/site.ts` — identity, role/availability lines, email, social URLs (`LinkedIn`, `GitHub`, `LeetCode`), location label, canonical domain, and optional `contactFormEndpoint`.
- `content/experience.ts` — work and education timeline entries (populate the `Appiness Interactive` fields when ready; any field marked `TODO` is automatically suppressed from live UI).
- `content/profile.ts` — bio paragraphs, grouped technical stack (`Languages`, `Frameworks`, `Tools`), education summary, and achievement stats.
- `content/projects.ts` — all project entries (`001`–`004`), case-study sections, and optional `github` / `demo` URLs.
- `content/certifications.ts` — certifications list (newest first).

### Assets

- Place your résumé PDF at `public/Abhik_Ghosh_Resume.pdf`.
- Place your portrait photo at `public/portrait.jpg` (automatically replaces the `AG` monogram fallback on `/about`).

## Add a Project

1. Append a new entry to `PROJECTS` in `content/projects.ts` with a unique `slug`, `index` (`005`, etc.), `categories`, `stack`, and `sections`.
2. Optionally create `public/projects/<slug>/cover.webp` (or `.png` / `.jpg`) plus additional gallery images in `public/projects/<slug>/` — they replace the procedural cover and populate the Visual Artifacts section automatically at build time.

## Deploy to Vercel

1. Push the repository to GitHub and import it in Vercel.
2. Set `NEXT_PUBLIC_SITE_URL` in Vercel Project Settings -> Environment Variables (used for `metadataBase`, `sitemap.xml`, `robots.txt`, and JSON-LD `Person` URL; defaults to `http://localhost:3000` when unset).
3. Run `vercel --prod` or trigger a Vercel deployment from `master`.
