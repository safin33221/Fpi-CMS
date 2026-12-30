import type { Metadata } from "next";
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
import { PublicPageHeader } from "@/components/module/public/shared/PublicPageHeader";
import {
  DIPLOMA_TECHNOLOGIES,
  INSTITUTE_INFO,
  NON_TECH_DEPARTMENT,
} from "@/data/instituteInfo";

export const metadata: Metadata = {
  title: "Departments",
  description: `Explore all 6 Diploma-in-Engineering technologies and the Non-Tech Department at ${INSTITUTE_INFO.name} (1,000 annual seats across Morning & Day shifts).`,
};

const DEPARTMENT_ICONS: Record<string, LucideIcon> = {
  civil: Building2,
  electrical: Zap,
  "computer-science-and-technology": Laptop,
  mechanical: Wrench,
  power: Flame,
  architecture: Compass,
};

export default function DepartmentsPage() {
  return (
    <div className="bg-white">
      <PublicPageHeader
        eyebrow="Academic Departments"
        eyebrowIndex="01"
        title="Diploma Technologies & Non-Tech Department"
        description="Feni Polytechnic Institute offers 6 BTEB-affiliated 4-Year Diploma-in-Engineering technologies alongside the foundational Non-Tech Department across Morning (1st) and Day (2nd) shifts."
        breadcrumbs={[{ label: "Departments" }]}
        meta={`Total Annual Intake: ${INSTITUTE_INFO.intake.totalAnnualSeats.toLocaleString("en-US")} Seats (${INSTITUTE_INFO.intake.morningShiftSeats} Morning + ${INSTITUTE_INFO.intake.dayShiftSeats} Day) • Institute Code: ${INSTITUTE_INFO.instituteCode}`}
      />

      {/* 6 Diploma Technologies — Flush Shared-Border 3×2 Architectural Grid */}
      <section className="w-full border-b border-[#E5E7EB] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={12} className="max-w-2xl">
            <SectionEyebrow
              index="02"
              label="4-Year Diploma-in-Engineering (8 Semesters)"
            />
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl">
              Six Offered Engineering Technologies
            </h2>
          </Reveal>

          <Reveal delay={0.06} y={12} className="mt-10">
            <div className="grid grid-cols-1 gap-px border border-[#E5E7EB] bg-[#E5E7EB] md:grid-cols-2 lg:grid-cols-3">
              {DIPLOMA_TECHNOLOGIES.map((dept, idx) => {
                const Icon = DEPARTMENT_ICONS[dept.slug] ?? Building2;
                const num = String(idx + 1).padStart(2, "0");

                return (
                  <article
                    key={dept.slug}
                    className="group relative flex flex-col justify-between bg-white p-6 transition-colors duration-200 editorial-ease hover:bg-[#F8FAFC] sm:p-7"
                  >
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
                          BTEB Code {dept.code}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-bold text-[#111827] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B]">
                        {dept.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                        {dept.summary}
                      </p>

                      {/* Clean Hairline Seat Breakdown */}
                      <dl className="mt-6 grid grid-cols-3 divide-x divide-[#E5E7EB] border-y border-[#E5E7EB] py-3 text-center">
                        <div>
                          <dt className="text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
                            Morning
                          </dt>
                          <dd className="mt-0.5 text-sm font-bold tabular-nums text-[#111827]">
                            {dept.morningSeats}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
                            Day
                          </dt>
                          <dd className="mt-0.5 text-sm font-bold tabular-nums text-[#111827]">
                            {dept.daySeats}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
                            Total
                          </dt>
                          <dd className="mt-0.5 text-sm font-bold tabular-nums text-[#0B5D3B]">
                            {dept.totalSeats}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-5 flex items-center justify-between text-xs">
                      <span className="text-[#6B7280]">{dept.groups}</span>
                      <Link
                        href={`/departments/${dept.slug}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-[#0B5D3B] transition-colors duration-200 editorial-ease hover:text-[#111827]"
                      >
                        <span>Explore</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Non-Tech Department — Full-Width Horizontal Editorial Band */}
            <div className="flex flex-col justify-between gap-6 border-x border-b border-[#E5E7EB] bg-[#F8FAFC] px-6 py-7 lg:flex-row lg:items-center lg:px-8">
              <div className="flex items-start gap-4">
                <div className="mt-0.5 flex items-center gap-3">
                  <span className="text-sm font-bold tracking-wider text-[#0B5D3B]">
                    NT
                  </span>
                  <span className="h-4 w-px bg-[#D1D5DB]" aria-hidden="true" />
                  <BookOpen
                    className="h-5 w-5 shrink-0 text-[#0B5D3B]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0B5D3B]">
                    Supporting Academic Department
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-[#111827]">
                    {NON_TECH_DEPARTMENT.name}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                    {NON_TECH_DEPARTMENT.overview}
                  </p>
                </div>
              </div>

              <Link
                href={`/departments/${NON_TECH_DEPARTMENT.slug}`}
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#111827] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 editorial-ease hover:bg-[#0B5D3B]"
              >
                <span>View Non-Tech Details</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Shift & Seat Summary Table */}
      <section className="w-full bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal
            y={12}
            className="flex flex-wrap items-end justify-between gap-4"
          >
            <div>
              <SectionEyebrow index="03" label="Intake Distribution" />
              <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827]">
                Annual Seat Capacity by Technology &amp; Shift
              </h2>
            </div>
            <Link
              href="/admission"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5D3B] transition-colors duration-200 editorial-ease hover:text-[#111827]"
            >
              <span>Admission guidelines</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          <Reveal delay={0.06} y={12} className="mt-8 overflow-x-auto border border-[#E5E7EB] bg-white">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#111827] text-xs font-semibold uppercase tracking-wider text-[#D1D5DB]">
                  <th className="px-5 py-3.5">Technology</th>
                  <th className="px-5 py-3.5">Code</th>
                  <th className="px-5 py-3.5">Groups</th>
                  <th className="px-5 py-3.5 text-right">1st Shift (Morning)</th>
                  <th className="px-5 py-3.5 text-right">2nd Shift (Day)</th>
                  <th className="px-5 py-3.5 text-right">Total Seats</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] bg-white">
                {DIPLOMA_TECHNOLOGIES.map((dept) => (
                  <tr
                    key={dept.slug}
                    className="transition-colors duration-200 editorial-ease hover:bg-[#F8FAFC]"
                  >
                    <td className="px-5 py-3.5 font-semibold text-[#111827]">
                      <Link
                        href={`/departments/${dept.slug}`}
                        className="transition-colors duration-200 editorial-ease hover:text-[#0B5D3B] hover:underline"
                      >
                        {dept.name}
                      </Link>
                    </td>
                    <td className="px-5 py-3.5 tabular-nums text-[#4B5563]">{dept.code}</td>
                    <td className="px-5 py-3.5 text-[#4B5563]">{dept.groups}</td>
                    <td className="px-5 py-3.5 text-right tabular-nums text-[#374151]">
                      {dept.morningSeats}
                    </td>
                    <td className="px-5 py-3.5 text-right tabular-nums text-[#374151]">
                      {dept.daySeats}
                    </td>
                    <td className="px-5 py-3.5 text-right font-bold tabular-nums text-[#111827]">
                      <span className="rounded-sm bg-[#ECFDF5] px-2 py-0.5 text-[#0B5D3B]">
                        {dept.totalSeats}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-[#111827] bg-[#F8FAFC] font-bold text-[#111827]">
                  <td className="px-5 py-4" colSpan={3}>
                    Total Annual Intake (6 Technologies)
                  </td>
                  <td className="px-5 py-4 text-right tabular-nums">
                    {INSTITUTE_INFO.intake.morningShiftSeats}
                  </td>
                  <td className="px-5 py-4 text-right tabular-nums">
                    {INSTITUTE_INFO.intake.dayShiftSeats}
                  </td>
                  <td className="px-5 py-4 text-right text-base tabular-nums text-[#0B5D3B]">
                    {INSTITUTE_INFO.intake.totalAnnualSeats.toLocaleString("en-US")}
                  </td>
                </tr>
              </tfoot>
            </table>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
