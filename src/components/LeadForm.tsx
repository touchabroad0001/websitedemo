"use client";

import { useState, useEffect } from "react";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { captureUtmParams, trackConversionEvent } from "@/lib/tracking";
import { validateLeadFields, type LeadFieldErrors } from "@/lib/validation";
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

const ADVISOR_EMAIL = "Touchofferletter16@gmail.com";
const DEFAULT_STATIC_EMAIL_ENDPOINT = `https://formsubmit.co/ajax/${ADVISOR_EMAIL}`;
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const SILENTFORMS_ENDPOINT = "https://silentforms.com/api/submit";

const CANADIAN_PROVINCES = [
  "Alberta",
  "British Columbia",
  "Manitoba",
  "New Brunswick",
  "Newfoundland and Labrador",
  "Northwest Territories",
  "Nova Scotia",
  "Nunavut",
  "Ontario",
  "Prince Edward Island",
  "Quebec",
  "Saskatchewan",
  "Yukon",
];

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-xs font-medium text-red">
      {message}
    </p>
  );
}

function fieldControlClass(hasError?: string): string {
  return `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-midnight placeholder:text-slate-muted/70 focus:outline-none ${
    hasError ? "border-red focus:border-red" : "border-silver focus:border-navy"
  }`;
}

function sanitizePublicError(message: string): string {
  const escaped = ADVISOR_EMAIL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return message.replace(new RegExp(escaped, "gi"), "our admissions team");
}

export function LeadForm({
  type = "consultation",
  courses,
  defaultProgram = "",
  compact = false,
  submitLabel,
  heading,
  subheading,
}: LeadFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [educationLevel, setEducationLevel] = useState("");
  const [statusInCountry, setStatusInCountry] = useState("");
  const [currentLocation, setCurrentLocation] = useState("");
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [interestedProgram, setInterestedProgram] = useState(defaultProgram);

  const isWithinCanada =
    currentLocation === "Inside Ontario" ||
    currentLocation === "Outside Ontario (within Canada)";

  function handleLocationChange(value: string) {
    setCurrentLocation(value);
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.currentLocation;
      delete next.province;
      delete next.city;
      return next;
    });
    if (value === "Inside Ontario") {
      setProvince("Ontario");
    } else if (value === "Outside Ontario (within Canada)") {
      if (province === "Ontario") setProvince("");
    } else {
      setProvince("");
      setCity("");
    }
  }
  const [preferredSlot, setPreferredSlot] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<LeadFieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultProgram) setInterestedProgram(defaultProgram);
  }, [defaultProgram]);

  function clearFieldError(field: keyof LeadFieldErrors) {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function focusFirstInvalid(errors: LeadFieldErrors) {
    const fieldOrder: Array<[keyof LeadFieldErrors, string]> = [
      ["fullName", `name-${type}`],
      ["email", `email-${type}`],
      ["phone", `phone-${type}`],
      ["educationLevel", `edu-${type}`],
      ["statusInCountry", `status-${type}`],
      ["currentLocation", `location-${type}`],
      ["province", `province-${type}`],
      ["city", `city-${type}`],
      ["interestedProgram", `program-${type}`],
      ["preferredSlot", `slot-${type}`],
    ];
    for (const [key, elementId] of fieldOrder) {
      if (errors[key]) {
        const el = document.getElementById(elementId);
        el?.focus();
        break;
      }
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitted(false);

    const validationErrors = validateLeadFields({
      type,
      fullName,
      email,
      phone,
      educationLevel,
      statusInCountry,
      currentLocation,
      province,
      city,
      interestedProgram,
      preferredSlot,
    });

    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setError("Please review and complete the highlighted required fields below.");
      focusFirstInvalid(validationErrors);
      return;
    }
    setFieldErrors({});

    const staticMode = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
    const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";
    const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";
    const silentFormsKey = process.env.NEXT_PUBLIC_SILENTFORMS_KEY || "";
    const utms = captureUtmParams();

    async function dispatchClientEmail(
      referenceId?: string,
      timeoutMs = 12000
    ): Promise<{
      sent: boolean;
      activationOrError?: string;
    }> {
      const targetEndpoint =
        formEndpoint ||
        (web3FormsKey
          ? WEB3FORMS_ENDPOINT
          : silentFormsKey
          ? SILENTFORMS_ENDPOINT
          : DEFAULT_STATIC_EMAIL_ENDPOINT);
      const isFormSubmit = targetEndpoint.includes("formsubmit.co");
      const isWeb3Forms = targetEndpoint.includes("web3forms.com");
      const isSilentForms = targetEndpoint.includes("silentforms.com");
      const isGoogleAppsScript = targetEndpoint.includes("script.google.com");

      let requestBody: BodyInit;
      const headers: Record<string, string> = isGoogleAppsScript
        ? {}
        : {
            Accept: "application/json",
          };

      if (isFormSubmit) {
        const fd = new FormData();
        fd.append("_subject", `New Touch Abroad ${type} — ${fullName.trim()}`);
        fd.append("_replyto", email.trim());
        fd.append("_template", "table");
        fd.append("_captcha", "false");
        if (referenceId) fd.append("reference", referenceId);
        fd.append("inquiry_type", type);
        fd.append("name", fullName.trim());
        fd.append("email", email.trim());
        fd.append("phone", phone.trim());
        fd.append("interested_program", interestedProgram || "Not specified");
        fd.append("education_level", educationLevel || "Not specified");
        fd.append("canadian_status", statusInCountry || "Not specified");
        fd.append("current_location", currentLocation || "Not specified");
        if (isWithinCanada) {
          fd.append("province", province || "Not specified");
          fd.append("city", city.trim() || "Not specified");
        }
        fd.append("preferred_consultation_time", preferredSlot || "Not specified");
        fd.append("message", message.trim() || "No additional message");
        if (utms.landingPage) fd.append("landing_page", utms.landingPage);
        requestBody = fd;
      } else if (isWeb3Forms || isSilentForms) {
        headers["Content-Type"] = "application/json";
        requestBody = JSON.stringify({
          ...(isSilentForms
            ? { accessKey: silentFormsKey }
            : { access_key: web3FormsKey }),
          subject: `New Touch Abroad ${type} — ${fullName.trim()}`,
          from_name: "Touch Abroad Website",
          replyto: email.trim(),
          name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          interested_program: interestedProgram || "Not specified",
          education_level: educationLevel || "Not specified",
          canadian_status: statusInCountry || "Not specified",
          current_location: currentLocation || "Not specified",
          ...(isWithinCanada
            ? {
                province: province || "Not specified",
                city: city.trim() || "Not specified",
              }
            : {}),
          preferred_consultation_time: preferredSlot || "Not specified",
          message: message.trim() || "No additional message",
          ...(utms.landingPage ? { landing_page: utms.landingPage } : {}),
        });
      } else {
        // Google Apps Script requires text/plain (simple CORS request); custom JSON endpoints use application/json
        headers["Content-Type"] = isGoogleAppsScript
          ? "text/plain;charset=utf-8"
          : "application/json";
        requestBody = JSON.stringify({
          ...(referenceId ? { id: referenceId } : {}),
          type,
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          educationLevel,
          statusInCountry,
          currentLocation,
          province: isWithinCanada ? province : "",
          city: isWithinCanada ? city.trim() : "",
          interestedProgram,
          preferredSlot,
          message: message.trim(),
          companyWebsite: honeypot,
          ...utms,
        });
      }

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);

      try {
        const res = await fetch(targetEndpoint, {
          method: "POST",
          signal: controller.signal,
          headers,
          body: requestBody,
        });
        const result = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          success?: boolean | string;
          status?: string;
          message?: string;
        };

        const sentOk =
          res.ok &&
          (isFormSubmit
            ? result.success === true || result.success === "true"
            : isSilentForms
            ? result.status === "success" || result.success === true
            : result.ok !== false && result.success !== false && result.success !== "false");

        if (sentOk) {
          return { sent: true };
        }
        const safeMessage = result.message ? sanitizePublicError(result.message) : "";
        return {
          sent: false,
          activationOrError:
            safeMessage ||
            "We could not complete your enquiry submission right now. Please try again in a moment, or reach us via WhatsApp or phone.",
        };
      } catch (err) {
        const isAbort = err instanceof Error && err.name === "AbortError";
        return {
          sent: false,
          activationOrError: isAbort
            ? "The submission service took too long to respond. Please try again in a moment, or reach us directly via WhatsApp or phone."
            : "Could not reach automated enquiry delivery right now. Please try again or reach us via WhatsApp or phone.",
        };
      } finally {
        clearTimeout(timer);
      }
    }

    function completeConfirmedSubmission() {
      const eventName =
        type === "consultation"
          ? "consultation_requested"
          : type === "application"
          ? "application_submitted"
          : "course_enquiry_submitted";

      trackConversionEvent(eventName, {
        program: interestedProgram || "general",
      });

      setSubmitted(true);
      setFieldErrors({});
      setFullName("");
      setEmail("");
      setPhone("");
      setEducationLevel("");
      setStatusInCountry("");
      setCurrentLocation("");
      setProvince("");
      setCity("");
      setInterestedProgram(defaultProgram);
      setPreferredSlot("");
      setMessage("");
    }

    setSubmitting(true);
    try {
      if (staticMode || formEndpoint || web3FormsKey || silentFormsKey) {
        const directResult = await dispatchClientEmail(undefined, 12000);
        if (directResult.sent) {
          completeConfirmedSubmission();
          return;
        }
        setError(
          directResult.activationOrError ||
            "Could not deliver your enquiry right now. Please try again shortly, or reach us via WhatsApp or phone."
        );
        return;
      }

      const apiController = new AbortController();
      const apiTimer = setTimeout(() => apiController.abort(), 8000);
      const res = await fetch("/api/leads", {
        method: "POST",
        signal: apiController.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          fullName,
          email,
          phone,
          educationLevel,
          statusInCountry,
          currentLocation,
          province: isWithinCanada ? province : undefined,
          city: isWithinCanada ? city.trim() : undefined,
          interestedProgram,
          preferredSlot,
          message,
          companyWebsite: honeypot,
          ...utms,
        }),
      }).finally(() => clearTimeout(apiTimer));

      const data = (await res.json()) as {
        ok?: boolean;
        id?: string;
        emailed?: boolean;
        emailMessage?: string;
        error?: string;
        fieldErrors?: LeadFieldErrors;
      };

      if (!res.ok || !data.ok || !data.id) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
          focusFirstInvalid(data.fieldErrors);
        }
        setError(
          data.error ||
            "We could not confirm receipt of your request. Please check your details and try again."
        );
        return;
      }

      if (data.emailed) {
        completeConfirmedSubmission();
        return;
      }

      // Server saved the record cleanly; trigger background FormSubmit relay without blocking UI
      void dispatchClientEmail(data.id, 10000);
      completeConfirmedSubmission();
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

      {submitted && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          <span>We have received your interest and will get back to you shortly.</span>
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
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? `name-err-${type}` : undefined}
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              clearFieldError("fullName");
            }}
            placeholder="e.g., Priya Sharma"
            className={fieldControlClass(fieldErrors.fullName)}
          />
          <FieldError id={`name-err-${type}`} message={fieldErrors.fullName} />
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
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? `email-err-${type}` : undefined}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError("email");
            }}
            placeholder="you@example.com"
            className={fieldControlClass(fieldErrors.email)}
          />
          <FieldError id={`email-err-${type}`} message={fieldErrors.email} />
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
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? `phone-err-${type}` : undefined}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearFieldError("phone");
            }}
            placeholder="+1 (416) 555-0199"
            className={fieldControlClass(fieldErrors.phone)}
          />
          <FieldError id={`phone-err-${type}`} message={fieldErrors.phone} />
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
            onChange={(e) => {
              setEducationLevel(e.target.value);
              clearFieldError("educationLevel");
            }}
            className={fieldControlClass(fieldErrors.educationLevel)}
          >
            <option value="">Select education level</option>
            <option value="10th / High School In-Progress">10th Grade / High School</option>
            <option value="12th Grade Completed">12th Grade Completed</option>
            <option value="College Diploma / Certificate">College Diploma / Certificate</option>
            <option value="Bachelor Degree or Higher">Bachelor&apos;s / Master&apos;s Degree</option>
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
            onChange={(e) => {
              setStatusInCountry(e.target.value);
              clearFieldError("statusInCountry");
            }}
            className={fieldControlClass(fieldErrors.statusInCountry)}
          >
            <option value="">Select current status</option>
            <option value="Open Work Permit (1.5+ yrs)">Open Work Permit (1.5+ yrs validity)</option>
            <option value="Work Permit (<1.5 yrs / Applied)">Work Permit (&lt;1.5 yrs or Applied Status)</option>
            <option value="Permanent Resident / Citizen">Permanent Resident / Canadian Citizen</option>
            <option value="Study Permit Holder">Study Permit Holder</option>
            <option value="Visitor">Visitor</option>
            <option value="Refugee Status">Refugee Status</option>
            <option value="Pre-Arrival / Applying Outside Canada">Pre-Arrival / No Canadian Permit Yet</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={`location-${type}`}
            className="mb-1 block text-xs font-semibold text-midnight"
          >
            Where are you currently located?
          </label>
          <select
            id={`location-${type}`}
            value={currentLocation}
            onChange={(e) => handleLocationChange(e.target.value)}
            className={fieldControlClass(fieldErrors.currentLocation)}
          >
            <option value="">Select current location</option>
            <option value="Inside Ontario">Inside Ontario</option>
            <option value="Outside Ontario (within Canada)">
              Outside Ontario (within Canada)
            </option>
            <option value="Outside Canada">Outside Canada</option>
          </select>
        </div>

        {currentLocation === "Outside Ontario (within Canada)" && (
          <div>
            <label
              htmlFor={`province-${type}`}
              className="mb-1 block text-xs font-semibold text-midnight"
            >
              Province
            </label>
            <select
              id={`province-${type}`}
              value={province}
              onChange={(e) => {
                setProvince(e.target.value);
                clearFieldError("province");
              }}
              className={fieldControlClass(fieldErrors.province)}
            >
              <option value="">Select province / territory</option>
              {CANADIAN_PROVINCES.filter((p) => p !== "Ontario").map((prov) => (
                <option key={prov} value={prov}>
                  {prov}
                </option>
              ))}
            </select>
          </div>
        )}

        {isWithinCanada && (
          <div>
            <label
              htmlFor={`city-${type}`}
              className="mb-1 block text-xs font-semibold text-midnight"
            >
              City
            </label>
            <input
              id={`city-${type}`}
              type="text"
              aria-invalid={Boolean(fieldErrors.city)}
              aria-describedby={fieldErrors.city ? `city-err-${type}` : undefined}
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                clearFieldError("city");
              }}
              placeholder={
                currentLocation === "Inside Ontario"
                  ? "e.g., Mississauga, Brampton, Toronto"
                  : "e.g., Calgary, Vancouver, Montreal"
              }
              className={fieldControlClass(fieldErrors.city)}
            />
            <FieldError id={`city-err-${type}`} message={fieldErrors.city} />
          </div>
        )}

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
            onChange={(e) => {
              setInterestedProgram(e.target.value);
              clearFieldError("interestedProgram");
            }}
            className={fieldControlClass(fieldErrors.interestedProgram)}
          >
            <option value="">Not sure yet — Recommend for me</option>
            {courses.map((course) => (
              <option key={course.id} value={course.title}>
                {course.title}
              </option>
            ))}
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
            onChange={(e) => {
              setPreferredSlot(e.target.value);
              clearFieldError("preferredSlot");
            }}
            className={fieldControlClass(fieldErrors.preferredSlot)}
          >
            <option value="">Select phone or in-person consultation</option>
            <option value="Phone Call — Weekday Morning (10:30 AM – 1:00 PM)">
              Phone Call — Weekday Morning (10:30 AM – 1:00 PM)
            </option>
            <option value="Phone Call — Weekday Afternoon (1:00 PM – 4:00 PM)">
              Phone Call — Weekday Afternoon (1:00 PM – 4:00 PM)
            </option>
            <option value="Phone Call — Weekday Evening (4:00 PM – 7:00 PM)">
              Phone Call — Weekday Evening (4:00 PM – 7:00 PM)
            </option>
            <option value="In-Person Office Consultation (Mississauga)">
              In-Person Office Consultation (Mississauga)
            </option>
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
          maxLength={1500}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your background, timeline, or questions (e.g., G3 license or completion letter status, permit validity)..."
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
