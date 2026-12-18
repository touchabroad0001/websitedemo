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

## Uploading & Making It Live on GitHub Pages

1. Extract `touch-abroad-website-github.zip` into a clean local folder.
   - Make sure **all folders** (`src/`, `public/`, `.github/`, `supabase/`) and root files are included—not just root config files.
2. Push to GitHub using Git (recommended, so folders upload automatically):
   ```bash
   git init
   git add .
   git commit -m "Deploy Touch Abroad website to GitHub Pages"
   git branch -M main
   git remote add origin https://github.com/touchabroad0001/websitedemo.git
   git push -u origin main --force
   ```
   *(If uploading in the GitHub browser UI instead of Git CLI, drag and drop the entire extracted `src`, `public`, `.github`, and `supabase` folders together onto the upload area rather than selecting individual files.)*
3. In your GitHub repository, open **Settings → Pages**:
   - Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will build the static Next.js export automatically and publish the live site to `https://touchabroad0001.github.io/websitedemo/`.

See [INDEX.md](INDEX.md) for the complete file-by-file directory index and [DEPLOYMENT.md](DEPLOYMENT.md) for Vercel & CRM deployment instructions.
