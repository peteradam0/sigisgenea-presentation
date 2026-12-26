---
status: approved
adr: required
---

# 001 Multilingual presentation website

## Problem

SIGIS Genealogia has loyal clients but no website, so people who need this research cannot find it. The site must show whether the web brings new clients, before anything larger is built.

Two groups visit:

- **Private clients**, mostly Jewish families whose ancestors lived in Romania, also Romanian and Hungarian families.
- **Law firms and probate companies** abroad (United States, Israel, France, Germany) whose estate cases need family links proved in Romania.

## Scope

### Pages, each in English, Romanian, Hungarian and Hebrew

| Page                               | Its job                                                                                       |
| ---------------------------------- | --------------------------------------------------------------------------------------------- |
| Home                               | Say what the service is, build trust, lead to an enquiry. Follows `docs/design/direction.md`. |
| Services                           | Introduce the four services; list the towns with their other names and the archives           |
| Jewish genealogy                   | Service page                                                                                  |
| Family history from church records | Service page                                                                                  |
| Finding family graves              | Service page                                                                                  |
| Probate genealogy and heir search  | Service page for professionals, with its own form                                             |
| How it works                       | The steps from first message to result, and how the cost is agreed, without figures           |
| About                              | Who the owner is, in their own words, without a photo                                         |
| FAQ                                | Short answers to real questions                                                               |
| Contact                            | Enquiry form and booking                                                                      |
| Write a review                     | Review form for past clients                                                                  |
| Privacy                            | What is collected, why, and by which services                                                 |
| Not found                          | Helps the visitor back, in their language                                                     |

### Not in scope

Prices, payments, shop, accounts, uploads, admin screen, record search, `archive-n` records, a separate probate site, French or German pages, cleaning or repairing graves (unless the owner confirms it is offered).

## Acceptance criteria

### Languages

1. Every page exists in all four languages at its own address, and each has the same sections.
2. The language menu opens the same page in the chosen language.
3. A visitor whose browser prefers another of the four languages sees a suggestion they can dismiss. Nobody is redirected, and a dismissed suggestion does not return on the next page or visit in that browser.
4. Hebrew pages read right to left, including menus, forms and lists. Latin names, email addresses and numbers inside Hebrew text display in the correct order.

### Home and services

5. At 1280×800 and 390×844 the collage logo is fully visible, and the headline, the sentence naming Jewish genealogy and Romania, and the button are visible without scrolling.
6. The home page shows the four services with Jewish genealogy first and largest. Each links to its page.
7. Each service page says who it is for, what the owner does, what the client receives and what cannot be promised, and ends with a way to make contact.
8. The Jewish genealogy page links to the graves page, and the graves page covers both Jewish and Christian cemeteries.
9. No page shows a price, a range or an hourly rate.

### Enquiry form (Home and Contact)

10. Fields: name of the person searched for, town and year, other details, the visitor's email, and "How did you hear about us?". Only the email is required.
11. After sending, the visitor sees a confirmation in their language saying that the owner replies by the next working day, and the owner receives an email with all fields, the page and the language.
12. Errors appear beside the field, in the visitor's language, and nothing already typed is lost.
13. If the message cannot be delivered, the visitor is told so plainly and shown an email address to write to. A failed message is never reported as sent.
14. Automated spam is blocked without puzzles for ordinary visitors.

### Probate form (Probate page)

15. Fields: name, company, country, email, what needs to be proved, and the deadline if any. Name, company and email are required. The email to the owner is clearly marked as a probate enquiry.
16. The form asks the sender not to include confidential documents or full case files in the first message.
17. Criteria 11 to 14 apply to this form too.

### Booking

18. The site says the first consultation is free and takes place by video or email. For email the visitor uses the enquiry form; for video they can choose a time shown in their own time zone.
19. If booking is unavailable in a language, the page says which language it opens in before the visitor leaves the site.

### Reviews

20. A past client can send a review with: the text, the service, the name to show (full name, initials or none), country (optional), their email, and separate permission to publish. The form asks them not to name living relatives.
21. A review reaches the owner by email and never appears on the site automatically.
22. A published review shows only what the client agreed to. Translated reviews are marked as translated.
23. The reviews section is absent until two reviews are published. The review page is linked at the bottom of every page from the start (owner's decision), but is not in the main menu.
24. The site says how reviews are checked.
25. Criteria 12 to 14 apply to this form too.

### Measurement

26. The owner can open a dashboard that answers the questions in `.claude/rules/measurement.md`, and each event listed there has been seen arriving from the live site.
27. No typed text or personal data reaches the analytics tool.

### Quality

28. All text can be read and all links work without JavaScript.
29. Everything can be used with a keyboard and a screen reader, and meets WCAG 2.2 level AA.
30. No page scrolls sideways at widths from 320 to 1920 pixels.
31. On a simulated mid-range phone, the largest content on the home page appears within 2.5 seconds.
32. Each page has its own title, description and single main heading in its language, and search engines can tell the four versions belong together.
33. Preview versions are hidden from search engines; the live site is not.
34. No placeholder remains on the live site.

## Content needed

From the owner, in English first:

- Headline and the sentence below it
- About text: who they are, how they started, why they do this work
- For each service: what they do, what the client receives, what cannot be promised
- Steps of the work, and how the cost is agreed, without figures
- FAQ answers, including what happens if nothing is found
- Towns and their other names, checked; archives they work in
- Contact email, Facebook address, business name and legal details for the privacy page
- At least two client reviews, when available

## Measurement

Follows `.claude/rules/measurement.md`. The site is working if enquiries arrive from people who did not already know the owner. "How did you hear about us?" shows this. The owner reviews the numbers after three and six months.

## Search

Follows `.claude/rules/seo.md`. The Hebrew terms need a native speaker's check.

| Page             | English                                      | Hungarian               | Romanian                | Hebrew                      |
| ---------------- | -------------------------------------------- | ----------------------- | ----------------------- | --------------------------- |
| Jewish genealogy | jewish genealogy romania, jewish genealogist | zsidó családfakutatás   | genealogie evreiască    | גנאלוגיה יהודית, חקר שורשים |
| Church records   | romania genealogy, romanian church records   | családfakutatás erdély  | cercetare genealogică   | -                           |
| Graves           | jewish cemetery romania, find family grave   | zsidó temető, sírkereső | cimitir evreiesc + town | איתור קברים                 |
| Probate          | probate genealogist, heir search             | örökös keresése         | căutare moștenitori     | איתור יורשים                |

## Privacy and content check

- Enquiries can contain sensitive family details. They go only to the owner's email and are not stored by the site or written to logs.
- Reviews can identify people even without a name. The owner checks each one for living relatives.
- The collage may show real people and records. The owner confirms it may be published before launch.
- EU rules on consumer reviews and on consent for analytics must be checked before launch.

## Open questions

Answered by the owner: the first consultation is free, by video or email; replies come by the next working day; the owner enters the email addresses in `.env`.

Can be answered while building:

1. How long is a video consultation?
2. What research is possible in Cernăuți now?
3. Graves: does the owner visit the cemetery, and what does the family receive? Is cleaning or repair offered?
4. Probate: what is delivered to a law firm (report, certified copies, sworn translation)?
5. In which languages can the owner speak with clients?
6. Under which name and legal form does the business operate?
