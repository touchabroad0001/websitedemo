"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";

export function HeroSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [schedule, setSchedule] = useState("All");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category !== "All") params.set("category", category);
    if (schedule !== "All") params.set("schedule", schedule);
    const qs = params.toString();
    router.push(qs ? `/courses?${qs}` : "/courses");
  }

  return (
    <form
      onSubmit={handleSearch}
      aria-label="Course discovery search"
      className="mt-8 rounded-2xl glass-surface p-2.5 sm:rounded-3xl sm:p-3"
    >
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="PSW, ECEA, Gas G2/G3..."
            aria-label="Search course or keyword"
            className="w-full rounded-xl border border-silver/80 bg-white/95 py-2.5 pl-10 pr-3 text-sm text-midnight placeholder:text-slate-muted/75 focus:border-navy focus:outline-none"
          />
        </div>

        <div className="sm:w-44">
          <select
            aria-label="Filter by field of study"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-silver/80 bg-white/95 px-3 py-2.5 text-sm text-midnight focus:border-navy focus:outline-none"
          >
            <option value="All">All Categories</option>
            <option value="Healthcare & Community">Healthcare &amp; Community</option>
            <option value="Early Childhood Education">Early Childhood Education</option>
            <option value="Skilled Trades & HVAC">Skilled Trades &amp; HVAC</option>
          </select>
        </div>

        <div className="sm:w-36">
          <select
            aria-label="Filter by class schedule"
            value={schedule}
            onChange={(e) => setSchedule(e.target.value)}
            className="w-full rounded-xl border border-silver/80 bg-white/95 px-3 py-2.5 text-sm text-midnight focus:border-navy focus:outline-none"
          >
            <option value="All">Any Schedule</option>
            <option value="Weekend">Weekends</option>
            <option value="Weekday Evening">Weekdays</option>
          </select>
        </div>

        <div className="sm:shrink-0">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-light sm:w-auto"
          >
            Check Fit
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </form>
  );
}
