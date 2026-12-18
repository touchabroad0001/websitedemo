import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone, Clock, MessageCircle, ExternalLink } from "lucide-react";
import { SITE_DATA } from "@/data/siteData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ContactConsultationForm } from "@/components/ContactConsultationForm";

export const metadata: Metadata = {
  title: "Contact & Book Free Consultation",
  description:
    "Book a free educational consultation with Touch Abroad Educational Services or submit a program enquiry.",
};

export default function ContactPage() {
  const db = SITE_DATA;
  const activeCourses = db.courses;
  const cleanPhone = db.siteConfig.phone.replace(/[^\d+]/g, "") || "10000000000";
  const cleanWa = db.siteConfig.whatsappNumber.replace(/[^\d]/g, "") || "10000000000";

  return (
    <div className="pb-24 pt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />

        <div className="mb-10 rounded-[2rem] glass-surface p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-soft-blue px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">
            Book Free Consultation
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-navy sm:text-5xl">
            Let&apos;s Map Your Next Step
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-midnight/80 sm:text-base">
            Book a free, no-obligation consultation to review program schedules, permit
            eligibility, required documents, and upcoming Ontario batches.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div
            id="consultation"
            className="rounded-3xl border border-silver bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"
          >
            <Suspense
              fallback={
                <div className="p-6 text-sm text-slate-muted">Loading form...</div>
              }
            >
              <ContactConsultationForm courses={activeCourses} />
            </Suspense>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl glass-surface p-6 sm:p-7">
              <h2 className="text-xl font-extrabold text-navy">Direct Contact</h2>
              <p className="mt-1 text-xs text-slate-muted">
                Reach our Mississauga admissions advisory office during weekday hours.
              </p>

              <ul className="mt-5 space-y-4 text-sm text-midnight">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-red" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase text-navy">Office Address</p>
                    <a
                      href={db.googleProfile.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block font-medium text-midnight hover:text-navy hover:underline"
                    >
                      {db.siteConfig.officeAddress}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-red" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase text-navy">Phone</p>
                    <a
                      href={`tel:${cleanPhone}`}
                      className="mt-0.5 block font-semibold text-navy hover:underline"
                    >
                      {db.siteConfig.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-red" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase text-navy">Email</p>
                    <a
                      href={`mailto:${db.siteConfig.email}`}
                      className="mt-0.5 block break-all font-semibold text-navy hover:underline"
                    >
                      {db.siteConfig.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-red" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase text-navy">Hours</p>
                    <p className="mt-0.5 font-medium text-midnight">
                      {db.siteConfig.officeHours}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${cleanWa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 text-xs font-semibold text-white hover:bg-navy-light"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <a
                  href={`tel:${cleanPhone}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-silver bg-white px-4 py-3 text-xs font-semibold text-navy hover:bg-ice"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Click to Call
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-silver bg-white p-6">
              <h3 className="text-base font-bold text-navy">What to Have Ready</h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-muted">
                <li>• Passport &amp; current Canadian permit / status details</li>
                <li>• 10th &amp; 12th grade documentation &amp; Canadian transcripts</li>
                <li>• Valid G3 license (if enquiring about Gas Technician G2)</li>
                <li>• Preferred schedule (Weekend vs. Weekday evening)</li>
              </ul>
            </div>
          </aside>
        </div>

        {/* Google Map Section */}
        <section className="mt-10 rounded-3xl glass-surface p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-extrabold text-navy">
                Find Us on Google Maps
              </h2>
              <p className="mt-1 text-sm text-slate-muted">
                {db.siteConfig.officeAddress} • {db.siteConfig.officeHours}
              </p>
            </div>
            <a
              href="https://share.google/HOKKuo1V6jdVLXdUw"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-xs font-semibold text-white transition hover:bg-navy-light"
            >
              Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-5 overflow-hidden rounded-2xl border border-silver bg-ice shadow-sm">
            <iframe
              title="Touch Abroad Educational Services — Google Maps"
              src="https://maps.google.com/maps?cid=16082550668429451962&hl=en&z=16&output=embed"
              className="h-[340px] w-full border-0 sm:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>
      </div>
    </div>
  );
}
