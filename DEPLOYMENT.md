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

## 4. Production Build & Hosting Options

### Option A — Full Next.js Hosting on Vercel (Recommended)
1. Push repository to GitHub / GitLab / Bitbucket.
2. Import into Vercel (`https://vercel.com`) and configure environment variables from `.env.example` (`RESEND_API_KEY`, `LEAD_TO_EMAIL=Touchofferletter16@gmail.com`).
3. Form submissions route directly through `/api/leads` on your own server in < 1 second.
4. Configure Google Search Console and verify `/sitemap.xml` and `/robots.txt`.

### Option B — Static GitHub Pages + Your Own Free Google Apps Script (No Third-Party Relays)
If you stay on GitHub Pages without external form relays (FormSubmit / SilentForms / Web3Forms):
1. Open `https://script.google.com` signed in as `Touchofferletter16@gmail.com` and create a **New project**.
2. Paste:
   ```javascript
   function doPost(e) {
     var data = JSON.parse(e.postData.contents || "{}");
     MailApp.sendEmail({
       to: "Touchofferletter16@gmail.com",
       replyTo: data.email || undefined,
       subject: "New Touch Abroad " + (data.type || "Inquiry") + " — " + (data.fullName || ""),
       body: [
         "Full Name: " + (data.fullName || ""),
         "Email: " + (data.email || ""),
         "Phone / WhatsApp: " + (data.phone || ""),
         "Education Level: " + (data.educationLevel || "-"),
         "Canadian Status: " + (data.statusInCountry || "-"),
         "Location: " + (data.currentLocation || "-"),
         "Province: " + (data.province || "-"),
         "City: " + (data.city || "-"),
         "Interested Program: " + (data.interestedProgram || "-"),
         "Consultation Time: " + (data.preferredSlot || "-"),
         "Message:\n" + (data.message || "-")
       ].join("\n")
     });
     return ContentService.createTextOutput(JSON.stringify({ ok: true, success: true }))
       .setMimeType(ContentService.MimeType.JSON);
   }
   ```
3. Click **Deploy → New deployment → Web app**, set **Execute as: Me** and **Who has access: Anyone**, copy the Web App URL (`https://script.google.com/macros/s/.../exec`), and set `NEXT_PUBLIC_FORM_ENDPOINT` to that URL.

## 5. Updating Program, Blog & Contact Details
Edit [siteData.ts](src/data/siteData.ts) directly to update course details, tuition notes, office hours, Google reviews, SEO blogs, or social profile links.
