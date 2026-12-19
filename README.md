# CrispPrep — Air Fryer & High-Protein Meal Prep Blog (Vercel Full-Stack)

Ultra-fast, SEO-first Next.js App Router blog (frontend + backend API + Admin CMS) built to rank on Google in the **Air Fryer & High-Protein Meal Prep** niche.

## SEO & Performance Highlights
- **Google Rich Recipe Snippets:** Automatic `schema.org/Recipe`, `FAQPage`, `BreadcrumbList`, and `WebSite` JSON-LD on every recipe page.
- **Core Web Vitals:** Static generation + Incremental Static Regeneration (`revalidate`), `next/font/google` (zero layout shift), `next/image` AVIF/WebP optimization, and zero bloated JS bundles.
- **Crawlability:** Dynamic `/sitemap.xml`, `/robots.txt`, canonical URLs, OpenGraph/Twitter tags, and `/feed.xml` RSS feed (ready for Google Discover & Pinterest auto-pinning).
- **Reader UX (Helpful Content):** Jump to Recipe, `1x / 2x / 3x` Serving Scaler, interactive ingredient checkboxes, Cook Mode (Wake Lock), clean `@media print` stylesheet, and live star ratings.

## Local Development
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.
Admin CMS: `http://localhost:3000/admin` (default password: `changeme-admin-2026`, override with `ADMIN_PASSWORD` in `.env.local`).

## Deploy to Vercel (1 Minute)
1. Push `crisp-protein-blog` to GitHub or run `vercel` inside this folder.
2. Add environment variables in Vercel Project Settings:
   - `NEXT_PUBLIC_SITE_URL` = your production domain (e.g. `https://crispprep.com`)
   - `ADMIN_PASSWORD` = a strong password for `/admin`
3. *(Optional for persistent cloud writes on Vercel)* Create a free Supabase project, run `supabase/schema.sql`, and set `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` in Vercel.
