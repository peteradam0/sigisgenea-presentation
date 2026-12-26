# Workflow

## Pipeline

The main session runs one stage at a time and passes file paths, not summaries. Subagents start without the conversation, so what they need must be in a file or the prompt.

Each feature has one folder, `docs/features/NNN-<slug>/`, so its documents always share one number.

| Stage                       | Agent                | Writes                   | Gate              |
| --------------------------- | -------------------- | ------------------------ | ----------------- |
| 1. Spec                     | `product-analyst`    | `spec.md`                | **User approves** |
| 2. Decision                 | `architect`          | `adr.md`                 | **User approves** |
| 3. Design (visual work)     | `designer`           | `design.md`              | User reviews      |
| 4. Build                    | `implementer`        | code, English text       | -                 |
| 5. Translate (text changes) | `content-translator` | `ro`, `hu`, `he` content | -                 |
| 6. Verify                   | `tester`             | tests, `test-report.md`  | User reads report |

- Skip stages that do not apply. An ADR is needed only for a technical choice, new dependency or new service. The spec states `adr: required` or `adr: not-needed`.
- Specs and ADRs start with `status: draft`. Subagents never set `approved`. The main session may set it only after the user explicitly approves that document in chat.
- Agents stop if a required input is not `approved`.
- Unclear points go under **Open questions**. The main session asks the user; nobody guesses.
- If the tester finds bugs, return to `implementer` or `content-translator`, then test again.

## Verification

Run the relevant commands listed in `CLAUDE.md` and report real results. If no command exists for something, say so. Never claim an unobserved pass.

## Git

- Branches `feat/<topic>`, `fix/<topic>`, `chore/<topic>` from `main`.
- Commits: `type(scope): lowercase imperative summary`.
- Commit, push or deploy only when the user asks.
