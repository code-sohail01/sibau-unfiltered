# Test and verification report

**Date:** 2026-12-02 · **Sprint:** 00 · **Environment:** Darwin 25.1.0 arm64, Node v25.9.0, npm 11.12.1, Git 2.50.1 (Apple Git-155), Python 3.15.2.

Status vocabulary: `PASS`, `FAIL`, `BLOCKED`, `NOT RUN`. A `PASS` below covers only the exact Sprint 00 check. Product and application tests are `NOT RUN` because no application exists.

| ID | Check / method | Actual result | Status |
| --- | --- | --- | --- |
| D-01 | Required file manifest compared with `find` and a Python existence check | All 14 requested files are present (`AGENTS.md`, `README.md`, `.gitignore`, 10 docs, one sprint file); `required: 14 missing: []`. | PASS |
| D-02 | Requirement/feature mapping reviewed against assignment text | All nine assignment bullets, 17 core features, and seven non-functional SRS requirements have future sprint/test mapping. | PASS |
| D-03 | Documentation consistency review | Sprint numbering 00–11, planned vs complete wording, simulated checkout, privacy, and source caveats agree across files. | PASS |
| D-04 | Repository contents checked with `rg --files`, hidden-file listing, and `git status --short` | Documentation only; no application code, dependency manifest, lockfile, or database implementation. | PASS |
| D-05 | Sensitive-content review of created files plus credential-pattern `rg` scan | No credentials, API keys, real student records, or actual CMS IDs found in created files; credential-pattern scan returned no matches. | PASS |
| D-06 | `git remote -v`, `git status --short --branch`, `git rev-parse --show-toplevel`, local config inspection | Local Git repository and configured `origin` URL valid; no commits, upstream absent. Remote access not verified. | PASS |
| D-07 | Official public source inspection | Home, undergraduate listing, BBA page, and 2025–26 fee PDF opened; fee discrepancy recorded in `DATA_SOURCES.md`. Values not imported. | PASS |
| D-08 | First 14-file script: required/extra files, SRS IDs, assignment IDs, local Markdown links, trailing whitespace, premature app files | Found one Markdown hard-break trailing space in `README.md`; script exited 1. Corrected to `<br>`. | FAIL |
| D-09 | Same 14-file script rerun after correction | `file_count 14`, no missing/extra files, requirement IDs, assignment IDs, broken links, trailing whitespace, or application files. Exit 0. | PASS |
| D-10 | `git fsck --no-reflogs` and `git rev-parse --is-inside-work-tree` | Exit 0, inside work tree. Notices report expected unborn `main` and no references; no corruption reported. | PASS |
| A-01 | App build, unit, integration and E2E tests | No application or test harness in Sprint 00. | NOT RUN |
| A-02 | Database migration, RLS, SQL import, auth, checkout tests | No database or backend in Sprint 00. | NOT RUN |
| R-01 | Public GitHub and Vercel availability | Release/deployment are Sprint 11 and unauthorized now. | NOT RUN |

## Evidence and limitations

- Environment commands: `pwd`, `uname -srm`, `node --version`, `npm --version`, `git --version`, `python3 --version`.
- Repository commands: `ls -la`, `rg --files`, `git status --short --branch`, `git remote -v`, `git rev-parse --show-toplevel`.
- Documentation and sensitive-content checks are manual review plus local text/file inspection; the credential scan is pattern-based and cannot prove absence of every possible secret.
- `origin/main [gone]` reflects a configured upstream ref that does not exist locally yet. No network fetch was performed. This is a release prerequisite, not proof of a bad URL.
- Final file, link, requirement-ID, and Git checks were rerun after documentation edits. The credential-pattern `rg` scan returned no matches (exit 1 is expected for no matches).

## Sprint 01 — 2026-12-02 local verification

Commands below ran with `/opt/homebrew/opt/node@24/bin` first in `PATH` unless stated. Version: Node v24.23.0, npm 11.21.3. Local shell is macOS Darwin 25.1.0 arm64. `PASS` means the stated check passed locally; it is not a claim about remote CI or future features.

| ID | Command or check | Actual result / count | Exit | Status |
| --- | --- | --- | --- | --- |
| S01-01 | `node --version`; `npm --version` | v24.23.0; 11.21.3 under selected PATH | 0; 0 | PASS |
| S01-02 | Final `npm ci` | 448 packages added; 449 audited; lockfile resolved | 0 | PASS |
| S01-03 | `npm run format:check` | All targeted application/config files formatted | 0 | PASS |
| S01-04 | `npm run lint` | ESLint reported no errors | 0 | PASS |
| S01-05 | `npm run typecheck` | TypeScript reported no errors | 0 | PASS |
| S01-06 | `npm run test` | 2 test files, **4 tests passed** (home/status, branding, disclosure, health response) | 0 | PASS |
| S01-07 | `npm run build` | Next.js 16.4.6 Webpack production build compiled; `/` static and `/api/health` dynamic | 0 | PASS |
| S01-08 | `npm run test:e2e` (permitted localhost execution) | Chromium: **4 tests passed** (home/branding/disclosure, health, mobile/no overflow, no browser errors) | 0 | PASS |
| S01-09 | `npm audit` | **0 vulnerabilities**; no low/moderate/high/critical findings | 0 | PASS |
| S01-10 | `npm run start -- --hostname 127.0.0.1 --port 3108`, then local `curl` | Server ready; `/` HTTP 200 with branding/disclosure; `/api/health` HTTP 200, JSON availability only, no-store | `curl` 0; server stopped by Ctrl-C (130) | PASS |
| S01-11 | `npm ls --depth=0` | All 17 declared top-level dependencies resolved; no missing packages | 0 | PASS |
| S01-12 | `git check-ignore -v` for `.env`, `.env.local`, `node_modules`, `.next`, test artifacts, raw data, student directories, `.env.example` | Secrets/build/data paths ignored; `.env.example` explicitly allowed | 0 | PASS |
| S01-13 | GitHub Actions workflow on GitHub | No push or remote CI was authorized | — | NOT RUN |

### Resolved failures and warnings

- First `npm install --save-dev …` exited **1** with `ERESOLVE`: the scaffold had `@types/node@^20`, while Vitest 5 required Node 22/24 types. Changed to `@types/node@^24`; clean install passed without `--force` or `--legacy-peer-deps`.
- Trial `eslint@^10` installation exited 0 but produced peer-override warnings from Next's transitive `eslint-plugin-import` (supports through ESLint 9). Restored compatible ESLint 9.39.5. npm reports it as deprecated; this remains a tooling maintenance issue, not a failed lint or a reported vulnerability.
- Scaffolded Tailwind Turbopack `npm run build` exited **1** twice, including an elevated retry, at a CSS-worker port-binding step. Switched to Tailwind PostCSS and supported Next Webpack commands; final builds exited 0. Set `outputFileTracingRoot` to this repository to remove an unrelated parent-lockfile warning.
- First `npm run test:e2e` exited **1** because the sandbox denied Playwright's localhost bind on port 3107. The same tests passed **4/4** with permitted localhost execution, and a later final rerun also passed **4/4**.
- Vitest initially warned about ESM syntax in a `.ts` config; renamed it to `.mts`. Final 4/4 unit run had no config warning.
- Playwright emitted a non-failing `NO_COLOR`/`FORCE_COLOR` warning. No browser console/page errors were observed by the E2E test.

### Scope and evidence limits

`git diff --check` cannot inspect untracked new files in an unborn repository, so a separate whitespace/content check was required. The production smoke server was stopped. No database, Supabase Auth, Gemini, store, or deployment checks were run or claimed.

| ID | Final repository/security check | Actual result | Exit | Status |
| --- | --- | --- | --- | --- |
| S01-14 | `git diff --check` | No reported whitespace errors; limited to tracked diffs, of which there are none yet | 0 | PASS |
| S01-15 | `git status --short` | 20 top-level untracked entries, including Sprint 00 baseline and Sprint 01 files; no commit performed | 0 | PASS |
| S01-16 | `git check-ignore -q` on `.env`, `.env.local`, `.env.example`, student directory, raw PDF | Secret/data paths ignored (0); `.env.example` not ignored (1), as intended | 0/1 as expected | PASS |
| S01-17 | Python file/content check excluding generated/dependency directories | 41 source/document files; all required Sprint 00/01 docs present; no trailing whitespace, credential-pattern hits, student/PDF files, or broken local Markdown links | 0 | PASS |
| S01-18 | Source/test scope listing and text scan | Only temporary foundation page and health route implemented; no Supabase, Gemini, CMS, cart, checkout, or database code | 0 | PASS |
| S01-19 | `git rev-parse --verify HEAD` | No SHA: `main` is an unborn branch with no commits; expected under no-commit instruction | 128 (expected) | PASS |

S01-19 checks an environment fact, not a product feature. Public GitHub and Vercel remain unverified and unconfigured. The security scan is pattern-based and file-inventory-based; it cannot prove the absence of every possible secret, but no actual credential or student record was found.

## Sprint 01 documentation and release checkpoint — 2026-12-02

This checkpoint changed documentation and `.gitignore` only; no application behavior changed. Sprint 01's application tests were **not rerun** here; their last actual counts remain 4/4 unit and 4/4 browser tests above. No remote CI was run.

| ID | Check | Actual evidence | Exit | Status |
| --- | --- | --- | --- | --- |
| RC-01 | `npm run start -- --hostname 127.0.0.1 --port 3108`; `npx playwright screenshot --browser chromium --viewport-size='1440,900' --full-page http://127.0.0.1:3108/ docs/screenshots/homepage-sprint-01.png` | Real PNG captured and visually inspected; 1440×900, 46,339 bytes; SHA-256 `a71162bf4b533d7d709fb5ed447de56b1946830285f586bd48b5caebd7997c40`. Server stopped. | Screenshot 0; server stopped by Ctrl-C (130) | PASS |
| RC-02 | `npm run format:check` under Node 24 | All targeted application/config files formatted | 0 | PASS |
| RC-03 | `npx prettier --check README.md CHANGELOG.md` | Initial run found README style issues (exit 1); `npx prettier --write README.md` applied formatting; rerun found both files formatted | 1 then 0 | PASS after correction |
| RC-04 | Python Markdown relative-link check | 16 Markdown files; 18 local links checked; 0 missing targets | 0 | PASS |
| RC-05 | `git diff --check` | No reported whitespace issues; repository has no tracked diffs, so this alone does not inspect new files | 0 | PASS with stated limit |
| RC-06 | Python review of `git ls-files --others --exclude-standard` | 41 untracked candidate files inventoried; 40 text files scanned; 0 credential-pattern hits, 0 real student/PDF files, 0 trailing-whitespace lines | 0 | PASS |
| RC-07 | `git check-ignore -v` for generated/secret paths | `.env`, `.env.local`, `node_modules`, `.next`, `tsconfig.tsbuildinfo`, `next-env.d.ts`, `test-results`, raw data and student directories ignored | 0 | PASS |
| RC-08 | Public GitHub commit, remote CI, Vercel deployment | Not authorized or executed | — | NOT RUN |
| RC-09 | PNG chunk inspection of `docs/screenshots/homepage-sprint-01.png` | Only `IHDR`, `IDAT`, and `IEND` chunks; no text or ancillary metadata chunks | 0 | PASS |

The screenshot is deliberately a foundation-page artifact. It has no real student data or credentials. External HTTP links and the remote GitHub repository were not live-checked in this checkpoint; the link check covers local document and image targets only.
