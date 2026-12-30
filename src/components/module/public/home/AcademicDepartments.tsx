import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Compass,
  Flame,
  Laptop,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

import {
  Reveal,
  SectionEyebrow,
} from "@/components/module/public/shared/EditorialMotion";
import {
  DIPLOMA_TECHNOLOGIES,
  INSTITUTE_INFO,
  NON_TECH_DEPARTMENT,
} from "@/data/instituteInfo";

const DEPARTMENT_ICONS: Record<string, LucideIcon> = {
  civil: Building2,
  electrical: Zap,
  "computer-science-and-technology": Laptop,
  mechanical: Wrench,
  power: Flame,
  architecture: Compass,
};

export function AcademicDepartments() {
  return (
    <section
      aria-labelledby="departments-heading"
      className="w-full border-b border-[#E5E7EB] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal
          y={12}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <SectionEyebrow index="03" label="Diploma Technologies" />
            <h2
              id="departments-heading"
              className="mt-3.5 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-4xl"
            >
              Offered Diploma Technologies
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#374151]">
              {INSTITUTE_INFO.programTitle} across{" "}
              <span className="font-semibold tabular-nums text-[#111827]">
                {INSTITUTE_INFO.intake.diplomaTechnologiesCount}
              </span>{" "}
              technologies with{" "}
              <span className="font-semibold tabular-nums text-[#0B5D3B]">
                {INSTITUTE_INFO.intake.totalAnnualSeats.toLocaleString("en-US")} annual seats
              </span>{" "}
              ({INSTITUTE_INFO.intake.morningShiftSeats} Morning +{" "}
              {INSTITUTE_INFO.intake.dayShiftSeats} Day).
            </p>
          </div>

          <Link
            href="/departments"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0B5D3B] transition-colors duration-200 editorial-ease hover:text-[#111827]"
          >
            <span>All departments</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        {/* Flush Shared-Border 3×2 Architectural Hairline Grid */}
        <Reveal delay={0.06} y={12} className="mt-10">
          <div className="grid grid-cols-1 gap-px border border-[#E5E7EB] bg-[#E5E7EB] sm:grid-cols-2 lg:grid-cols-3">
            {DIPLOMA_TECHNOLOGIES.map((dept, idx) => {
              const Icon = DEPARTMENT_ICONS[dept.slug] ?? Building2;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <Link
                  key={dept.slug}
                  href={`/departments/${dept.slug}`}
                  className="group relative flex flex-col justify-between bg-white p-6 transition-colors duration-200 editorial-ease hover:bg-[#F8FAFC] sm:p-7"
                >
                  {/* Top-Edge Hairline Accent Shift on Hover */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 top-0 h-[2px] bg-transparent transition-colors duration-200 editorial-ease group-hover:bg-[#0B5D3B]"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold tracking-wider tabular-nums text-[#9CA3AF] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B]">
                          {num}
                        </span>
                        <span className="h-3.5 w-px bg-[#E5E7EB]" aria-hidden="true" />
                        <Icon
                          className="h-4 w-4 text-[#4B5563] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B]"
                          aria-hidden="true"
                        />
                      </div>

                      <span className="text-xs font-medium tabular-nums text-[#6B7280]">
                        Code {dept.code}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold tracking-[-0.015em] text-[#111827] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B]">
                      {dept.name}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#4B5563]">
                      {dept.summary}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#E5E7EB] pt-4">
                    <span className="inline-flex items-center rounded-sm bg-[#ECFDF5] px-2.5 py-1 text-xs font-semibold tabular-nums text-[#0B5D3B]">
                      {dept.totalSeats} Seats • {dept.morningSeats}M / {dept.daySeats}D
                    </span>

                    <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#111827] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B]">
                      <span>Explore</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Non-Tech Department: Full-Width Horizontal Editorial Band */}
          <div className="flex flex-col justify-between gap-5 border-x border-b border-[#E5E7EB] bg-[#F8FAFC] px-6 py-6 sm:flex-row sm:items-center sm:px-7">
            <div className="flex items-start gap-4">
              <div className="mt-0.5 flex items-center gap-3">
                <span className="text-sm font-bold tracking-wider tabular-nums text-[#0B5D3B]">
                  NT
                </span>
                <span className="h-4 w-px bg-[#D1D5DB]" aria-hidden="true" />
                <BookOpen className="h-4 w-4 shrink-0 text-[#0B5D3B]" aria-hidden="true" />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-base font-bold text-[#111827]">
                    {NON_TECH_DEPARTMENT.name}
                  </h3>
                  <span className="text-xs font-medium text-[#6B7280]">
                    — Foundation Sciences &amp; Humanities
                  </span>
                </div>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                  {NON_TECH_DEPARTMENT.summary}
                </p>
              </div>
            </div>

            <Link
              href={`/departments/${NON_TECH_DEPARTMENT.slug}`}
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#111827] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 editorial-ease hover:bg-[#0B5D3B]"
            >
              <span>View Non-Tech</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
