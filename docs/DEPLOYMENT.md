# Deployment, Hosting & Release Guide

This document covers how **SEBA** is built, hosted on **Cloudflare Pages**, versioned, and migrated to other static hosting providers if needed.

---

## 1. Live Hosting Details

| Setting | Value |
| :--- | :--- |
| **Host Platform** | Cloudflare Pages |
| **Project Name** | `seba-webapp` (overridable via GitHub variable `CF_PAGES_PROJECT_NAME`) |
| **Project ID** | `15fc6a2f-842a-444a-81a2-619059cd7074` |
| **Account ID** | `9f14594833fabddc77ecf950c103af0c` |
| **Default URL** | `https://seba-webapp.pages.dev` |
| **Production Branch** | `main` |
| **Preview Deployments** | Enabled automatically on pull requests targeting `main` |
| **Build Output** | `dist/` (static Vite bundle) |

---

## 2. One-Time GitHub Actions Setup

Automated builds and deployments are handled by `.github/workflows/deploy.yml`. To enable live deployments from `main` and PR previews:

1. **Create a Cloudflare API Token:**
   - Open [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens) → **Create Token** → **Create Custom Token**.
   - Grant permission: **Account** → **Cloudflare Pages** → **Edit**.
   - Scope to your account (`9f14594833fabddc77ecf950c103af0c`) and create the token.

2. **Add GitHub Repository Secrets:**
   - Go to **GitHub → `AmanSinghSEBA/SEBA_Webapp` → Settings → Secrets and variables → Actions → New repository secret**.
   - Add:
     - `CLOUDFLARE_API_TOKEN`: *(the token created above)*
     - `CLOUDFLARE_ACCOUNT_ID`: `9f14594833fabddc77ecf950c103af0c`
   - *(Optional)* Under **Variables**, set:
     - `VITE_API_BASE_URL`: your deployed backend base URL (for example `https://seba-server.deepakdurgam26.workers.dev`) so the frontend fetches `/api/v1/catalog/products` without hardcoding any URL in source code.
     - `CF_PAGES_PROJECT_NAME`: if you ever rename `seba-webapp`.

3. **Trigger the Initial Live Deploy:**
   - Open the **Actions** tab in GitHub, select the latest **Deploy** workflow run, and click **Re-run all jobs** (or push a new commit to `main`).
   - Once complete, the storefront will be live at `https://seba-webapp.pages.dev`.

### Optional One-Time Manual Deploy from Local Machine

If you want to push `dist/` manually from your terminal without waiting on GitHub Actions:

```bash
npm run build
npx wrangler pages deploy dist --project-name=seba-webapp --branch=main
```

---

## 3. Branching, Versioning & Release Workflow

This repository follows **GitHub Flow**, **Conventional Commits**, and **Semantic Versioning (`vMAJOR.MINOR.PATCH`)**.

### Day-to-Day Feature Flow
1. Branch off `main`:
   ```bash
   git checkout -b feat/<topic>
   ```
2. Develop and verify locally:
   ```bash
   npm run lint
   npm run build
   ```
3. Open a pull request into `main`:
   - `.github/workflows/deploy.yml` runs `lint` + `build` and publishes a temporary Cloudflare Pages **preview URL** on the PR.
4. Merge the PR into `main`:
   - Pushing/merging into `main` automatically deploys the updated site to **production** (`https://seba-webapp.pages.dev`).

### Cutting a Versioned Release
1. Update `CHANGELOG.md` (move items from `[Unreleased]` into the new version heading).
2. Commit `CHANGELOG.md` on `main`.
3. Bump `package.json`, `package-lock.json`, and create an annotated SemVer tag:
   - Patch (`0.1.0` → `0.1.1`): `npm run release:patch`
   - Minor (`0.1.0` → `0.2.0`): `npm run release:minor`
   - Major (`0.1.0` → `1.0.0`): `npm run release:major`
4. Push `main` and the new tag:
   ```bash
   git push origin main --follow-tags
   ```
5. `.github/workflows/release.yml` verifies `lint` + `build`, archives `dist/`, and publishes a GitHub Release automatically.

---

## 4. Host Portability & Migration

The React application in `src/` has **zero Cloudflare runtime dependencies** and compiles to standard static files in `dist/`:

- **Base Path:** Configured via `VITE_BASE_PATH` in `vite.config.ts` (see `.env.example`, defaults to `/`). Set `VITE_BASE_PATH=/SEBA_Webapp/` if ever deploying under a subpath such as GitHub Pages.
- **Routing & Caching:** `public/_redirects` (`/* /index.html 200`) and `public/_headers` configure SPA routing and asset caching for Cloudflare Pages and Netlify without affecting other static hosts.
- **Migrating Providers (Vercel, Netlify, AWS S3/CloudFront, GitHub Pages):**
  - Keep the `build` job in `.github/workflows/deploy.yml` unchanged.
  - Replace only the isolated `deploy` job in `.github/workflows/deploy.yml` with the target provider's upload step.
