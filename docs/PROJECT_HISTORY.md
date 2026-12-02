# Project history

Append-only chronological record. Add a new dated entry after each sprint or material owner-approved change; never rewrite earlier entries. Record actual changes, decisions, tests, blockers, and pending work.

## 2026-12-02 — Sprint 00 — Documentation and audit

- **Changes:** Created repository documentation baseline, agent instructions, source registry, security rules, architecture proposal, roadmap, requirements mapping, test report, and Sprint 00 record. No application code, dependencies, database, or integrations were created.
- **Environment:** macOS Darwin 25.1.0 arm64; Node v25.9.0; npm 11.12.1; Apple Git 2.50.1; Python 3.15.2; working directory `/Users/admin/Documents/sibau-unfiltered`.
- **Repository:** Empty initial Git repository on `main`, no commits, `origin` configured to `https://github.com/code-sohail01/sibau-unfiltered.git`; upstream `origin/main` absent locally. Remote existence/public access was not checked.
- **Decisions:** Record ADR-001 through ADR-005 in `DECISIONS.md`; all are proposed architecture baseline rather than implemented facts.
- **Source review:** Opened official Sukkur IBA undergraduate listing and located an official 2025–26 main-campus fee PDF. Program detail pages can show different fee figures, so numeric publication awaits Sprint 03 reconciliation.
- **Verification:** Documentation/file coverage and repository checks recorded in `TEST_REPORT.md`. An initial formatting check found one trailing-space hard break; it was corrected and the 14-file check passed on rerun. Git integrity check passed with expected unborn-branch notices. No application tests were possible or run.
- **Blockers/unknowns:** External Supabase, Gemini, Vercel, and GitHub release resources are not configured; current fee schedule, CMS format, commerce policy, and retention policy require later decisions/validation.
- **Pending:** Owner approval for Sprint 01. No commit, push, or deployment performed.

## 2026-12-02 — Sprint 01 — Application foundation

- **Authorization and scope:** Owner accepted Sprint 00 and authorized Sprint 01 only. Existing documents and Git repository were preserved; no future feature was implemented.
- **Runtime:** No nvm/fnm/Volta/mise/asdf installation found. Installed Homebrew `node@24` v24.23.0 with npm 11.21.3 and used its explicit PATH for all project commands. Homebrew's dependency upgrade broke the old linked Node 25 binary's `simdjson` linkage; it was not uninstalled or relinked. Recorded as a known environment issue.
- **Changes:** Temporary create-next-app 16.4.6 scaffold integrated selectively; added strict TypeScript/React/Tailwind foundation, branded parody page, minimal `/api/health`, `.nvmrc`, `.env.example`, npm lockfile, Vitest/Testing Library/Playwright/Prettier, CI workflow, and project state/sprint records.
- **Decisions/deviations:** ADR-006 documents Node 24 and PostCSS/Webpack after the scaffolded Turbopack CSS build failed. An ESLint 10 trial produced incompatible transitive peer warnings; ESLint 9 restored. ADR-007 retains the owner-specified future synthetic/private CMS lookup scope.
- **Tests:** Initial dependency install failed on scaffolded Node 20 types; corrected to Node 24 types. Initial Turbopack builds failed, then Webpack build passed. Sandbox Playwright server binding failed, then elevated run passed. Final `npm ci`, format, lint, typecheck, Vitest 4/4, build, Playwright 4/4, npm audit (zero vulnerabilities), and production smoke (home and health HTTP 200) passed. Actual evidence and exit codes: `TEST_REPORT.md`. Remote CI NOT RUN.
- **Blockers/pending:** Supabase, Gemini, GitHub release/public access, and Vercel remain unconfigured or unverified; current academic data and later product decisions are pending. No commit, push, or deployment performed. Await Sprint 02 approval.

## 2026-12-02 — Sprint 01 documentation and release checkpoint

- **Authorization:** Owner accepted Sprint 01 based on its reported tests and requested documentation and public-commit review only. Sprint 02 was not started.
- **Changes:** Replaced `README.md` with a portfolio-quality project overview that separates implemented from planned work, documents setup/tests/privacy/roadmap/credits, and embeds a real Playwright screenshot. Added `CHANGELOG.md` in Keep a Changelog format. Extended `AGENTS.md` for feature README updates, sprint changelog updates, Conventional Commit suggestions, pre-commit verification, and compact handovers. Updated `PROJECT_STATE.md`. Added `next-env.d.ts` and debug logs to `.gitignore` as generated artifacts.
- **Screenshot:** Captured `docs/screenshots/homepage-sprint-01.png` from the local production server using Playwright Chromium at 1440×900; image was visually inspected. It contains only the temporary foundation page.
- **Verification:** Application/config formatting PASS; README/changelog Prettier check initially found README formatting, then passed after formatting; 16 Markdown files and 18 local links checked with none missing; `git diff --check` PASS (untracked-file limitation); 40 untracked text files had no trailing whitespace or credential-pattern hits; 41 untracked candidate files reviewed, with no student directory/PDF files. See `TEST_REPORT.md` for commands and statuses. Sprint 01's 4/4 unit, 4/4 browser, build, smoke, and audit results remain the latest application-test evidence; they were not rerun for this documentation-only checkpoint.
- **Release state:** No commit SHA, push, remote CI execution, Vercel deployment, Supabase, or Gemini configuration. Public GitHub reachability remains unverified. Await separate owner authorization for a commit and for Sprint 02.
