# Changelog

All notable changes to **SEBA** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Host-portable static build configuration (`VITE_BASE_PATH` in `vite.config.ts`, `.env.example`), SPA fallback routing (`public/_redirects`), and cache/security headers (`public/_headers`).
- Automated Cloudflare Pages deployment workflow (`.github/workflows/deploy.yml`) with production deploys on `main` and preview deploys on pull requests, isolated from the host-agnostic build job.
- Comprehensive hosting, Cloudflare Pages, and release documentation in `docs/DEPLOYMENT.md`.
- Display-only `LiveCatalogSection` fetching `GET /api/v1/catalog/products` using configurable `VITE_API_BASE_URL` (via GitHub Repository Variable or `.env.local`).
- Added React Router (`/` and `/design-system`), Zustand persistent cart store (`src/stores/cart-store.ts`), TanStack Query (`useCatalogProducts`), Vitest unit/component tests, and Playwright E2E configuration.
- Refactored storefront components to consume Zustand (`useCartStore`, `useStorefrontUiStore`), React Router `<Link>`, and shared `useFormatPrice` / `useTimedFlag` hooks with zero prop drilling.

## [0.1.0] - 2026-12-09

### Added
- **SEBA Atelier Dynamic Design System:** Centralized configuration (`src/config/theme.config.ts`) driving light/dark monochrome color palettes, `Fraunces` / `DM Sans` / `DM Mono` Google Fonts, typography scale, architectural `2px` chamfered radii, `8px`-rhythm spacing, motion tokens, and aligned shadcn/ui primitives (`Button`, `Card`, `Badge`, `Tabs`, `Sheet`, `Typography`).
- **Storefront Navigation & Discovery:** Announcement bar, sticky header with mobile drawer menu, interactive fragrance search sheet, quick-collection story strip, editorial hero banner, **Two Ways to Wear SEBA** format cards, and **Shop by Notes** grid.
- **Catalog & Shopping Bag:** Reusable product cards, tabbed **Best Sellers** collection (`All`, `For Him`, `For Her`, `Pure Attars`), **Roll-On (Attars)** collection, and slide-over Shopping Bag drawer with live item counts, free-shipping progress, quantity controls, and subtotal calculation.
- **Trust, Gifting & Social Proof:** **Why SEBA?** trust metrics strip, **The Signature Duo Box** gift set spotlight, verified customer reviews, and inverted storefront footer.
- **Documentation & Release Automation:** Product catalog `README.md`, `AGENTS.md` project/release conventions, and GitHub Actions CI + tag-triggered release workflows.

### Fixed
- Resolved dark-mode contrast issues on `Badge` variants, active `Tabs` pills, `HeroBanner` secondary CTA button, and footer surface/text tokens.
