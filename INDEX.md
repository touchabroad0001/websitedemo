# Project File Index (`touch-abroad-website-github.zip`)

This archive contains all source files, media assets, PDF course brochures, GitHub Pages deployment workflow, and configuration needed for GitHub (`node_modules/`, `.next/`, `.data/`, `out/`, `next-env.d.ts`, and `*.tsbuildinfo` are excluded via `.gitignore`).

## 1. Root Configuration, Workflow & Documentation
| File | Purpose |
| :--- | :--- |
| `.github/workflows/deploy.yml` | GitHub Actions workflow to build static export (`./out`) and deploy to GitHub Pages. |
| `.env.example` | Environment variable template (`NEXT_PUBLIC_SITE_URL`, analytics IDs, `CRM_WEBHOOK_URL`, `NEXT_PUBLIC_FORM_ENDPOINT`). |
| `.gitignore` | Ignores `node_modules/`, `.next/`, `out/`, `.env*`, `.data/`, build info, and `.zip` archives. |
| `DEPLOYMENT.md` | Local setup, Vercel hosting, analytics, and CRM webhook integration guide. |
| `INDEX.md` | Complete index of all files packaged for GitHub. |
| `README.md` | Project overview, commands, and step-by-step GitHub upload guide. |
| `next.config.ts` | Next.js configuration. |
| `package.json` | Project dependencies and npm scripts (`dev`, `build`, `start`, `lint`, `typecheck`). |
| `package-lock.json` | Locked npm dependency tree for reproducible installs. |
| `postcss.config.mjs` | PostCSS + Tailwind CSS v4 configuration. |
| `tsconfig.json` | TypeScript compiler configuration and `@/*` path alias. |

## 2. App Routes (`src/app/`)
| Route / File | Description |
| :--- | :--- |
| `src/app/layout.tsx` | Root HTML layout, fonts, JSON-LD organization schema, sticky navbar, footer, floating WhatsApp CTA, consent analytics, and glass cursor. |
| `src/app/globals.css` | Tailwind CSS v4 theme colors, `.glass-surface` / `.glass-nav` / `.glass-dark`, `.ambient-mesh`, marquee, cursor, and journey animations. |
| `src/app/page.tsx` | Homepage: consulting hero with search bar & flight path, Why Work With an Advisor, interactive Admissions Journey, 6 Programs Explorer, Google Reviews marquee, FAQs, and final CTA. |
| `src/app/about/page.tsx` | About Us page outlining Touch Abroad's independent advisory mission and three consulting pillars. |
| `src/app/courses/page.tsx` | Programs We Advise On directory with live search, category/schedule filters, and 6 featured program cards. |
| `src/app/courses/[slug]/page.tsx` | Dynamic program detail page with highlights, schedules, curriculum, eligibility, clearances, PDF brochure modal, sticky enquiry card, and JSON-LD. |
| `src/app/resources/page.tsx` | Resources, Blogs & FAQs page featuring 6 SEO blog cards with unique thumbnails, `Blog` JSON-LD, and searchable FAQs. |
| `src/app/resources/[slug]/page.tsx` | Dynamic SEO blog post template with `BlogPosting` JSON-LD, OpenGraph/Twitter tags, key takeaways, structured H2 sections, backlinks, and related courses/blogs. |
| `src/app/student-success/page.tsx` | Verified Google Reviews page (4.9★ across 384 reviews). |
| `src/app/contact/page.tsx` | Book Free Consultation form, Direct Contact details, and single-pin Google Maps embed (`Open in Google Maps`). |
| `src/app/privacy-policy/page.tsx` | Privacy Policy page. |
| `src/app/terms-and-conditions/page.tsx` | Terms & Conditions page. |
| `src/app/thank-you/page.tsx` | Lead submission confirmation page with next steps. |
| `src/app/not-found.tsx` | Custom 404 Not Found page. |
| `src/app/api/leads/route.ts` | Validated `POST /api/leads` handler with rate limiting, honeypot check, UTM persistence, and optional CRM forwarding. |
| `src/app/robots.ts` | Generated `/robots.txt` rules. |
| `src/app/sitemap.ts` | Dynamic XML `/sitemap.xml` covering all static pages, 6 programs, and 6 blog articles. |

## 3. UI Components (`src/components/`)
| Component | Description |
| :--- | :--- |
| `src/components/AdmissionsJourney.tsx` | 5-stage interactive Flight-Path Roadmap auto-advancing every 5s with hover pause and Prev/Next controls. |
| `src/components/Breadcrumb.tsx` | Accessible breadcrumb navigation with `BreadcrumbList` JSON-LD schema. |
| `src/components/BrochureDownloadModal.tsx` | Lead-capture modal triggering each course's matching PDF brochure download from `public/brochures/`. |
| `src/components/ConsentAnalytics.tsx` | Privacy consent banner activating GA4, GTM, Meta Pixel, Google Ads, or Clarity only after user acceptance. |
| `src/components/FaqAccordion.tsx` | Category-filterable FAQ accordion covering eligibility, schedules, placements, and exams. |
| `src/components/FlightPathVisual.tsx` | Animated dashed SVG flight-path trajectory used in the homepage hero. |
| `src/components/FloatingActions.tsx` | Sticky bottom-right WhatsApp advisor button and mobile call/consult action bar. |
| `src/components/Footer.tsx` | Midnight-navy footer with white Touch Abroad logo, circular social icons (FB, IG, LI, YT, TT), quick links, programs, and Mississauga office hours. |
| `src/components/GlassCursor.tsx` | Smooth frosted-glass circular custom desktop cursor. |
| `src/components/GoogleReviewsSection.tsx` | Auto-sliding infinite marquee of verified Google Reviews (`4.9★ / 384`). |
| `src/components/HeroSearchBar.tsx` | Homepage hero program search, category, and schedule filter bar. |
| `src/components/LeadForm.tsx` | Validated consultation, enquiry, and application form with UTM capture and spam honeypot. |
| `src/components/Navbar.tsx` | Floating frosted-glass navigation bar with logo, hover dropdown for Programs We Advise, and mobile drawer. |
| `src/components/ProgramsExplorer.tsx` | Searchable, filterable grid of all 6 Ontario career pathways with unique course thumbnails. |
| `src/components/Reveal.tsx` | Scroll-triggered reveal animation wrapper honoring reduced motion. |
| `src/components/ThankYouContent.tsx` | Client-side confirmation message reading URL query parameters cleanly in static export. |
| `src/components/ContactConsultationForm.tsx` | Client-side wrapper reading optional `?program=` query params for the consultation form. |

## 4. Data, Types, Utilities & Database (`src/data/`, `src/lib/`, `src/types/`, `supabase/`)
| File | Description |
| :--- | :--- |
| `src/data/siteData.ts` | Single source of truth for site config, Mississauga contact details, Google reviews, 6 courses, FAQs, and 6 SEO blog articles. |
| `src/types/site.ts` | TypeScript interfaces for courses, blog posts, Google reviews, FAQs, leads, and site configuration. |
| `src/lib/paths.ts` | Helper resolving `NEXT_PUBLIC_BASE_PATH` for images and PDFs on subpath deployments such as `/websitedemo`. |
| `src/lib/storage.ts` | Local `.data/leads.json` persistence and optional CRM webhook forwarding helper. |
| `src/lib/tracking.ts` | UTM query capture and consent-gated conversion event dispatchers. |
| `src/lib/validation.ts` | Input sanitization, email/phone regex checks, and in-memory rate limiter. |
| `supabase/schema.sql` | Optional PostgreSQL / Supabase SQL schema reference. |

## 5. Static Public Assets (`public/`)
- **Brand & Hero Images (`public/images/`):** `touch-abroad-logo.png`, `touch-abroad-logo-white.png`, `advisor-consultation.jpg`, `hero-campus.jpg`, `destination-ontario.jpg`
- **Unique Course Thumbnails (`public/images/`):** `program-ecea.jpg`, `program-psw.jpg`, `program-pharmacy-assistant.jpg`, `program-gas-g3.jpg`, `program-gas-g2.jpg`, `program-hydronic.jpg`
- **Unique SEO Blog Thumbnails (`public/images/`):** `blog-gas-pathway.jpg`, `blog-healthcare-comparison.jpg`, `blog-clearance-checklist.jpg`, `blog-hydronic-systems.jpg`, `blog-eligibility-documents.jpg`, `blog-kroll-pharmacy.jpg`
- **Course Overview PDF Brochures (`public/brochures/`):** `ecea-course-overview.pdf`, `personal-support-worker-psw.pdf`, `pharmacy-assistant-course-overview.pdf`, `gas-technician-g3-overview.pdf`, `gas-technician-g2-overview.pdf`, `hydronic-heating-system-certificate.pdf`
