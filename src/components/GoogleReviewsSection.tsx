import { Star, ExternalLink } from "lucide-react";
import type { GoogleProfileSummary, GoogleReview } from "@/types/site";

interface GoogleReviewsSectionProps {
  profile: GoogleProfileSummary;
  reviews: GoogleReview[];
}

function ReviewCard({ rev }: { rev: GoogleReview }) {
  const initial = rev.reviewerName.trim().charAt(0).toUpperCase();
  return (
    <article className="flex w-[320px] shrink-0 flex-col justify-between rounded-3xl border border-silver bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:w-[370px]">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div
            className="flex items-center gap-0.5 text-amber-400"
            aria-label={`${rev.rating} out of 5 stars`}
          >
            {[...Array(rev.rating)].map((_, idx) => (
              <Star
                key={idx}
                className="h-4 w-4 fill-amber-400"
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="rounded-full bg-ice px-2.5 py-0.5 text-[11px] font-semibold text-slate-muted">
            {rev.relativeTime}
          </span>
        </div>

        <p className="mt-4 line-clamp-5 text-sm leading-relaxed text-midnight/85">
          &ldquo;{rev.quote}&rdquo;
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3 border-t border-silver/70 pt-4">
        <div
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white"
        >
          {initial}
        </div>
        <div>
          <p className="text-sm font-bold capitalize text-navy">
            {rev.reviewerName}
          </p>
          <p className="text-[11px] text-slate-muted">{rev.reviewerMeta}</p>
        </div>
      </div>
    </article>
  );
}

export function GoogleReviewsSection({
  profile,
  reviews,
}: GoogleReviewsSectionProps) {
  return (
    <div>
      {/* Header & Google Rating Summary Card */}
      <div className="mb-8 flex flex-col justify-between gap-6 rounded-3xl glass-surface p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-soft-blue px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">
            <span aria-hidden="true" className="font-extrabold text-red">
              G
            </span>
            Verified Google Business Reviews
          </div>
          <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
            What Students Say on Google
          </h2>
        </div>

        <div className="flex flex-col items-start gap-3 sm:items-end">
          <div className="flex items-center gap-3 rounded-2xl border border-silver bg-white px-4 py-3 shadow-xs">
            <span className="font-display text-3xl font-extrabold text-navy">
              {profile.rating.toFixed(1)}
            </span>
            <div>
              <div
                className="flex items-center gap-0.5 text-amber-400"
                aria-label={`${profile.rating} out of 5 stars`}
              >
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-0.5 text-xs font-semibold text-midnight">
                Based on {profile.totalReviews} Google reviews
              </p>
            </div>
          </div>

          <a
            href={profile.shareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-navy px-4 py-2 text-xs font-semibold text-white transition hover:bg-navy-light"
          >
            Read All {profile.totalReviews} Reviews on Google
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Auto-Sliding Marquee Slider (Pauses on Hover) */}
      <div
        aria-label="Google reviews slider"
        className="marquee-wrapper relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
      >
        <div className="marquee-track">
          <div className="flex shrink-0 gap-5 pr-5">
            {reviews.map((rev) => (
              <ReviewCard key={rev.id} rev={rev} />
            ))}
          </div>
          <div aria-hidden="true" className="flex shrink-0 gap-5 pr-5">
            {reviews.map((rev) => (
              <ReviewCard key={`${rev.id}-dup`} rev={rev} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
