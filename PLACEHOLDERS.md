# Pre-Launch Placeholders & Checklist

Replace or confirm each item below before pointing your custom domain to production:

- [ ] **Production Site URL (`siteUrl`):** Update `NEXT_PUBLIC_SITE_URL` in Vercel (and `.env.local` / `.env.example` if desired) from `https://archsthira.example.com` to your live domain. Fallback default is in `src/data/site.ts`.
- [ ] **Office Street Address (optional):** Add the street address to `siteConfig.contact.address` in `src/data/site.ts` (currently `null`, showing `"Address to be added"` on `/contact`, and omitted from JSON-LD).
- [ ] **RERA / Credentials (optional):** Add verified registration numbers or credentials only after client confirmation (no invented stats or credentials exist in the codebase).
- [ ] **Final SVG Logo:** Replace the raster PNG emblem cut-outs in `public/brand/` and `src/components/layout/Logo.tsx` with final SVG artwork when provided.
- [x] **Sanity Studio URL:** Deployed to [https://arch-sthira.sanity.studio](https://arch-sthira.sanity.studio) and documented in `docs/CLIENT-GUIDE.md` and `README.md`.
- [ ] **Delete Test Projects & Publish Real Projects:** Remove any test entries in Sanity Studio (`Experience`) and publish real projects with landscape cover photos (≥ 1600px wide) and descriptive alt text.
- [ ] **Custom Domain & Resend Sender:** Connect your domain in Vercel, verify the domain in Resend, and set `INQUIRY_FROM_EMAIL` in Vercel to your verified domain sender address.
- [ ] **Cloudflare Environment Variables & Secrets:** Set build variables (`NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SITE_URL`, `ALLOW_INDEXING=true` at launch) in Workers Builds, and set `RESEND_API_KEY` as a Worker secret (`INQUIRY_TO_EMAIL` and `INQUIRY_FROM_EMAIL` are in `wrangler.jsonc` `vars`).
- [ ] **Sanity Deploy Hook:** Create a Cloudflare Workers Builds Deploy Hook and configure Sanity's webhook (`_type == "project"`, Create/Update/Delete) to POST to that Deploy Hook URL.
- [x] **Privacy Policy:** Client supplied final Privacy Policy text on 19 December 2026 (`src/app/privacy/page.tsx`).
- [x] **Ready-Made Compound Construction Copy:** Final summary and deliverables confirmed for the `compound` service in `src/data/services.ts`.
