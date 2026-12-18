import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Clock,
  MapPin,
  Award,
  CheckCircle2,
  AlertTriangle,
  Calendar,
  Briefcase,
  FileCheck2,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import { SITE_DATA } from "@/data/siteData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { LeadForm } from "@/components/LeadForm";
import { BrochureDownloadButton } from "@/components/BrochureDownloadModal";
import { assetPath } from "@/lib/paths";

export function generateStaticParams() {
  return SITE_DATA.courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = SITE_DATA.courses.find((c) => c.slug === slug);
  if (!course) return { title: "Program Not Found" };

  const rawTitle = (course.seoTitle || course.title).replace(/\s*\|\s*Touch Abroad$/i, "");
  return {
    title: rawTitle,
    description: course.seoDescription || course.overview,
    alternates: { canonical: `/courses/${course.slug}` },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const activeCourses = SITE_DATA.courses;
  const course = activeCourses.find((c) => c.slug === slug);

  if (!course) {
    notFound();
  }

  const related = activeCourses
    .filter((c) => c.slug !== course.slug)
    .sort((a, b) => (a.category === course.category ? -1 : b.category === course.category ? 1 : 0))
    .slice(0, 3);

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.overview,
    provider: {
      "@type": "EducationalOrganization",
      name: "Touch Abroad Educational Services",
      address: course.location,
    },
  };

  return (
    <div className="pb-28 pt-8 lg:pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Courses & Programs", href: "/courses" },
            { label: course.shortTitle },
          ]}
        />

        {/* Hero Banner */}
        <section className="overflow-hidden rounded-[2rem] border border-silver bg-white shadow-xl">
          <div className="grid lg:grid-cols-12">
            <div className="p-6 sm:p-10 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-soft-blue px-3.5 py-1 text-xs font-bold text-navy">
                  {course.category}
                </span>
                <span className="rounded-full bg-red px-3.5 py-1 text-xs font-bold text-white">
                  {course.credentialBadge}
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold text-navy sm:text-4xl">
                {course.title}
              </h1>

              <p className="mt-3 text-base leading-relaxed text-midnight/80">
                {course.overview}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-2.5 rounded-2xl bg-ice p-3.5">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-bold uppercase text-slate-muted">
                      Credential
                    </p>
                    <p className="text-sm font-semibold text-navy">{course.credentialBadge}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-2xl bg-ice p-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-red" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-bold uppercase text-slate-muted">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-navy">{course.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-2xl bg-ice p-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-bold uppercase text-slate-muted">
                      Duration
                    </p>
                    <p className="text-sm font-semibold text-navy">{course.duration}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-2xl bg-ice p-3.5">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-bold uppercase text-slate-muted">
                      Format
                    </p>
                    <p className="text-sm font-semibold text-navy">{course.deliveryMode}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative min-h-[260px] lg:col-span-5">
              <Image
                src={assetPath(course.imageUrl)}
                alt={course.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Main Content + Sticky Enquiry Card */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            {/* Highlights */}
            <section className="rounded-3xl border border-silver bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-navy">Program Highlights</h2>
              <p className="mt-1 text-sm font-medium text-red">{course.hoursBreakdown}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {course.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-start gap-2.5 rounded-2xl bg-ice p-3.5 text-sm text-midnight/90"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Schedule & Format */}
            <section className="rounded-3xl border border-silver bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-navy">
                Class Format &amp; Timings
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {course.scheduleOptions.map((opt) => (
                  <div
                    key={opt.label}
                    className="rounded-2xl border border-silver bg-ice/70 p-4"
                  >
                    <p className="text-sm font-bold text-navy">{opt.label}</p>
                    <p className="mt-1 text-xs font-semibold text-red">{opt.timing}</p>
                    <ul className="mt-3 space-y-1.5 text-xs text-midnight/80">
                      {opt.details.map((d) => (
                        <li key={d}>• {d}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Curriculum */}
            <section className="rounded-3xl border border-silver bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-navy">Curriculum Structure</h2>
              <div className="mt-5 space-y-3">
                {course.curriculum.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-silver bg-ice p-4"
                  >
                    <h3 className="text-sm font-bold text-navy">{item.title}</h3>
                    <p className="mt-1 text-sm text-midnight/80">{item.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Eligibility & Admission Requirements */}
            <section className="rounded-3xl border border-silver bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-navy">
                Eligibility &amp; Required Documents
              </h2>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-bold text-navy">
                    <GraduationCap className="h-4 w-4 text-red" aria-hidden="true" />
                    Eligible Applicants
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-midnight/85">
                    {course.eligibility.map((el) => (
                      <li key={el} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        <span>{el}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="flex items-center gap-2 text-sm font-bold text-navy">
                    <FileCheck2 className="h-4 w-4 text-red" aria-hidden="true" />
                    General Documents Required
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-midnight/85">
                    {course.documentsRequired.map((doc) => (
                      <li key={doc} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {course.ineligible && course.ineligible.length > 0 && (
                <div className="mt-6 rounded-2xl border border-red/25 bg-red/5 p-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-red">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                    Who Is Not Eligible (Important Program Restrictions)
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-sm text-midnight/90">
                    {course.ineligible.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {course.placementDocuments && course.placementDocuments.length > 0 && (
                <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
                  <h3 className="text-sm font-bold text-amber-950">
                    Mandatory Placement Clearance Documents
                  </h3>
                  <ul className="mt-2 space-y-1 text-sm text-amber-950/90">
                    {course.placementDocuments.map((doc) => (
                      <li key={doc}>• {doc}</li>
                    ))}
                  </ul>
                  {course.placementDeadline && (
                    <p className="mt-3 text-xs font-bold text-amber-950">
                      {course.placementDeadline}
                    </p>
                  )}
                </div>
              )}
            </section>

            {/* Tuition & Additional Expenses + Assessment */}
            <section className="rounded-3xl border border-silver bg-white p-6 sm:p-8">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h2 className="text-xl font-extrabold text-navy">
                    Tuition &amp; Additional Expenses
                  </h2>
                  <p className="mt-3 rounded-2xl bg-ice p-4 text-sm font-medium text-navy">
                    {course.tuitionNote}
                  </p>
                  {course.additionalExpenses && course.additionalExpenses.length > 0 && (
                    <div className="mt-4">
                      <p className="text-xs font-bold uppercase text-red">
                        Additional Expenses (Separate from Course Fees)
                      </p>
                      <ul className="mt-2 space-y-1.5 text-sm text-midnight/85">
                        {course.additionalExpenses.map((exp) => (
                          <li key={exp}>• {exp}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div>
                  <h2 className="text-xl font-extrabold text-navy">
                    Assessment &amp; Attendance Rules
                  </h2>
                  <ul className="mt-3 space-y-2 text-sm text-midnight/85">
                    {course.assessmentRules.map((rule) => (
                      <li key={rule} className="rounded-2xl bg-ice p-3">
                        {rule}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Career Opportunities & Application Process */}
            <section className="rounded-3xl border border-silver bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-navy">Career Opportunities</h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {course.careerOpportunities.map((role) => (
                  <span
                    key={role}
                    className="inline-flex items-center gap-1.5 rounded-full border border-silver bg-ice px-4 py-2 text-xs font-semibold text-navy"
                  >
                    <Briefcase className="h-3.5 w-3.5 text-red" aria-hidden="true" />
                    {role}
                  </span>
                ))}
              </div>

              <h3 className="mt-8 text-xl font-extrabold text-navy">
                Application Process with Touch Abroad
              </h3>
              <ol className="mt-4 grid gap-3 sm:grid-cols-4">
                {[
                  "1. Submit consultation & eligibility enquiry",
                  "2. Verify permit status & transcripts with advisor",
                  "3. Select batch timing & complete registration",
                  "4. Submit placement clearances within 30–45 days",
                ].map((step) => (
                  <li
                    key={step}
                    className="rounded-2xl border border-silver bg-ice p-3.5 text-xs font-semibold text-midnight"
                  >
                    {step}
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Sticky Desktop Enquiry Card */}
          <aside className="lg:col-span-4">
            <div
              id="apply-now"
              className="sticky top-28 space-y-4 rounded-3xl glass-surface p-6"
            >
              <div className="border-b border-silver pb-4">
                <p className="text-xs font-bold uppercase tracking-wider text-red">
                  1-on-1 Admissions Guidance
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-navy">
                  {course.shortTitle}
                </h2>
                <p className="mt-1 text-xs text-slate-muted">
                  Advised Pathway • {course.location} • {course.duration}
                </p>
              </div>

              <BrochureDownloadButton course={course} />

              <LeadForm
                type="enquiry"
                courses={activeCourses}
                defaultProgram={course.title}
                compact
                submitLabel="Request Admissions Guidance"
              />
            </div>
          </aside>
        </div>

        {/* Related Programs */}
        <section className="mt-16">
          <h2 className="text-2xl font-extrabold text-navy">Related Programs</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/courses/${item.slug}`}
                className="rounded-3xl border border-silver bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-[11px] font-bold uppercase text-red">
                  {item.category}
                </span>
                <h3 className="mt-1.5 text-base font-bold text-navy">{item.title}</h3>
                <p className="mt-1 text-xs text-slate-muted">
                  {item.location} • {item.duration}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-navy">
                  View Program <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Mobile Sticky Apply CTA */}
      <div className="fixed inset-x-0 bottom-14 z-30 border-t border-silver bg-white/95 px-4 py-2.5 backdrop-blur-md lg:hidden">
        <a
          href="#apply-now"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-red py-3 text-sm font-bold text-white shadow-md"
        >
          Get Admissions Guidance — {course.shortTitle}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
