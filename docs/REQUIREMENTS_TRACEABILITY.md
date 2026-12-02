# Requirements traceability

**Updated:** 2026-12-02. Sprint 02 locally verifies the frontend portion of FR-01; assignment-level requirements still need later backend work. Future test IDs are planned evidence unless an actual test is named below.

## University assignment requirements

| Assignment ID | Requirement                               | SRS IDs                   | Implementation sprint | Future evidence                                                                    | Status  |
| ------------- | ----------------------------------------- | ------------------------- | --------------------- | ---------------------------------------------------------------------------------- | ------- |
| AR-01         | Functional frontend and backend           | FR-01, FR-02, FR-09–FR-15 | 01–10                 | T-UI-01 responsive flows; T-API-01 server routes; T-E2E-01 full journey            | PLANNED |
| AR-02         | Database for users, products, orders      | FR-09–FR-14, FR-17        | 04, 06, 07, 10        | T-DB-01 migrations/FKs; T-DB-02 persistence/isolation                              | PLANNED |
| AR-03         | Registration and login                    | FR-09                     | 04                    | T-AUTH-01 signup/login/logout; T-AUTH-02 access denial                             | PLANNED |
| AR-04         | Create, read, update, delete              | FR-06, FR-11, FR-12       | 06, 08, 10            | T-CRUD-01 admin products; T-CRUD-02 cart; T-CRUD-03 private report deletion        | PLANNED |
| AR-05         | Cart and inventory management             | FR-10–FR-12               | 06                    | T-STORE-01 stock/quantity/cart bounds                                              | PLANNED |
| AR-06         | Functional checkout and persistent orders | FR-13, FR-14              | 07                    | T-ORDER-01 atomic checkout; T-ORDER-02 idempotency/concurrency; T-ORDER-03 history | PLANNED |
| AR-07         | Public GitHub repository                  | FR-18                     | 11                    | T-REL-01 public URL/access and release content                                     | PLANNED |
| AR-08         | Live Vercel deployment                    | FR-18                     | 11                    | T-REL-02 live URL and production smoke                                             | PLANNED |
| AR-09         | Exportable `database.sql`                 | FR-17                     | 10                    | T-SQL-01 clean import and policy/seed review                                       | PLANNED |

The assignment wording lists nine bullets; all nine have separate traceability rows.

## Core feature mapping

| Feature                                  | SRS IDs             | Sprint | Future test                                                                                                                                 | Status                    |
| ---------------------------------------- | ------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| University-inspired homepage             | FR-01               | 02     | Actual 4 unit, 13 Playwright browser tests and refreshed desktop/mobile screenshots; see TEST_REPORT                                        | FRONTEND VERIFIED LOCALLY |
| Humorous announcements/satire            | FR-01, NFR-07       | 02     | Actual homepage label and announcement browser tests                                                                                        | FRONTEND VERIFIED LOCALLY |
| Real public degree/fee information       | FR-02, FR-16        | 03, 05 | T-DATA-01 provenance/conflicts                                                                                                              | PLANNED                   |
| Financial Damage Calculator              | FR-03               | 05     | T-CALC-01 formula/labels                                                                                                                    | PLANNED                   |
| CMS ID parsing/semester estimate         | FR-04               | 08     | T-CMS-01 format/uncertainty/privacy                                                                                                         | PLANNED                   |
| Fictional suffering statistics           | FR-05               | 08     | T-HUMOUR-01 deterministic rules/labels; Sprint 02 static fictional teaser is labelled but engine is not implemented                         | PLANNED                   |
| Gemini roast generator                   | FR-07               | 09     | T-AI-01 payload/safety/failure                                                                                                              | PLANNED                   |
| Voluntary student humour reports         | FR-06               | 08–10  | T-REPORT-01 opt-in/ownership/delete                                                                                                         | PLANNED                   |
| Downloadable parody certificates         | FR-08               | 10     | T-EXPORT-01 download/disclosure                                                                                                             | PLANNED                   |
| Shareable roast cards                    | FR-08               | 09     | T-SHARE-01 privacy/labels                                                                                                                   | PLANNED                   |
| Campus Survival Store                    | FR-10, FR-11        | 06     | T-STORE-01 catalogue/admin                                                                                                                  | PLANNED                   |
| Functional cart                          | FR-12               | 06     | T-CRUD-02                                                                                                                                   | PLANNED                   |
| Simulated checkout/orders                | FR-13               | 07     | T-ORDER-01/02                                                                                                                               | PLANNED                   |
| Student dashboard/history                | FR-09, FR-14        | 04, 07 | T-ORDER-03                                                                                                                                  | PLANNED                   |
| Protected admin dashboard                | FR-15               | 10     | T-ADMIN-01 role denial/oversight                                                                                                            | PLANNED                   |
| Public data extraction/validation        | FR-16               | 03     | T-DATA-01                                                                                                                                   | PLANNED                   |
| Responsive desktop/mobile                | NFR-03              | 02, 10 | Actual Playwright no-overflow checks at 375, 768, 1024, 1440 px and keyboard menu checks; broader accessibility audit remains for Sprint 10 | PARTIAL                   |
| Synthetic demo/private opt-in CMS lookup | FR-19, FR-04, FR-06 | 04, 08 | T-CMS-02 demo search/owner isolation; T-REPORT-01                                                                                           | PLANNED                   |

## Cross-cutting constraints

| Constraint                                                         | SRS IDs              | Verification owner               |
| ------------------------------------------------------------------ | -------------------- | -------------------------------- |
| Unofficial parody and no university credentials                    | NFR-07, BR-01        | 02, 04, 10: T-UI-02, T-AUTH-02   |
| Synthetic demos; private opt-in; no public student records/CMS IDs | NFR-01, FR-04, FR-06 | 08–10: T-PRIV-01, T-REPORT-01    |
| Authenticated access to personal reports and profiles              | FR-06, FR-19         | 04, 08–10: T-CMS-02, T-REPORT-01 |
| No PII to Gemini                                                   | FR-07, NFR-01        | 09: T-AI-01                      |
| Fictional stats; fee estimate vs actual spend                      | FR-03, FR-05, NFR-07 | 05, 08: T-CALC-01, T-HUMOUR-01   |
| No secrets and secure database/API                                 | NFR-02, NFR-04       | 04, 07, 10: T-SEC-01, T-ORDER-02 |

## Non-functional requirement mapping

| SRS ID | Sprint(s)      | Future evidence                        | Status  |
| ------ | -------------- | -------------------------------------- | ------- |
| NFR-01 | 04, 08–10      | T-PRIV-01, T-AI-01                     | PLANNED |
| NFR-02 | 04, 07, 09, 10 | T-SEC-01, T-AUTH-02                    | PLANNED |
| NFR-03 | 02, 10         | T-UI-01                                | PLANNED |
| NFR-04 | 07, 10         | T-ORDER-02, T-DB-01                    | PLANNED |
| NFR-05 | 01, 03, 10, 11 | T-CI-01, T-DATA-01, T-SQL-01, T-REL-01 | PLANNED |
| NFR-06 | 10, 11         | T-PERF-01 measured page/API budgets    | PLANNED |
| NFR-07 | 02, 05, 07–10  | T-UI-02, T-CALC-01, T-HUMOUR-01        | PLANNED |

## Sprint 01 foundation evidence

`T-FND-01` (foundation homepage and notice), `T-API-HEALTH-01` (minimal health route), and `T-FND-E2E-01` passed in Sprint 01. Its GitHub Actions run `46864078737` passed for baseline commit `8286a95`. Sprint 02 replaced the foundation UI and verified the new UI with 4 unit and 12 browser tests, including health regression. No assignment-level requirement is complete, because the full stack and release requirements remain pending. Sprint 02 remote CI is NOT RUN.
