import { Building2, Clock, Layers, Users } from "lucide-react";
import { INSTITUTE_INFO } from "@/data/instituteInfo";

const METRICS = [
  {
    label: "Annual Intake Capacity",
    value: INSTITUTE_INFO.intake.totalAnnualSeats.toLocaleString("en-US"),
    subtext: `${INSTITUTE_INFO.intake.morningShiftSeats} Morning / ${INSTITUTE_INFO.intake.dayShiftSeats} Day Seats`,
    icon: Users,
    bar: "bg-blue-600",
    iconBox: "bg-blue-50 text-blue-700 border-blue-100",
  },
  {
    label: "Diploma Technologies",
    value: String(INSTITUTE_INFO.intake.diplomaTechnologiesCount),
    subtext: "Plus Non-Tech Science & Humanities Dept.",
    icon: Layers,
    bar: "bg-emerald-600",
    iconBox: "bg-emerald-50 text-emerald-700 border-emerald-100",
  },
  {
    label: "Academic Shifts",
    value: String(INSTITUTE_INFO.intake.shiftsCount),
    subtext: "1st Shift (Morning) & 2nd Shift (Day)",
    icon: Clock,
    bar: "bg-indigo-600",
    iconBox: "bg-indigo-50 text-indigo-700 border-indigo-100",
  },
  {
    label: "BTEB Institute Code",
    value: INSTITUTE_INFO.instituteCode,
    subtext: "4-Year Diploma-in-Engineering (8 Semesters)",
    icon: Building2,
    bar: "bg-amber-600",
    iconBox: "bg-amber-50 text-amber-700 border-amber-100",
  },
];

export function InstitutionalMetrics() {
  return (
    <section
      aria-label="Institutional overview metrics"
      className="w-full border-b border-slate-200/80 bg-[#F4F7FB] py-8 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="group relative overflow-hidden rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0B1F3A]/5"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 ${metric.bar}`}
                  aria-hidden="true"
                />
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${metric.iconBox}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-500">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-2xl font-extrabold tracking-tight tabular-nums text-[#0B1F3A]">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-slate-600">
                      {metric.subtext}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
