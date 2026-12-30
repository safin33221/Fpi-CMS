"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { EDITORIAL_EASE } from "@/components/module/public/shared/EditorialMotion";
import { CGPA_WEIGHTAGE } from "./btebAcademicData";

export function CgpaWeightageChart() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedSem, setSelectedSem] = useState<number>(5);

  const activeItem =
    CGPA_WEIGHTAGE.find((item) => item.semester === selectedSem) ??
    CGPA_WEIGHTAGE[4];

  const maxContribution = ((4 * activeItem.weight) / 100).toFixed(2);

  return (
    <div className="border border-[#E5E7EB] bg-white">
      {/* Top Interactive Readout Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E7EB] bg-[#F8FAFC] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-[#111827]">
              {activeItem.fullLabel}
            </span>
            <span className="text-xs font-medium text-[#6B7280]">
              ({activeItem.yearLabel})
            </span>
            {activeItem.isPeak ? (
              <span className="rounded-sm bg-[#0B5D3B] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
                Peak Weight
              </span>
            ) : (
              <span className="rounded-sm bg-[#E5E7EB] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#374151]">
                Standard Weight
              </span>
            )}
          </div>
          <p className="mt-1 text-[13.5px] text-[#4B5563]">
            {activeItem.focus} — a{" "}
            <span className="font-semibold tabular-nums text-[#111827]">
              4.00
            </span>{" "}
            GPA contributes{" "}
            <span className="font-semibold tabular-nums text-[#0B5D3B]">
              +{maxContribution}
            </span>{" "}
            to your final CGPA.
          </p>
        </div>

        <div className="flex shrink-0 items-baseline gap-1.5 border-t border-[#E5E7EB] pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
          <span className="text-2xl font-bold tabular-nums tracking-[-0.02em] text-[#111827] sm:text-3xl">
            {activeItem.weight}%
          </span>
          <span className="text-xs font-medium uppercase tracking-wider text-[#6B7280]">
            Weight
          </span>
        </div>
      </div>

      {/* Bar Chart Canvas */}
      <div className="px-4 pt-8 pb-6 sm:px-6 sm:pt-10">
        {/* Legend */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#4B5563]">
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-2 font-medium text-[#111827]">
              <span
                className="h-3 w-3 shrink-0 bg-[#0B5D3B]"
                aria-hidden="true"
              />
              Semesters 5, 6 &amp; 7 — 60% Combined (High Impact)
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                className="h-3 w-3 shrink-0 bg-[#CBD5E1]"
                aria-hidden="true"
              />
              Semesters 1–4 &amp; 8 — 40% Combined
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#6B7280]">
            Select any semester bar to inspect
          </span>
        </div>

        {/* Vertical Bar Chart with Y-Axis Hairlines */}
        <div className="relative">
          {/* Horizontal reference lines (20%, 10%, 5%, 0%) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 bottom-11 flex flex-col justify-between"
          >
            {[20, 15, 10, 5, 0].map((tick) => (
              <div key={tick} className="flex items-center gap-2">
                <span className="w-7 text-right text-[10px] font-medium tabular-nums text-[#9CA3AF]">
                  {tick}%
                </span>
                <span className="h-px flex-1 bg-[#F1F5F9]" />
              </div>
            ))}
          </div>

          {/* 8 Interactive Columns */}
          <div
            role="list"
            aria-label="Official BTEB 8-Semester CGPA Weightage Chart"
            className="relative z-10 grid grid-cols-8 gap-2 pl-9 sm:gap-4"
          >
            {CGPA_WEIGHTAGE.map((item, idx) => {
              const heightPercent = (item.weight / 20) * 100;
              const isSelected = item.semester === selectedSem;

              return (
                <div
                  key={item.semester}
                  role="listitem"
                  className="flex flex-col items-center"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedSem(item.semester)}
                    onMouseEnter={() => setSelectedSem(item.semester)}
                    onFocus={() => setSelectedSem(item.semester)}
                    aria-pressed={isSelected}
                    aria-label={`${item.fullLabel}: ${item.weight}% weight${
                      item.isPeak ? " (Peak weight semester)" : ""
                    }`}
                    className="group flex w-full flex-col items-center focus:outline-none"
                  >
                    {/* Plot Area (Fixed Height 200px) */}
                    <div className="flex h-[180px] w-full flex-col items-center justify-end sm:h-[210px]">
                      {/* Value Label above bar */}
                      <span
                        className={`mb-1.5 text-xs font-bold tabular-nums transition-colors duration-200 editorial-ease sm:text-sm ${
                          item.isPeak
                            ? "text-[#0B5D3B]"
                            : isSelected
                              ? "text-[#111827]"
                              : "text-[#4B5563]"
                        }`}
                      >
                        {item.weight}%
                      </span>

                      {/* Solid Flat Bar — Zero Gradients */}
                      <div className="flex w-full max-w-[56px] flex-1 items-end">
                        <motion.div
                          initial={
                            prefersReducedMotion
                              ? { height: `${heightPercent}%` }
                              : { height: 0 }
                          }
                          whileInView={{ height: `${heightPercent}%` }}
                          viewport={{ once: true, amount: "some" }}
                          transition={{
                            duration: 0.45,
                            delay: idx * 0.04,
                            ease: EDITORIAL_EASE,
                          }}
                          className={`w-full border transition-colors duration-200 editorial-ease ${
                            item.isPeak
                              ? isSelected
                                ? "border-[#0B5D3B] bg-[#0B5D3B]"
                                : "border-[#0B5D3B] bg-[#0B5D3B]/90 group-hover:bg-[#0B5D3B]"
                              : isSelected
                                ? "border-[#111827] bg-[#111827]"
                                : "border-[#CBD5E1] bg-[#E2E8F0] group-hover:border-[#94A3B8] group-hover:bg-[#CBD5E1]"
                          }`}
                        />
                      </div>
                    </div>

                    {/* X-Axis Semester Label */}
                    <div
                      className={`mt-2.5 flex w-full flex-col items-center border-t-2 pt-2 transition-colors duration-200 editorial-ease ${
                        isSelected
                          ? item.isPeak
                            ? "border-[#0B5D3B]"
                            : "border-[#111827]"
                          : "border-transparent"
                      }`}
                    >
                      <span
                        className={`text-[11px] font-bold tabular-nums sm:text-xs ${
                          isSelected ? "text-[#111827]" : "text-[#4B5563]"
                        }`}
                      >
                        <span className="hidden sm:inline">
                          {item.shortLabel}
                        </span>
                        <span className="sm:hidden">S{item.semester}</span>
                      </span>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Weightage Summary Strip */}
      <div className="grid grid-cols-2 divide-x divide-y divide-[#E5E7EB] border-t border-[#E5E7EB] bg-[#F8FAFC] sm:grid-cols-4 sm:divide-y-0">
        <div className="px-4 py-3.5 sm:px-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
            Semesters 1 – 4
          </p>
          <p className="mt-1 text-base font-bold tabular-nums text-[#111827]">
            30%{" "}
            <span className="text-xs font-normal text-[#6B7280]">
              (5+5+10+10)
            </span>
          </p>
        </div>

        <div className="bg-[#ECFDF5] px-4 py-3.5 sm:px-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#0B5D3B]">
            Semesters 5 – 7 (Core)
          </p>
          <p className="mt-1 text-base font-bold tabular-nums text-[#0B5D3B]">
            60%{" "}
            <span className="text-xs font-medium text-[#0B5D3B]/80">
              (20+20+20)
            </span>
          </p>
        </div>

        <div className="px-4 py-3.5 sm:px-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
            Semester 8 (Attachment)
          </p>
          <p className="mt-1 text-base font-bold tabular-nums text-[#111827]">
            10%{" "}
            <span className="text-xs font-normal text-[#6B7280]">
              (Industry)
            </span>
          </p>
        </div>

        <div className="px-4 py-3.5 sm:px-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
            Total BTEB Weight
          </p>
          <p className="mt-1 text-base font-bold tabular-nums text-[#111827]">
            100%{" "}
            <span className="text-xs font-normal text-[#6B7280]">
              (8 Semesters)
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
