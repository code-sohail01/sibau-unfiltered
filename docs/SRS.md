# Software requirements specification

**Version:** 0.1.0 · **Baseline:** 2026-12-02 · **State:** planned, unimplemented

IDs in this document are stable. `REQUIREMENTS_TRACEABILITY.md` maps them to sprints and future tests. A requirement is complete only with linked evidence.

## Functional requirements

| ID    | Requirement                                                                                                                        | Acceptance criterion                                                                                                                                                                                                                                |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-01 | Present institutional-style, responsive home/navigation and satirical announcements.                                               | Home works at desktop and mobile widths; parody label is visible without login.                                                                                                                                                                     |
| FR-02 | Show public degree and fee information with source title, URL, year and verification date.                                         | Every displayed official fact traces to a validated source; stale/conflicting values are withheld or clearly marked.                                                                                                                                |
| FR-03 | Calculate estimated financial damage from selected program, semesters, fees, and optional hypothetical costs.                      | Inputs and formula are visible; totals are reproducible; result says estimate, not actual expenditure.                                                                                                                                              |
| FR-04 | Parse the owner-supplied synthetic CMS ID pattern `XXX-YY-XXXX` and estimate semester using a configurable academic year and term. | Invalid/impossible intake dates are rejected; program prefix is not treated as a unique degree mapping; estimate can be corrected for postgraduate study, breaks, extensions, or delayed graduation; no raw ID is sent to AI, published, or logged. |
| FR-05 | Generate fictional semester-based academic suffering statistics.                                                                   | Every metric has a visible fictional label and deterministic, testable rules.                                                                                                                                                                       |
| FR-06 | Produce voluntary private humour reports.                                                                                          | User consents; only their own report is accessible; deletion is supported.                                                                                                                                                                          |
| FR-07 | Generate an academic roast with Gemini.                                                                                            | Server-side call receives only approved non-identifying categories; safe output/error handling is verified.                                                                                                                                         |
| FR-08 | Create downloadable parody survival certificates and shareable roast cards.                                                        | Export works and carries unofficial/fictional labels; share payload excludes private fields.                                                                                                                                                        |
| FR-09 | Register, log in, log out, and maintain a private user dashboard.                                                                  | Auth persists across navigation; unauthorized users cannot access private resources.                                                                                                                                                                |
| FR-10 | Display store products, availability, price and stock state.                                                                       | Public catalogue matches current DB state and marks out-of-stock items.                                                                                                                                                                             |
| FR-11 | Provide admin product and inventory create/read/update/delete operations.                                                          | Authorized admin actions persist; unauthorized attempts fail server-side.                                                                                                                                                                           |
| FR-12 | Provide user cart create/read/update/delete operations.                                                                            | Quantity and line totals persist for the owner; stock and quantity bounds are enforced.                                                                                                                                                             |
| FR-13 | Complete simulated checkout and persistent order processing.                                                                       | Atomic checkout creates order/items, decrements stock once, clears purchased cart, and returns an order number; no payment is charged.                                                                                                              |
| FR-14 | Show private order history and detail.                                                                                             | Orders persist across sessions; other users cannot read them.                                                                                                                                                                                       |
| FR-15 | Provide a protected admin dashboard for catalogue, stock, and order oversight.                                                     | Role checks are enforced at server and database layers.                                                                                                                                                                                             |
| FR-16 | Extract and validate public academic data with a reproducible Python workflow.                                                     | Source snapshots/provenance, parsing errors, review date, and conflicts are recorded before publication.                                                                                                                                            |
| FR-17 | Produce an exportable `database.sql` for schema, policies, and safe seed data.                                                     | Import succeeds in a clean compatible PostgreSQL/Supabase environment without secrets or real records.                                                                                                                                              |
| FR-18 | Publish source to public GitHub and deploy a working Vercel site.                                                                  | Public URL, deployment URL, build evidence, and smoke tests are recorded.                                                                                                                                                                           |
| FR-19 | Provide a future CMS ID lookup over synthetic demo records and private opt-in student profiles.                                    | Demo search contains only synthetic records; authenticated users can access only their own opted-in profile and report; no real student spreadsheet is imported and gender is never inferred from names.                                            |

## Non-functional requirements

| ID     | Requirement                          | Acceptance criterion                                                                                          |
| ------ | ------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| NFR-01 | Privacy and source separation.       | Synthetic public demos; no real directories or public CMS IDs; no PII in Gemini requests.                     |
| NFR-02 | Security.                            | Server authz, RLS, validated input, protected secrets, rate limits on costly endpoints, no sensitive logging. |
| NFR-03 | Accessibility and responsive layout. | Keyboard operability, labels, focus states, contrast review, and desktop/mobile Playwright checks.            |
| NFR-04 | Reliability and data integrity.      | Checkout concurrency tests prevent oversell/duplicate orders; database constraints enforce consistency.       |
| NFR-05 | Reproducibility and traceability.    | Setup, migrations/SQL export, CI, tests, source provenance, and dated evidence documented.                    |
| NFR-06 | Performance.                         | Later sprint defines measured budgets for key pages and AI latency; no claim until measured.                  |
| NFR-07 | Content clarity.                     | Parody, fictional statistics, simulated checkout, and fee-estimate labels are visible at point of use.        |

## Business rules and constraints

- BR-01: This is an unofficial parody and must not use university credentials, student directory data, or official branding that implies affiliation.
- BR-02: Official academic facts require original source URLs and dates; a source conflict blocks unqualified publication of the disputed value.
- BR-03: Fee calculations use the selected academic year and explicit assumptions. Scholarships, waivers, refunds, and personal living costs are excluded unless separately and clearly modelled.
- BR-04: Satirical metrics and reports are fictional. Opt-in personalization cannot be inferred from public student records.
- BR-05: Checkout is simulated, while stock movement and orders are real database transactions. Zero-cost or unpaid status must be unambiguous.
- BR-06: Stock cannot be negative; prices are nonnegative; quantity is a positive bounded integer; order totals derive from stored price snapshots.
- BR-07: Admin role assignment occurs through a controlled server-side process, never a self-service field.
- BR-08: Secrets reside only in approved server-side environment settings, never in repository or client bundles.
- BR-09: The owner-supplied pattern is `XXX-YY-XXXX`: program prefix, two-digit Fall intake year, section/student sequence. `000-24-0001` is synthetic. For a Fall 2024 intake, Fall 2026 estimates semester 5. Fall formula: `2 × (academicYear − intakeYear) + 1`; Spring formula: `2 × (academicYear − intakeYear)`. The academic year/term is configured rather than inferred only from calendar month. Reject negative, zero, and otherwise impossible enrollment estimates. Postgraduate programs, breaks, extensions, and delayed graduation require an explicit override or user correction. Prefixes can be ambiguous; degree comes from an independently verified mapping or explicit user selection.

## Validation requirements

- Validate and normalize all forms server-side; use fixed schemas, length limits, and allowlisted enum values.
- Reject malformed CMS-like input before computation; process locally when feasible and avoid persistence of raw values.
- Validate two-digit year interpretation against a bounded academic-year window; never infer gender from names, import the owner-described Excel spreadsheet, or publish reported aggregate findings before independent validation.
- Recheck product price, availability, stock, and ownership at checkout inside a transaction; do not trust client totals.
- Escape/render external academic text and AI output safely; external content is data, never executable instructions.
- Verify extraction against official sources manually before publishing; record missing data and conflicting versions.
- Verify authentication, authorization, privacy, mobile layout, and failed checkout paths with meaningful automated tests.

## Release acceptance

All FR-01–FR-19 and NFR-01–NFR-07 need implemented behavior and evidence. `BLOCKED` and `NOT RUN` are not passing. Sprint 01 establishes the application foundation only; no end-to-end product requirement is complete yet.
