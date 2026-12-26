# 001 Test report

2026-12-26, on the owner's computer, with placeholder text, Cloudflare's test keys and simulated email.

| Check | Result |
|---|---|
| Formatting, linting, types | pass |
| Unit tests | 9 of 9 pass |
| Browser tests (Chrome) | 77 of 77 pass |
| Largest content on a simulated slow phone (limit 2.5 s) | 1.8 s |
| Launch guard refuses leftover placeholders and test settings | pass |

## Spec criteria

- **Tested automatically:** 1 to 3, 5 (the headline, sentence and button; the logo was checked by eye), 6, 9, 10, 12 to 15, 17, 20, 25, 27, 28, 30, 32, 33. For 29, the automatic accessibility rules only.
- **Checked by eye in screenshots:** 4, 7, 8, 16, 24.
- **Section shown only from two reviews (23):** checked once with invented reviews in a temporary copy.

## Not tested yet

- 11: real email delivery. It needs the domain and a verified mailbox.
- 18, 19: booking. It needs a Cal.com account.
- 21, 22: a real published review.
- 26: events arriving in Umami. It needs an account and the live site.
- 29: a full pass with a screen reader.
- 31 on a real phone, and any browser other than Chrome.
- 34: placeholders remain until the owner supplies the text.
- All Romanian, Hungarian and Hebrew text is an AI draft. Native speakers must review it.
