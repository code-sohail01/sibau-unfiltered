# Changelog

All notable project changes are recorded here. This file follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) conventions. Version 0.1.0 is not publicly released; no Git commit or deployment exists yet.

## [Unreleased]

### Added

- **Sprint 00 (2026-12-02):** Product requirements, software requirements, architecture proposal, security and public-source rules, 12-sprint roadmap, traceability, agent instructions, history, decisions, and verification baseline.
- **Sprint 01 (2026-12-02):** Node 24 project configuration, Next.js App Router and strict TypeScript foundation, Tailwind styling, temporary branded homepage with unofficial parody notice, availability-only health endpoint, npm lockfile, Vitest and Playwright tests, formatting/lint/typecheck scripts, and GitHub Actions workflow configuration.
- **Sprint 01 documentation checkpoint (2026-12-02):** GitHub README, genuine Playwright homepage screenshot, project-state update, and this changelog.

### Changed

- **Sprint 01:** Replaced the scaffolded Tailwind Turbopack loader with Tailwind PostCSS and Next.js Webpack commands after reproducible local build failures. Kept the supported Node 24 runtime separate from the old linked Node installation.

### Fixed

- **Sprint 01:** Aligned Node type definitions with Node 24 to resolve Vitest peer dependencies; removed a Vitest config module warning by using `.mts`.

### Security

- **Sprint 00–01:** Documented the unofficial-parody, synthetic-data, opt-in privacy, secret-management, and future AI boundaries. `.env*`, build output, test artifacts, raw data, student directories, and PDFs are ignored; `.env.example` remains available. Local `npm audit` found zero vulnerabilities at the Sprint 01 acceptance gate.
