---
status: approved
---

# 001 Technology for the website

Prices and limits checked in the providers' own pages on 2026-12-26.

## Context

`spec.md` asks for a small site: 13 pages in four languages, three forms, booking and visitor tracking. Content changes through git, running costs must be minimal, and the site must be fast and easy to find. There is no database, login or shop.

## Decision

| Need     | Choice                                                                       |
| -------- | ---------------------------------------------------------------------------- |
| Pages    | **Astro 7** with strict TypeScript, built as static HTML                     |
| Styling  | Astro's component styles plus one global token file taken from the mockup    |
| Content  | Markdown and JSON files per language, checked by a schema at build time      |
| Hosting  | **Cloudflare Workers** static assets                                         |
| Forms    | One small Worker: `POST /api/enquiry`, `/api/probate-enquiry`, `/api/review` |
| Email    | **Cloudflare Email Service**, sending only to the owner's verified address   |
| Spam     | **Cloudflare Turnstile**, checked on the server, plus length limits          |
| Booking  | A plain link to a **Cal.com** page, opened by the visitor                    |
| Tracking | **Umami Cloud**, EU region                                                   |
| Tests    | Playwright for the site, Node's built-in test runner for form validation     |
| Quality  | Prettier, ESLint, `astro check`, run locally and in GitHub Actions           |

Details that matter:

- **Addresses:** `/en/`, `/ro/`, `/hu/`, `/he/`, with page names translated in one route file. That file also produces the menus, language links, `hreflang` and sitemap. `/` always goes to `/en/`, wherever the visitor is.
- **Reviews:** the Worker emails them. A published review is a content file; with fewer than two files the section is not built.
- **Errors:** the Worker reports success only after the email service accepts the message. Otherwise the page keeps the typed text and shows the owner's email address.
- **Without JavaScript:** everything can be read. The forms need JavaScript for the spam check, so without it the page shows the email address instead.
- **Email addresses and the spam key:** they are set once, in `.env`, which is never committed. `.env.example` lists them. The build puts `CONTACT_EMAIL` on the pages; `npm run deploy` sends `ENQUIRY_INBOX` and `TURNSTILE_SECRET_KEY` to the Worker with `wrangler deploy --secrets-file`. No address is written anywhere else, and the build stops with a clear message if one is missing.
- **Logs:** the Worker logs only the form type and an error code, never content or addresses.
- **Booking as a link:** no Cal.com script loads on the site, so it receives nothing until the visitor chooses to go there. Its translation files include Hebrew, Hungarian and Romanian.

## Alternatives considered

- **Next.js:** made for applications. It sends more JavaScript to visitors and needs more upkeep, for features this site does not have.
- **WordPress:** gives an admin screen, which the owner does not want, and brings paid hosting, updates and plugin security.
- **styled-components:** in maintenance mode and would add React only for styling.
- **Resend for email:** its free plan (3,000 emails a month) would also work, but another company would receive sensitive family details. Kept as the fallback.
- **Google Analytics:** normally needs a cookie banner and shares visitor data with Google.
- **Cloudflare Web Analytics:** free, but its documentation describes page views and performance, not the form steps the spec needs.

## Consequences

### Cost

| Item                                                              | Cost                                                                                                         |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Hosting, forms, email to the owner, spam check, booking, tracking | 0 per month                                                                                                  |
| Domain                                                            | About 11 US dollars a year for `.com`, as reported by other websites; the exact price is shown before paying |

Limits to know: static pages are free and unlimited; the free plan sends email only to verified addresses, so visitors get a confirmation on the page, not by email. Umami's free plan covers 100,000 events a month and keeps 6 months. Cal.com's free plan has one user and shows Cal.com branding.

### Visitor data shared with others

| Service                    | Receives                                                                              |
| -------------------------- | ------------------------------------------------------------------------------------- |
| Cloudflare                 | Technical data of each visit, the spam check, and form messages while delivering them |
| The owner's email provider | The messages                                                                          |
| Umami                      | Pages viewed, events, browser, device, approximate location; no cookies               |
| Cal.com                    | Booking details, only from visitors who book                                          |

### Risks

- Cloudflare's email sending is marked **beta**. All sending goes through one file, so changing to Resend is a small change.
- The email service needs a domain managed in Cloudflare. Until the domain is bought, forms are tested locally with a simulated email.
- Whether Umami and Turnstile need consent in the EU is not settled here. It must be checked before launch.

### Undoing it

Pages and content are ordinary files and plain HTML, so the site can move to any host. Only the form Worker is specific to Cloudflare.

## Change map

1. `package.json`, `tsconfig.json`, `astro.config.mjs`, `wrangler.jsonc`, `eslint.config.js`, `.prettierrc`: project setup
2. `src/styles/tokens.css`, `src/styles/global.css`, `public/fonts/`, `src/assets/`: look, from the mockup
3. `src/i18n/`: languages, routes and interface labels
4. `src/content.config.ts`, `src/content/{pages,services,faq,reviews}/`: content and its schema
5. `src/components/`, `src/layouts/`: header, footer, sections, forms
6. `src/pages/[lang]/`: pages; `src/pages/404.astro`
7. `src/forms/`: field rules shared by page and Worker, so they exist once
8. `worker/`: request handling, spam check, email sending, one file each
9. `tests/`, `.github/workflows/checks.yml`
10. `docs/guides/domain-and-hosting.md`: check every command and menu name against the finished site
11. `CLAUDE.md`, `.claude/rules/20-architecture.md`: real commands and state

The first build uses placeholder content. Translations follow when the English text is approved.

## Verification

- `npm run check`: formatting, linting, types and unit tests
- `npm run deploy`: publishes the site; run only when the owner asks
- `npm run build`: fails if a language, page or required field is missing
- `npm run test:e2e`: the spec's criteria in all four languages, at phone and desktop sizes, with Turnstile's test keys and a simulated email
- Before launch: one real message through each form, each tracking event seen in Umami, accessibility and speed checks

## Not verified

- That ESLint's TypeScript support and `astro check` work with TypeScript 7. If not, pin the newest version they support.
- That Cal.com's booking page displays Hebrew correctly from right to left, and whether its free plan can report completed bookings.

## Sources

- https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- https://developers.cloudflare.com/email-service/platform/pricing/
- https://developers.cloudflare.com/turnstile/plans/
- https://developers.cloudflare.com/web-analytics/about/
- https://docs.astro.build/en/guides/internationalization/
- https://umami.is/pricing and https://docs.umami.is/docs/faq
- https://cal.com/pricing and https://raw.githubusercontent.com/calcom/cal.com/main/i18n.json
- https://resend.com/pricing

## Open questions

1. Which domain name? `sigisgenealogia.com` was not registered on 2026-12-26. Needed for real email delivery and launch, not for starting to build.
2. Does the owner accept that the forms need JavaScript, with the email address shown otherwise?
