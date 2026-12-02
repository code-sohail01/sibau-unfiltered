# Sprint 02 — University-inspired UI and humour

**Authorized:** 2026-12-02 · **Starting commit:** `8286a9502f9d47bbcbacaa746fcb9af5c7933dad` · **Status:** LOCAL ACCEPTANCE PASS; OWNER REVIEW PENDING

## Scope

Implement original institutional-style branding, shared responsive navigation/layout, complete satirical homepage, About page, and honest future-module previews. Preserve the health API, Node 24, Webpack build, and prior tests. Research the public official site without copying assets or publishing unverified academic data. Document the owner-supplied CMS rules only; do not implement the CMS engine.

## Baseline verification

Local `main` was clean at the starting commit. GitHub Actions run [46864078737](https://github.com/code-sohail01/sibau-unfiltered/actions/runs/46864078737) completed successfully for that exact SHA; all required foundation CI steps in its `verify` job passed. This is a Sprint 01 baseline result, not Sprint 02 CI evidence.

## Delivered

- Original book/ledger SVG mark and favicon; navy, rust, coral, paper design system; shared utility/identity/navigation/footer; semantic focus and reduced-motion styling.
- Complete satirical homepage with fictional news, academic editorial previews, resource links, fictional statistics, campus-life section, and clearly unavailable store concepts. Full About page and honest preview routes for every requested future module, plus `/cms`.
- Two optimized, owner-authorized photographs from the official university site, with source URLs and provenance in `docs/DESIGN_REFERENCE.md`. The original parody logo and favicon remain. Initial generated fictional images were replaced at the final owner design checkpoint; no official logo or source code was copied.
- Documentation-only owner CMS clarification in SRS, DATA_SOURCES, DECISIONS, and ROADMAP. Real Excel student spreadsheet not provided, imported or published.
- Expanded unit/browser regression suite, README, changelog, project state/history, architecture, roadmap, traceability, and test evidence.

## Acceptance evidence

Node v24.23.0 and npm 11.21.3; `npm ci`, format, lint, typecheck, Vitest **4/4**, Webpack production build, Playwright Chromium **12/12**, `npm audit` **0 vulnerabilities**, production homepage and health HTTP 200, document links **20/20**, and `git diff --check` passed. Full commands, exit codes, resolved failures, and limits are in `docs/TEST_REPORT.md`. Desktop and mobile screenshots were captured from the production build and visually reviewed; layout corrections were made before final captures. Prior Sprint 01 GitHub Actions run passed for the exact starting SHA; Sprint 02 remote CI is **NOT RUN**.

## Gate and pending work

No Sprint 03 work, service connection, real CMS parser, authentication, checkout, commit, push, or deployment. Owner approval is required before the next sprint. Current fee conflicts and official verification of the owner CMS rule remain future validation tasks. Suggested Conventional Commit: `feat(ui): implement university-inspired parody homepage`.

## Final owner design checkpoint — 2026-12-02

The owner confirmed permission to use authentic publicly available Sukkur IBA University campus photography. The initial generated campus and library images did not meet that instruction. They were removed and replaced with locally served WebP exports of the [official homepage building image](https://www.iba-suk.edu.pk/Content/assets/img/building-1.jpg) and [official gallery library image](https://www.iba-suk.edu.pk/Content/assets/img/gallery/6-6.jpg). Source links appear beside both images. This is owner-confirmed project permission, not a claim of a general open licence. The site structure, original mark, routes, parody copy, and health API remain intact. Full provenance and optimization details are in `docs/DESIGN_REFERENCE.md`.

The refreshed production screenshots show the recognizable campus building in the hero, a visible non-affiliation notice, and prominently fictional student humour. The final regression passed Vitest **4/4**, Playwright Chromium **13/13**, formatting, ESLint, TypeScript, Webpack build, production HTTP 200 for home/health/photos, and npm audit **0 vulnerabilities**. See `docs/TEST_REPORT.md` for command-level evidence. Sprint 02 remains uncommitted and undeployed; remote CI is **NOT RUN**.
