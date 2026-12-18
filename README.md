# Touch Abroad Educational Services — Official Website

**Tagline:** *Flight to Your Dreams*  
**Domain Focus:** Independent admissions consulting, eligibility screening, program comparisons, and placement-readiness advisory in Mississauga, Ontario, Canada.

## Tech Stack
- **Framework:** Next.js 15 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 + custom frosted-glass tokens (`src/app/globals.css`)
- **Typography:** Self-hosted `@fontsource/plus-jakarta-sans`, `@fontsource/inter`, `@fontsource/dm-sans`
- **Animations & Icons:** Framer Motion (`framer-motion`), Lucide React (`lucide-react`)
- **Lead Capture API:** Validated POST endpoint (`src/app/api/leads/route.ts`) with spam honeypot, rate limiting, and optional CRM webhook forwarding (`CRM_WEBHOOK_URL`)

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (optional analytics & CRM webhook)
cp .env.example .env.local

# 3. Start local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Verification

```bash
npm run typecheck
npm run build
npm run start
```

## Uploading to GitHub

1. Extract `touch-abroad-website-github.zip` into a clean folder.
2. Initialize Git and commit:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Touch Abroad website"
   ```
3. Add your GitHub remote and push:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

See [INDEX.md](INDEX.md) for the complete file-by-file directory index and [DEPLOYMENT.md](DEPLOYMENT.md) for Vercel & CRM deployment instructions.
