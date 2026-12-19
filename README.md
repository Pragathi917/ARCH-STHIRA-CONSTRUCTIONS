# ARCH STHIRA Website

Marketing and portfolio website for **ARCH STHIRA** (Real Estate, Construction & Interiors in Mysore & Mandya, Karnataka).

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, TypeScript)
- **Styling:** Tailwind CSS v4 (`Cormorant Garamond` + `Inter` via `next/font`)
- **3D Hero & Process:** Three.js + React Three Fiber + GSAP (`ScrollTrigger`), lazy-loaded and device-gated
- **CMS:** Standalone Sanity Studio (`./studio`), queried via `next-sanity` + `@sanity/image-url`
- **Email Delivery:** Resend REST API via `POST /api/inquiry`

## Running Locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Folder Structure

- `src/app/`: App Router pages (`/`, `/services`, `/process-experience`, `/contact`, `/privacy`), `opengraph-image.tsx`, `not-found.tsx`, `robots.ts`, `sitemap.ts`, and API routes (`/api/inquiry`, `/api/revalidate`)
- `src/3d/`: Modular procedural 3D villa, stage constants, and lazy `HeroCanvas`
- `src/components/`: Layout (`Header`, `MobileNav`, `Footer`, `MobileBottomBar`) and UI (`Button`, `CallMenu`, `ProjectCard`, `ProjectLightbox`)
- `src/data/`: Static site configuration (`site.ts`), services & process steps (`services.ts`), and dev-only seed projects (`projects.ts`)
- `src/lib/`: Data access layer (`projects.ts`), Sanity client/queries/images (`sanity/`), inquiry validation (`inquiry.ts`), and device capability check (`device.ts`)
- `src/sections/`: Page sections (`home/`, `services/`, `process-experience/`, `projects/`, `contact/`)
- `studio/`: Standalone Sanity Studio (excluded from Next.js build, lint, and tsconfig)
- `docs/CLIENT-GUIDE.md`: Plain-language guide for managing Experience projects in Sanity

## Editing Content

- **Projects (Experience):** Managed in Sanity Studio (`./studio`).
- **Site copy, services, process steps, phones, email, hours, privacy policy:** Managed in `src/data/site.ts`, `src/data/services.ts`, and `src/app/privacy/page.tsx` (final Privacy Policy text supplied by client on 19 December 2026).

## Deploy on Vercel

1. Import the repository in Vercel (framework preset: **Next.js**, root directory: `.`).
2. Add the required production environment variables listed below in **Vercel → Project Settings → Environment Variables**.
3. Deploy, then configure your custom domain, Resend domain verification, and the Sanity revalidation webhook.
4. Launch checklist: set `ALLOW_INDEXING` to `true` in Netlify when the real domain goes live, then redeploy.

## Environment Variables

`NEXT_PUBLIC_SITE_URL`, `ALLOW_INDEXING`, and the `NEXT_PUBLIC_SANITY_*` variables are read at **build time** during `npm run build` (static export). The server secrets (`RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, `INQUIRY_FROM_EMAIL`, `SANITY_REVALIDATE_SECRET`) are **not** used by the Next.js static build and are reserved for Cloudflare Functions (Step 2 of migration):

| Variable | Scope | Used by Static Build | `.env.local` Status | Purpose |
| --- | --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public (build time) | Yes | Set | Canonical URL for `sitemap.xml`, `robots.txt`, and metadata |
| `ALLOW_INDEXING` | Build time | Yes (`"true"` on live domain) | Missing (`noindex`) | Set to `true` when the real domain goes live, then rebuild |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Public (build time) | Yes (required) | Set | Sanity project ID (`efxa9kpq`) |
| `NEXT_PUBLIC_SANITY_DATASET` | Public (build time) | Yes (required) | Set | Sanity dataset (`production`) |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Public (build time) | Optional (defaults to `2026-12-17`) | Set | Sanity GROQ API version |
| `SANITY_REVALIDATE_SECRET` | Server-only (Step 2) | No | Set | Reserved for Cloudflare webhook verification |
| `RESEND_API_KEY` | Server-only (Step 2) | No | Set | Reserved for Cloudflare Function `/api/inquiry` |
| `INQUIRY_TO_EMAIL` | Server-only (Step 2) | No | Set | Recipient email for website enquiries (`archsthira@gmail.com`) |
| `INQUIRY_FROM_EMAIL` | Server-only (Step 2) | No | Missing (uses default) | Sender address (defaults to `ARCH STHIRA Website <onboarding@resend.dev>`) |
| `USE_SEED_PROJECTS` | Server-only (dev) | Ignored in production | Set | Development-only flag (`true` forces local seed data) |

**Required in Vercel for production:** `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_REVALIDATE_SECRET`, `RESEND_API_KEY`, `INQUIRY_TO_EMAIL` (and `NEXT_PUBLIC_SITE_URL` once the custom domain is live).

## Enquiry Email (Resend)

The Contact form submits directly to `POST /api/inquiry`, which validates the input, runs spam checks (honeypot, minimum fill time, and a best-effort 5 requests / 10 minutes per-IP limiter), and sends an email via the Resend REST API.

### Environment Variables

Set these server-side variables in `.env.local` locally and in **Vercel → Project Settings → Environment Variables** for production:

- `RESEND_API_KEY`: Your Resend API key (when unset locally, `/api/inquiry` returns `503` `not_configured` and the form falls back to a prefilled `mailto:` link).
- `INQUIRY_TO_EMAIL`: Recipient address for enquiries (e.g. `archsthira@gmail.com`).
- `INQUIRY_FROM_EMAIL` (optional): Sender address, defaulting to `ARCH STHIRA Website <onboarding@resend.dev>`.

### Verifying Your Domain in Resend Later

1. In the Resend dashboard, add your custom domain and publish the DNS records (SPF/DKIM) at your domain registrar.
2. Once verified, update `INQUIRY_FROM_EMAIL` in Vercel (e.g. `ARCH STHIRA Website <enquiries@yourdomain.com>`) and redeploy.

## CMS (Sanity Studio & Revalidation)

The **Experience** (projects) section is backed by a standalone Sanity Studio in `./studio` (Project ID: `efxa9kpq`, Dataset: `production`). The Studio is intentionally kept separate from the Next.js app bundle.

### Environment Variables

Copy `.env.example` to `.env.local` and configure:

- `NEXT_PUBLIC_SANITY_PROJECT_ID`: `efxa9kpq`
- `NEXT_PUBLIC_SANITY_DATASET`: `production`
- `NEXT_PUBLIC_SANITY_API_VERSION`: API version date (e.g. `2026-12-17`)
- `SANITY_REVALIDATE_SECRET`: Random secret string used to verify Sanity webhook signatures at `/api/revalidate`
- `USE_SEED_PROJECTS`: Set to `true` in **development only** to force local placeholder seed data from `src/data/projects.ts` instead of querying Sanity. Ignored in production builds.

### Production Safety

- Production builds (`NODE_ENV === "production"`) ignore `USE_SEED_PROJECTS` and require `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` to be set, failing loudly if missing.
- In production, Sanity fetch errors are logged server-side and re-thrown (never substituted with placeholder seed data) so Next.js continues serving the last successfully generated ISR page or fails an initial uncached build rather than publishing placeholders.

### What Is and Is Not Editable in Sanity

- **Editable in Sanity Studio (`Experience`):** Project title, slug, category, location, year, status, summary, cover photo (+ alt text), gallery photos (+ alt text and captions), `featured` flag, and `displayOrder`.
- **Not editable in Sanity Studio (managed in code under `src/data/`):** Home hero, Services, Process steps, Trust Strip, Contact phone numbers/email/hours, Navigation links, and Footer.

### Running the Studio Locally

```bash
cd studio
npm run dev
```

### Deploying the Studio

```bash
cd studio
npx sanity deploy
```

Hosted Studio URL: [https://arch-sthira.sanity.studio](https://arch-sthira.sanity.studio) (documented in `docs/CLIENT-GUIDE.md`).

### Setting Up the Revalidation Webhook (After Deployment)

The Next.js app caches Sanity project queries for 60 seconds under the `"project"` cache tag and exposes `POST /api/revalidate` for instant updates:

1. Open [sanity.io/manage](https://www.sanity.io/manage) → project `efxa9kpq` → **API** → **Webhooks** → **Create webhook**.
2. Set **Name** to `Revalidate Experience` and **URL** to `https://<your-deployed-domain>/api/revalidate`.
3. Set **Dataset** to `production`.
4. Under **Trigger on**, select **Create**, **Update**, and **Delete**.
5. Set **Filter** (GROQ-powered) to `_type == "project"`.
6. Set **Secret** to the exact value of `SANITY_REVALIDATE_SECRET` configured in your hosting environment.

### Adding a New Category or Field

1. **Studio schema:** Add the category option or field in `studio/schemaTypes/project.ts`.
2. **GROQ query:** Include any new field in `PROJECTS_QUERY` inside `src/lib/sanity/queries.ts`.
3. **App data layer:** Update `PROJECT_CATEGORIES`, the `Project` interface, and `mapSanityDocToProject` in `src/lib/projects.ts`.

