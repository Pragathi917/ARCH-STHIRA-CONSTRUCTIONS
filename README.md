This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Environment Variables

Configure these variables in `.env.local` for local development and in **Vercel → Project Settings → Environment Variables** for production:

| Variable | Scope | Required in Production | `.env.local` Status | Purpose |
| --- | --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | Recommended | Set | Canonical URL for `sitemap.xml`, `robots.txt`, and metadata |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Public | Yes | Set | Sanity project ID (`efxa9kpq`) |
| `NEXT_PUBLIC_SANITY_DATASET` | Public | Yes | Set | Sanity dataset (`production`) |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Public | Optional (defaults to `2026-12-17`) | Set | Sanity GROQ API version |
| `SANITY_REVALIDATE_SECRET` | Server-only | Yes (for webhook) | Set | Verifies `POST /api/revalidate` webhook signatures |
| `RESEND_API_KEY` | Server-only | Yes | Set | Authenticates `POST /api/inquiry` with Resend |
| `INQUIRY_TO_EMAIL` | Server-only | Yes | Set | Recipient email for website enquiries (`archsthira@gmail.com`) |
| `INQUIRY_FROM_EMAIL` | Server-only | Optional | Missing (uses default) | Sender address (defaults to `ARCH STHIRA Website <onboarding@resend.dev>`) |
| `USE_SEED_PROJECTS` | Server-only | Ignored in production | Set | Development-only flag (`true` forces local seed data) |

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

After deploying, update the Studio URL placeholder in `docs/CLIENT-GUIDE.md`.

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

