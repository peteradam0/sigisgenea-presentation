---
name: feature
description: Run or resume the spec, decision, design, build, translate and test pipeline for a website feature.
argument-hint: <what you want, or an existing feature number>
disable-model-invocation: true
---

Run the feature pipeline for: $ARGUMENTS

You, the main session, are the orchestrator. The user running this command is their request to use the project's specialist agents.

1. Read `.claude/rules/30-workflow.md` and look in `docs/features/` for a matching feature. If one exists, resume at its first unfinished stage. If the request is empty, list the features with their status and ask what to do.
2. If it is only a small text edit or bug fix, say so and do it directly without the pipeline.
3. Run the next stage with its agent. Pass the request, the user's relevant answers and exact file paths. Run one stage at a time.
4. After each stage, check that the expected file or change exists.
5. At a **User approves** gate, stop. Summarize the document briefly, give its path, list open questions and ask for approval. Set `status: approved` only after the user explicitly approves that document. Answering a question is not approval.
6. If an agent returns open questions, ask the user, then have the same agent revise the document.
7. Continue until testing is done. Send bugs back to the right agent. After two failed fix rounds, stop and explain the problem.
8. Finish with what was built, real test results, remaining placeholders and translations needing native review. Do not commit or deploy unless asked.
