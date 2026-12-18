import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, PlaneTakeoff, ShieldCheck, Compass } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { assetPath } from "@/lib/paths";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Touch Abroad Educational Services — Flight to Your Dreams. Transparent career program guidance across Ontario, Canada.",
};

export default function AboutPage() {
  return (
    <div className="pb-20 pt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

        <section className="overflow-hidden rounded-[2rem] glass-surface p-7 sm:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-soft-blue px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">
                <PlaneTakeoff className="h-3.5 w-3.5 text-red" aria-hidden="true" />
                Independent Admissions Consulting
              </span>
              <h1 className="mt-4 text-3xl font-extrabold text-navy sm:text-5xl">
                Admissions Advisory.{" "}
                <span className="text-red">Flight to Your Dreams.</span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-midnight/80">
                Touch Abroad Educational Services is an admissions and career-pathway
                consulting practice—not a school or college. We advise students, work
                permit holders, permanent residents, and newcomers in Ontario on choosing
                the right programs with complete transparency.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                Instead of overwhelming applicants with vague promises, we structure
                every consultation around real program documents: exact theory and
                practicum durations, weekend and weekday schedules, mandatory placement
                clearance deadlines, and regulatory exam rules.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-light"
                >
                  Explore Programs
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact#consultation"
                  className="inline-flex items-center gap-2 rounded-xl bg-red px-5 py-3 text-sm font-semibold text-white hover:bg-red-hover"
                >
                  Book Free Consultation
                </Link>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-silver lg:col-span-5">
              <Image
                src={assetPath("/images/advisor-consultation.jpg")}
                alt="Touch Abroad admissions advisor reviewing study pathways with a student"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Compass,
              title: "Honest Program Matching",
              desc: "We match your weekly work availability and permit status to programs where you meet the official prerequisites.",
            },
            {
              icon: ShieldCheck,
              title: "No Unsupported Guarantees",
              desc: "Admissions, visas, licensing exams (TSSA/NACC), and employment outcomes rest strictly with academic providers, regulators, and employers.",
            },
            {
              icon: CheckCircle2,
              title: "Structured Document Readiness",
              desc: "From 10th/12th grade transcripts and G3 licenses to 30–45 day VSC/CPR clearances, we help keep every step organized.",
            },
          ].map((pillar) => (
            <div key={pillar.title} className="rounded-3xl border border-silver bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-soft-blue text-navy">
                <pillar.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-navy">{pillar.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-muted">{pillar.desc}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
