import type { Metadata } from "next";
import { Suspense } from "react";
import { SITE_DATA } from "@/data/siteData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ProgramsExplorer } from "@/components/ProgramsExplorer";

export const metadata: Metadata = {
  title: "Courses & Programs",
  description:
    "Explore verified Ontario career programs: ECEA, Personal Support Worker (PSW), Pharmacy Assistant, Gas Technician G3 & G2, and Hydronic Heating.",
};

export default function CoursesPage() {
  const courses = SITE_DATA.courses;

  return (
    <div className="pb-20 pt-8">
      <div className="mx-auto max-w-[1640px] px-4 sm:px-6 lg:px-10">
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Courses & Programs" }]}
        />

        <div className="mb-10 rounded-[2rem] glass-surface p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-soft-blue px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">
            Admissions Advisory Directory
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-navy sm:text-5xl">
            Programs We Advise On
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-midnight/80 sm:text-base">
            Explore the Ontario Healthcare, Early Childhood Education, and Skilled Trades
            programs our advisors guide students into—with clear program overviews,
            placement timelines, and permit eligibility rules.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-3xl border border-silver bg-white p-8 text-center text-sm text-slate-muted">
              Loading programs...
            </div>
          }
        >
          <ProgramsExplorer courses={courses} showHeading={false} />
        </Suspense>
      </div>
    </div>
  );
}
