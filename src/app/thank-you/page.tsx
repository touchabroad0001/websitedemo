import type { Metadata } from "next";
import { Suspense } from "react";
import { ThankYouContent } from "@/components/ThankYouContent";

export const metadata: Metadata = {
  title: "Request Confirmed",
  description: "Confirmation of your consultation or program enquiry with Touch Abroad.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <Suspense
          fallback={
            <div className="rounded-[2rem] glass-surface p-12 text-center text-sm text-slate-muted">
              Loading confirmation...
            </div>
          }
        >
          <ThankYouContent />
        </Suspense>
      </div>
    </div>
  );
}
