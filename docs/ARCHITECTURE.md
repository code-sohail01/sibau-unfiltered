# Proposed architecture

**Version:** 0.1.0 · **Status:** Sprint 02 frontend implemented locally; service architecture remains proposed · **Date:** 2026-12-02

## Implemented foundation (Sprint 01)

Next.js 16.4.6 App Router, React 19.3.0, TypeScript 5.9.3 strict mode, and Tailwind CSS 4.3.3 are installed with npm and a lockfile. Tailwind uses `@tailwindcss/postcss` and Next.js uses its supported Webpack path because the scaffolded Turbopack CSS loader failed during local builds. Sprint 02 added a shared institutional header/footer, original SVG identity, responsive editorial homepage, About page, and statically generated honest preview routes. Native `details`/`summary` powers keyboard-operable menus; no carousel or client animation is needed. The final owner checkpoint replaced generated imagery with two owner-authorized official-campus photographs, optimized and locally served as WebP with source attribution. Fictional news, statistics, and previews remain labelled. `GET /api/health` still returns only `{ "status": "ok", "application": "sibau-unfiltered" }` with `Cache-Control: no-store`; it does not check external services. Vitest, Testing Library, Playwright, Prettier, and a GitHub Actions workflow are configured. No database, auth, AI, real marketplace, or deployment connection exists.

## System shape

Next.js App Router provides server-rendered public pages and React components. Sprint 02's actual UI uses CSS/Tailwind tooling and original SVG/image assets; shadcn/ui, Motion, and Lucide are only optional future proposals and are not installed. Route handlers or server actions will implement validated server-side mutations. Supabase Auth will issue user sessions; PostgreSQL will store products, carts, orders, approved academic data, and optional private reports. Gemini will be called only from a server endpoint with non-identifying input. A Python extraction job will prepare public academic data for human review before import. Vercel remains proposed; GitHub Actions ran successfully for the Sprint 01 baseline commit, while Sprint 02 CI has not run.

```mermaid
flowchart LR
  B[Browser: public pages and private dashboard] --> N[Next.js App Router on Vercel]
  N --> V[Validated server actions / route handlers]
  V --> A[Supabase Auth]
  V --> D[(Supabase PostgreSQL + RLS)]
  V --> G[Gemini API: non-identifying roast context only]
  O[Official public academic sources] --> P[Python extraction + provenance]
  P --> R[Human validation and approval]
  R --> D
  H[GitHub Actions] --> T[Build, unit, integration and E2E checks]
```

## Trust boundaries

- Browser input, external pages, PDFs, and Gemini responses are untrusted. Server validation and output escaping are mandatory.
- The browser uses only public configuration. Supabase service-role credentials and Gemini keys stay server-side and out of client bundles.
- Private database operations use an authenticated user context and RLS. Privileged admin operations additionally enforce role checks in the server layer.
- The Python extractor does not publish directly. It emits provenance and candidate records for manual review. Avoid collecting student records.
- No university authentication is used. Future CMS-like text is optional input and should remain local/ephemeral; it is not proof of identity. The owner-supplied `XXX-YY-XXXX` rule and configurable semester formulas are documented in `SRS.md`; no parser exists in Sprint 02.

## Main request flows

```mermaid
sequenceDiagram
  participant U as Shopper
  participant W as Next.js server
  participant A as Supabase Auth
  participant DB as PostgreSQL
  U->>W: Submit simulated checkout
  W->>A: Verify session
  A-->>W: User identity
  W->>DB: Atomic checkout with idempotency key
  DB->>DB: Lock stock, validate cart, snapshot price, create order/items, decrement stock, clear cart
  DB-->>W: Order ID or structured failure
  W-->>U: Confirmation labelled simulated, or actionable error
```

The checkout transaction must be implemented as a database function or equivalent single transaction, not separate client-side writes. A retry with the same idempotency key returns the same order. Failure leaves cart, orders, and stock unchanged.

## Proposed API boundaries

| Area       | Proposed surface                           | Access and validation                                                                                  |
| ---------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| Catalogue  | `GET /api/products`                        | Public, filtered approved/active products                                                              |
| Cart       | `GET/POST/PATCH/DELETE /api/cart`          | Authenticated owner; quantity and stock limits                                                         |
| Checkout   | `POST /api/checkout`                       | Authenticated owner; idempotency and atomic DB transaction                                             |
| Orders     | `GET /api/orders`, `GET /api/orders/:id`   | Authenticated owner or authorized admin                                                                |
| Admin      | `/api/admin/products`, `/api/admin/orders` | Server role check plus RLS/controlled DB privileges                                                    |
| Academic   | `GET /api/academic/*`                      | Public, approved source records only                                                                   |
| Roast      | `POST /api/roast`                          | Input allowlist, rate limit, non-identifying Gemini payload, safe output                               |
| Reports    | `/api/reports/*`                           | Explicit opt-in, owner-only, delete endpoint                                                           |
| CMS lookup | Proposed `/api/cms-lookup/*`               | Synthetic demo search publicly; authenticated owner-only opt-in profile/report access; no real records |

These routes are proposals. Authentication UI uses Supabase Auth APIs via server-side session handling; custom password storage is forbidden. Avoid putting personal input in URLs or analytics.

## Proposed relational design

```mermaid
erDiagram
  auth_users ||--|| profiles : has
  auth_users ||--o{ cart_items : owns
  auth_users ||--o{ orders : places
  auth_users ||--o{ humour_reports : opts_into
  products ||--o{ cart_items : selected_in
  products ||--o{ order_items : snapshotted_in
  orders ||--|{ order_items : contains
  academic_sources ||--o{ programs : supports
  academic_sources ||--o{ fee_schedules : supports
  programs ||--o{ fee_schedules : priced_by
```

| Table                         | Key fields and constraints                                                                                                             | Access intent                                                |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `auth.users`                  | Supabase-managed UUID and credentials                                                                                                  | Supabase Auth only                                           |
| `profiles`                    | `user_id` PK/FK, display preference, `role` enum (`student`,`admin`)                                                                   | Owner read/update safe fields; role change server-controlled |
| `products`                    | UUID PK, slug unique, title, description, price_minor ≥ 0, currency, stock ≥ 0, active, timestamps                                     | Public active read; admin write                              |
| `cart_items`                  | UUID PK, `user_id`, `product_id`, quantity > 0, unique(user_id, product_id)                                                            | Owner CRUD                                                   |
| `orders`                      | UUID PK, `user_id`, status (`simulated_confirmed`,`cancelled`), total_minor ≥ 0, currency, idempotency_key unique per user, created_at | Owner read; controlled checkout insert/admin oversight       |
| `order_items`                 | UUID PK, `order_id`, `product_id` nullable for deleted products, product title/price snapshots, quantity > 0, line_total_minor         | Follows order access; immutable after checkout               |
| `academic_sources`            | UUID PK, official URL, document title, publication/academic year, retrieved_at, reviewed_at, checksum, status                          | Public approved read; controlled import                      |
| `programs`                    | UUID PK, canonical name, campus, duration, source_id, approved_at                                                                      | Public approved read; controlled import                      |
| `fee_schedules`               | UUID PK, program_id, source_id, academic_year, currency, fee components, notes, approved_at                                            | Public approved read; controlled import                      |
| `humour_reports`              | UUID PK, user_id, opt_in_at, non-identifying generated content, created_at, expiry/deleted_at                                          | Owner only; minimize retention                               |
| `demo_profiles` (proposed)    | Synthetic ID/label and fictional attributes only; no real CMS IDs                                                                      | Public searchable demo read; controlled synthetic seed       |
| `student_profiles` (proposed) | User ID PK/FK, explicit opt-in timestamp and minimal optional preferences; no raw CMS ID by default                                    | Owner-only via RLS; deletion supported                       |

Future migration design must resolve whether `programs` needs multiple source references, how fee components are normalized, and how cancellation/restock works. `database.sql` in Sprint 10 must export schema, constraints, functions, indexes, RLS policies, and only synthetic seed data. Supabase Auth users are never exported.

## Authentication, authorization, and data lifecycle

Supabase Auth handles registration/login and session refresh. RLS protects owner rows and public approved data. Admin provisioning is through a controlled server process; no signup role selector. Checkout executes under a narrowly privileged server/database function that proves user identity. Reports are optional, deletable, and have a documented retention period before launch. Cart/order data should be minimized and never sent to Gemini.

## Deployment and verification

GitHub Actions runs formatting, lint, typecheck, unit tests, build, and Playwright checks on pushed commits; the prior Sprint 01 run passed. Vercel should deploy only from an owner-approved release and use project environment secrets. Supabase migrations and `database.sql` must be reproducible. Later production smoke tests must cover public pages, sign-in, cart, checkout, admin denial, and labels. No deployment or external service configuration exists in Sprint 02.
