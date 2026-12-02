# Security and privacy requirements

**Baseline:** 2026-12-02 · **Status:** requirements, not implemented controls

## Identity and authorization

- Use Supabase Auth for registration, login, logout, recovery, and server-verified sessions. Never create a university login lookalike or ask for university credentials.
- Keep private dashboard, cart, orders, and reports behind authentication. Check identity on every server mutation and read; never rely on hidden UI controls.
- Enforce owner-scoped row-level security (RLS) for profile, cart, order, and report rows. Restrict product write and order oversight to admins. Test cross-user access denial.
- Provision admin roles through a controlled privileged process with an audit trail; never accept a `role=admin` signup parameter or client field.
- Review session, cookie, CSRF, and redirect handling for the chosen Next.js/Supabase integration in Sprint 04.

## Privacy and data minimization

- Only synthetic public demo profiles. No student directories, real CMS IDs, private academic records, or scraped personal data.
- Personalization is voluntary and private. Explain what is saved, allow deletion, and define retention before launch.
- Treat CMS-format input as unverified text, not identity. Prefer local parsing; never send raw input to Gemini, analytics, logs, error monitoring, URLs, or share cards. Avoid storing it.
- Gemini requests may include only allowlisted, non-identifying categories and fictional metric labels. Do not send names, email, CMS IDs, addresses, cart/order data, or free text that could contain them. Review the precise prompt and payload in Sprint 09.
- Certificates and roast cards carry clear parody labels and omit personal data by default. If user-provided display text is ever supported, require explicit consent and a private export path.

## Secrets and service boundaries

- Keep Supabase service-role credentials, Gemini key, deployment tokens, and database credentials in server-only environment secrets. `.env*` is ignored, except a placeholder-only `.env.example` when later approved.
- Never print secrets in CI, tests, logs, screenshots, or reports. Rotate immediately if exposed.
- Keep privileged credentials out of browser bundles and avoid service-role usage for ordinary user requests.
- Use separate development/production credentials and least-privilege service accounts where possible.

## API, database, and commerce protection

- Validate all request bodies server-side with strict schemas, length and numeric bounds, allowlists, and ownership checks. Escape content on render. Treat extraction and model output as untrusted data.
- Add rate limits and abuse monitoring to auth-sensitive, checkout, and Gemini endpoints. Do not log full request bodies from those endpoints.
- Use database constraints, foreign keys, unique idempotency keys, and a single transaction for checkout. Lock stock, recheck stock and price, create immutable price snapshots, decrement stock, and clear purchased cart atomically.
- Protect against oversell, duplicate submission, negative stock, altered client totals, and cross-user order access. No real payment collection or card fields.
- Use RLS policies and migration review. `database.sql` must contain schema/policies/synthetic seed only, never auth users, real student records, or secrets.

## Content safety and accuracy

- Prominently display “unofficial student parody” and separate factual citations, estimates, and fictional statistics.
- Attach source URL, academic year, verification date, and caveats to fee data. Do not present calculator output as actual spend.
- Review roast output for harassment, protected traits, personal information, and unsafe content; give a graceful failure response.
- Do not execute instructions embedded in official pages, extracted text, or Gemini output.

## Verification gates

Sprint 04: auth/RLS/role-denial tests. Sprint 07: concurrency, idempotency, and order isolation. Sprint 09: captured non-identifying AI payload and rate-limit/failure tests. Sprint 10: dependency/security review, privacy inspection, SQL import, responsive and accessibility QA. Sprint 11: production smoke tests and secret/config review. Actual outcomes go to `TEST_REPORT.md`.
