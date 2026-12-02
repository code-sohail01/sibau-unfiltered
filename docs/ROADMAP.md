# Roadmap

**Baseline:** 2026-12-02. Status values: `COMPLETE` (verified sprint deliverables), `PLANNED`, `BLOCKED`. Completing a sprint never by itself marks all product requirements complete. Owner approval gates every next sprint.

| Sprint | Scope and dependencies | Deliverables | Sprint acceptance | Status |
| --- | --- | --- | --- | --- |
| 00 | Documentation and environment audit; no prior dependencies | Project baseline, agent rules, source registry, audit, verification | Required files exist, coverage and consistency checked, no app code | COMPLETE |
| 01 | Foundation; owner approval of 00 received | Next.js/TypeScript/Tailwind scaffold, lint/typecheck, Vitest/Playwright setup, CI skeleton, reproducible setup | Clean install/build and a meaningful smoke test recorded | COMPLETE |
| 02 | Design system/frontend; depends on 01 | Original institutional-style shell, responsive home, satirical content, components | Desktop/mobile and accessibility checks; parody label visible | PLANNED |
| 03 | Public data; depends on 01, informs 05 | Python extraction, source provenance, manual review workflow, validated program/fee dataset | Every published datum sourced, dated, conflict-checked | PLANNED |
| 04 | Database/auth; depends on 01 | Supabase schema migrations, RLS, registration/login, roles, session handling | Auth and access denial tests pass | PLANNED |
| 05 | Academic portal/calculator; depends on 02, 03, 04 for persistence if used | Degree/fee pages, financial calculator | Formula and source-year tests; estimate labels | PLANNED |
| 06 | Store/cart; depends on 02, 04 | Product and inventory CRUD, catalogue, persistent cart | Admin/owner/stock tests pass | PLANNED |
| 07 | Checkout/orders; depends on 06 | Atomic simulated checkout, order history, order status | Concurrent-stock/idempotency/order isolation tests pass | PLANNED |
| 08 | CMS lookup/parser/suffering; depends on 02 and 04 for private profiles | Synthetic demo lookup, opt-in private profile lookup, optional local parser, verified-rule semester estimate, fictional metrics | Demo-only/public and owner-only/private access tests; format/edge cases; no raw ID logs; fictional labels | PLANNED |
| 09 | Gemini/roasts; depends on 04, 08 | Server-only Gemini integration, safe prompt, cards | No PII in payload; failures and output safety tested | PLANNED |
| 10 | Admin/certificates/security/QA; depends on 04, 07, 09 | Admin oversight, certificates, hardening, `database.sql`, comprehensive tests | Clean SQL import, security and E2E evidence, unresolved defects documented | PLANNED |
| 11 | GitHub/Vercel/submission; depends on 10 and owner authorization | Public repo, live deployment, submission links and final evidence | Repository accessible, deployment smoke-tested, SQL export included | PLANNED |

## Dependency notes

Sprint 03 and Sprint 04 can be planned independently after 01, but the owner still authorizes each sprint separately. Sprint 08 parser grammar requires public documentation or a clearly labelled heuristic; no actual CMS IDs may enter fixtures. Its lookup uses only synthetic public demos and private opt-in profiles with authenticated access to personal reports. Sprint 09 requires an approved Gemini key and a prompt review. Sprint 11 requires permission for publication/deployment and external project resources. If these are absent, record `BLOCKED` rather than simulating completion.

## Current gate

Sprint 01 is complete with local verification; remote CI has not run. The next possible work is Sprint 02, only after explicit owner approval.
