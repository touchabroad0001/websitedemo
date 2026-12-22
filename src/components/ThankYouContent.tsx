"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";

export function ThankYouContent() {
  const params = useSearchParams();
  const type = params.get("type");
  const ref = params.get("ref");
  const program = params.get("program");

  const typeLabel =
    type === "consultation"
      ? "Consultation Request"
      : type === "application"
      ? "Application Request"
      : "Program Enquiry";

  return (
    <div className="rounded-[2rem] glass-surface p-8 text-center sm:p-12">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
        <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
      </div>
      <span className="mt-5 inline-block rounded-full bg-soft-blue px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">
        {typeLabel} Confirmed
      </span>
      <h1 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
        Thank You for Contacting Touch Abroad
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-midnight/80 sm:text-base">
        We have recorded your submission{program ? ` for ${program}` : ""}. An
        educational advisor will review your eligibility profile and follow up with
        personalized program and document guidance.
      </p>

      {ref && (
        <div className="mt-6 rounded-2xl border border-silver bg-white px-4 py-3 text-xs text-slate-muted">
          Confirmation Reference:{" "}
          <strong className="font-mono text-navy">{ref}</strong>
        </div>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-xs font-semibold text-white hover:bg-navy-light"
        >
          Explore More Programs
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-silver bg-white px-5 py-3 text-xs font-semibold text-navy hover:bg-ice"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}
