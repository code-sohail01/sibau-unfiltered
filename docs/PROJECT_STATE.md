# Project state

**Snapshot date:** 2026-12-02 · **Version:** 0.1.0 · **Current sprint:** 01 ACCEPTED; documentation/release checkpoint complete locally. Sprint 02 remains unauthorized.

| Field | Current state |
| --- | --- |
| Completed | Documentation baseline; Next.js App Router foundation; temporary branded/parody home; availability-only health API; npm lockfile; local test/format/lint/typecheck/build setup; GitHub Actions workflow file; portfolio README, changelog, and actual Playwright homepage screenshot |
| Pending | Final institutional design, public academic data, database/Auth, calculator, CMS lookup/parser, fictional metrics, Gemini, store/cart/checkout/orders, admin, certificates, SQL export, release/deployment |
| Technology | Node 24.23.0; npm 11.21.3; Next.js 16.4.6; React/React DOM 19.3.0; TypeScript 5.9.3; Tailwind and `@tailwindcss/postcss` 4.3.3; ESLint 9.39.5 and `eslint-config-next` 16.4.6; Vitest 5.1.2; Testing Library React 16.3.3 and jest-dom 8.0.0; jsdom 31.0.1; Playwright 1.65.2; Prettier 3.10.1; `@types/node` 24.19.4, `@types/react` 19.3.3, `@types/react-dom` 19.3.0; Python 3.15.2 |
| Git | Branch `main`; commit SHA **none** (unborn branch); 41 untracked candidate files from Sprint 00/01 and this checkpoint; no modified tracked files or commits |
| Latest tests | Sprint 01 acceptance: `npm ci`, format, lint, typecheck, unit **4/4**, build, E2E **4/4**, `npm audit` **0 vulnerabilities**, production smoke HTTP 200. Checkpoint: real 1440×900 Playwright screenshot captured and metadata checked; application/README/changelog formatting PASS; 16 Markdown files and 18 local links checked with no missing targets; `git diff --check` PASS with untracked-file limitation; 40 text candidates had no trailing whitespace or credential-pattern hits. See `TEST_REPORT.md`. |
| Architecture | ADR-001–005 baseline; ADR-006 Node 24 and Webpack/PostCSS foundation; ADR-007 future synthetic/private CMS lookup. Next.js server API currently limited to health; no external services connected |
| Blockers | No blocker for Sprint 01 foundation. Later sprints require source validation, owner-approved services/access, and specific product decisions in `DECISIONS.md` |
| Known issues | Homebrew's Node 24 installation upgraded shared libraries and left the previously linked Node 25 executable unable to load `libsimdjson.33.dylib`; use the explicit Node 24 PATH. ESLint 9 is deprecated but peer-compatible with `eslint-config-next` transitive plugins; revisit when supported. Remote CI has not run. |
| External services | Supabase: not configured; Gemini: not configured; GitHub remote URL configured locally, public access unverified; Vercel: not configured |
| Deployment | None; no commit/push/deploy performed |
| Next action | Owner reviews this checkpoint and may separately authorize the first commit or Sprint 02. Do not commit, push, deploy, or start Sprint 02 without authorization. Suggested Conventional Commit: `docs: polish Sprint 01 README and add release checkpoint`. |

## Scope reminder

CMS ID lookup remains a future feature: searchable synthetic demo records, private opt-in student profiles, semester estimation from verified ID rules, and authenticated personal reports. No real student records or CMS IDs are imported.
