---
paths:
  - "src/**"
  - "public/**"
  - "tests/**"
  - "astro.config.*"
---

# Frontend rules

- Visual direction: `docs/design/direction.md`. Follow it for every page and component.
- No user-facing text in components: it comes from the language content files.
- Keep each component's styles in that component. Use CSS logical properties (`margin-inline-start`, `inset-inline-end`), never left/right ones, so Hebrew works. Set `lang` and `dir` on `<html>`. Mirror directional icons; do not mirror the logo.
- Isolate Latin names, phone numbers and emails inside Hebrew text with `<bdi>`.
- Define design tokens once, in the global theme file. That file is the only source for colors and fonts; do not repeat values in docs or components.
- Chosen fonts must cover Latin with Romanian and Hungarian diacritics (`ș ț ă ő ű`) and Hebrew, or have a matched Hebrew companion.
- Accessibility target is WCAG 2.2 AA: semantic HTML, labelled inputs, visible focus, keyboard use, sufficient contrast, reduced motion.
- Ship client JavaScript only where interaction needs it. Optimize images.
- Every page has a translated title, description, canonical URL and `hreflang` set.
