---
paths:
  - "src/**"
  - "worker/**"
  - "scripts/**"
  - "tests/**"
  - "docs/design/**"
  - ".claude/hooks/**"
  - "*.config.*"
---

# Clean code

Applies from the first file, however small the project is.

## Principles

- **Names say what something is or does.** No vague names (`data`, `item2`, `wrapper`, `utils`) and no unexplained abbreviations. Booleans read as questions: `isOpen`, `hasError`.
- **One job each.** A function, component or file does one thing. Split it when describing it needs "and".
- **Small and flat.** Prefer early returns to nested conditions. Treat functions over about 30 lines and components over about 150 as a prompt to look for a split, not a limit to game.
- **One source of truth.** Never copy a value, rule or file. Colors, spacing, languages, routes and contact details each live in one place.
- **No early abstraction.** Two similar pieces may stay separate. Extract when the same knowledge repeats, not when code merely looks alike.
- **No magic values.** Name numbers and strings whose meaning is not obvious.
- **Comments explain why.** If a comment explains what the code does, improve the code instead.
- **Nothing unused.** No dead code, commented-out code, unused files, options or dependencies.
- **Errors are handled where something useful can be done.** Never swallow them; give visitors a clear message.
- **Leave unrelated code alone.** Report problems outside the task instead of fixing them.

## This stack

- TypeScript strict. No `any`, no `@ts-ignore`, no non-null `!` to silence an error.
- Pages compose components; components display; logic lives in small plain functions that can be tested alone.
- Content, code and design tokens stay separate.
- Semantic HTML first. Style by class, not by deep element selectors. No `!important`.
- Formatting and linting are automated (Prettier, ESLint, `astro check`). Do not argue with or hand-format around them.
- Test names describe behavior. Tests are held to the same standard as other code.
- The mockup in `docs/design/` shows the look. Rebuild it as components; do not paste it in.
