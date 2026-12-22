import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  PlaneTakeoff,
  Sparkles,
  CalendarClock,
  FileText,
  CheckCircle2,
} from "lucide-react";
import { SITE_DATA } from "@/data/siteData";
import { Reveal } from "@/components/Reveal";
import { HeroSearchBar } from "@/components/HeroSearchBar";
import { FlightPathVisual } from "@/components/FlightPathVisual";
import { ProgramsExplorer } from "@/components/ProgramsExplorer";
import { AdmissionsJourney } from "@/components/AdmissionsJourney";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { assetPath } from "@/lib/paths";

export default function HomePage() {
  const db = SITE_DATA;
  const courses = db.courses;

  return (
    <div>
      {/* B. Hero Section — Admissions Consulting First */}
      <section className="relative overflow-hidden pb-14 pt-6 sm:pb-20 sm:pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/65 shadow-2xl">
            <div className="grid items-stretch gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
              <div className="relative z-10 flex flex-col justify-between lg:col-span-7">
                <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-soft-blue/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-navy">
                  <PlaneTakeoff className="h-3.5 w-3.5 text-red" aria-hidden="true" />
                  Independent Admissions Consulting • Touch Abroad
                </div>

                <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] text-navy sm:text-5xl lg:text-[3.35rem]">
                  Admissions Guidance Built Around{" "}
                  <span className="text-red">Your Dreams.</span>
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-midnight/80 sm:text-lg">
                  Work one-on-one with Touch Abroad admissions advisors to compare eligible
                  Ontario career pathways, verify permit and document requirements, and
                  enrol with total clarity.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/contact#consultation"
                    className="inline-flex items-center gap-2 rounded-2xl bg-red px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-red-hover"
                  >
                    Book Free Consultation
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href="#programs"
                    className="inline-flex items-center gap-2 rounded-2xl bg-navy px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-navy-light"
                  >
                    Explore Programs
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <HeroSearchBar />
                </div>

                <FlightPathVisual className="mt-5 hidden w-full opacity-95 lg:block" />
              </div>

              {/* Hero Visual Column — Consultation Session */}
              <div className="relative lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/80 shadow-xl lg:aspect-auto lg:h-full">
                  <Image
                    src={assetPath("/images/advisor-consultation.jpg")}
                    alt="Touch Abroad admissions consultant advising a student in a modern office"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight/75 via-midnight/15 to-transparent" />

                  <div className="absolute left-4 right-4 top-4 flex justify-end">
                    <div className="rounded-2xl glass-surface px-3.5 py-2 text-xs font-semibold text-navy">
                      1-on-1 Admissions Counselling • Free Session
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl glass-dark p-4 text-white">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-soft-blue">
                      Independent Educational Advisory
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      Eligibility Screening • Shortlisting • Placement Prep
                    </p>
                    <p className="mt-1 text-xs text-white/75">
                      Personalized guidance for Healthcare, ECEA &amp; TSSA Skilled Trades
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. Why Touch Abroad Advisory? (Split Layout) */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="grid items-center gap-8 rounded-[2rem] border border-silver bg-white p-7 shadow-sm sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-blue px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">
                  <Sparkles className="h-3.5 w-3.5 text-red" aria-hidden="true" />
                  Why Work With an Advisor?
                </span>
                <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
                  Honest Advising. Zero Fine-Print Surprises.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-midnight/80 sm:text-base">
                  Touch Abroad acts strictly as your independent admissions consultant.
                  Before you apply anywhere, we walk you through every program structure,
                  unpaid placement commitment, mandatory attendance rule, and permit
                  restriction.
                </p>

                <div className="mt-6 space-y-4">
                  {[
                    {
                      icon: ShieldCheck,
                      title: "Pre-Application Permit & Prerequisite Screening",
                      desc: "Avoid wasted applications—we check rules like PSW's 1.5-year open work permit requirement and G2's G3 license or completion letter prerequisite upfront.",
                    },
                    {
                      icon: CalendarClock,
                      title: "Guided Planning Around Work & Family",
                      desc: "Our consultants match career goals, academic readiness, and practicum commitments with your availability.",
                    },
                    {
                      icon: FileText,
                      title: "Clearance & Exam Readiness Planning",
                      desc: "Map out 30–45 day VSC, CPR Level C, Mask Fit deadlines, PSW clinical clearances, and 75% attendance thresholds early.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-soft-blue text-navy">
                        <item.icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-navy">{item.title}</h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-muted sm:text-sm">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-3xl border border-silver bg-ice p-6 sm:p-8">
                  <div className="flex items-center justify-between border-b border-silver pb-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-red">
                        What Happens in Your Free Session
                      </p>
                      <h3 className="text-lg font-bold text-navy">
                        Your 30-Minute Admissions Consult
                      </h3>
                    </div>
                    <Link
                      href="/contact#consultation"
                      className="text-xs font-semibold text-navy hover:underline"
                    >
                      Book Now →
                    </Link>
                  </div>

                  <div className="mt-5 space-y-3.5">
                    {[
                      {
                        step: "Step 1",
                        title: "Status & Academic Document Review",
                        detail:
                          "Bring your current permit/status details, 10th/12th grade records, Canadian transcripts, or G3 license / completion letter.",
                      },
                      {
                        step: "Step 2",
                        title: "Side-by-Side Pathway Comparison",
                        detail:
                          "Compare career pathways, regulatory standards, practicum structures, and exam formats.",
                      },
                      {
                        step: "Step 3",
                        title: "Actionable Enrolment & Clearance Checklist",
                        detail:
                          "Leave with a clear timeline for registration, VSC/CPR clearances, and enrolment next steps—no obligation.",
                      },
                    ].map((card) => (
                      <div
                        key={card.title}
                        className="rounded-2xl border border-silver bg-white p-4 shadow-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-emerald-600"
                              aria-hidden="true"
                            />
                            <h4 className="text-sm font-bold text-navy">{card.title}</h4>
                          </div>
                          <span className="shrink-0 rounded-full bg-soft-blue px-2.5 py-0.5 text-[11px] font-semibold text-navy">
                            {card.step}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-midnight/75">
                          {card.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* F. Your Admissions Journey (Interactive Flight-Path Roadmap) */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <AdmissionsJourney />
          </Reveal>
        </div>
      </section>

      {/* H. Programs We Guide Students Into */}
      <section id="programs" className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ProgramsExplorer courses={courses} />
        </div>
      </section>

      {/* I. Verified Google Reviews */}
      <section id="google-reviews" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <GoogleReviewsSection
              profile={db.googleProfile}
              reviews={db.googleReviews}
            />
          </Reveal>
        </div>
      </section>

      {/* J. Frequently Asked Questions */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Reveal>
            <div className="mb-8 text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-blue px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">
                Admissions FAQ
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-sm text-slate-muted sm:text-base">
                Clear answers covering eligibility rules, program formats, placement
                deadlines, and how our advisory process works.
              </p>
            </div>
            <FaqAccordion faqs={db.faqs} />
          </Reveal>
        </div>
      </section>

      {/* K. Final Conversion Section */}
      <section className="pb-16 pt-8 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-navy via-midnight to-navy px-6 py-12 text-white shadow-2xl sm:px-12 sm:py-16">
              <div className="relative z-10 mx-auto max-w-3xl text-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-soft-blue backdrop-blur-md">
                  Touch Abroad • Flight to Your Dreams
                </span>
                <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">
                  Speak With Our Admissions Advisor Today.
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                  Take the guesswork out of program selection, permit eligibility, and
                  enrolment timelines. Book your free, no-obligation consultation now.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href="/contact#consultation"
                    className="inline-flex items-center gap-2 rounded-2xl bg-red px-7 py-4 text-sm font-bold text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-red-hover"
                  >
                    Book Your Free Consultation
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/courses"
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
                  >
                    Explore Programs
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
