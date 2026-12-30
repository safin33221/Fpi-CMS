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
  DIPLOMA_TECHNOLOGIES,
  INSTITUTE_INFO,
  NON_TECH_DEPARTMENT,
} from "@/data/instituteInfo";

const DEPARTMENT_STYLES: Record<
  string,
  { icon: LucideIcon; iconWell: string; hoverBar: string; badge: string }
> = {
  civil: {
    icon: Building2,
    iconWell: "border-blue-100 bg-blue-50 text-blue-700 group-hover:bg-blue-700 group-hover:text-white",
    hoverBar: "bg-blue-600",
    badge: "bg-blue-50 text-blue-800 border-blue-100",
  },
  electrical: {
    icon: Zap,
    iconWell: "border-amber-100 bg-amber-50 text-amber-700 group-hover:bg-amber-600 group-hover:text-white",
    hoverBar: "bg-amber-500",
    badge: "bg-amber-50 text-amber-800 border-amber-100",
  },
  "computer-science-and-technology": {
    icon: Laptop,
    iconWell: "border-indigo-100 bg-indigo-50 text-indigo-700 group-hover:bg-indigo-700 group-hover:text-white",
    hoverBar: "bg-indigo-600",
    badge: "bg-indigo-50 text-indigo-800 border-indigo-100",
  },
  mechanical: {
    icon: Wrench,
    iconWell: "border-cyan-100 bg-cyan-50 text-cyan-800 group-hover:bg-cyan-700 group-hover:text-white",
    hoverBar: "bg-cyan-600",
    badge: "bg-cyan-50 text-cyan-800 border-cyan-100",
  },
  power: {
    icon: Flame,
    iconWell: "border-orange-100 bg-orange-50 text-orange-700 group-hover:bg-orange-600 group-hover:text-white",
    hoverBar: "bg-orange-500",
    badge: "bg-orange-50 text-orange-800 border-orange-100",
  },
  architecture: {
    icon: Compass,
    iconWell: "border-emerald-100 bg-emerald-50 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white",
    hoverBar: "bg-emerald-600",
    badge: "bg-emerald-50 text-emerald-800 border-emerald-100",
  },
};

export function AcademicDepartments() {
  return (
    <section
      aria-labelledby="departments-heading"
      className="w-full border-b border-slate-200/80 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
              <span className="h-1.5 w-6 rounded-full bg-emerald-600" aria-hidden="true" />
              Academic Departments
            </div>
            <h2
              id="departments-heading"
              className="mt-2.5 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl"
            >
              Offered Diploma Technologies
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {INSTITUTE_INFO.programTitle} across{" "}
              <span className="font-semibold tabular-nums text-[#0B1F3A]">
                {INSTITUTE_INFO.intake.diplomaTechnologiesCount}
              </span>{" "}
              technologies with{" "}
              <span className="font-semibold tabular-nums text-[#0B1F3A]">
                {INSTITUTE_INFO.intake.totalAnnualSeats.toLocaleString("en-US")}
              </span>{" "}
              annual seats ({INSTITUTE_INFO.intake.morningShiftSeats} Morning +{" "}
              {INSTITUTE_INFO.intake.dayShiftSeats} Day).
            </p>
          </div>

          <Link
            href="/departments"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#153B6B] transition-colors hover:text-[#1D4ED8]"
          >
            All departments
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 6 Diploma Technologies Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DIPLOMA_TECHNOLOGIES.map((dept) => {
            const style = DEPARTMENT_STYLES[dept.slug] ?? DEPARTMENT_STYLES.civil;
            const Icon = style.icon;

            return (
              <div
                key={dept.slug}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg hover:shadow-[#0B1F3A]/6"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 opacity-75 transition-opacity group-hover:opacity-100 ${style.hoverBar}`}
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${style.iconWell}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span
                      className={`rounded-md border px-2.5 py-1 text-xs font-bold tabular-nums ${style.badge}`}
                    >
                      Code {dept.code}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[#0B1F3A] transition-colors group-hover:text-[#153B6B]">
                    {dept.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {dept.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span className="tabular-nums">
                      <strong className="font-bold text-[#0B1F3A]">
                        {dept.totalSeats}
                      </strong>{" "}
                      Seats ({dept.morningSeats} M + {dept.daySeats} D)
                    </span>
                    <Link
                      href={`/departments/${dept.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#153B6B] transition-colors hover:text-[#1D4ED8]"
                    >
                      View Department
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Non-Tech Department Strip */}
        <div className="mt-7 flex flex-col justify-between gap-4 rounded-2xl border border-emerald-200/80 bg-gradient-to-r from-[#F4F7FB] via-white to-emerald-50/60 p-6 shadow-2xs sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-[#0B1F3A]">
                  {NON_TECH_DEPARTMENT.name}
                </h3>
                <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                  Foundation Sciences &amp; Humanities
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                {NON_TECH_DEPARTMENT.summary}
              </p>
            </div>
          </div>

          <Link
            href={`/departments/${NON_TECH_DEPARTMENT.slug}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#153B6B] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0B1F3A]"
          >
            View Department
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
