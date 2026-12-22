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

4. **Build-Time Sanity Fetching (`src/lib/sanity/client.ts`, `src/lib/projects.ts`, `package.json`):**
   - Configured `useCdn: false` and `perspective: "published"` on `sanityClient`, and removed Next.js `revalidate` / `tags` options.
   - Note: Next.js `output: "export"` forbids `cache: "no-store"` (`NEXT_STATIC_GEN_BAILOUT`), and CI platforms (including Cloudflare Workers Builds) cache `.next/cache` between builds. Added `"build:cf": "rm -rf .next/cache && next build"` so every Cloudflare build clears `.next/cache/fetch-cache` and fetches fresh published data from Sanity.
   - Set Cloudflare's **Build command** to `npm run build:cf` (keeping `npm run build` unchanged for local use).
   - Preserved production safety: `NODE_ENV === "production"` still fails the build loudly if Sanity env vars are missing or the fetch fails (no placeholder seed fallback in production).

5. **Metadata Routes (`force-static`):**
   - Added `export const dynamic = "force-static"` to `src/app/sitemap.ts`, `src/app/robots.ts`, and `src/app/opengraph-image.tsx`.
   - Verified `src/app/not-found.tsx` generates `out/404.html`.

### Rebuild-on-Publish Plan

Because the site is statically exported, content changes in Sanity Studio require triggering a Cloudflare Pages rebuild (via a Cloudflare Deploy Hook called by Sanity's webhook on `project` create/update/delete) instead of Next.js ISR `revalidateTag`.

## Step 2: Cloudflare Worker with Static Assets

- **Hosting Architecture:** Cloudflare **Worker with Static Assets** (`wrangler.jsonc`), deployed via Workers Builds (Git).
- **Static Assets:** `./out` bound to `ASSETS` with `not_found_handling: "404-page"` and `run_worker_first: ["/api/*"]`, so all pages, images, `_redirects`, and `_headers` are served as plain static assets without invoking the Worker.
- **Enquiry API (`worker/index.ts`):** Handles `POST /api/inquiry` using Web APIs only, reusing `src/lib/inquiry.ts` via relative imports, with honeypot (`website`), `startedAt` ≥ 3s check, best-effort per-isolate rate limiting via `CF-Connecting-IP`, Resend REST API integration, and `Cache-Control: no-store`.
- **Rebuilds:** Deleted `cloudflare-functions/` and `/api/revalidate` (`SANITY_REVALIDATE_SECRET` removed); Sanity publish webhooks will trigger a Cloudflare Workers Builds Deploy Hook directly.

## Step 3 (DNS & Launch)

- Connect the custom domain in Cloudflare Workers, set `NEXT_PUBLIC_SITE_URL` and `ALLOW_INDEXING=true` in Workers Builds variables, set `RESEND_API_KEY` as a Worker secret, verify the Resend sending domain, and wire the Sanity Deploy Hook.
