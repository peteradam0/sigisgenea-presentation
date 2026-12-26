---
status: approved
---

# Visual direction

Mockup: `docs/design/home/index.html`. It shows the look, not final content or production code. Only the owner approves this direction.

## Idea

The owner's own pictures set the style. The collage fills the first screen, and the colours and lettering of everything below come from it and from the logo. The rest is plain and roomy, with one idea per section.

References: https://familystory.at/ for the full-screen opening and clear single button (not its stock photos, green gradients or long text boxes), and https://www.devas.life/ for its plainness and personal voice. Copy neither.

## Pictures

- Use `logo.svg` on the site: the owner's mark traced from `logo.jpeg`, without the parchment square. Do not change its shapes, proportions or reds.
- The collage, `sigis_background.jpeg`, opens the home page at full screen. Its white logo must always be fully visible and readable, so the opening has no second logo. Inner pages use `logo.svg` in the header.
- Screens of other proportions trim the collage's outer edges. Darken only the top and bottom, where text sits. No other filter, tint or recoloring.
- Never cut the collage into separate pictures, and never explain or caption its parts (owner's decision).
- No photo of the owner for now (owner's decision). Do not leave an empty space or placeholder for one.
- Use only the owner's pictures. No stock photos, AI images, illustrations or decorative icons.

## Home page order

1. Opening screen: collage, headline, one sentence saying what and where in Romania, one button
2. The four services, each linking to its own page. Jewish genealogy is first and largest because most clients come for it; the sentence in the opening screen names it too.
3. Who the owner is, in their own words
4. "What clients say", ending with a link to write a review: two or three real client quotes, plain text with a name or initials and country. No stars, sliders, quote-mark graphics or photos. Until there are at least two published reviews, leave the section out. The review page is always linked in the footer.
5. "Before you decide": how the cost is agreed (no figures), what they receive, how long it takes, what happens if nothing is found
6. "Who are you looking for?": a short form, with booking as the alternative. Only the email address is required.

The full list of towns with their other names belongs on the Services page, with an invitation to ask about towns that are not listed.

### Why this order

- Asking for information before giving any value damages trust (https://nngroup.com/articles/trustworthy-design/), so the form comes last and the opening button leads to it.
- "Before you decide" answers much of what clients are told to ask before hiring a genealogist (https://www.familytreemagazine.com/strategies/5-questions-to-ask-a-professional-genealogist/).

## Look

Exact values live in `src/styles/tokens.css`. The mockup keeps the values it was approved with.

- Colours are measured from the owner's pictures: the logo's dark red, the headstone's grey-brown, the field postcard's pink and the black of the portrait's card mount. White is the main ground. Add a colour only if it can be measured from the same pictures.
- The enquiry section uses the postcard colour because that is where visitors write. The owner's section uses the darkened logo red.
- Alegreya Sans, whose strokes widen at the ends like the logo's letters; Assistant for Hebrew. Extra bold headings, regular text, self-hosted.
- Text starts at the reading edge. Only the opening screen is centred, around the logo.
- Container up to 1200px, generous space between sections, 4px button corners.

## Avoid

These make a site look generated:

- Coloured gradients, glows and badges
- Rows of three identical cards with icons
- Small capital labels above headings
- Rounded floating cards, soft shadows, glass effects
- Scroll animations, counters, rotating testimonials
- Slogans any competitor could use, or invented statistics and quotes

## Voice

First person, specific and plain. The owner's own wording stays, including its character; fix only errors the owner agrees to.

## Needed from the owner

- The designer's original logo file, if it still exists, to replace the traced version
- Before launch: confirm that the records in the collage may be published
- Page text
