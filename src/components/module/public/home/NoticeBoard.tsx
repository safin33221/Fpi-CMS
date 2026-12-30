"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, FileText } from "lucide-react";
import { OFFICIAL_NOTICES, type PublicNotice } from "@/data/instituteInfo";

type CategoryFilter = "All" | PublicNotice["category"];

const FILTERS: CategoryFilter[] = ["All", "Academic", "Exam", "Admission", "General"];

const CATEGORY_STYLES: Record<PublicNotice["category"], string> = {
  Academic: "border-blue-200 bg-blue-50 text-blue-800",
  Exam: "border-amber-200 bg-amber-50 text-amber-800",
  Admission: "border-emerald-200 bg-emerald-50 text-emerald-800",
  General: "border-slate-200 bg-slate-100 text-slate-700",
};

export function NoticeBoard() {
  const [filter, setFilter] = useState<CategoryFilter>("All");

  const visible =
    filter === "All"
      ? OFFICIAL_NOTICES
      : OFFICIAL_NOTICES.filter((notice) => notice.category === filter);

  return (
    <section
      id="notices"
      aria-labelledby="notices-heading"
      className="w-full border-b border-slate-200/80 bg-[#F4F7FB] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header & Filter Controls */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
              <span className="h-1.5 w-6 rounded-full bg-emerald-600" aria-hidden="true" />
              Official Notice Board
            </div>
            <h2
              id="notices-heading"
              className="mt-2.5 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl"
            >
              Latest Notices &amp; Circulars
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter notices by category"
          >
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  filter === item
                    ? "border-[#153B6B] bg-[#153B6B] text-white shadow-xs"
                    : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-[#153B6B]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Notices List */}
        <ul className="mt-8 divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {visible.map((notice) => (
            <li
              key={notice.id}
              className="group flex flex-col gap-4 p-4 transition-colors hover:bg-blue-50/35 sm:flex-row sm:items-center sm:gap-5 sm:p-5"
            >
              {/* Crisp Navy-Tinted Date Badge */}
              <div className="flex h-15 w-16 shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-gradient-to-b from-blue-50/90 to-white text-center leading-none">
                <span className="text-lg font-extrabold tabular-nums text-[#153B6B]">
                  {notice.day}
                </span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-wider tabular-nums text-emerald-700">
                  {notice.month} {notice.year}
                </span>
              </div>

              {/* Notice Details */}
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

                <h3 className="mt-1.5 text-sm font-bold leading-snug text-[#0B1F3A] sm:text-[15px]">
                  <Link
                    href={`/notices?category=${encodeURIComponent(notice.category)}`}
                    className="transition-colors hover:text-[#1D4ED8] hover:underline"
                  >
                    {notice.title}
                  </Link>
                </h3>

                {notice.titleBn && (
                  <p className="mt-1 text-xs text-slate-600">{notice.titleBn}</p>
                )}
              </div>

              {/* Action Link */}
              <a
                href={notice.officialPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50/50 px-3.5 py-2 text-xs font-semibold text-[#153B6B] transition-colors hover:border-[#153B6B] hover:bg-[#153B6B] hover:text-white"
                aria-label={`View official circular on feni.polytech.gov.bd: ${notice.title}`}
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Official Portal
                <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        {/* Bottom CTA */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/notices"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#153B6B] transition-colors hover:text-[#1D4ED8]"
          >
            View all notices
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <a
            href="https://feni.polytech.gov.bd"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-[#153B6B]"
          >
            Official BTEB &amp; Institute Archive (feni.polytech.gov.bd)
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
