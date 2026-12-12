# One World Business School & Incubation Centre FZE — dynamic marketing site

Next.js (App Router) marketing site with **MongoDB + Mongoose**, **section-based pages**, **draft/publish**, **tag-based cache invalidation** (`revalidateTag`), **Auth.js credentials** admin, structured JSON APIs under `/api/v1/admin/*`, and optional **Resend** email for the contact form.

## Prerequisites

- Node.js 20+
- MongoDB 6+ (local or [Atlas](https://www.mongodb.com/atlas))

Local Mongo (Docker):

```bash
docker run -d -p 27017:27017 --name mongo mongo:7
```

## Setup

1. Copy environment file and fill values:

   ```bash
   cp .env.example .env.local
   ```

   - `MONGODB_URI` — e.g. `mongodb://127.0.0.1:27017/owtc`
   - `AUTH_SECRET` — `openssl rand -base64 32`
   - `AUTH_URL` — e.g. `http://localhost:3000` (production: your public URL)
   - Optional mail: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`
   - Development-only API: set `ENABLE_DEV_API=1` explicitly to enable `/api/dev/resolve-page`; it returns 404 by default in every environment.

2. Install and seed:

   ```bash
   pnpm install
   pnpm seed
   ```

   Set a strong `ADMIN_PASSWORD` before seeding.

3. Run dev server:

   ```bash
   pnpm dev
   ```

- Public site: `/`, `/about`, `/services`, `/contact`
- Admin: `/admin` (sign in at `/admin/login`)

**Auth / `ClientFetchError: Failed to fetch`:** Use the same host as `AUTH_URL` (e.g. if `.env.local` has `AUTH_URL=http://localhost:3000`, open the app at `http://localhost:3000`, not `http://127.0.0.1:3000`). Disable ad blockers for localhost — some block `/api/auth/*`. After changing `AUTH_URL`, restart `next dev` so `next.config.mjs` can inline `NEXTAUTH_URL`.

## First visit / empty database

If MongoDB has no `Page` documents yet (before `pnpm seed`), the marketing routes **`/`, `/about`, `/services`, `/contact`** still render using built‑in **fallback content** from [`src/data/fallback-pages.ts`](src/data/fallback-pages.ts). After seeding, the database is the source of truth. Unpublished drafts are never public by default; set `ENABLE_DRAFT_PUBLIC=1` only when that development behavior is explicitly required.

To confirm a slug is served from MongoDB vs static fallback when explicitly enabled: `GET /api/dev/resolve-page?slug=home` — response field `source` is `"database"` or `"fallback"`. This route returns **404 unless `ENABLE_DEV_API=1`**.

## Content model

- **`SiteGlobal`** — navigation, footer, logo path, `featureFlags` (e.g. hide client logos section), `seoDefaults`.
- **`Page`** — `slug` (`home`, `about`, `services`, `contact`), **draft** `sections[]`, **live** `publishedSections[]`, `status`, SEO fields (`seoTitle`, `seoDescription`, `ogImage`, `canonicalPath`).
- Each section: `{ id, type, order, data }` with `type` in `hero | intro | services | servicesGrid | servicesAccordion | servicesCTA | coursesCatalog | whyChoose | investment | clientLogos | cta | contact | aboutHero | aboutOverview | aboutIntro | aboutCTA | aboutVisionMission | aboutFramework | aboutAdvantage | aboutValues | homeIncubationHighlight | incubation | globalStandards | contactHero | contactInquiry | servicesHero | industriesHero | industriesGrid | industriesCta | researchHub`.

Editors work on **draft** `sections`. Use **Publish** in the admin page editor to copy draft → `publishedSections` and set `status: published`. Visitors read published data unless **preview** is enabled.

## Preview (draft)

1. Sign in at `/admin/login`.
2. Open `/preview/{slug}` (for example, `/preview/home`) to view draft sections.
3. Visit `/api/preview/disable` when you need to clear a draft-mode cookie.

Preview pages require an authenticated admin session. The legacy shared-secret preview URL is no longer used.

## Caching

- Public reads use `unstable_cache` tagged with `page:{slug}` (and `site-global` for global doc).
- Admin PATCH/POST handlers call `revalidateTag` for `page:{slug}` and per-section `section:{id}` after writes.

## API shape

- Success: `{ data: T }`
- Error: `{ error: { code, message, details? } }` with 4xx/5xx status

Admin routes require a session cookie (sign in via `/admin/login`).

## Scripts

| Command          | Description                |
| ---------------- | -------------------------- |
| `pnpm dev`       | Development server         |
| `pnpm build`     | Production build           |
| `pnpm start`     | Start production server    |
| `pnpm lint`      | ESLint                     |
| `pnpm typecheck` | TypeScript (no emit)       |
| `pnpm seed`      | Seed MongoDB + admin user  |
| `pnpm seed:pages` | Insert missing pages without overwriting admin edits |

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs `lint`, `typecheck`, and `build` with dummy `MONGODB_URI` / `SKIP_ENV_VALIDATION=1`.

## Authentication architecture

Next.js 16 uses [`src/proxy.ts`](src/proxy.ts) as the Auth.js request proxy. Its matcher is `/admin/:path*`, so browser requests to admin pages are authenticated before rendering. API routes perform their own session checks and return JSON `401` responses rather than HTML redirects. The development page-resolution helper is separate and disabled unless `ENABLE_DEV_API=1` is explicitly configured.

## Production notes

- Set real `MONGODB_URI`, `AUTH_SECRET`, `AUTH_URL` on the host.
- Run `pnpm seed` once against production DB (or automate).
- Restrict MongoDB network access (Atlas IP allowlist / VPC).
- Change the default admin password immediately after first login.
