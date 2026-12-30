import { Reveal } from "@/components/module/public/shared/EditorialMotion";
import { INSTITUTE_INFO } from "@/data/instituteInfo";

const METRICS = [
  {
    label: "Annual Seats",
    value: INSTITUTE_INFO.intake.totalAnnualSeats.toLocaleString("en-US"),
    subtext: `${INSTITUTE_INFO.intake.morningShiftSeats} Morning + ${INSTITUTE_INFO.intake.dayShiftSeats} Day`,
    accent: true,
  },
  {
    label: "Diploma Technologies",
    value: String(INSTITUTE_INFO.intake.diplomaTechnologiesCount),
    subtext: "Plus Non-Tech Science & Humanities",
    accent: false,
  },
  {
    label: "Academic Shifts",
    value: String(INSTITUTE_INFO.intake.shiftsCount),
    subtext: "1st Shift (Morning) & 2nd Shift (Day)",
    accent: false,
  },
  {
    label: "BTEB Institute Code",
    value: INSTITUTE_INFO.instituteCode,
    subtext: "4-Year Diploma (8 Semesters)",
    accent: true,
  },
];

export function InstitutionalMetrics() {
  return (
    <section
      aria-label="Institutional overview metrics"
      className="w-full border-y border-[#E5E7EB] bg-[#F8FAFC]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal y={10}>
          <dl className="grid grid-cols-1 divide-y divide-[#E5E7EB] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`py-7 sm:py-9 ${
                  idx === 0
                    ? "lg:pr-8"
                    : idx === METRICS.length - 1
                      ? "lg:pl-8"
                      : "lg:px-8"
                } ${
                  idx % 2 === 1 ? "sm:border-l sm:border-[#E5E7EB] sm:pl-8 lg:border-l-0" : "sm:pr-8 lg:pr-8"
                } ${
                  idx >= 2 ? "sm:border-t sm:border-[#E5E7EB] lg:border-t-0" : ""
                }`}
              >
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                  {metric.label}
                </dt>
                <dd
                  className={`mt-2.5 text-[36px] font-bold leading-none tracking-[-0.03em] tabular-nums sm:text-[40px] ${
                    metric.accent ? "text-[#0B5D3B]" : "text-[#111827]"
                  }`}
                >
                  {metric.value}
                </dd>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#4B5563]">
                  {metric.subtext}
                </p>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
