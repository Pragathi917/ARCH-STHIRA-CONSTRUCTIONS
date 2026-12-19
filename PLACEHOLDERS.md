# Pre-Launch Placeholders & Checklist

Replace or confirm each item below before pointing your custom domain to production:

- [ ] **Production Site URL (`siteUrl`):** Update `NEXT_PUBLIC_SITE_URL` in Vercel (and `.env.local` / `.env.example` if desired) from `https://archsthira.example.com` to your live domain. Fallback default is in `src/data/site.ts`.
- [ ] **Office Street Address (optional):** Add the street address to `siteConfig.contact.address` in `src/data/site.ts` (currently `null`, showing `"Address to be added"` on `/contact`, and omitted from JSON-LD).
- [ ] **RERA / Credentials (optional):** Add verified registration numbers or credentials only after client confirmation (no invented stats or credentials exist in the codebase).
- [ ] **Final SVG Logo:** Replace the raster PNG emblem cut-outs in `public/brand/` and `src/components/layout/Logo.tsx` with final SVG artwork when provided.
- [ ] **Sanity Studio URL:** Deploy the standalone Studio (`cd studio && npx sanity deploy`) and replace `[PLACEHOLDER: https://archsthira.sanity.studio ...]` in `docs/CLIENT-GUIDE.md`.
- [ ] **Delete Test Projects & Publish Real Projects:** Remove any test entries in Sanity Studio (`Experience`) and publish real projects with landscape cover photos (≥ 1600px wide) and descriptive alt text.
- [ ] **Custom Domain & Resend Sender:** Connect your domain in Vercel, verify the domain in Resend, and set `INQUIRY_FROM_EMAIL` in Vercel to your verified domain sender address.
- [ ] **Vercel Environment Variables:** Set `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_REVALIDATE_SECRET`, `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, and `NEXT_PUBLIC_SITE_URL` in **Vercel → Project Settings → Environment Variables**.
- [ ] **Sanity Revalidation Webhook:** Create the GROQ-powered webhook (`_type == "project"`, Create/Update/Delete) in `sanity.io/manage` pointing to `https://<your-domain>/api/revalidate` with `SANITY_REVALIDATE_SECRET`.
- [x] **Privacy Policy:** Client supplied final Privacy Policy text on 19 December 2026 (`src/app/privacy/page.tsx`).
- [ ] **Ready-Made Compound Construction Copy:** Confirm or extend the summary and deliverables for the `compound` service in `src/data/services.ts`.
