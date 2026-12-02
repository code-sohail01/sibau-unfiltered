# Changelog

All notable project changes are recorded here. This file follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) conventions. Version 0.1.0 has not been deployed; the Sprint 02 changes remain local pending owner approval.

## [Unreleased]

### Added

- **Sprint 02 final owner design checkpoint (2026-12-02):** Source-linked, owner-authorized official campus and library photographs, optimized WebP assets, and a browser regression test for image loading and attribution.
- **Sprint 02 (2026-12-02):** Original institutional parody identity and favicon, responsive homepage with fictional news/program themes/student services/statistics/campus life/store preview, About page, honest future-module routes, keyboard-operable menus, original fictional campus imagery, design-reference record, and broader browser tests.
- **Sprint 00 (2026-12-02):** Product requirements, software requirements, architecture proposal, security and public-source rules, 12-sprint roadmap, traceability, agent instructions, history, decisions, and verification baseline.
- **Sprint 01 (2026-12-02):** Node 24 project configuration, Next.js App Router and strict TypeScript foundation, Tailwind styling, temporary branded homepage with unofficial parody notice, availability-only health endpoint, npm lockfile, Vitest and Playwright tests, formatting/lint/typecheck scripts, and GitHub Actions workflow configuration.
- **Sprint 01 documentation checkpoint (2026-12-02):** GitHub README, genuine Playwright homepage screenshot, project-state update, and this changelog.

### Changed

- **Sprint 02 final owner design checkpoint:** Replaced both generated fictional photographs with authentic Sukkur IBA imagery while retaining the original parody mark, layout, labels, and routes. Refreshed actual desktop/mobile screenshots and asset provenance.
- **Sprint 02:** Replaced the temporary foundation homepage with the institutional frontend and updated project documents with actual CI baseline, screenshots, and owner-supplied CMS rule.
- **Sprint 01:** Replaced the scaffolded Tailwind Turbopack loader with Tailwind PostCSS and Next.js Webpack commands after reproducible local build failures. Kept the supported Node 24 runtime separate from the old linked Node installation.

### Fixed

- **Sprint 02:** Corrected menu vertical alignment and cramped mobile news layout after screenshot review; scoped an ambiguous browser-test motto assertion to the header.
- **Sprint 01:** Aligned Node type definitions with Node 24 to resolve Vitest peer dependencies; removed a Vitest config module warning by using `.mts`.

### Security

- **Sprint 02:** Kept real student spreadsheet data out of the repository; labelled fiction and feature previews; no credentials, authentication simulation, or external services added. Local `npm audit` found zero vulnerabilities.
- **Sprint 00–01:** Documented the unofficial-parody, synthetic-data, opt-in privacy, secret-management, and future AI boundaries. `.env*`, build output, test artifacts, raw data, student directories, and PDFs are ignored; `.env.example` remains available. Local `npm audit` found zero vulnerabilities at the Sprint 01 acceptance gate.
