# Architecture decision records

These are documented proposals for the agreed scope, not evidence of implementation. Record owner-approved changes in a new ADR; do not silently edit an accepted decision.

## ADR-001 — Sprint boundaries and evidence

- **Date/status:** 2026-12-02 · Accepted for project process.
- **Context:** The project has 12 staged sprints and explicit current authorization for Sprint 00 only.
- **Decision:** Implement only the authorized sprint, stop at each gate, and require actual test evidence before marking requirements complete.
- **Alternatives:** Build the whole app at once; rejected because it bypasses owner review and traceability.
- **Consequences:** Scope may progress more slowly; each release has a reviewable baseline.

## ADR-002 — Original parody identity with clear disclosure

- **Date/status:** 2026-12-02 · Accepted as product constraint.
- **Context:** The site references a real institution.
- **Decision:** Use original parody name, motto, visual assets, and a prominent unofficial label. Never imitate university authentication or claim endorsement.
- **Alternatives:** Clone official branding; rejected due to impersonation risk.
- **Consequences:** Design can evoke institutional structure but must remain distinguishable.

## ADR-003 — Proposed Next.js and Supabase architecture

- **Date/status:** 2026-12-02 · Proposed for later implementation.
- **Context:** Assignment requires full-stack app, user accounts, persistent commerce, SQL export.
- **Decision:** Use Next.js App Router with server-side APIs and Supabase PostgreSQL/Auth, RLS, migrations, and transactional checkout.
- **Alternatives:** Separate API service and self-hosted Postgres; more operational complexity. Client-only storage; fails persistence and access-control requirements.
- **Consequences:** Need Supabase project, migration strategy, admin provisioning, and clean SQL export validation.

## ADR-004 — Source review before academic publication

- **Date/status:** 2026-12-02 · Accepted as content rule.
- **Context:** Official program pages and dated fee documents may disagree.
- **Decision:** Extract only public official material, retain source/year/retrieval/review metadata, reconcile conflicts manually, and withhold unqualified disputed figures.
- **Alternatives:** Copy whichever page appears first; rejected as unreliable.
- **Consequences:** Fee pages may have gaps until validated. Calculator must show source year and assumptions.

## ADR-005 — Simulated commerce and private AI

- **Date/status:** 2026-12-02 · Accepted as product constraint; implementation planned.
- **Context:** Assignment needs functional checkout; project forbids sending personal data to Gemini.
- **Decision:** Checkout creates real orders and stock changes without charging money. Gemini receives allowlisted, non-identifying context only. CMS-like input stays ephemeral/local when feasible.
- **Alternatives:** Fake confirmation without DB transaction; fails assignment. Send student record for personalization; violates privacy.
- **Consequences:** Need transaction/idempotency tests and a safe prompt contract.

## Open decisions (not yet resolved)

| ID    | Needed by    | Question                                                                                                       |
| ----- | ------------ | -------------------------------------------------------------------------------------------------------------- |
| OD-01 | Sprint 03/05 | Which current official fee schedule, campus, program, and academic year are authoritative when pages conflict? |
| OD-02 | Sprint 06/07 | What currency, shipping, taxes, fulfilment, cancellation, and refund language should simulated orders use?     |
| OD-03 | Sprint 08    | Is a public CMS ID grammar documented, or must the estimator use a clearly labelled hypothetical format?       |
| OD-04 | Sprint 09/10 | What report retention period and certificate storage/export strategy meet privacy goals?                       |
| OD-05 | Sprint 04/10 | How are initial administrators provisioned and audited without exposing a signup role switch?                  |

## ADR-006 — Node 24 and foundation build pipeline

- **Date/status:** 2026-12-02 · Accepted for Sprint 01 foundation.
- **Context:** Installed Node 25 is end-of-life. The Next.js 16.4.6 empty Tailwind scaffold's Turbopack CSS loader failed at a local port-binding step, even during an elevated production build.
- **Decision:** Require Node 24 (`.nvmrc`, package engines) and use an explicit project-scoped Homebrew Node 24 PATH. Keep npm and `package-lock.json`. Use Tailwind 4 PostCSS integration and Next.js Webpack commands for build/dev.
- **Alternatives:** Keep Node 25; rejected as unsupported. Force the failing loader or bypass build; rejected. Replace Tailwind; rejected because it is in scope.
- **Consequences:** Revisit Turbopack only after an actual passing build. The linked old Node 25 executable is currently broken by a Homebrew shared-library update, so project commands must use Node 24 PATH. ESLint 9 remains peer-compatible with Next's current transitive import plugin despite a deprecation warning; revisit when the plugin supports ESLint 10.

## ADR-007 — Future CMS lookup scope clarified

- **Date/status:** 2026-12-02 · Accepted from Sprint 01 owner instruction; implementation deferred.
- **Context:** The owner explicitly retained CMS lookup as a future requirement with public demos and private student use.
- **Decision:** Sprint 08 will support searchable synthetic demo records, private opt-in profiles, semester estimation only from verified ID rules (or a clearly labelled limited heuristic), and authenticated access to personal reports. No real student records or raw CMS IDs are imported.
- **Alternatives:** Public real-student lookup; rejected for privacy. Removing lookup; rejected because it is required.
- **Consequences:** Add FR-19 and future owner-isolation tests; coordinate with Sprint 04 Auth/RLS before private lookup.

## ADR-008 — Independent institutional visual language

- **Date/status:** 2026-12-02 · Accepted for Sprint 02 implementation.
- **Context:** The official site uses a deep-blue institutional masthead, utility links, conventional navigation, a large photographic banner, editorial content grids, and a blue footer. A parody should be recognisable without impersonation or unlicensed assets.
- **Decision:** Build an original ledger/book mark, rust and coral accents, fictional generated campus imagery, serif editorial headlines, prominent affiliation disclaimer, and native keyboard-operable disclosure menus. Preview routes clearly state their unimplemented status.
- **Alternatives:** Copy official marks/assets or use a generic dashboard layout; rejected for permission and product-fit reasons.
- **Consequences:** Visual resemblance is structural rather than pixel-identical. See `DESIGN_REFERENCE.md` for observations and asset provenance.

## ADR-009 — Owner CMS rule documented, implementation deferred

- **Date/status:** 2026-12-02 · Accepted for future Sprint 08 design, not implemented.
- **Context:** The owner provided `XXX-YY-XXXX`, Fall enrollment year semantics, and a semester formula. The owner-described source dataset is Excel; reported aggregates have not been independently validated.
- **Decision:** Document the owner rule as unverified by a public source, use configurable academic year/term, reject impossible intake dates, allow manual correction and pathway exceptions, and use a verified mapping or explicit degree because prefixes can be ambiguous. Exclude the real spreadsheet and gender inference.
- **Alternatives:** Derive names/gender/programs from real records or infer term solely from current month; rejected for privacy and accuracy.
- **Consequences:** Sprint 08 needs bounded year interpretation, exception tests, synthetic demos, private consent/access, and no raw-ID AI payloads.

## ADR-010 — Owner-authorized authentic campus photography

- **Date/status:** 2026-12-02 · Accepted at final Sprint 02 owner design checkpoint; supersedes only ADR-008's generated-photo choice.
- **Context:** The owner confirmed permission to use authentic publicly available Sukkur IBA University campus photographs and asked to replace the generated fictional photographs. The homepage and official gallery expose direct source URLs.
- **Decision:** Use the official homepage building photograph and official gallery library photograph as optimized, locally served WebP assets. Attribute both at point of use and document source URLs, retrieval date, source hashes, and owner-confirmed permission. Preserve the original parody mark, affiliation notice, copy labels, routes, and health semantics.
- **Alternatives:** Retain generated photos; rejected because they do not meet the owner checkpoint. Hotlink the originals; rejected for performance and availability. Copy the official crest; outside the granted photo scope and unnecessary.
- **Consequences:** The visual identity now includes recognisable real campus photography, while the website remains an independent parody. The owner's permission is recorded as project authorization; no general public image licence is claimed. Photo changes require screenshot and browser regression review.
