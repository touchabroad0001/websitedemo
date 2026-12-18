"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Clock,
  MapPin,
  Layers,
  ArrowRight,
  CheckCircle2,
  SlidersHorizontal,
} from "lucide-react";
import type { Course } from "@/types/site";
import { assetPath } from "@/lib/paths";

interface ProgramsExplorerProps {
  courses: Course[];
  initialQuery?: string;
  initialCategory?: string;
  initialSchedule?: string;
  showHeading?: boolean;
}

function ProgramsQuerySync({
  onSync,
}: {
  onSync: (q: string | null, category: string | null, schedule: string | null) => void;
}) {
  const searchParams = useSearchParams();
  useEffect(() => {
    onSync(
      searchParams.get("q"),
      searchParams.get("category"),
      searchParams.get("schedule")
    );
  }, [searchParams, onSync]);
  return null;
}

export function ProgramsExplorer({
  courses,
  initialQuery = "",
  initialCategory = "All",
  initialSchedule = "All",
  showHeading = true,
}: ProgramsExplorerProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [scheduleFilter, setScheduleFilter] = useState(initialSchedule);

  const handleSync = useMemo(
    () => (q: string | null, cat: string | null, sched: string | null) => {
      if (q !== null) setQuery(q);
      if (cat !== null) setCategory(cat);
      if (sched !== null) setScheduleFilter(sched);
    },
    []
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(courses.map((c) => c.category)));
    return ["All", ...unique];
  }, [courses]);

  const filtered = useMemo(() => {
    return courses.filter((course) => {
      if (category !== "All" && course.category !== category) return false;

      if (scheduleFilter === "Weekend") {
        const hasWeekend =
          course.deliveryMode.toLowerCase().includes("weekend") ||
          course.scheduleOptions.some(
            (s) =>
              s.label.toLowerCase().includes("weekend") ||
              s.timing.toLowerCase().includes("fri") ||
              s.timing.toLowerCase().includes("sat")
          );
        if (!hasWeekend) return false;
      }
      if (scheduleFilter === "Weekday Evening") {
        const hasWeekday = course.scheduleOptions.some(
          (s) =>
            s.label.toLowerCase().includes("weekday") ||
            s.timing.toLowerCase().includes("mon–fri") ||
            s.timing.toLowerCase().includes("mon-fri")
        );
        if (!hasWeekday) return false;
      }

      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        course.title.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.overview.toLowerCase().includes(q) ||
        course.location.toLowerCase().includes(q) ||
        course.credentialBadge.toLowerCase().includes(q)
      );
    });
  }, [courses, category, scheduleFilter, query]);

  return (
    <section aria-label="Explore courses and programs">
      <Suspense fallback={null}>
        <ProgramsQuerySync onSync={handleSync} />
      </Suspense>
      {showHeading && (
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-soft-blue px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">
              Independent Admissions Advisory
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
              Programs We Guide Students Into
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-muted sm:text-base">
              Touch Abroad does not sell one-size-fits-all courses. Our advisors help you
              compare durations, schedules, placement rules, and permit eligibility across
              these Ontario pathways.
            </p>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-red hover:underline"
          >
            Full Catalog &amp; Filters
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}

      {/* Search & Filter Controls */}
      <div className="mb-8 rounded-2xl glass-surface p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by program (PSW, ECEA, Gas G2/G3, Pharmacy, Hydronic) or location..."
              aria-label="Search programs"
              className="w-full rounded-xl border border-silver bg-white py-2.5 pl-10 pr-4 text-sm text-midnight placeholder:text-slate-muted/75 focus:border-navy focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-muted">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Schedule:
            </span>
            {["All", "Weekend", "Weekday Evening"].map((sched) => (
              <button
                key={sched}
                type="button"
                onClick={() => setScheduleFilter(sched)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  scheduleFilter === sched
                    ? "bg-navy text-white"
                    : "border border-silver bg-white text-midnight hover:bg-ice"
                }`}
              >
                {sched}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? "bg-red text-white shadow-sm"
                  : "bg-soft-blue/70 text-navy hover:bg-soft-blue"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Bento Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-silver bg-white p-10 text-center">
          <p className="text-base font-semibold text-navy">
            No programs matched &ldquo;{query}&rdquo;.
          </p>
          <p className="mt-1 text-sm text-slate-muted">
            Clear your filters or book a free consultation for tailored recommendations.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
              setScheduleFilter("All");
            }}
            className="mt-4 rounded-xl bg-navy px-5 py-2.5 text-xs font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course, idx) => (
            <article
              key={course.id}
              className={`group flex flex-col overflow-hidden rounded-3xl border border-silver/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                idx === 0 && filtered.length >= 4 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="relative h-48 w-full overflow-hidden bg-navy/5">
                <Image
                  src={assetPath(course.imageUrl)}
                  alt={course.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className={`object-cover ${course.imagePosition ?? "object-[50%_25%]"} transition duration-500 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/75 via-midnight/20 to-transparent" />
                <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-navy backdrop-blur-md">
                    {course.category}
                  </span>
                  <span className="rounded-full bg-red px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                    {course.credentialBadge}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <div className="flex items-center gap-1.5 text-xs text-white/90">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="truncate font-medium">{course.deliveryMode}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold leading-snug text-navy">
                  <Link href={`/courses/${course.slug}`} className="hover:underline">
                    {course.title}
                  </Link>
                </h3>

                <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-muted">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-navy" aria-hidden="true" />
                    <span className="truncate">{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-red" aria-hidden="true" />
                    <span className="truncate">{course.location}</span>
                  </div>
                </div>

                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-midnight/80">
                  {course.overview}
                </p>

                <div className="mt-4 rounded-2xl bg-ice p-3 text-xs">
                  <p className="font-semibold text-navy">Eligibility Snapshot</p>
                  <p className="mt-1 flex items-start gap-1.5 text-slate-muted">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span className="line-clamp-2">
                      {course.eligibility.slice(0, 4).join(", ")}
                      {course.eligibility.length > 4 ? " & more" : ""}
                    </span>
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2.5 pt-2">
                  <Link
                    href={`/courses/${course.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-navy/20 bg-white px-3.5 py-2.5 text-xs font-semibold text-navy transition hover:bg-soft-blue"
                  >
                    Advisory Guide
                  </Link>
                  <Link
                    href={`/contact?program=${encodeURIComponent(course.title)}#consultation`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-red px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-red-hover"
                  >
                    Get Guidance
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
