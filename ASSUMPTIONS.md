# Assumptions Log

- No `Abhik_Ghosh_Resume.pdf` was present in the repository or parent folder; linked `/Abhik_Ghosh_Resume.pdf` in UI and flagged as `TODO` for user placement in `public/` before deploy.
- Section 3.1 `FILL BEFORE RUNNING` fields (`APPINESS_*`, `LINKEDIN_URL`, `GITHUB_URL`, `LEETCODE_URL`, `SITE_DOMAIN`, `CONTACT_FORM_ENDPOINT`, `LOCATION_LABEL`) still read `TODO`; modeled in `/content` with `todo` metadata and suppressed from live UI until populated.
- Canonical metadata base defaults to `http://localhost:3000` (`NEXT_PUBLIC_SITE_URL` override supported) until `SITE_DOMAIN` is provided.
- Contact page renders copyable email + social slots only (no contact form) because `CONTACT_FORM_ENDPOINT` is unset.
- No `public/portrait.jpg` or project screenshots were provided; `/about` renders an `AG` monogram fallback and projects render procedural SVG covers until real assets are added under `public/projects/<slug>/`.
- `portfolio-master-prompt.md` instructs continuous execution without interactive prompts and pins "The Index" visual world whole, so Impeccable `init` and `shape` proceeded non-interactively on a code-led path using prompt Sections 4–6.
- `impeccable.cmd` CLI exposes `context`, `concept-seed`, `surface-brief`, `detect`, `shot`, `first-viewport`, `world`, `foundations`, `hooks`; `/impeccable` refinement passes (`typeset`, `layout`, `animate`, `adapt`, `harden`, `optimize`, `audit`, `critique`, `polish`) are executed via their respective `.agents/skills/impeccable/reference/*.md` playbooks.
- Pre-existing `next.config.ts` sets `cacheComponents: true` and `partialPrefetching: true`; kept enabled and ensured static routes/dates/params conform to Next.js 16 prerendering rules.
- `https://mridul.design/` rendered its initial preloader frame during the single `impeccable shot` inspection; post-preloader interaction mechanics marked `inferred`/`unknown` in `docs/reference-notes.md`.
- Note: `Abhik_Ghosh_Resume.pdf` download attribute points to `/Abhik_Ghosh_Resume.pdf` and includes an accessible fallback status/hint if not yet uploaded, or we also verify link behavior cleanly.
