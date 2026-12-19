# Cloudflare Migration Notes

This document tracks the migration of **ARCH STHIRA** from dynamic Next.js hosting (Netlify/Vercel) to Cloudflare Pages (free tier).

## Step 1: Static Export (`cloudflare-static` branch)

### What Changed & Why

1. **Static Export (`next.config.ts`):**
   - Set `output: "export"` so `npm run build` emits a pure static site to `out/`.
   - Removed Next.js server-side `redirects()` and image optimization (incompatible with `output: "export"`).
   - Moved `/about` → `/` and `/projects` → `/process-experience#experience` 301 redirects into `public/_redirects` (Cloudflare Pages format).
   - Added `public/_headers` for security headers and immutable `/_next/static/*` caching.

2. **Custom Image Loader (`src/lib/image-loader.ts`):**
   - Configured `images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts" }` so `next/image` keeps generating responsive `srcset` attributes without the Next.js runtime optimizer.
   - `cdn.sanity.io` URLs receive `w`, `auto=format`, and `q` query parameters; local `public/` images are returned unchanged.
   - Compressed `public/brand/arch-sthira-original.png` from `1.1 MB` to `218 KB` (`< 300 KB`).

3. **API Routes Relocated (`cloudflare-functions/`):**
   - Moved `src/app/api/inquiry/route.ts` and `src/app/api/revalidate/route.ts` out of `src/app/api/` into `cloudflare-functions/` because Next.js static export cannot bundle route handlers.
   - Updated `ContactForm` so a `404` response (when `/api/inquiry` is not yet deployed in static preview) shows the friendly error state with phone and email alternatives instead of a fake success.

4. **Build-Time Sanity Fetching (`src/lib/sanity/client.ts`, `src/lib/projects.ts`):**
   - Removed Next.js `revalidate` and `tags` fetch options and set `useCdn: false` so `npm run build` performs a fresh, non-CDN Sanity fetch at build time.
   - Preserved production safety: `NODE_ENV === "production"` still fails the build loudly if Sanity env vars are missing or the fetch fails (no placeholder seed fallback in production).

5. **Metadata Routes (`force-static`):**
   - Added `export const dynamic = "force-static"` to `src/app/sitemap.ts`, `src/app/robots.ts`, and `src/app/opengraph-image.tsx`.
   - Verified `src/app/not-found.tsx` generates `out/404.html`.

### Rebuild-on-Publish Plan

Because the site is statically exported, content changes in Sanity Studio require triggering a Cloudflare Pages rebuild (via a Cloudflare Deploy Hook called by Sanity's webhook on `project` create/update/delete) instead of Next.js ISR `revalidateTag`.

## Upcoming Steps

- **Step 2 (Cloudflare Functions):** Convert `cloudflare-functions/api/inquiry/route.ts` into a Cloudflare Pages Function at `functions/api/inquiry.ts` using `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, and `INQUIRY_FROM_EMAIL`, and connect the Sanity publish webhook to a Cloudflare Pages Deploy Hook (replacing `/api/revalidate`).
- **Step 3 (DNS & Launch):** Connect the custom domain in Cloudflare Pages, set `NEXT_PUBLIC_SITE_URL` and `ALLOW_INDEXING=true`, verify the Resend sending domain, and run final production checks.
