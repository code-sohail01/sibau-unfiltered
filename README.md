# SIBAU Unfiltered

**Sukkur IBA — Institute of Bills & Assignments**<br>
_Excellence in Education. Bankruptcy in Practice._

![Node.js 24](https://img.shields.io/badge/Node.js-24_LTS-5FA04E?logo=nodedotjs&logoColor=white) ![Next.js 16.4.6](https://img.shields.io/badge/Next.js-16.4.6-000000?logo=nextdotjs&logoColor=white) ![React 19.3.0](https://img.shields.io/badge/React-19.3.0-149ECA?logo=react&logoColor=white) ![TypeScript 5.9.3](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?logo=typescript&logoColor=white) ![Tailwind CSS 4.3.3](https://img.shields.io/badge/Tailwind_CSS-4.3.3-06B6D4?logo=tailwindcss&logoColor=white) ![Vitest 5.1.2](https://img.shields.io/badge/Vitest-5.1.2-6E9F18?logo=vitest&logoColor=white) ![Playwright 1.65.2](https://img.shields.io/badge/Playwright-1.65.2-2EAD33?logo=playwright&logoColor=white)

> **Unofficial student parody.** This independent project is not affiliated with, endorsed by, or operated by Sukkur IBA University. It is not a university portal and does not request university credentials. News, store concepts, and statistics on this site are clearly labelled fiction.

SIBAU Unfiltered presents the familiar shape of a university website with the parts students usually reserve for the group chat: group work, deadline panic, mysterious Wi-Fi, and tuition anxiety. Its original parody identity and owner-authorized Sukkur IBA campus photography support a classroom software project. The long-term goal is to pair publicly verified academic facts with opt-in humour and a functional simulated marketplace without compromising student privacy.

**Repository:** [code-sohail01/sibau-unfiltered](https://github.com/code-sohail01/sibau-unfiltered) · **Version:** 0.1.0 · **Current work:** Sprint 02 local acceptance gate · **Deployment:** none

![Actual full-page desktop capture of the Sprint 02 homepage](docs/screenshots/homepage-sprint-02-desktop.png)

[View the mobile screenshot](docs/screenshots/homepage-sprint-02-mobile.png) · [View the historical Sprint 01 foundation screenshot](docs/screenshots/homepage-sprint-01.png). All are actual local Playwright Chromium captures; neither the site nor the screenshots have been deployed.

## Objectives and current scope

- Build a recognizable but independent institutional parody with clear affiliation and fiction labels.
- Publish real degree and fee information only after dated source validation; distinguish fee estimates from actual spending.
- Later deliver accounts, products, inventory, cart, simulated checkout, persistent orders, CMS humour, and Gemini roasts with privacy protections.
- Maintain reproducible setup, tests, an exportable SQL schema, and a verified release path.

| Implemented in Sprints 01–02                                                                                                                       | Planned; not implemented                                                             |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Next.js App Router, strict TypeScript, Tailwind/PostCSS, original responsive institutional shell and favicon                                       | Verified degree/fee dataset and financial calculator                                 |
| Full satirical homepage, About page, keyboard-operable desktop/mobile menus, honest previews for all requested module routes                       | Supabase database/Auth, personal dashboard and reports                               |
| Owner-authorized official campus and library photographs, with source links; fictional news/statistics and store concepts labelled at point of use | CMS parser and search, Gemini roasts, certificates and cards                         |
| Availability-only health route, Vitest/Playwright suites, CI workflow and local production build                                                   | Product/inventory CRUD, cart, simulated checkout, persistent orders, protected admin |

The `/admissions`, `/academics`, `/financial-damage`, `/roast`, `/store`, `/cart`, `/login`, `/register`, and `/cms` pages explain what is planned. They do not collect credentials, save data, calculate fees, sell products, or simulate success. The About page is complete frontend content. The CMS rule supplied by the owner is documented for Sprint 08, not implemented; public examples will be synthetic and voluntary profiles private.

## Architecture today

```mermaid
flowchart LR
  Browser[Desktop and mobile browser] --> App[Next.js App Router]
  App --> Shell[Shared original header and footer]
  App --> Pages[Homepage, About and honest preview pages]
  App --> Health[GET /api/health: availability only]
  Unit[Vitest and Testing Library] --> App
  E2E[Playwright Chromium] --> Browser
  CI[GitHub Actions workflow] -.-> Unit
  CI -.-> E2E
```

Supabase, Gemini, commerce, and academic extraction remain future architecture; see [ARCHITECTURE.md](docs/ARCHITECTURE.md). The prior foundation commit's [remote CI run](https://github.com/code-sohail01/sibau-unfiltered/actions/runs/46864078737) passed. **Sprint 02 remote CI has not run** because this work has not been committed or pushed.

## Repository structure

```text
.
├── .github/workflows/ci.yml
├── .env.example / .nvmrc / package.json / package-lock.json
├── CHANGELOG.md / AGENTS.md
├── docs/                         # product, architecture, data, security, state, QA, design research
│   └── screenshots/             # actual Sprint 01 and Sprint 02 Playwright captures
├── public/                      # optimized, owner-authorized campus photographs
├── sprints/                     # Sprint 00–02 records
├── src/
│   ├── app/                     # routes, layout, original favicon, CSS, health API
│   ├── components/              # institutional shell, homepage and honest preview UI
│   ├── lib/                     # site copy and preview content
│   └── types/                   # API response type
└── tests/
    ├── unit/                    # 4 Vitest tests across 2 files
    └── e2e/                     # 13 Playwright Chromium tests
```

## Install and run on macOS

On Apple Silicon macOS, install [Homebrew](https://brew.sh/) if needed, then run:

```sh
brew install node@24
export PATH="/opt/homebrew/opt/node@24/bin:$PATH"
node --version                 # observed locally: v24.23.0
npm --version                  # observed locally: 11.21.3
git clone https://github.com/code-sohail01/sibau-unfiltered.git
cd sibau-unfiltered
npm ci
npx playwright install chromium
npm run dev
```

The PATH change applies to the current shell only; repeat it in every new terminal. The old linked Node 25 executable on the original development machine is broken after a Homebrew library update. Project scripts deliberately use Next.js Webpack for `dev` and `build` following the Sprint 01 build investigation ([ADR-006](docs/DECISIONS.md)).

Open `http://localhost:3000`. For a production-mode local run:

```sh
npm run build
npm run start
```

The current site needs **no external credentials**. The optional future-service template is copied with `cp .env.example .env.local`; its placeholders are `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and server-only `GEMINI_API_KEY`. Leave them blank for Sprint 02. `.env.local` is ignored by Git. Never place secrets in `NEXT_PUBLIC_` values.

### Health API

`GET /api/health` returns HTTP 200 with `Cache-Control: no-store` and:

```json
{ "status": "ok", "application": "sibau-unfiltered" }
```

It reports application availability only. It does not check the database, AI, payment systems, or deployment state and does not expose system paths or secrets.

## Verify locally

```sh
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
npm audit
```

Playwright starts and stops its own production server on `127.0.0.1:3107`; build first. The final Sprint 02 design checkpoint recorded **4/4 unit tests**, **13/13 Chromium E2E tests** including actual photo loading and attribution, a successful Webpack production build, and homepage and health HTTP 200. The last npm audit reported **0 vulnerabilities**; it was run before the photo-only checkpoint, which changed no dependencies. Formatting, lint, TypeScript, whitespace, link, and source reviews are recorded in [TEST_REPORT.md](docs/TEST_REPORT.md). Remote CI for Sprint 02 is **NOT RUN**.

## Roadmap and documentation

| Sprint | Focus                                                           | State                                    |
| ------ | --------------------------------------------------------------- | ---------------------------------------- |
| 00–01  | Documentation and foundation                                    | Accepted                                 |
| 02     | Original institutional UI, humour and previews                  | Locally verified; owner approval pending |
| 03–05  | Public academic data, database/Auth, academic portal/calculator | Planned                                  |
| 06–07  | Store/cart, checkout and orders                                 | Planned                                  |
| 08–09  | CMS humour profiles/semester estimation, Gemini roasts          | Planned                                  |
| 10–11  | Admin, certificates, SQL export, QA, release and deployment     | Planned                                  |

Read the [PRD](docs/PRD.md), [SRS](docs/SRS.md), [architecture](docs/ARCHITECTURE.md), [roadmap](docs/ROADMAP.md), [design reference](docs/DESIGN_REFERENCE.md), [security rules](docs/SECURITY.md), [data sources](docs/DATA_SOURCES.md), [traceability](docs/REQUIREMENTS_TRACEABILITY.md), [decisions](docs/DECISIONS.md), [project state](docs/PROJECT_STATE.md), [history](docs/PROJECT_HISTORY.md), [test report](docs/TEST_REPORT.md), and [Sprint 02 record](sprints/SPRINT-02.md).

## Privacy, assets, and limitations

No real student spreadsheet, directory, CMS IDs, or private university credentials are used. The owner-described Excel dataset has not been imported or validated. Future personalisation requires consent and authentication; no personal identifiers may be sent to Gemini. Fictional metrics, news, and product concepts are labelled. The SVG emblem and favicon are original; the two optimized campus photographs come from the official public homepage/gallery under owner-confirmed permission, with exact [source URLs and provenance](docs/DESIGN_REFERENCE.md). Photo use does not imply university endorsement. Academic facts, database/Auth, marketplace, AI, live CI for this sprint, and Vercel deployment remain pending.

## Credits

The repository is under [code-sohail01](https://github.com/code-sohail01). Individual contributor details have not been supplied, so no attribution is invented.
