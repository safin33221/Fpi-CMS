"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ExternalLink, FileText } from "lucide-react";

import {
  EDITORIAL_EASE,
  Reveal,
  SectionEyebrow,
} from "@/components/module/public/shared/EditorialMotion";
import { OFFICIAL_NOTICES, type PublicNotice } from "@/data/instituteInfo";

type CategoryFilter = "All" | PublicNotice["category"];

const FILTERS: CategoryFilter[] = ["All", "Academic", "Exam", "Admission", "General"];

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
      className="w-full border-b border-[#E5E7EB] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[310px_1fr] lg:items-start lg:gap-16">
          {/* Sticky Left Column: Heading, Animated Underline Filter Tabs & Links */}
          <Reveal y={12} className="lg:sticky lg:top-28">
            <SectionEyebrow index="02" label="Notices" />

            <h2
              id="notices-heading"
              className="mt-3.5 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl"
            >
              Latest Notices &amp; Official Circulars
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
              Academic schedules, BTEB examination directives, and admission announcements
              verified from the official institute portal.
            </p>

            {/* Filter Tabs with Animated Active #0B5D3B Bottom Underline */}
            <div
              className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-b border-[#E5E7EB]"
              role="tablist"
              aria-label="Filter notices by category"
            >
              {FILTERS.map((item) => {
                const isActive = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(item)}
                    className={`relative pb-3 text-sm font-medium transition-colors duration-200 editorial-ease ${
                      isActive
                        ? "text-[#0B5D3B]"
                        : "text-[#6B7280] hover:text-[#111827]"
                    }`}
                  >
                    {item}
                    {isActive && (
                      <motion.span
                        layoutId="home-notice-tab-underline"
                        transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                        className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#0B5D3B]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex flex-col items-start gap-3">
              <Link
                href="/notices"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0B5D3B] transition-colors duration-200 editorial-ease hover:text-[#111827]"
              >
                <span>View All Notices</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </Link>

              <a
                href="https://feni.polytech.gov.bd"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#6B7280] transition-colors duration-200 editorial-ease hover:text-[#111827]"
              >
                <span>Official Archive (feni.polytech.gov.bd)</span>
                <ExternalLink
                  className="h-3 w-3 transition-transform duration-200 editorial-ease group-hover:translate-x-[2px]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          {/* Right Column: Open Architectural Ledger List (Hairline Dividers Only) */}
          <Reveal delay={0.06} y={12}>
            <ul className="border-t border-[#E5E7EB]">
              {visible.map((notice, idx) => {
                const isAdmission = notice.category === "Admission";
                const isNewest = idx === 0 && filter === "All";

                return (
                  <li
                    key={notice.id}
                    className="group border-b border-[#E5E7EB] transition-colors duration-200 editorial-ease hover:bg-[#F8FAFC]"
                  >
                    <div className="flex flex-col gap-4 px-2 py-5 sm:flex-row sm:items-start sm:gap-6 sm:px-4">
                      {/* Open Tabular Date Column */}
                      <div className="flex shrink-0 items-baseline gap-2 sm:w-20 sm:flex-col sm:gap-0.5">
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

                        <h3 className="mt-2 text-[15px] font-semibold leading-snug text-[#111827] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B] sm:text-base">
                          <Link
                            href={`/notices?category=${encodeURIComponent(notice.category)}`}
                            className="focus-visible:outline-none focus-visible:underline"
                          >
                            {notice.title}
                          </Link>
                        </h3>

                        {notice.titleBn && (
                          <p className="mt-1 text-[13.5px] leading-relaxed text-[#4B5563]">
                            {notice.titleBn}
                          </p>
                        )}
                      </div>

                      {/* Right PDF / Portal Action with Subtle Nudge */}
                      <a
                        href={notice.officialPortalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open official circular on feni.polytech.gov.bd: ${notice.title}`}
                        className="inline-flex shrink-0 items-center gap-1.5 self-start pt-0.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#4B5563] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B] sm:self-center"
                      >
                        <FileText className="h-4 w-4" aria-hidden="true" />
                        <span>Circular</span>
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}
