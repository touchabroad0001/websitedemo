import type { Metadata } from "next";
import { SITE_DATA } from "@/data/siteData";
import { Breadcrumb } from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of service and educational consultancy scope disclaimer for Touch Abroad.",
};

export default function TermsPage() {
  const db = SITE_DATA;
  return (
    <div className="pb-20 pt-8">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
        />
        <div className="rounded-[2rem] border border-silver bg-white p-7 sm:p-12">
          <h1 className="text-3xl font-extrabold text-navy">Terms &amp; Conditions</h1>
          <p className="mt-2 text-xs text-slate-muted">
            Last updated: December 2026 • {db.siteConfig.brandName} Educational Services
          </p>

          <div className="mt-6 space-y-5 text-sm leading-relaxed text-midnight/85">
            <section>
              <h2 className="text-lg font-bold text-navy">1. Scope of Advisory Services</h2>
              <p className="mt-1">
                Touch Abroad Educational Services provides independent educational
                counselling, program comparison, document readiness checklists, and
                enrolment guidance. Touch Abroad is not a degree-granting school or an
                immigration law firm and does not guarantee admission, visa approval,
                licensing exam passage (TSSA/NACC), or employment.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-navy">2. Applicant Responsibility</h2>
              <p className="mt-1">
                Applicants remain solely responsible for the accuracy and authenticity of
                transcripts, permit validity, identification, and mandatory placement
                clearances (such as Vulnerable Sector Checks, CPR Level C, and Mask Fit
                certificates) within applicable deadlines.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-navy">3. Program Changes &amp; Fees</h2>
              <p className="mt-1">
                Course schedules, tuition fees, additional expenses, and delivery policies
                are subject to change without prior notice. Verify current cohort fees
                with your advisor before payment.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
