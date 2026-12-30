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

const DEPARTMENT_STYLES: Record<
  string,
  { icon: LucideIcon; iconWell: string; topBar: string; badge: string }
> = {
  civil: {
    icon: Building2,
    iconWell: "border-blue-100 bg-blue-50 text-blue-700",
    topBar: "bg-blue-600",
    badge: "bg-blue-50 text-blue-800 border-blue-100",
  },
  electrical: {
    icon: Zap,
    iconWell: "border-amber-100 bg-amber-50 text-amber-700",
    topBar: "bg-amber-500",
    badge: "bg-amber-50 text-amber-800 border-amber-100",
  },
  "computer-science-and-technology": {
    icon: Laptop,
    iconWell: "border-indigo-100 bg-indigo-50 text-indigo-700",
    topBar: "bg-indigo-600",
    badge: "bg-indigo-50 text-indigo-800 border-indigo-100",
  },
  mechanical: {
    icon: Wrench,
    iconWell: "border-cyan-100 bg-cyan-50 text-cyan-800",
    topBar: "bg-cyan-600",
    badge: "bg-cyan-50 text-cyan-800 border-cyan-100",
  },
  power: {
    icon: Flame,
    iconWell: "border-orange-100 bg-orange-50 text-orange-700",
    topBar: "bg-orange-500",
    badge: "bg-orange-50 text-orange-800 border-orange-100",
  },
  architecture: {
    icon: Compass,
    iconWell: "border-emerald-100 bg-emerald-50 text-emerald-700",
    topBar: "bg-emerald-600",
    badge: "bg-emerald-50 text-emerald-800 border-emerald-100",
  },
};

export default function DepartmentsPage() {
  return (
    <div className="bg-white">
      <PublicPageHeader
        eyebrow="Academic Departments"
        title="Diploma Technologies & Non-Tech Department"
        description={`Feni Polytechnic Institute offers 6 BTEB-affiliated 4-Year Diploma-in-Engineering technologies alongside the foundational Non-Tech Department across Morning (1st) and Day (2nd) shifts.`}
        breadcrumbs={[{ label: "Departments" }]}
        meta={`Total Annual Intake: ${INSTITUTE_INFO.intake.totalAnnualSeats.toLocaleString("en-US")} Seats (${INSTITUTE_INFO.intake.morningShiftSeats} Morning + ${INSTITUTE_INFO.intake.dayShiftSeats} Day) • Institute Code: ${INSTITUTE_INFO.instituteCode}`}
      />

      {/* 6 Diploma Technologies */}
      <section className="w-full border-b border-slate-200 bg-[#F4F7FB] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
              <span className="h-1.5 w-6 rounded-full bg-emerald-600" aria-hidden="true" />
              4-Year Diploma-in-Engineering (8 Semesters)
            </div>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl">
              Six Offered Engineering Technologies
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DIPLOMA_TECHNOLOGIES.map((dept) => {
              const style = DEPARTMENT_STYLES[dept.slug] ?? DEPARTMENT_STYLES.civil;
              const Icon = style.icon;
              return (
                <article
                  key={dept.slug}
                  className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 ${style.topBar}`} aria-hidden="true" />
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${style.iconWell}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span
                        className={`rounded-md border px-2.5 py-1 text-xs font-bold tabular-nums ${style.badge}`}
                      >
                        BTEB Code: {dept.code}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-[#0B1F3A]">
                      {dept.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {dept.summary}
                    </p>

                    <dl className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-blue-100/80 bg-[#F4F7FB] p-3 text-center">
                      <div>
                        <dt className="text-[11px] font-medium text-slate-500">Morning</dt>
                        <dd className="mt-0.5 text-sm font-bold tabular-nums text-[#0B1F3A]">
                          {dept.morningSeats}
                        </dd>
                      </div>
                      <div className="border-x border-slate-200">
                        <dt className="text-[11px] font-medium text-slate-500">Day</dt>
                        <dd className="mt-0.5 text-sm font-bold tabular-nums text-[#0B1F3A]">
                          {dept.daySeats}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-medium text-slate-500">Total</dt>
                        <dd className="mt-0.5 text-sm font-extrabold tabular-nums text-emerald-700">
                          {dept.totalSeats}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                    <span className="text-slate-500">{dept.groups}</span>
                    <Link
                      href={`/departments/${dept.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#153B6B] hover:text-[#1D4ED8]"
                    >
                      View Department
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Non-Tech Department */}
      <section className="w-full border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-r from-[#F4F7FB] via-white to-emerald-50/60 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700">
                  <BookOpen className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                    Supporting Academic Department
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-[#0B1F3A] sm:text-2xl">
                    {NON_TECH_DEPARTMENT.name}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                    {NON_TECH_DEPARTMENT.overview}
                  </p>
                </div>
              </div>

              <Link
                href={`/departments/${NON_TECH_DEPARTMENT.slug}`}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#153B6B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B1F3A]"
              >
                View Non-Tech Details
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Shift & Seat Summary Table */}
      <section className="w-full bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                Intake Distribution
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0B1F3A]">
                Annual Seat Capacity by Technology &amp; Shift
              </h2>
            </div>
            <Link
              href="/admission"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#153B6B] hover:text-[#1D4ED8]"
            >
              Admission guidelines
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#0B1F3A] text-xs font-semibold uppercase tracking-wider text-blue-100">
                  <th className="px-5 py-3.5">Technology</th>
                  <th className="px-5 py-3.5">Code</th>
                  <th className="px-5 py-3.5">Groups</th>
                  <th className="px-5 py-3.5 text-right">1st Shift (Morning)</th>
                  <th className="px-5 py-3.5 text-right">2nd Shift (Day)</th>
                  <th className="px-5 py-3.5 text-right">Total Seats</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {DIPLOMA_TECHNOLOGIES.map((dept) => (
                  <tr key={dept.slug} className="hover:bg-blue-50/40">
                    <td className="px-5 py-3.5 font-semibold text-[#0B1F3A]">
                      <Link
                        href={`/departments/${dept.slug}`}
                        className="hover:text-[#1D4ED8] hover:underline"
                      >
                        {dept.name}
                      </Link>
                    </td>
                    <td className="px-5 py-3.5 tabular-nums text-slate-600">{dept.code}</td>
                    <td className="px-5 py-3.5 text-slate-600">{dept.groups}</td>
                    <td className="px-5 py-3.5 text-right tabular-nums text-slate-700">
                      {dept.morningSeats}
                    </td>
                    <td className="px-5 py-3.5 text-right tabular-nums text-slate-700">
                      {dept.daySeats}
                    </td>
                    <td className="px-5 py-3.5 text-right font-bold tabular-nums text-[#153B6B]">
                      {dept.totalSeats}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-slate-300 bg-emerald-50/60 font-bold text-[#0B1F3A]">
                  <td className="px-5 py-3.5" colSpan={3}>
                    Total Annual Intake (6 Technologies)
                  </td>
                  <td className="px-5 py-3.5 text-right tabular-nums">
                    {INSTITUTE_INFO.intake.morningShiftSeats}
                  </td>
                  <td className="px-5 py-3.5 text-right tabular-nums">
                    {INSTITUTE_INFO.intake.dayShiftSeats}
                  </td>
                  <td className="px-5 py-3.5 text-right tabular-nums text-emerald-800">
                    {INSTITUTE_INFO.intake.totalAnnualSeats.toLocaleString("en-US")}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
