# Sigisgenealogia website

Multilingual presentation website for Sigisgenealogia, an established genealogical research business. Visitors learn about the service, get in touch and book a consultation.

**Goal:** find out whether the web brings in _new_ clients, before a larger web application is built.

**Status:** agent setup done; visual direction and home page mockup approved (`docs/design/`). Site spec approved (`docs/features/001-website/spec.md`) and stack ADR approved (`adr.md` next to it). The site is built and tested locally with placeholder text; it is not published. Next: owner reviews it, supplies the text and buys the domain. Update this line as phases finish.

Domain, hosting and launch steps for the owner: `docs/guides/domain-and-hosting.md`.

Visual direction: `docs/design/direction.md`. The owner writes the copy by hand; agents leave placeholders.

Rules in `.claude/rules/` load automatically:

- `00-product-context.md` - business, audience, scope, roadmap
- `10-content-rules.md` - truthfulness, names, translation, tone, privacy
- `20-architecture.md` - proposed stack and when to revisit it
- `30-workflow.md` - pipeline, approval gates, verification, git
- `40-security.md` - secrets and visitor data
- `measurement.md` - visitor tracking the owner requires, and its privacy limits
- `seo.md` - being found in search, in all four languages
- `frontend.md` - loads only when working on site code
- `clean-code.md` - loads only when working on code

## Hard rules

1. Never invent business facts, testimonials, case studies, statistics or credentials. Mark missing content as a placeholder.
2. Never alter, translate or "correct" the names of people. See `10-content-rules.md`.
3. Every page exists in English, Romanian, Hungarian and Hebrew. Hebrew is right-to-left.
4. Only the user approves specs and ADRs.
5. Do not commit, push, deploy or buy anything unless asked.
6. No shop, login, upload, CMS or database without an approved ADR.
7. Change only what the task requires.
8. All code follows `.claude/rules/clean-code.md`, however small the change.

## Agents

The **main session orchestrates**; there is no orchestrator agent. Run `/feature <description>` for new behavior, pages or design. Specialists in `.claude/agents/`: `product-analyst`, `architect`, `designer`, `implementer`, `content-translator`, `tester`.

Small text edits, typo fixes and small bug fixes skip the pipeline. Text changes still need all four languages updated.

## Commands

- Look at the site while editing: `npm run dev`
- Build and try it with working forms (emails are simulated): `npm run preview`
- Formatting, linting, types and unit tests: `npm run check`
- Browser tests, in Google Chrome: `npm run test:e2e`
- Publish, only when the owner asks: `npm run deploy`
- Test the agent guards: `python3 -m unittest discover .claude/hooks`

The site needs a `.env` file; `.env.example` explains each setting. Page text is in `src/content/`, buttons and form labels in `src/i18n/labels/`. On launch day set `isLaunched` in `src/site.ts`; the build then refuses leftover placeholders and test settings.
