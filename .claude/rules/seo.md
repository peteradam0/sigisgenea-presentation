# Search visibility

The site exists to bring in new clients, so people searching for this service must be able to find it. Specs, content structure and code all follow these rules.

## Who searches for what

Starting assumptions, not measured data. Check them with Google Keyword Planner and, after launch, Search Console. Use only regions and services the owner confirms.

- **Service names:** "Jewish genealogy" (`zsidó családfakutatás`), not "Hebrew genealogy", whose Google suggestions concern the Bible and the Hebrew language. "Church records", not "Christian genealogy" as a title. "Family graves" and "Jewish cemetery" plus a town (`cimitir evreiesc`, `zsidó temető`, `איתור קברים`). "Probate genealogy" and "heir search" (`איתור יורשים`).
- **English:** genealogist or family history research plus a region; Jewish genealogy plus a region; help reading or translating old records
- **Hungarian:** `családfakutatás`, `családfakutató`, with a confirmed region
- **Romanian:** `cercetare genealogică`, `genealogist`, `arbore genealogic`
- **Hebrew:** `חקר שורשים`, `גנאלוגיה`, with a country or region. A native speaker confirms the terms.

Research areas: see `00-product-context.md`. Town names are the strongest search terms, in both present-day and historical forms (Oradea, Nagyvárad, Großwardein). The owner checks the historical names before launch.

Possible opening: Cluj, Oradea, Satu Mare, Baia Mare and Sighet were once part of Hungary, and JewishGen's Romania group says it generally does not focus on those areas.

## Pages

- Each page answers one search need and has its own title, description and single `h1`, written for that language rather than translated word for word.
- The home page title, `h1` or first sentence says plainly what the service is and which regions it covers. If the owner's headline is more personal, the sentence below it carries this.
- Use historical and present-day place names where they help the reader. Never list keywords or hide text.
- Add a page for a region or record type only when the owner has something real to say about it. No near-identical pages with the place name swapped.

## Technical

- Static HTML with all content readable without JavaScript.
- One URL per language and page, with canonical and reciprocal `hreflang` including `x-default`. Never redirect by location.
- XML sitemap, `robots.txt`, descriptive URLs in each language (Hebrew pages use Latin letters, because Hebrew ones turn into long codes when a link is copied), and real links between related pages.
- Structured data only for facts visible on the page: the business, the person, breadcrumbs. Check Google's current documentation first. FAQ markup gives a site like this no visible search result.
- Compressed, correctly sized images with useful alt text. Target good Core Web Vitals on mobile.
- Mockups, previews and test deployments are `noindex`; the live site is not. Check this at launch.

## Launch

- The owner sets up Google Search Console, Bing Webmaster Tools and, if eligible, a Google Business Profile, then links the site from the Facebook page.
- Ask to be listed in genealogy directories such as JewishGen, Cyndi's List and the Association of Professional Genealogists. Follow each one's rules.
- Results take months. Never promise the owner a ranking.
