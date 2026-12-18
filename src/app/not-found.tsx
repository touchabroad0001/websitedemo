import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="py-24">
      <div className="mx-auto max-w-xl px-4 text-center">
        <div className="rounded-[2rem] glass-surface p-10">
          <p className="font-display text-5xl font-extrabold text-red">404</p>
          <h1 className="mt-3 text-2xl font-extrabold text-navy">Page Not Found</h1>
          <p className="mt-2 text-sm text-slate-muted">
            The page or program link you requested could not be found. Browse our
            verified Ontario programs or return to the homepage.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-xs font-semibold text-white"
            >
              Back to Home
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/courses"
              className="rounded-xl border border-silver bg-white px-5 py-2.5 text-xs font-semibold text-navy"
            >
              Explore Programs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
