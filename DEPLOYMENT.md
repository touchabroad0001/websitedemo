# Touch Abroad Website — Deployment & Integration Guide

## 1. Tech Stack
- **Framework:** Next.js 15 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 + custom frosted-glass design tokens (`src/app/globals.css`)
- **Animations:** Framer Motion (`framer-motion`) with `prefers-reduced-motion` support
- **Icons:** Lucide React (`lucide-react`)
- **Content & Lead Capture:** Structured TypeScript catalog (`src/data/siteData.ts`) + validated lead API (`src/app/api/leads/route.ts`) with local `.data/leads.json` persistence and optional `CRM_WEBHOOK_URL` forwarding

## 2. Environment Variables
Copy `.env.example` to `.env.local` and configure:
- `NEXT_PUBLIC_SITE_URL` — Production canonical domain (e.g. `https://touchabroad.ca`)
- **Optional Analytics (Consent-Gated):**
  - `NEXT_PUBLIC_GA4_ID`
  - `NEXT_PUBLIC_GTM_ID`
  - `NEXT_PUBLIC_META_PIXEL_ID`
  - `NEXT_PUBLIC_GOOGLE_ADS_ID`
  - `NEXT_PUBLIC_CLARITY_ID`
- **Optional CRM Integration:**
  - `CRM_WEBHOOK_URL` & `CRM_WEBHOOK_SECRET`

## 3. Running Locally
```bash
npm install
npm run dev
```

## 4. Production Build & Vercel Deployment
1. Push repository to GitHub / GitLab / Bitbucket.
2. Import into Vercel and add environment variables from `.env.example`.
3. Configure `CRM_WEBHOOK_URL` so form leads forward directly to your CRM on serverless deployments.
4. Configure Google Search Console and verify `/sitemap.xml` and `/robots.txt`.

## 5. Updating Program, Blog & Contact Details
Edit [siteData.ts](src/data/siteData.ts) directly to update course details, tuition notes, office hours, Google reviews, SEO blogs, or social profile links.
