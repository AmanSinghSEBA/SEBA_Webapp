# Project Guidelines (AGENTS.md)

## Tech Stack
- **Framework:** React 19 + TypeScript + Vite
- **Routing & State:** React Router (`react-router`), Zustand (`src/stores/cart-store.ts`), TanStack Query (`@tanstack/react-query`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with CSS theme variables in `src/index.css`
- **UI Components:** shadcn/ui (`radix-nova` style, `lucide-react` icons) configured in `components.json`
- **Testing & Linting:** Vitest (`npm test`), Playwright (`npm run test:e2e`), Oxlint (`npm run lint`)

## Directory Structure
- `src/config/theme.config.ts` — single source of truth for SEBA Atelier design tokens (colors, Google Fonts, typography scale, spacing, radii, motion)
- `src/lib/theme.ts` — applies `themeConfig` CSS variables and Google Fonts dynamically
- `src/pages/` — route page components (`storefront-page.tsx`, `design-system-page.tsx`)
- `src/stores/` — Zustand client state stores (`cart-store.ts`, `ui-store.ts`)
- `src/hooks/` — shared React hooks (`use-catalog-products.ts`, `use-format-price.ts`, `use-theme.ts`, `use-timed-flag.ts`)
- `src/components/ui/` — shadcn/ui components (`button`, `card`, `badge`, `tabs`, `typography`) aligned to SEBA tokens
- `src/components/` — application-specific components and `theme-provider.tsx`
- `src/lib/` — shared utilities (`src/lib/utils.ts` for `cn`)
- `src/index.css` — Tailwind v4 entry point, `@theme inline` token bindings, and `.ds-type-*` typography utilities
- `@/*` resolves to `src/*` (configured in `vite.config.ts`, `tsconfig.json`, and `tsconfig.app.json`)

## Common Commands
- `npm run dev` — start the Vite development server
- `npm run build` — run TypeScript project build (`tsc -b`) and Vite production bundle
- `npm run lint` — run Oxlint across the project
- `npm test` — run Vitest unit and component tests
- `npm run test:e2e` — run Playwright end-to-end tests
- `npx shadcn@latest add <component>` — add a new shadcn/ui component to `src/components/ui/`

## Conventions
- **UI & Styling:**
  - Prefer shadcn/ui primitives from `@/components/ui/*` before building custom controls. Install missing primitives with `npx shadcn@latest add <name>`.
  - Use Tailwind CSS utility classes and semantic design tokens (`bg-background`, `text-foreground`, `bg-card`, `text-muted-foreground`, `border-border`) instead of hardcoded colors so light and dark themes stay consistent.
  - Use `cn(...)` when conditionally composing `className` values.
- **TypeScript:**
  - `tsconfig.app.json` enables `verbatimModuleSyntax`, `erasableSyntaxOnly`, `noUnusedLocals`, and `noUnusedParameters`.
  - Use `import type { ... }` for type-only imports, and prefer union types or `as const` objects over TypeScript `enum`.
- **Verification:**
  - Run `npm run lint`, `npm test`, and `npm run build` after making code changes to ensure there are no lint, test, type, or bundling errors.

## Git, Versioning & Release Workflow
- **Branching (GitHub Flow):**
  - `main` is always production-ready and holds all release tags.
  - Develop changes on short-lived branches (`feat/<topic>`, `fix/<topic>`, `chore/<topic>`, `hotfix/<version>`) and merge back into `main`.
- **Commits & Versioning:**
  - Use Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`).
  - Keep `package.json` `"version"` synchronized with annotated SemVer tags (`vMAJOR.MINOR.PATCH`).
- **Releases:**
  - Update `CHANGELOG.md` before cutting a release.
  - Bump and tag via `npm run release:patch`, `npm run release:minor`, or `npm run release:major`, then push with `git push origin main --follow-tags`.
  - Pushing a `v*.*.*` tag triggers `.github/workflows/release.yml` to verify lint/build and publish a GitHub Release automatically.

## Hosting & Portability
- **Target Host:** Cloudflare Pages (`seba-webapp`, overridable via GitHub repo variable `CF_PAGES_PROJECT_NAME`), deployed from `.github/workflows/deploy.yml` (`main` → production, PRs → preview URLs).
- **Required GitHub Secrets:** `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
- **Host Portability Rules:**
  - Keep `src/` 100% static/browser-standard (no Cloudflare-specific runtime APIs or SDK imports).
  - Never hardcode backend API URLs in source code—read `import.meta.env.VITE_API_BASE_URL` via `src/lib/api.ts`, configured via `.env.local` locally or GitHub Repository Variable `VITE_API_BASE_URL`.
  - Build output is standard static files in `dist/` (`vite.config.ts` reads `VITE_BASE_PATH`, defaulting to `/`).
  - `public/_redirects` and `public/_headers` configure SPA routing and asset caching cleanly for Cloudflare Pages / Netlify without affecting other static hosts.
  - To migrate hosts later (Vercel, Netlify, S3, GitHub Pages), only replace the isolated `deploy` job in `.github/workflows/deploy.yml`.
  - Full deployment, secrets, and release instructions are maintained in `docs/DEPLOYMENT.md`.
