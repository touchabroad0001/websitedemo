"use client";

import Link from "next/link";
import { MessageCircle, Phone, CalendarCheck } from "lucide-react";
import { trackConversionEvent } from "@/lib/tracking";

interface FloatingActionsProps {
  phone: string;
  whatsappNumber: string;
}

export function FloatingActions({
  phone,
  whatsappNumber,
}: FloatingActionsProps) {
  const cleanPhone = phone.replace(/[^\d+]/g, "") || "10000000000";
  const cleanWa = whatsappNumber.replace(/[^\d]/g, "") || "10000000000";
  const waHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hello Touch Abroad, I would like guidance on your educational programs."
  )}`;

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackConversionEvent("contact_button_clicked", { channel: "whatsapp_floating" })
        }
        aria-label="Chat with Touch Abroad on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full border border-white/30 bg-navy px-5 py-3 text-sm font-semibold text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-navy-light lg:inline-flex"
      >
        <MessageCircle className="h-5 w-5 text-emerald-400" aria-hidden="true" />
        <span>WhatsApp Advisor</span>
      </a>

      {/* Mobile Sticky Bottom Action Bar */}
      <div
        aria-label="Quick contact actions"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-silver bg-white/95 px-2 py-2 backdrop-blur-lg lg:hidden"
      >
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackConversionEvent("contact_button_clicked", { channel: "whatsapp_mobile_bar" })
          }
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-semibold text-navy hover:bg-ice"
        >
          <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a
          href={`tel:${cleanPhone}`}
          onClick={() =>
            trackConversionEvent("contact_button_clicked", { channel: "phone_mobile_bar" })
          }
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-semibold text-navy hover:bg-ice"
        >
          <Phone className="h-4 w-4 text-navy" aria-hidden="true" />
          <span>Call Us</span>
        </a>
        <Link
          href="/contact#consultation"
          onClick={() =>
            trackConversionEvent("contact_button_clicked", { channel: "book_mobile_bar" })
          }
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-red py-1.5 text-[11px] font-semibold text-white shadow-sm"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          <span>Book Free Call</span>
        </Link>
      </div>
    </>
  );
}
