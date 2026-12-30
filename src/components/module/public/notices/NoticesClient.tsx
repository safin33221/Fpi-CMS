"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText, Search, X } from "lucide-react";

import { EDITORIAL_EASE } from "@/components/module/public/shared/EditorialMotion";
import { OFFICIAL_NOTICES, type PublicNotice } from "@/data/instituteInfo";

type CategoryFilter = "All" | PublicNotice["category"];

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Academic",
  "Exam",
  "Admission",
  "General",
];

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
    <div className="space-y-8">
      {/* Open Architectural Filter & Search Bar */}
      <div className="flex flex-col gap-5 border-b border-[#E5E7EB] pb-4 lg:flex-row lg:items-end lg:justify-between">
        <div
          className="flex flex-wrap gap-x-6 gap-y-2"
          role="tablist"
          aria-label="Filter notices by category"
        >
          {CATEGORIES.map((item) => {
            const isActive = category === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setCategory(item)}
                className={`relative pb-3 text-sm font-medium transition-colors duration-200 editorial-ease ${
                  isActive
                    ? "text-[#0B5D3B]"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                {item}
                {isActive && (
                  <motion.span
                    layoutId="notices-page-tab-underline"
                    transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                    className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#0B5D3B]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-80">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notices or reference..."
            aria-label="Search notices"
            className="w-full rounded-md border border-[#E5E7EB] bg-[#F8FAFC] py-2 pl-9 pr-8 text-sm text-[#111827] placeholder:text-[#6B7280] transition-colors duration-200 editorial-ease focus:border-[#0B5D3B] focus:bg-white focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#111827]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#6B7280]">
        Showing{" "}
        <span className="font-bold tabular-nums text-[#0B5D3B]">
          {filteredNotices.length}
        </span>{" "}
        of{" "}
        <span className="tabular-nums text-[#111827]">{OFFICIAL_NOTICES.length}</span>{" "}
        official circulars
      </p>

      {/* Open Architectural Ledger List */}
      {filteredNotices.length === 0 ? (
        <div className="border-y border-[#E5E7EB] py-12 text-center">
          <p className="text-sm font-semibold text-[#111827]">
            No matching notices found
          </p>
          <p className="mt-1 text-sm text-[#6B7280]">
            Try clearing your search keyword or switching the category filter.
          </p>
        </div>
      ) : (
        <ul className="border-t border-[#E5E7EB]">
          {filteredNotices.map((notice, idx) => {
            const isAdmission = notice.category === "Admission";
            const isNewest = idx === 0 && category === "All" && !query;

            return (
              <li
                key={notice.id}
                className="group border-b border-[#E5E7EB] transition-colors duration-200 editorial-ease hover:bg-[#F8FAFC]"
              >
                <div className="flex flex-col gap-4 px-2 py-6 sm:flex-row sm:items-start sm:gap-7 sm:px-4">
                  {/* Open Tabular Date Column */}
                  <div className="flex shrink-0 items-baseline gap-2 sm:w-24 sm:flex-col sm:gap-1">
                    <span className="text-2xl font-bold leading-none tracking-tight tabular-nums text-[#111827] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B]">
                      {notice.day}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] tabular-nums text-[#6B7280]">
                      {notice.month} {notice.year}
                    </span>
                  </div>

                  {/* Notice Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {isNewest && (
                        <span className="inline-flex rounded-sm bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#0B5D3B]">
                          NEW
                        </span>
                      )}
                      <span
                        className={`inline-flex rounded-sm px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] ${
                          isAdmission
                            ? "bg-[#ECFDF5] text-[#0B5D3B]"
                            : "bg-[#F3F4F6] text-[#374151]"
                        }`}
                      >
                        {notice.category}
                      </span>
                      <span className="text-xs font-medium tabular-nums text-[#6B7280]">
                        Ref: {notice.referenceNo}
                      </span>
                    </div>

                    <h2 className="mt-2.5 text-base font-bold leading-snug text-[#111827] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B] sm:text-lg">
                      {notice.title}
                    </h2>

                    {notice.titleBn && (
                      <p className="mt-1 text-sm font-medium text-[#374151]">
                        {notice.titleBn}
                      </p>
                    )}

                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      {notice.summary}
                    </p>
                  </div>

                  {/* Right Action with Subtle Nudge */}
                  <a
                    href={notice.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 self-start pt-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#4B5563] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B] sm:self-center"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Official Portal</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
