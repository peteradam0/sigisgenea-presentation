# Architecture

**Status: built locally, not published.** Decision and reasons: `docs/features/001-website/adr.md`.

- `src/content/` text, `src/i18n/` languages, addresses and labels, `src/forms/` form rules shared by page and Worker
- `src/pages/`, `src/layouts/`, `src/components/` pages; `src/scripts/` browser code; `worker/` form delivery

## Stack

- Astro + TypeScript (strict), static output
- Astro's built-in component styles plus one global file of design tokens. Not styled-components: it is in maintenance mode and would load React only for styling. Tailwind is unnecessary for a site this small.
- Content as Markdown/JSON per language in the repository
- Cloudflare Workers static assets for hosting
- A small Worker endpoint plus an email service for the contact form
- Cal.com for booking (Hebrew support unverified)
- Umami Cloud for analytics, see `measurement.md` (no cookies; need for consent unverified)
- Playwright tests, GitHub Actions

Check current official documentation for versions, limits and prices. Do not rely on memory.

## Constraints

- Each language has its own URLs (`/en/...`, `/ro/...`, `/hu/...`, `/he/...`) with `hreflang` links.
- Never force a language by location or browser. Show a dismissible suggestion and remember the choice.
- Pages stay readable without JavaScript. Self-host fonts.
- Use the smallest solution that meets the spec. Avoid paid services where a free one is enough.

## Keeping a shop possible

- Keep services in structured content files, not hard-coded in pages.
- Reserve the `/<lang>/shop/` path; do not build it.
- A few fixed products can use payment links or a simple checkout on this site.
- Customer accounts or paid record search belong in a separate app on its own subdomain. That needs a new ADR.
