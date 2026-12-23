import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { SITE_DATA } from "@/data/siteData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";

export const metadata: Metadata = {
  title: "Google Reviews",
  description:
    "Read verified Google reviews for Touch Abroad Educational Services in Mississauga, Ontario (4.9★ across 384 reviews).",
};

export default function StudentSuccessPage() {
  const { googleProfile, googleReviews } = SITE_DATA;

  return (
    <div className="pb-20 pt-8">
      <div className="mx-auto max-w-[1640px] px-4 sm:px-6 lg:px-10">
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Google Reviews" }]}
        />

        <div className="mb-10 rounded-[2rem] glass-surface p-7 sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-blue px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
            {googleProfile.rating.toFixed(1)} Rated on Google • {googleProfile.totalReviews} Reviews
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-navy sm:text-5xl">
            Verified Google Reviews
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-midnight/80 sm:text-base">
            Authentic feedback shared directly on Google by students and families
            guided by Touch Abroad Educational Services in Mississauga.
          </p>
        </div>

        <GoogleReviewsSection profile={googleProfile} reviews={googleReviews} />

        <div className="mt-12 rounded-3xl bg-navy p-8 text-white sm:flex sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold">Ready to Plan Your Pathway?</h2>
            <p className="mt-1 text-sm text-white/80">
              Book a free 1-on-1 admissions consultation with our Mississauga advisory
              team.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3 sm:mt-0">
            <Link
              href="/contact#consultation"
              className="inline-flex items-center gap-2 rounded-xl bg-red px-5 py-3 text-xs font-semibold text-white hover:bg-red-hover"
            >
              Book Free Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-semibold text-white hover:bg-white/20"
            >
              Programs We Advise
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
