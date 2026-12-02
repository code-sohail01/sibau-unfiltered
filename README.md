# SIBAU Unfiltered

**Sukkur IBA — Institute of Bills & Assignments**<br>
_Excellence in Education. Bankruptcy in Practice._

![Node.js 24](https://img.shields.io/badge/Node.js-24_LTS-5FA04E?logo=nodedotjs&logoColor=white)
![Next.js 16.4.6](https://img.shields.io/badge/Next.js-16.4.6-000000?logo=nextdotjs&logoColor=white)
![React 19.3.0](https://img.shields.io/badge/React-19.3.0-149ECA?logo=react&logoColor=white)
![TypeScript 5.9.3](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS 4.3.3](https://img.shields.io/badge/Tailwind_CSS-4.3.3-06B6D4?logo=tailwindcss&logoColor=white)
![Vitest 5.1.2](https://img.shields.io/badge/Vitest-5.1.2-6E9F18?logo=vitest&logoColor=white)
![Playwright 1.65.2](https://img.shields.io/badge/Playwright-1.65.2-2EAD33?logo=playwright&logoColor=white)

> **Unofficial student parody.** This project is not affiliated with, endorsed by, or operated by Sukkur IBA University. It is not a university login portal and does not request university credentials.

SIBAU Unfiltered is a student-humour web project that aims to pair clearly sourced academic information with satire and a functional simulated-commerce experience. Its present version is an **application foundation**: the screenshot and running page below are deliberately temporary while the full design and product features remain scheduled work.

**Repository:** [github.com/code-sohail01/sibau-unfiltered](https://github.com/code-sohail01/sibau-unfiltered) · **Version:** 0.1.0 · **Sprint:** 01 accepted · **Deployment:** none

![Actual Sprint 01 foundation homepage captured with Playwright Chromium](docs/screenshots/homepage-sprint-01.png)

_Actual 1440 × 900 Playwright screenshot of the local production build on 2026-12-02. This is the foundation page, not the planned final university-inspired design._

## Objectives

- Build a responsive, accessible parody with an original identity and a visible affiliation disclaimer.
- Present real public degree and fee information with dated sources, clear estimates, and separate fictional humour.
- Deliver working accounts, product and inventory CRUD, cart, simulated checkout, and persistent orders in later sprints.
- Protect voluntary personalisation, use synthetic public demo profiles, and keep personal data out of Gemini requests.
- Produce a reproducible SQL export, public GitHub release, verified CI, and live Vercel deployment by the final sprint.

## Current implementation

| Implemented and locally verified                                       | Planned; not implemented                                                                        |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Next.js App Router, React, strict TypeScript, Tailwind CSS via PostCSS | Final institutional-style UI and responsive design system                                       |
| Temporary homepage with project name, motto, status, and parody notice | Public academic data extraction, degree/fee pages, calculator                                   |
| `GET /api/health` reporting application availability only              | Supabase database and authentication, student dashboard                                         |
| Vitest/Testing Library unit tests and Playwright browser tests         | Synthetic CMS lookup, opt-in profiles, semester estimate, fictional statistics, private reports |
| ESLint, Prettier, typecheck, production build, npm lockfile            | Gemini roasts, roast cards, certificates                                                        |
| GitHub Actions workflow **configured locally; remote CI not run**      | Store, inventory, cart, simulated checkout, persistent orders, admin dashboard                  |

The planned CMS lookup will search **synthetic** public demo records and allow authenticated access to a student's own opt-in profile and report. Semester estimation requires verified ID rules or an explicit uncertainty label. No real student records are imported.

## Architecture today

```mermaid
flowchart LR
    Browser[Browser] --> Next[Next.js App Router]
    Next --> Home[Temporary foundation homepage]
    Next --> Health[GET /api/health]
    Unit[Vitest + Testing Library] --> Home
    Unit --> Health
    E2E[Playwright Chromium] --> Browser
    CI[GitHub Actions workflow<br/>configured, not run remotely] -.-> Unit
    CI -.-> E2E
```

The planned Supabase, Gemini, academic extraction, and commerce boundaries are documented in [ARCHITECTURE.md](docs/ARCHITECTURE.md). No external service is connected to the current application.

## Repository structure

```text
.
├── .github/workflows/ci.yml     # CI definition; not remotely executed
├── .env.example                  # Empty future-service placeholders
├── .nvmrc                        # Node.js 24
├── CHANGELOG.md
├── docs/
│   ├── screenshots/homepage-sprint-01.png
│   ├── PROJECT_STATE.md
│   ├── PRD.md, SRS.md, ARCHITECTURE.md, ROADMAP.md
│   └── history, decisions, security, sources, tests, traceability
├── public/                       # Reserved for reviewed public assets
├── sprints/                      # Sprint 00 and 01 records
├── src/
│   ├── app/                      # Homepage, layout, CSS, health route
│   ├── components/               # Foundation page component
│   ├── lib/                      # Site copy
│   └── types/                    # Health response type
├── tests/unit/                   # 4 unit tests across 2 files
├── tests/e2e/                    # 4 Chromium browser tests
├── package.json
└── package-lock.json
```

## Install on macOS

These are the commands used for the Apple Silicon macOS development machine. Install [Homebrew](https://brew.sh/) first if it is not already available. Node 24 is a versioned Homebrew formula and does not need to replace another installed Node:

```sh
brew install node@24
export PATH="/opt/homebrew/opt/node@24/bin:$PATH"
node --version                 # observed: v24.23.0
npm --version                  # observed: 11.21.3
git clone https://github.com/code-sohail01/sibau-unfiltered.git
cd sibau-unfiltered
npm ci
npx playwright install chromium
```

The `export` applies only to the current shell; repeat it in each new shell session. Do not rely on the linked Node executable on this development machine: a Homebrew shared-library update left the old Node 25 installation unable to load `libsimdjson.33.dylib`. The project commands above work with Node 24. The repository has not yet been pushed, so `git clone` becomes usable only after an authorized public commit and push. Until then, use the existing local workspace.

### Environment variables

The current foundation needs **no service credentials**. For later sprints, copy the placeholder file if local configuration is required:

```sh
cp .env.example .env.local
```

| Variable                               | Intended future use         | Current requirement |
| -------------------------------------- | --------------------------- | ------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`             | Public Supabase project URL | Unused; leave blank |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public Supabase client key  | Unused; leave blank |
| `GEMINI_API_KEY`                       | Server-only Gemini API key  | Unused; leave blank |

`.env.local` is ignored by Git. Never place secret values in `NEXT_PUBLIC_` variables or commit credentials. No Supabase or Gemini connection exists yet.

## Run the application

With Node 24 active and `npm ci` complete:

```sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To run the production build locally:

```sh
npm run build
npm run start
```

Next.js currently uses its supported Webpack path for `dev` and `build` because the scaffolded Tailwind Turbopack CSS loader failed during Sprint 01 verification; see [ADR-006](docs/DECISIONS.md).

### Health endpoint

`GET /api/health` responds with HTTP **200**, `Content-Type: application/json`, and `Cache-Control: no-store`:

```json
{ "status": "ok", "application": "sibau-unfiltered" }
```

It reports **application availability only**. It does not check or claim Supabase, Gemini, database, or payment health. It exposes no environment variables, credentials, or internal paths.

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

Playwright requires the Chromium installation above and starts/stops its own production server on `127.0.0.1:3107`; run the build first. It will fail clearly if that port is already occupied, rather than reuse an unrelated server. `npm run format` formats application/configuration files only.

| Latest Sprint 01 local evidence (2026-12-02)                   | Result                                                        |
| -------------------------------------------------------------- | ------------------------------------------------------------- |
| Clean `npm ci`, formatting, lint, TypeScript, production build | **PASS**, exit 0 each                                         |
| Vitest                                                         | **PASS**, 4/4 tests in 2 files                                |
| Playwright Chromium                                            | **PASS**, 4/4 tests: homepage, health, mobile, browser errors |
| Production smoke                                               | **PASS**, homepage and health endpoint HTTP 200               |
| `npm audit`                                                    | **PASS**, 0 vulnerabilities                                   |
| GitHub-hosted CI                                               | **NOT RUN**; no push authorized                               |

Full commands, exit codes, resolved failures, and limitations are in [TEST_REPORT.md](docs/TEST_REPORT.md). These checks establish the foundation; they do not verify future store, authentication, database, or AI features.

## Roadmap and documentation

| Sprint | Focus                                                               | Status                                              |
| ------ | ------------------------------------------------------------------- | --------------------------------------------------- |
| 00     | Documentation and environment audit                                 | Complete                                            |
| 01     | Application and test foundation                                     | Accepted; documentation checkpoint complete locally |
| 02–03  | Original design system; public academic extraction                  | Planned                                             |
| 04–05  | Database/Auth; academic portal and calculator                       | Planned                                             |
| 06–07  | Store/cart; transactional simulated checkout and orders             | Planned                                             |
| 08–09  | CMS lookup and fictional metrics; Gemini roasts                     | Planned                                             |
| 10–11  | Admin, certificates, security/QA, SQL export; GitHub/Vercel release | Planned                                             |

Each sprint requires owner approval. See the [full roadmap](docs/ROADMAP.md) and [Sprint 01 record](sprints/SPRINT-01.md).

| Document                                                                               | Contents                                                                |
| -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| [PRD](docs/PRD.md) · [SRS](docs/SRS.md)                                                | Product vision, journeys, numbered requirements and acceptance criteria |
| [Architecture](docs/ARCHITECTURE.md) · [Decisions](docs/DECISIONS.md)                  | Proposed system/database design and architecture decisions              |
| [Project state](docs/PROJECT_STATE.md) · [History](docs/PROJECT_HISTORY.md)            | Current snapshot and append-only chronology                             |
| [Security](docs/SECURITY.md) · [Data sources](docs/DATA_SOURCES.md)                    | Privacy rules and official academic-source validation                   |
| [Traceability](docs/REQUIREMENTS_TRACEABILITY.md) · [Test report](docs/TEST_REPORT.md) | Assignment coverage and actual verification evidence                    |
| [Agent rules](AGENTS.md) · [Changelog](CHANGELOG.md)                                   | Contribution guardrails and recorded changes                            |

## Privacy, security, and limitations

- The project is an unofficial parody. It does not collect university credentials or publish real student directories or CMS IDs.
- Public demos will be synthetic; future personalisation is private and opt-in. Names, CMS IDs, and other personal information must not be sent to Gemini.
- Future suffering statistics will be labelled fictional. Future fee calculators must distinguish sourced estimates from actual student expenditure.
- Secret files, unredacted PDFs, student directories, dependencies, build output, and test artifacts are ignored. The Sprint 01 local audit found zero package vulnerabilities; remote CI has not run.
- This release checkpoint has no database, authentication, marketplace, AI, validated academic dataset, public GitHub commit, or live Vercel deployment. The official-source fee conflict remains for Sprint 03 review.

## Credits

The repository URL supplied for this project is under [code-sohail01](https://github.com/code-sohail01). Individual developer or contributor credits have not been provided, so none are attributed here.
