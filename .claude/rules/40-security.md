# Security and visitor data

- Never read, print, copy or commit `.env*` or `.dev.vars*` files, keys or tokens. `*.example` files with fake values are fine. Do not work around the hook; ask the user.
- Production secrets live in the hosting provider's secret store and are set by the user.
- Enquiries may contain sensitive family information. Collect only necessary fields, never log message contents, and do not store enquiries beyond email delivery without an approved ADR.
- Validate and limit form input on the server and protect the form from spam.
- Every third-party script or service needs an approved ADR covering what data it receives and whether consent is needed.
- Use invented, clearly fake data in tests. Never use real client data.
