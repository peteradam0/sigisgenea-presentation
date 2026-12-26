# Measurement

The owner requires this: they must see how many people reach the site and what they do there. The site does not launch until it works.

## Questions the numbers must answer

1. How many visitors come, from which countries, in which language, and from where (search, Facebook, directories, direct emails)?
2. Which pages do they read, above all which of the four services?
3. How many start an enquiry, send one, or book, and on which page do the others leave?
4. Which clients are new? Only the form can tell: "How did you hear about us?".

## What to record

- Page views, automatically, with language and page visible in the URL.
- Events, with the same names in all four languages: `enquiry-start`, `enquiry-sent`, `probate-enquiry-start`, `probate-enquiry-sent`, `review-start`, `booking-open`, `booking-made` (if the booking tool can report it), `review-sent`, `language-change`, `facebook-click`.
- Record `-sent` only after the server accepts the form, never on the button click.
- Links the owner shares (Facebook, emails to law firms) carry UTM parameters.

## Limits

- Never send anything a visitor types, or any personal data, to analytics. Referral answers stay in the enquiry email.
- No session replay or heatmaps: the forms hold sensitive family information.
- Exclude the owner's visits, tests and preview deployments.
- Name the analytics tool in the privacy page.

## Tool

Proposed: Umami Cloud, free Hobby plan, EU data region (choose it at sign-up; it cannot be changed later). Checked on 2026-12-26: 1 website, 100,000 events a month, 6 months of history, custom events, goals, funnels and journeys included, no cookies used by the tracker. The stack ADR confirms it and whether consent is needed.

- History is deleted after 6 months, so the owner exports or notes the monthly totals.
- Blockers hide some visitors: treat the numbers as a trend. Enquiry emails are the exact count.
- Google Search Console adds what people searched for before they arrived.

## Done when

The tester has seen each event arrive in the dashboard from the live site, and the owner can open the dashboard.
