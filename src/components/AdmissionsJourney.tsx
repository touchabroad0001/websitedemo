"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  FileCheck2,
  MessageSquare,
  PlaneTakeoff,
  ShieldCheck,
} from "lucide-react";

interface JourneyStage {
  num: string;
  tag: string;
  title: string;
  detail: string;
  checklist: string[];
  ctaLabel: string;
  ctaHref: string;
}

const JOURNEY_STAGES: JourneyStage[] = [
  {
    num: "01",
    tag: "Initial Consult",
    title: "Free 1-on-1 Consultation",
    detail:
      "Meet with a Touch Abroad admissions advisor to discuss your career goals, current Canadian status, and preferred start timeline.",
    checklist: [
      "Zero-pressure advisory session tailored to Ontario career pathways",
      "Clarify Healthcare, Early Childhood, Pharmacy, or Skilled Trades goals",
      "Review availability, program fit, and consultation next steps privately",
    ],
    ctaLabel: "Book Your Free Session",
    ctaHref: "/contact#consultation",
  },
  {
    num: "02",
    tag: "Upfront Screening",
    title: "Eligibility & Status Audit",
    detail:
      "We verify transcripts, language test dates, G3 credentials or completion letters, and permit validity rules upfront so you never apply to an ineligible program.",
    checklist: [
      "Review 10th/12th grade records, Canadian transcripts, and passport/ID",
      "Check PSW permit rules (1.5+ yrs validity for PR; no visitors or closed/bridging permits)",
      "Verify Gas Technician G2 prerequisite (G3 license or completion letter) & language test dates",
    ],
    ctaLabel: "Check Program Requirements",
    ctaHref: "/courses",
  },
  {
    num: "03",
    tag: "Side-by-Side Fit",
    title: "Tailored Program Shortlist",
    detail:
      "Review program pathways, theory and practical components, and placement commitments privately with your advisor.",
    checklist: [
      "Explore ECEA & Pharmacy Assistant theory and practicum pathways",
      "Review PSW co-op requirements and NACC exam preparation",
      "Compare Gas G3/G2 and Hydronic Heating trade certification pathways",
    ],
    ctaLabel: "Compare All 6 Programs",
    ctaHref: "#programs",
  },
  {
    num: "04",
    tag: "Days 1–45",
    title: "Application & Clearance Prep",
    detail:
      "Organize complete enrolment paperwork and plan mandatory 30–45 day placement clearances early to unlock wider practicum and co-op options.",
    checklist: [
      "Submit organized enrolment forms, status proof, and academic transcripts",
      "Plan VSC, CPR Level C & Mask Fit within 30–40 days (ECEA / Pharmacy)",
      "Schedule a medical examination and submit an Ontario-only Vulnerable Sector Check (VSC), N95 fit test certificate, and CPR & First Aid certificate within 45 days.",
    ],
    ctaLabel: "View Clearance Guides",
    ctaHref: "/resources/practicum-clearance-checklist-vsc-cpr-mask-fit",
  },
  {
    num: "05",
    tag: "Ready to Launch",
    title: "Enrolment & Exam Readiness",
    detail:
      "Transition smoothly into orientation, mandatory attendance benchmarks, practical lab sessions, and TSSA or NACC licensing exam preparation.",
    checklist: [
      "Stay eligible with 75% mandatory attendance & passing score for TSSA G3/G2",
      "Prepare for the 200-question NACC PSW exam (65% pass mark, 3 attempts)",
      "Build retail software fluency with TELUS Health Kroll labs (Pharmacy)",
    ],
    ctaLabel: "Start Your Application",
    ctaHref: "/contact#consultation",
  },
];

function StageIcon({ index, className }: { index: number; className?: string }) {
  switch (index) {
    case 0:
      return <MessageSquare className={className} aria-hidden="true" />;
    case 1:
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 2:
      return <Compass className={className} aria-hidden="true" />;
    case 3:
      return <FileCheck2 className={className} aria-hidden="true" />;
    default:
      return <Award className={className} aria-hidden="true" />;
  }
}

export function AdmissionsJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % JOURNEY_STAGES.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex]);

  const current = JOURNEY_STAGES[activeIndex];
  const progressPercent = (activeIndex / (JOURNEY_STAGES.length - 1)) * 100;

  return (
    <div
      className="space-y-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Header */}
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-blue px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">
          <PlaneTakeoff className="h-3.5 w-3.5 text-red" aria-hidden="true" />
          Flight-Path Advisory Roadmap
        </span>
        <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
          Your Admissions Journey With Touch Abroad
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-muted sm:text-base">
          Explore all 5 stages from your free initial consultation to enrolment,
          placement clearances, and exam readiness.
        </p>
      </div>

      {/* Desktop Visual Flight Route Progress Rail */}
      <div className="hidden rounded-3xl glass-surface px-8 py-6 lg:block">
        <div className="relative">
          {/* Base Dashed Track */}
          <div className="absolute left-[10%] right-[10%] top-6 h-0.5 border-t-2 border-dashed border-navy/20" />

          {/* Active Flight Progress Line */}
          <div
            className="absolute left-[10%] top-6 h-0.5 bg-gradient-to-r from-navy to-red transition-all duration-500"
            style={{ width: `${progressPercent * 0.8}%` }}
          />

          <div
            role="tablist"
            aria-label="Admissions journey stages"
            className="relative grid grid-cols-5 gap-3"
          >
            {JOURNEY_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;

              return (
                <button
                  key={stage.num}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className="group flex flex-col items-center text-center focus:outline-none"
                >
                  <div
                    className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border-2 transition-all duration-300 ${
                      isActive
                        ? "scale-110 border-red bg-red text-white shadow-lg shadow-red/25"
                        : isCompleted
                        ? "border-navy bg-navy text-white shadow-sm"
                        : "border-silver bg-white text-navy group-hover:border-navy/40 group-hover:bg-soft-blue"
                    }`}
                  >
                    {isActive ? (
                      <PlaneTakeoff className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <span className="font-display text-sm font-extrabold">
                        {stage.num}
                      </span>
                    )}
                  </div>
                  <span
                    className={`mt-3 text-[11px] font-bold uppercase tracking-wider transition ${
                      isActive ? "text-red" : "text-slate-muted"
                    }`}
                  >
                    {stage.tag}
                  </span>
                  <span
                    className={`mt-0.5 text-xs font-bold leading-snug transition ${
                      isActive ? "text-navy" : "text-midnight/75 group-hover:text-navy"
                    }`}
                  >
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Compact Step Selector */}
      <div
        role="tablist"
        aria-label="Admissions journey stages mobile"
        className="flex gap-2 overflow-x-auto pb-1 lg:hidden"
      >
        {JOURNEY_STAGES.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={stage.num}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold transition ${
                isActive
                  ? "bg-red text-white shadow-md"
                  : "border border-silver bg-white text-navy hover:bg-soft-blue"
              }`}
            >
              <span>{stage.num}</span>
              <span>{stage.tag}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Boarding Stage Split Panel */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Milestone List */}
        <div className="space-y-2.5 lg:col-span-5">
          {JOURNEY_STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={stage.num}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                  isActive
                    ? "border-navy/25 bg-white shadow-lg ring-2 ring-navy/10"
                    : "border-silver/80 bg-white/65 hover:border-navy/25 hover:bg-white"
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition ${
                    isActive
                      ? "bg-red text-white"
                      : "bg-soft-blue text-navy"
                  }`}
                >
                  <StageIcon index={idx} className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider ${
                        isActive ? "text-red" : "text-slate-muted"
                      }`}
                    >
                      Stage {stage.num} • {stage.tag}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-sm font-bold text-navy">
                    {stage.title}
                  </p>
                </div>
                <ArrowRight
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    isActive ? "translate-x-0.5 text-red" : "text-slate-muted/60"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Right Boarding Briefing Panel */}
        <div
          role="tabpanel"
          aria-label={current.title}
          className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy via-navy to-midnight p-6 text-white shadow-2xl sm:p-9 lg:col-span-7"
        >
          {/* Decorative Flight-Path Watermark */}
          <svg
            viewBox="0 0 420 140"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-4 h-36 w-72 opacity-15"
          >
            <path
              d="M10 120 C 120 30, 260 110, 395 20"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
            <path d="M385 15 L408 18 L394 36 L396 22 Z" fill="#C9000A" />
          </svg>

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-soft-blue backdrop-blur-md">
                <StageIcon index={activeIndex} className="h-3.5 w-3.5 text-red" />
                Stage {current.num} of 05 • {current.tag}
              </span>
              <span className="font-display text-xs font-semibold text-white/70">
                Touch Abroad • Flight to Your Dreams
              </span>
            </div>

            <h3 className="mt-5 text-2xl font-extrabold text-white sm:text-3xl">
              {current.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
              {current.detail}
            </p>

            <div className="mt-6 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
              <p className="text-xs font-bold uppercase tracking-wider text-soft-blue">
                What Happens in This Stage
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-white/90">
                {current.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                disabled={activeIndex === 0}
                aria-label="Previous journey stage"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Prev
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    Math.min(JOURNEY_STAGES.length - 1, prev + 1)
                  )
                }
                disabled={activeIndex === JOURNEY_STAGES.length - 1}
                aria-label="Next journey stage"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <Link
              href={current.ctaHref}
              className="inline-flex items-center gap-2 rounded-xl bg-red px-5 py-2.5 text-xs font-bold text-white shadow-lg transition hover:bg-red-hover"
            >
              {current.ctaLabel}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-1 bg-white/10"
          >
            <div
              key={`${activeIndex}-${isPaused ? "paused" : "play"}`}
              className={`h-full bg-gradient-to-r from-soft-blue to-red ${
                isPaused ? "w-0" : "animate-[journeyProgress_5s_linear_1_forwards]"
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
