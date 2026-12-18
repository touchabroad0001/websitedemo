"use client";

import { useState } from "react";
import { Download, X, Loader2, CheckCircle2, FileText } from "lucide-react";
import { captureUtmParams, trackConversionEvent } from "@/lib/tracking";
import { assetPath } from "@/lib/paths";
import type { Course } from "@/types/site";

interface BrochureDownloadModalProps {
  course: Course;
}

export function BrochureDownloadButton({ course }: BrochureDownloadModalProps) {
  const [open, setOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [downloaded, setDownloaded] = useState(false);

  async function handleDownload(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setError("Please enter your name, email, and phone to unlock the program guide.");
      return;
    }

    setLoading(true);
    try {
      const staticMode = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
      const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

      if (!staticMode || formEndpoint) {
        const utms = captureUtmParams();
        const res = await fetch(formEndpoint || "/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "brochure",
            fullName,
            email,
            phone,
            interestedProgram: course.title,
            preferredDestination: course.location,
            message: `Brochure download request for ${course.title}`,
            ...utms,
          }),
        });
        const data = (await res.json()) as { ok?: boolean; error?: string };
        if (!res.ok || !data.ok) {
          setError(data.error || "Unable to confirm request. Please check your details.");
          return;
        }
      }

      trackConversionEvent("brochure_downloaded", { program: course.title });
      setDownloaded(true);

      const resolvedPdfUrl = assetPath(course.brochureUrl);
      const fileName = course.brochureUrl.split("/").pop() || `${course.slug}.pdf`;
      const a = document.createElement("a");
      a.href = resolvedPdfUrl;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch {
      setError("Network error while preparing your brochure.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-navy/25 bg-white px-4 py-3 text-sm font-semibold text-navy transition hover:bg-soft-blue"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        Download Program Brochure
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Download ${course.shortTitle} brochure`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/60 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-md rounded-3xl border border-silver bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close brochure modal"
              className="absolute right-4 top-4 rounded-xl p-2 text-slate-muted hover:bg-ice hover:text-navy"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-soft-blue text-navy">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-navy">Program Overview Guide</h3>
                <p className="text-xs text-slate-muted">{course.title}</p>
              </div>
            </div>

            {downloaded ? (
              <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                  Program brochure PDF downloaded!
                </div>
                <p className="mt-2 text-xs leading-relaxed">
                  Your PDF course overview has started downloading. If it didn&apos;t save
                  automatically, use the button below or contact an advisor for upcoming
                  batch timings.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href={assetPath(course.brochureUrl)}
                    download={course.brochureUrl.split("/").pop() || `${course.slug}.pdf`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-navy/25 bg-white px-4 py-2.5 text-xs font-semibold text-navy hover:bg-soft-blue"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download PDF Again
                  </a>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="w-full rounded-xl bg-navy px-4 py-2.5 text-xs font-semibold text-white"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleDownload} className="mt-5 space-y-3.5">
                {error && (
                  <p className="rounded-xl bg-red/5 p-3 text-xs font-medium text-red">
                    {error}
                  </p>
                )}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-midnight">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-silver px-3.5 py-2.5 text-sm focus:border-navy focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-midnight">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-silver px-3.5 py-2.5 text-sm focus:border-navy focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-midnight">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (416) 555-0199"
                    className="w-full rounded-xl border border-silver px-3.5 py-2.5 text-sm focus:border-navy focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red px-5 py-3 text-sm font-semibold text-white hover:bg-red-hover disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Preparing PDF...
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      Download Brochure (PDF)
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
