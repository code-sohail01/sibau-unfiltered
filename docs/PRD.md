# Product requirements document

**Product:** SIBAU Unfiltered · **Version:** 0.1.0 · **Status:** planned · **Date:** 2026-12-02

## Vision and positioning

Build a professional, responsive, university-inspired parody named **Sukkur IBA — Institute of Bills & Assignments**, with the motto **Excellence in Education. Bankruptcy in Practice.** The product must visibly identify itself as an **unofficial student parody**. It may present accurately sourced academic facts alongside plainly fictional humour, while offering a real account, inventory, cart, and persistent simulated-order workflow.

The design should evoke an institutional site through layout, hierarchy, navigation, typography, and restrained colours, while using original branding and copy. Do not reproduce official marks or imply an official service.

## Audience and value

- Prospective and current students: browse cited programs and fee estimates; use optional humour tools without disclosing private records.
- Voluntary account holders: save cart and orders and view private reports or certificates.
- Store administrators: maintain products and inventory and inspect authorized orders.
- Assignment evaluators: verify a working full-stack application, database, CRUD, authentication, checkout, tests, SQL export, GitHub repository, and deployment.

## Goals and success criteria

1. Deliver all nine assignment requirements with real end-to-end verification, as mapped in `REQUIREMENTS_TRACEABILITY.md`.
2. Make public facts source-linked, dated, and distinguishable from estimates and satire.
3. Provide functional registration, login, product administration, cart CRUD, inventory-safe simulated checkout, persistent orders, and private order history.
4. Provide a responsive, accessible experience on desktop and mobile, with visible parody and simulation labels.
5. Release a reproducible public repository, a live Vercel deployment, and an exportable schema/seed `database.sql` without secrets or student data.

## Product areas

| Area           | Intended experience                                                                                                                                                                                                                           |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home           | Institutional-style navigation, satirical announcements, source links, unmistakable unofficial label                                                                                                                                          |
| Academics      | Public degree information and dated, cited fee data                                                                                                                                                                                           |
| Calculator     | Financial damage estimate with explicit inputs, assumptions, exclusions, and source year                                                                                                                                                      |
| Student humour | Future lookup of searchable synthetic demo records and private opt-in profiles, optional CMS-format parsing and verified-rule semester estimate, fictional suffering metrics, authenticated private report, certificate, shareable roast card |
| AI             | Gemini-generated roast from a safe, non-identifying prompt with output review and fallback error state                                                                                                                                        |
| Store          | Humorous products, inventory, cart, simulated checkout, persistent orders, dashboard and history                                                                                                                                              |
| Admin          | Protected product and inventory CRUD plus order oversight                                                                                                                                                                                     |

## Key journeys

1. **Visitor:** sees parody label → browses a sourced program → checks fee source date → enters hypothetical quantities in calculator → understands estimate is not actual expenditure.
2. **Student humour visitor:** searches synthetic demo records or, after authentication and opt-in, accesses their own profile → optionally enters an ID format locally for parsing → sees a verified-rule semester estimate and fictional statistics → requests a roast using only a non-identifying category → downloads a clearly parody certificate or shares a card without personal data.
3. **Shopper:** registers or signs in → browses stock → adds, edits, or removes cart items → reviews simulated checkout → confirms order → receives persistent order number and sees order history.
4. **Administrator:** signs in with authorized role → creates/updates/removes products or adjusts stock → verifies changes and orders in protected dashboard.

## Scope and boundaries

**Included by Sprint 11:** the areas above, documented public academic extraction, security and automated verification, SQL export, public GitHub release, Vercel deployment.

**Excluded:** real payments, university SSO or CMS authentication, official student records/directories, real academic performance analytics, guaranteed tuition quotes, and university-endorsed services. Checkout is explicitly simulated, but order persistence and inventory updates must be real. The fictional semester metrics must never be presented as research.

## Dependencies and open choices

Owner-approved Supabase, Gemini, GitHub, and Vercel resources and secrets are needed in later sprints. Fee authority and currency/year scope need validation in Sprint 03. Commerce tax/shipping policy, account data retention, certificate storage strategy, and admin provisioning require decisions before their implementation sprints; see `DECISIONS.md`.
