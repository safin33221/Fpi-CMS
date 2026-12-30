import type { Metadata } from "next";
import { CheckCircle2, MapPin } from "lucide-react";

import AboutHero from "@/components/module/public/about/AboutHero";
import { Administration } from "@/components/module/public/about/Administration";
import {
  Reveal,
  SectionEyebrow,
} from "@/components/module/public/shared/EditorialMotion";
import {
  HISTORICAL_MILESTONES,
  INFRASTRUCTURE_FACILITIES,
  INSTITUTE_INFO,
} from "@/data/instituteInfo";
import { getCookies } from "@/services/auth/tokenHandler";
import { getAllDepartment } from "@/services/department/getDepartment";
import type { IDepartment } from "@/types/department";

export const metadata: Metadata = {
  title: "About",
  description: `Established 29 February 1964 — official history, heritage timeline, 15.97-acre campus infrastructure, and administration of ${INSTITUTE_INFO.name} (BTEB Code ${INSTITUTE_INFO.instituteCode}).`,
};

const LEGACY_METRICS = [
  {
    value: String(INSTITUTE_INFO.heritage.foundedYear),
    label: "Year Founded",
    subtext: "29 February 1964",
    accent: true,
  },
  {
    value: INSTITUTE_INFO.heritage.legacyYearsLabel,
    label: "Years of Legacy",
    subtext: "Technical Education",
    accent: false,
  },
  {
    value: INSTITUTE_INFO.heritage.campusAreaAcres,
    label: "Acres Campus",
    subtext: INSTITUTE_INFO.heritage.campusAreaSqm,
    accent: true,
  },
  {
    value: INSTITUTE_INFO.heritage.workshopsCount,
    label: "Workshops & Labs",
    subtext: "Hands-on Training",
    accent: false,
  },
  {
    value: INSTITUTE_INFO.intake.totalAnnualSeats.toLocaleString("en-US"),
    label: "Annual Seats",
    subtext: "Morning & Day Shifts",
    accent: true,
  },
];

export default async function AboutPage() {
  const accessToken = await getCookies("accessToken");
  const liveDepartments: IDepartment[] | null = accessToken
    ? await getAllDepartment()
    : null;

  return (
    <div className="bg-white">
      <AboutHero />

      {/* Legacy Numbers Strip (Open Hairline Divider Row — NO Boxes) */}
      <section
        aria-label="Institutional heritage metrics"
        className="w-full border-y border-[#E5E7EB] bg-[#F8FAFC]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={10}>
            <dl className="grid grid-cols-2 divide-y divide-[#E5E7EB] sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
              {LEGACY_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`py-6 sm:py-8 ${
                    idx === 0
                      ? "pr-4 lg:pr-6"
                      : idx === LEGACY_METRICS.length - 1
                        ? "col-span-2 sm:col-span-1 lg:pl-6"
                        : "lg:px-6"
                  } ${idx % 2 === 1 ? "border-l border-[#E5E7EB] pl-4 sm:border-l-0 sm:pl-0 lg:pl-6" : "pr-4 sm:pr-0"}`}
                >
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                    {metric.label}
                  </dt>
                  <dd
                    className={`mt-2 text-3xl font-bold leading-none tracking-[-0.03em] tabular-nums sm:text-[36px] ${
                      metric.accent ? "text-[#0B5D3B]" : "text-[#111827]"
                    }`}
                  >
                    {metric.value}
                  </dd>
                  <p className="mt-2 text-xs font-medium text-[#4B5563]">
                    {metric.subtext}
                  </p>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Overview & Institutional Facts Ledger (No Card Wrapper) */}
      <section
        id="overview"
        className="w-full border-b border-[#E5E7EB] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-start lg:gap-16">
          <Reveal y={12}>
            <SectionEyebrow index="01" label="Overview & Mandate" />
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl">
              Over Six Decades of Diploma Engineering in Feni
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-[#374151]">
              Established on{" "}
              <span className="font-semibold text-[#111827]">
                {INSTITUTE_INFO.heritage.foundedDate}
              </span>{" "}
              as <em>{INSTITUTE_INFO.heritage.originalName}</em>, {INSTITUTE_INFO.name} (
              {INSTITUTE_INFO.nameBn}) spans{" "}
              <span className="font-semibold tabular-nums text-[#0B5D3B]">
                {INSTITUTE_INFO.heritage.campusAreaAcres} acres (
                {INSTITUTE_INFO.heritage.campusAreaSqm})
              </span>{" "}
              in Faleshwar Mouza, Malipur, Feni Sadar — situated on the north side of the Old
              Dhaka–Chattogram Highway, approximately 0.5 km east of Feni Sadar Hospital.
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-[#374151]">
              Operating under the {INSTITUTE_INFO.directorate} and {INSTITUTE_INFO.ministry},
              the institute conducts {INSTITUTE_INFO.programTitle} curricula regulated by the{" "}
              {INSTITUTE_INFO.affiliation}. With two full academic shifts (Morning and Day) and
              an annual intake of{" "}
              <span className="font-semibold tabular-nums text-[#0B5D3B]">
                {INSTITUTE_INFO.intake.totalAnnualSeats.toLocaleString("en-US")} students
              </span>
              , FPI equips young technologists with practical workshop mastery across six core
              engineering technologies.
            </p>
          </Reveal>

          {/* Open Institutional Facts Ledger */}
          <Reveal delay={0.06} y={12}>
            <h3 className="border-b-2 border-[#111827] pb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#111827]">
              Official Institutional Facts
            </h3>
            <dl className="divide-y divide-[#E5E7EB] border-b border-[#E5E7EB] text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#6B7280]">Founded</dt>
                <dd className="font-semibold tabular-nums text-[#0B5D3B]">
                  {INSTITUTE_INFO.heritage.foundedDate}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#6B7280]">Original Name (1964)</dt>
                <dd className="text-right font-medium text-[#111827]">
                  {INSTITUTE_INFO.heritage.originalName}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#6B7280]">Institute Code</dt>
                <dd className="font-bold tabular-nums text-[#0B5D3B]">
                  {INSTITUTE_INFO.instituteCode}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#6B7280]">Campus Area</dt>
                <dd className="text-right font-semibold tabular-nums text-[#111827]">
                  {INSTITUTE_INFO.heritage.campusAreaAcres} Acres (
                  {INSTITUTE_INFO.heritage.campusAreaSqm})
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#6B7280]">Annual Intake</dt>
                <dd className="font-semibold tabular-nums text-[#0B5D3B]">
                  1,000 (500 M + 500 D)
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#6B7280]">Technologies</dt>
                <dd className="font-semibold tabular-nums text-[#111827]">
                  6 Diploma + Non-Tech
                </dd>
              </div>
              <div className="py-3">
                <dt className="flex items-center gap-1.5 text-[#6B7280]">
                  <MapPin className="h-3.5 w-3.5 text-[#0B5D3B]" aria-hidden="true" />
                  Location
                </dt>
                <dd className="mt-1 text-[13.5px] leading-relaxed text-[#374151]">
                  {INSTITUTE_INFO.address.postal}. {INSTITUTE_INFO.address.landmark}.
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* FEATURED: Our Historical Journey (1964–Present) — Architectural Vertical Timeline */}
      <section
        id="history"
        aria-labelledby="history-heading"
        className="w-full border-b border-[#E5E7EB] bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-[310px_1fr] lg:items-start lg:gap-16">
            {/* Sticky Left Editorial Heading */}
            <Reveal y={12} className="lg:sticky lg:top-28">
              <SectionEyebrow index="02" label="Heritage & Timeline" />
              <h2
                id="history-heading"
                className="mt-3.5 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl"
              >
                Our Historical Journey (1964–Present)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                From its founding as <em>{INSTITUTE_INFO.heritage.originalName}</em> with two
                core departments to a six-technology government polytechnic serving 1,000 new
                students every year.
              </p>

              <div className="mt-6 border-t border-[#E5E7EB] pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                  Official Motto
                </p>
                <p className="mt-1.5 font-serif text-sm italic text-[#111827]">
                  &ldquo;{INSTITUTE_INFO.heritage.motto}&rdquo;
                </p>
              </div>
            </Reveal>

            {/* Right: Architectural Vertical Spine Timeline */}
            <div className="relative">
              {/* Continuous 1px Spine Line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-[11px] top-4 w-px bg-[#E5E7EB]"
              />

              <ol className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
                {HISTORICAL_MILESTONES.map((milestone, idx) => (
                  <li key={milestone.year}>
                    <Reveal delay={idx * 0.04} y={12}>
                      <div className="group relative grid gap-3 py-7 pl-10 pr-3 transition-colors duration-200 editorial-ease hover:bg-[#F8FAFC] sm:grid-cols-[120px_1fr] sm:items-baseline sm:gap-8 sm:pl-12 sm:pr-5">
                        {/* Crisp Circular Dot Marker on Spine */}
                        <span
                          aria-hidden="true"
                          className={`absolute left-[6px] top-[34px] h-[11px] w-[11px] rounded-full border-2 border-white ring-1 transition-colors duration-200 editorial-ease ${
                            milestone.highlight
                              ? "bg-[#0B5D3B] ring-[#0B5D3B]"
                              : "bg-[#111827] ring-[#D1D5DB] group-hover:bg-[#0B5D3B] group-hover:ring-[#0B5D3B]"
                          }`}
                        />

                        {/* Huge Tabular-Nums Year */}
                        <p
                          className={`text-3xl font-bold leading-none tracking-[-0.03em] tabular-nums transition-colors duration-200 editorial-ease sm:text-[38px] ${
                            milestone.highlight
                              ? "text-[#0B5D3B]"
                              : "text-[#111827] group-hover:text-[#0B5D3B]"
                          }`}
                        >
                          {milestone.year}
                        </p>

                        {/* Milestone Content */}
                        <div>
                          <h3 className="text-base font-bold text-[#111827] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B] sm:text-lg">
                            {milestone.title}
                          </h3>
                          <p className="mt-2 text-[15px] leading-relaxed text-[#374151]">
                            {milestone.detail}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission — Open 2-Column Editorial Split */}
      <section
        id="vision-mission"
        className="w-full border-b border-[#E5E7EB] bg-[#F8FAFC] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={12}>
            <div className="grid gap-10 md:grid-cols-2 md:divide-x md:divide-[#E5E7EB] md:gap-0">
              <div className="md:pr-12">
                <SectionEyebrow index="03" label="Our Vision" />
                <blockquote className="mt-5 border-l-[3px] border-[#0B5D3B] pl-5">
                  <p className="text-lg font-medium leading-relaxed text-[#111827]">
                    To stand as a center of excellence in Diploma-in-Engineering education in
                    Bangladesh—developing ethically grounded, technically proficient, and
                    adaptable mid-level engineers ready to drive national industrial growth and
                    global workforce standards.
                  </p>
                </blockquote>
              </div>

              <div className="md:pl-12">
                <SectionEyebrow index="04" label="Our Mission" />
                <ul className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#374151]">
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D3B]"
                      aria-hidden="true"
                    />
                    <span>
                      Deliver hands-on laboratory and workshop instruction aligned with BTEB
                      Probidhan curricula.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D3B]"
                      aria-hidden="true"
                    />
                    <span>
                      Strengthen industry-institute collaboration through mandatory 8th-semester
                      industrial attachment.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D3B]"
                      aria-hidden="true"
                    />
                    <span>
                      Foster discipline, digital literacy, and civic responsibility through
                      residential halls, auditorium programs, and Rover Scout units.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Campus Infrastructure — Flush Shared-Border 3×2 Numbered Grid */}
      <section
        id="infrastructure"
        className="w-full bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={12} className="max-w-2xl">
            <SectionEyebrow index="05" label="Campus Infrastructure" />
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl">
              Buildings, Workshops &amp; Student Facilities
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#374151]">
              Verified physical infrastructure across the{" "}
              <span className="font-semibold tabular-nums text-[#0B5D3B]">
                {INSTITUTE_INFO.heritage.campusAreaAcres}-acre
              </span>{" "}
              Faleshwar Mouza campus supporting practical training, residential life, and
              co-curricular excellence.
            </p>
          </Reveal>

          <Reveal delay={0.06} y={12} className="mt-10">
            <div className="grid gap-px border border-[#E5E7EB] bg-[#E5E7EB] sm:grid-cols-2 lg:grid-cols-3">
              {INFRASTRUCTURE_FACILITIES.map((facility, idx) => (
                <div
                  key={facility.title}
                  className="group relative bg-white p-6 transition-colors duration-200 editorial-ease hover:bg-[#F8FAFC] sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 top-0 h-[2px] bg-transparent transition-colors duration-200 editorial-ease group-hover:bg-[#0B5D3B]"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-wider tabular-nums text-[#9CA3AF] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0B5D3B]">
                      {facility.category}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#111827]">
                    {facility.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {facility.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Leadership & Academic Council */}
      <Administration liveDepartments={liveDepartments} />
    </div>
  );
}
