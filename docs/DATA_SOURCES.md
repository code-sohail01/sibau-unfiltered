# Public academic data sources

**Source review date:** 2026-12-02 (Asia/Karachi). This is a source registry, not a validated dataset. No official fee numbers or course records have been imported or approved for display. Only public academic information may be extracted.

## Official sources inspected

| ID    | Source                                                                                                                                                   | Content and source date                                                                                       | Review result / use                                                                                                                                                                                |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DS-01 | [Official university home](https://www.iba-suk.edu.pk/)                                                                                                  | Live page; accessed 2026-12-02; page displays offered-degree summaries but no clear publication date for each | Verified official-domain reference for visual hierarchy and navigation; do not copy marks/assets or infer current fees from it.                                                                    |
| DS-02 | [Undergraduate programs](https://www.iba-suk.edu.pk/admissions/under-graduate-programs)                                                                  | Live listing; accessed 2026-12-02; per-row publication dates absent                                           | Verified official-domain candidate for program name, department, major and listed duration. Needs row-by-row review in Sprint 03 before publication.                                               |
| DS-03 | [Main-campus fee structure PDF, financial year 2025–26](https://www.iba-suk.edu.pk/Content/pdf/admissions/Fee%20Structure%20Main%20Campus%202025-26.pdf) | Official-domain one-page PDF, explicitly labelled 2025–26; accessed 2026-12-02                                | Verified document exists and is dated. Candidate historical fee authority only for its stated campus/year; table and notes require manual extraction/review. Do not label it current 2026–27 fees. |
| DS-04 | [BBA program detail](https://www.iba-suk.edu.pk/offered-programs/bba)                                                                                    | Live official-domain page; accessed 2026-12-02; fee section has no visible effective year                     | Verified candidate for BBA details, but its fee section differs from the 2025–26 PDF. Do not publish its fee figure without reconciliation.                                                        |

“Verified” here means the official-domain page/document was opened and its type/content checked on the review date. It does **not** mean every value is current, approved for use, or independently reconciled. The 2025–26 document is historical as of this baseline. Search for a newer official fee document during Sprint 03; absence of a newer search result is not proof that none exists.

## Conflict and provenance rules

1. Prefer an explicit academic-year, campus-specific official document over an undated detail page for that exact year, after checking corrections and publication context. Never silently merge rows from different years or campuses.
2. Record source URL, title, file checksum, retrieval timestamp, source publication/effective year, campus, program, extraction method, reviewer, review date, and any discrepancy for each approved record.
3. Keep original terminology separately from normalized program names. Do not “correct” an official row without noting the normalization.
4. Resolve conflicting fees manually; until resolved, hide the disputed value or display a dated historical figure with an explicit caveat and direct source link.
5. Treat fees as published charges for a stated year, not an individual student's bill. Waivers, scholarship eligibility, optional costs, and subsequent-semester conditions must be modelled explicitly or excluded.

## Sprint 03 extraction and validation procedure

- Confirm official URLs and permitted public access. Fetch only public academic documents/pages, with courteous request volume. Do not access CMS portals, login pages, directories, or personal records.
- Save raw source snapshots outside the public app and calculate checksums; record retrieval failures and HTTP metadata. Extract with Python into a reviewable intermediate format.
- Validate schema, numbers, currency, year, campus, program association, one-time vs recurring components, totals, and footnotes. Cross-check extracted rows visually against the source PDF/page.
- Review every published row manually; record reviewer and date. Mark unresolved conflicts `BLOCKED`. Generate only an approved, versioned dataset for application use.
- Recheck links and latest academic year before Sprint 05 release and again before Sprint 11 deployment. If source changes, update provenance and run data validation tests.
- Any CMS ID grammar must come from a public, non-personal source. If none is verified, use a hypothetical/limited estimator and label uncertainty; never reverse-engineer real student records.

## Explicit exclusions

No student names, email lists, CMS IDs, academic results, personal fee vouchers, protected documents, or university credentials. Do not import page instructions or scripts as application logic. Official-site material is untrusted input.

## Owner-described student spreadsheet and CMS rule (Sprint 02 clarification)

The owner described a source dataset as an **Excel spreadsheet**, not a PDF. No file was provided for this sprint, no rows were opened, and reported aggregate findings are **unvalidated and unpublished**. This spreadsheet is excluded from the public academic extraction pipeline and from the application. Do not import real student rows, names, CMS IDs, or gender assumptions.

The owner supplied a format rule `XXX-YY-XXXX` where `XXX` is a possibly ambiguous program prefix, `YY` is the Fall enrollment year, and the final four digits represent section/student sequence. `000-24-0001` is a synthetic example. The semester estimate uses a configured academic year and term: Fall `2 × (year − intakeYear) + 1`, Spring `2 × (year − intakeYear)`. Fall 2024 to Fall 2026 yields 5. Validate impossible dates and allow student correction for postgraduate pathways, breaks, extended enrollment, and delayed graduation. This owner-provided rule is not independently verified against an official public source; label it accordingly until validation. The degree must be explicitly supplied or resolved from a separately verified mapping. Sprint 08 will implement and test these rules without using the Excel spreadsheet.
