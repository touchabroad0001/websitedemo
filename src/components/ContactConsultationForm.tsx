"use client";

import { useSearchParams } from "next/navigation";
import { LeadForm } from "@/components/LeadForm";
import type { Course } from "@/types/site";

export function ContactConsultationForm({ courses }: { courses: Course[] }) {
  const searchParams = useSearchParams();
  const program = searchParams.get("program") || "";

  return (
    <LeadForm
      type="consultation"
      courses={courses}
      defaultProgram={program}
      heading="Request Your Free Consultation"
      subheading="Book a free session with an admissions advisor to review eligibility and program options."
    />
  );
}
