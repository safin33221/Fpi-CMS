"use client";

import { useMemo, useState } from "react";
import { ExternalLink, FileText, Search, X } from "lucide-react";
import { OFFICIAL_NOTICES, type PublicNotice } from "@/data/instituteInfo";

type CategoryFilter = "All" | PublicNotice["category"];

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Academic",
  "Exam",
  "Admission",
  "General",
];

const CATEGORY_STYLES: Record<PublicNotice["category"], string> = {
  Academic: "border-blue-200 bg-blue-50 text-blue-800",
  Exam: "border-amber-200 bg-amber-50 text-amber-800",
  Admission: "border-emerald-200 bg-emerald-50 text-emerald-800",
  General: "border-slate-200 bg-slate-100 text-slate-700",
};

interface NoticesClientProps {
  initialCategory?: string;
}

export function NoticesClient({ initialCategory }: NoticesClientProps) {
  const validInitial: CategoryFilter = CATEGORIES.includes(
    initialCategory as CategoryFilter
  )
    ? (initialCategory as CategoryFilter)
    : "All";

  const [category, setCategory] = useState<CategoryFilter>(validInitial);
  const [query, setQuery] = useState("");

  const filteredNotices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OFFICIAL_NOTICES.filter((notice) => {
      const matchesCategory =
        category === "All" || notice.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        notice.title.toLowerCase().includes(q) ||
        (notice.titleBn?.toLowerCase().includes(q) ?? false) ||
        notice.summary.toLowerCase().includes(q) ||
        notice.referenceNo.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div className="space-y-6">
      {/* Search & Category Controls */}
      <div className="flex flex-col gap-4 rounded-2xl border border-blue-100 bg-[#F4F7FB] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter notices by category"
        >
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                category === item
                  ? "border-[#153B6B] bg-[#153B6B] text-white shadow-xs"
                  : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-[#153B6B]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notices or reference..."
            aria-label="Search notices"
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-8 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#153B6B] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs font-medium text-slate-500">
        Showing{" "}
        <span className="font-semibold tabular-nums text-[#0B1F3A]">
          {filteredNotices.length}
        </span>{" "}
        of{" "}
        <span className="tabular-nums">{OFFICIAL_NOTICES.length}</span> official
        circulars
      </p>

      {/* Notice List */}
      {filteredNotices.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm font-semibold text-[#0B1F3A]">
            No matching notices found
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Try clearing your search keyword or switching the category filter.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {filteredNotices.map((notice) => (
            <li
              key={notice.id}
              className="flex flex-col gap-4 p-5 transition-colors hover:bg-blue-50/35 sm:flex-row sm:items-start sm:gap-5"
            >
              <div className="flex h-15 w-16 shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-gradient-to-b from-blue-50/90 to-white text-center leading-none">
                <span className="text-lg font-extrabold tabular-nums text-[#153B6B]">
                  {notice.day}
                </span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-wider tabular-nums text-emerald-700">
                  {notice.month} {notice.year}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      CATEGORY_STYLES[notice.category]
                    }`}
                  >
                    {notice.category}
                  </span>
                  <span className="text-xs font-medium tabular-nums text-slate-500">
                    Ref: {notice.referenceNo}
                  </span>
                </div>

                <h2 className="mt-2 text-base font-bold leading-snug text-[#0B1F3A]">
                  {notice.title}
                </h2>

                {notice.titleBn && (
                  <p className="mt-1 text-xs font-medium text-slate-700">
                    {notice.titleBn}
                  </p>
                )}

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {notice.summary}
                </p>
              </div>

              <a
                href={notice.officialPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50/50 px-4 py-2 text-xs font-semibold text-[#153B6B] transition-colors hover:border-[#153B6B] hover:bg-[#153B6B] hover:text-white"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                View on Portal
                <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
