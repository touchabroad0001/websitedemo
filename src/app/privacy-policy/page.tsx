import type { Metadata } from "next";
import { SITE_DATA } from "@/data/siteData";
import { Breadcrumb } from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Touch Abroad Educational Services collects, protects, and uses student enquiry data.",
};

export default function PrivacyPolicyPage() {
  const db = SITE_DATA;
  return (
    <div className="pb-20 pt-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
        <div className="rounded-[2rem] border border-silver bg-white p-7 sm:p-12">
          <h1 className="text-3xl font-extrabold text-navy">Privacy Policy</h1>
          <p className="mt-2 text-xs text-slate-muted">
            Last updated: December 2026 • {db.siteConfig.brandName} Educational Services
          </p>

          <div className="mt-6 space-y-5 text-sm leading-relaxed text-midnight/85">
            <section>
              <h2 className="text-lg font-bold text-navy">1. Information We Collect</h2>
              <p className="mt-1">
                When you book a consultation, submit a course enquiry, or request a
                brochure, we collect contact information (name, email, phone),
                educational history, current immigration/permit category solely for
                program eligibility matching, and optional campaign attribution
                parameters (UTM tags).
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-navy">2. Analytics &amp; Consent</h2>
              <p className="mt-1">
                Third-party analytics and advertising tags (Google Analytics 4, Google
                Tag Manager, Meta Pixel, Google Ads, Microsoft Clarity) are disabled by
                default and activate only after you grant explicit consent via our privacy
                banner.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-navy">3. Data Security &amp; Access</h2>
              <p className="mt-1">
                Enquiry records are stored safely for advisor follow-up. We do not sell
                student personal data. For deletion or correction requests, contact{" "}
                {db.siteConfig.email}.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
