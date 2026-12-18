"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { captureUtmParams, trackConversionEvent } from "@/lib/tracking";
import type { Course, LeadType } from "@/types/site";

interface LeadFormProps {
  type?: LeadType;
  courses: Course[];
  defaultProgram?: string;
  defaultDestination?: string;
  compact?: boolean;
  submitLabel?: string;
  heading?: string;
  subheading?: string;
  redirectOnSuccess?: boolean;
}

export function LeadForm({
  type = "consultation",
  courses,
  defaultProgram = "",
  compact = false,
  submitLabel,
  heading,
  subheading,
  redirectOnSuccess = true,
}: LeadFormProps) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [educationLevel, setEducationLevel] = useState("");
  const [statusInCountry, setStatusInCountry] = useState("");
  const [interestedProgram, setInterestedProgram] = useState(defaultProgram);
  const [preferredIntake, setPreferredIntake] = useState("");
  const [preferredSlot, setPreferredSlot] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [staticLinks, setStaticLinks] = useState<{ wa: string; mail: string } | null>(null);

  useEffect(() => {
    if (defaultProgram) setInterestedProgram(defaultProgram);
  }, [defaultProgram]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setConfirmedRef(null);
    setStaticLinks(null);

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setError("Please fill in your full name, email address, and phone number.");
      return;
    }

    const staticMode = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
    const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

    if (staticMode && !formEndpoint) {
      const summary = [
        `Type: ${type}`,
        `Name: ${fullName.trim()}`,
        `Email: ${email.trim()}`,
        `Phone: ${phone.trim()}`,
        interestedProgram ? `Program: ${interestedProgram}` : "",
        educationLevel ? `Education: ${educationLevel}` : "",
        statusInCountry ? `Status: ${statusInCountry}` : "",
        preferredIntake ? `Schedule: ${preferredIntake}` : "",
        preferredSlot ? `Preferred Time: ${preferredSlot}` : "",
        message ? `Message: ${message.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      setStaticLinks({
        wa: `https://wa.me/12899697018?text=${encodeURIComponent(summary)}`,
        mail: `mailto:info@touchabroad.ca?subject=${encodeURIComponent(
          `Touch Abroad ${type} — ${fullName.trim()}`
        )}&body=${encodeURIComponent(summary)}`,
      });
      return;
    }

    setSubmitting(true);
    try {
      const utms = captureUtmParams();
      const res = await fetch(formEndpoint || "/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          fullName,
          email,
          phone,
          educationLevel,
          statusInCountry,
          interestedProgram,
          preferredIntake,
          preferredSlot,
          message,
          companyWebsite: honeypot,
          ...utms,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        id?: string;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.id) {
        setError(
          data.error ||
            "We could not confirm receipt of your request. Please check your details and try again."
        );
        return;
      }

      const eventName =
        type === "consultation"
          ? "consultation_requested"
          : type === "application"
          ? "application_submitted"
          : "course_enquiry_submitted";

      trackConversionEvent(eventName, {
        program: interestedProgram || "general",
      });

      if (redirectOnSuccess) {
        router.push(
          `/thank-you?type=${encodeURIComponent(type)}&ref=${encodeURIComponent(
            data.id
          )}&program=${encodeURIComponent(interestedProgram || "")}`
        );
        return;
      }

      setConfirmedRef(data.id);
      setFullName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setError("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const buttonText =
    submitLabel ||
    (type === "consultation"
      ? "Book Free Consultation"
      : type === "application"
      ? "Submit Application Request"
      : "Request Program Guidance");

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4"
      aria-label={heading || "Program enquiry form"}
    >
      {heading && (
        <div>
          <h3 className="text-xl font-bold text-navy">{heading}</h3>
          {subheading && (
            <p className="mt-1 text-sm text-slate-muted">{subheading}</p>
          )}
        </div>
      )}

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`hp-${type}`}>Company Website</label>
        <input
          id={`hp-${type}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red/30 bg-red/5 p-3 text-xs font-medium text-red"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {confirmedRef && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          <span>
            Request confirmed (Ref: <strong>{confirmedRef}</strong>). A Touch Abroad
            advisor will review your details and follow up shortly.
          </span>
        </div>
      )}

      {staticLinks && (
        <div
          role="status"
          className="rounded-xl border border-navy/20 bg-soft-blue/60 p-4 text-xs text-navy"
        >
          <p className="font-bold">
            Ready to send to Touch Abroad Educational Services:
          </p>
          <p className="mt-1 text-midnight/80">
            This static site does not process server forms directly. Click below to
            send your pre-filled enquiry to our Mississauga advisors via WhatsApp or
            email:
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={staticLinks.wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3.5 py-2 font-semibold text-white hover:bg-navy-light"
            >
              Send via WhatsApp
            </a>
            <a
              href={staticLinks.mail}
              className="inline-flex items-center gap-1.5 rounded-lg border border-navy/25 bg-white px-3.5 py-2 font-semibold text-navy hover:bg-ice"
            >
              Send via Email
            </a>
          </div>
        </div>
      )}

      <div className={`grid gap-3.5 ${compact ? "grid-cols-1" : "sm:grid-cols-2"}`}>
        <div>
          <label
            htmlFor={`name-${type}`}
            className="mb-1 block text-xs font-semibold text-midnight"
          >
            Full Name <span className="text-red">*</span>
          </label>
          <input
            id={`name-${type}`}
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g., Priya Sharma"
            className="w-full rounded-xl border border-silver bg-white px-3.5 py-2.5 text-sm text-midnight placeholder:text-slate-muted/70 focus:border-navy focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={`email-${type}`}
            className="mb-1 block text-xs font-semibold text-midnight"
          >
            Email Address <span className="text-red">*</span>
          </label>
          <input
            id={`email-${type}`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-silver bg-white px-3.5 py-2.5 text-sm text-midnight placeholder:text-slate-muted/70 focus:border-navy focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={`phone-${type}`}
            className="mb-1 block text-xs font-semibold text-midnight"
          >
            Phone / WhatsApp Number <span className="text-red">*</span>
          </label>
          <input
            id={`phone-${type}`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (416) 555-0199"
            className="w-full rounded-xl border border-silver bg-white px-3.5 py-2.5 text-sm text-midnight placeholder:text-slate-muted/70 focus:border-navy focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={`edu-${type}`}
            className="mb-1 block text-xs font-semibold text-midnight"
          >
            Current Education Level
          </label>
          <select
            id={`edu-${type}`}
            value={educationLevel}
            onChange={(e) => setEducationLevel(e.target.value)}
            className="w-full rounded-xl border border-silver bg-white px-3.5 py-2.5 text-sm text-midnight focus:border-navy focus:outline-none"
          >
            <option value="">Select education level</option>
            <option value="10th / High School In-Progress">10th Grade / High School</option>
            <option value="12th Grade Completed">12th Grade Completed</option>
            <option value="College Diploma / Certificate">College Diploma / Certificate</option>
            <option value="Bachelor Degree or Higher">Bachelor&apos;s / Master&apos;s Degree</option>
            <option value="Canadian Study Completed">Canadian Study Completed</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={`status-${type}`}
            className="mb-1 block text-xs font-semibold text-midnight"
          >
            Current Status in Canada / Origin
          </label>
          <select
            id={`status-${type}`}
            value={statusInCountry}
            onChange={(e) => setStatusInCountry(e.target.value)}
            className="w-full rounded-xl border border-silver bg-white px-3.5 py-2.5 text-sm text-midnight focus:border-navy focus:outline-none"
          >
            <option value="">Select current status</option>
            <option value="Open Work Permit (1.5+ yrs)">Open Work Permit (1.5+ yrs validity)</option>
            <option value="Work Permit (<1.5 yrs / Applied)">Work Permit (&lt;1.5 yrs or Applied Status)</option>
            <option value="Permanent Resident / Citizen">Permanent Resident / Canadian Citizen</option>
            <option value="Study Permit Holder">Study Permit Holder</option>
            <option value="Visitor">Visitor</option>
            <option value="Refugee Status">Refugee Status</option>
            <option value="Outside Canada (Planning)">Outside Canada (Pre-Arrival Inquiry)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={`program-${type}`}
            className="mb-1 block text-xs font-semibold text-midnight"
          >
            Interested Program
          </label>
          <select
            id={`program-${type}`}
            value={interestedProgram}
            onChange={(e) => setInterestedProgram(e.target.value)}
            className="w-full rounded-xl border border-silver bg-white px-3.5 py-2.5 text-sm text-midnight focus:border-navy focus:outline-none"
          >
            <option value="">Not sure yet — Recommend for me</option>
            {courses.map((course) => (
              <option key={course.id} value={course.title}>
                {course.title} ({course.duration})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`intake-${type}`}
            className="mb-1 block text-xs font-semibold text-midnight"
          >
            Preferred Class Schedule
          </label>
          <select
            id={`intake-${type}`}
            value={preferredIntake}
            onChange={(e) => setPreferredIntake(e.target.value)}
            className="w-full rounded-xl border border-silver bg-white px-3.5 py-2.5 text-sm text-midnight focus:border-navy focus:outline-none"
          >
            <option value="">Any schedule — Advise me</option>
            <option value="Weekend Morning Batch">Weekend Morning Batch</option>
            <option value="Weekend Evening Batch">Weekend Evening Batch</option>
            <option value="Weekday Evening Batch">Weekday Evening Batch</option>
          </select>
        </div>
      </div>

      {type === "consultation" && (
        <div>
          <label
            htmlFor={`slot-${type}`}
            className="mb-1 block text-xs font-semibold text-midnight"
          >
            Preferred Consultation Mode &amp; Time
          </label>
          <select
            id={`slot-${type}`}
            value={preferredSlot}
            onChange={(e) => setPreferredSlot(e.target.value)}
            className="w-full rounded-xl border border-silver bg-white px-3.5 py-2.5 text-sm text-midnight focus:border-navy focus:outline-none"
          >
            <option value="Video / Phone — Weekday Morning">Video or Phone Call — Weekday Morning</option>
            <option value="Video / Phone — Weekday Afternoon">Video or Phone Call — Weekday Afternoon</option>
            <option value="Video / Phone — Weekend Slot">Video or Phone Call — Weekend Slot</option>
            <option value="In-Person Office Appointment">In-Person Office Consultation</option>
          </select>
        </div>
      )}

      <div>
        <label
          htmlFor={`msg-${type}`}
          className="mb-1 block text-xs font-semibold text-midnight"
        >
          Message or Questions
        </label>
        <textarea
          id={`msg-${type}`}
          rows={compact ? 2 : 3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your background, timeline, or questions (e.g., G3 license status, batch preference)..."
          className="w-full rounded-xl border border-silver bg-white px-3.5 py-2.5 text-sm text-midnight placeholder:text-slate-muted/70 focus:border-navy focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-red-hover disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Submitting Request...
          </>
        ) : (
          <>
            {buttonText}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>

      <p className="text-[11px] leading-relaxed text-slate-muted">
        Free, no-obligation educational guidance. By submitting, you agree to our{" "}
        <a href="/privacy-policy" className="font-medium text-navy underline">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
