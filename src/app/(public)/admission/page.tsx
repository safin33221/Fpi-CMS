import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Landmark,
  Phone,
} from "lucide-react";

import {
  Reveal,
  SectionEyebrow,
} from "@/components/module/public/shared/EditorialMotion";
import { PublicPageHeader } from "@/components/module/public/shared/PublicPageHeader";
import { DIPLOMA_TECHNOLOGIES, INSTITUTE_INFO } from "@/data/instituteInfo";

export const metadata: Metadata = {
  title: "Admission",
  description: `Diploma-in-Engineering admission seat matrix (1,000 annual seats across 6 technologies), Morning & Day shift details, and BTEB/Sonali Bank admission process at ${INSTITUTE_INFO.name}.`,
};

const ADMISSION_STEPS = [
  {
    step: "01",
    title: "Check BTEB Admission Circular",
    description:
      "Review eligibility (SSC / Equivalent GPA requirements as published annually by BTEB) and select Feni Polytechnic Institute (Code: 69015).",
  },
  {
    step: "02",
    title: "Online Application via BTEB Portal",
    description:
      "Submit your preferred technologies (Civil, Electrical, CST, Mechanical, Power, Architecture) and shift preference (1st Morning / 2nd Day) on the official BTEB admission portal.",
  },
  {
    step: "03",
    title: "Fee Payment via Sonali Bank",
    description:
      "Complete application and admission confirmation fees through Sonali Bank or authorized mobile banking channels specified in the BTEB circular.",
  },
  {
    step: "04",
    title: "Campus Document Verification",
    description:
      "Report to the Administrative Building at Malipur, Feni with original SSC transcript, testimonial, photographs, and BTEB selection slip to finalize enrollment.",
  },
];

export default function AdmissionPage() {
  return (
    <div className="bg-white">
      <PublicPageHeader
        eyebrow="Admissions"
        eyebrowIndex="01"
        title="Admission Information & Seat Matrix"
        description={`Centralized BTEB admission for 4-Year Diploma-in-Engineering programs at ${INSTITUTE_INFO.name} (Institute Code: ${INSTITUTE_INFO.instituteCode}).`}
        breadcrumbs={[{ label: "Admission" }]}
        meta={`Annual Capacity: ${INSTITUTE_INFO.intake.totalAnnualSeats.toLocaleString("en-US")} Seats (${INSTITUTE_INFO.intake.morningShiftSeats} Morning + ${INSTITUTE_INFO.intake.dayShiftSeats} Day) • 6 Technologies`}
      />

      {/* Seat Matrix Table */}
      <section className="w-full border-b border-[#E5E7EB] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal
            y={12}
            className="flex flex-wrap items-end justify-between gap-4"
          >
            <div className="max-w-2xl">
              <SectionEyebrow index="02" label="Official Seat Matrix" />
              <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl">
                Annual Intake Breakdown (
                <span className="tabular-nums text-[#0B5D3B]">1,000 Seats</span>)
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#374151]">
                Seats are distributed equally between 1st Shift (Morning) and 2nd Shift (Day)
                across six engineering technologies.
              </p>
            </div>

            <a
              href="https://btebadmission.gov.bd"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-md bg-[#0B5D3B] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 editorial-ease hover:bg-[#094A2F]"
            >
              <span>Apply Now (BTEB Portal)</span>
              <ExternalLink
                className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:translate-x-[2px]"
                aria-hidden="true"
              />
            </a>
          </Reveal>

          <Reveal delay={0.06} y={12} className="mt-8 overflow-x-auto border border-[#E5E7EB]">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#111827] text-xs font-semibold uppercase tracking-wider text-[#D1D5DB]">
                  <th className="px-5 py-3.5">SL</th>
                  <th className="px-5 py-3.5">Technology Name</th>
                  <th className="px-5 py-3.5">BTEB Code</th>
                  <th className="px-5 py-3.5">Groups</th>
                  <th className="px-5 py-3.5 text-right">Morning (1st Shift)</th>
                  <th className="px-5 py-3.5 text-right">Day (2nd Shift)</th>
                  <th className="px-5 py-3.5 text-right">Total Seats</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] bg-white">
                {DIPLOMA_TECHNOLOGIES.map((dept, idx) => (
                  <tr
                    key={dept.slug}
                    className="transition-colors duration-200 editorial-ease hover:bg-[#F8FAFC]"
                  >
                    <td className="px-5 py-3.5 tabular-nums text-[#6B7280]">
                      {String(idx + 1).padStart(2, "0")}
                    </td>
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
                    <td className="px-5 py-3.5 text-right font-bold tabular-nums">
                      <span className="rounded-sm bg-[#ECFDF5] px-2 py-0.5 text-[#0B5D3B]">
                        {dept.totalSeats}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-[#111827] bg-[#F8FAFC] font-bold text-[#111827]">
                  <td className="px-5 py-4" colSpan={4}>
                    Total Annual Seats — {INSTITUTE_INFO.name} (Code {INSTITUTE_INFO.instituteCode})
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

      {/* Morning vs. Day Shift — Open 2-Column Editorial Split */}
      <section className="w-full border-b border-[#E5E7EB] bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={12} className="max-w-2xl">
            <SectionEyebrow index="03" label="Shift Comparison" />
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827]">
              1st Shift (Morning) vs. 2nd Shift (Day)
            </h2>
          </Reveal>

          <Reveal delay={0.06} y={12}>
            <div className="mt-10 grid gap-10 border-t border-[#E5E7EB] pt-8 md:grid-cols-2 md:divide-x md:divide-[#E5E7EB] md:gap-0">
              {INSTITUTE_INFO.shifts.map((shift, idx) => (
                <div
                  key={shift.code}
                  className={idx === 0 ? "md:pr-12" : "md:pl-12"}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-bold text-[#111827]">{shift.name}</h3>
                    <span className="text-3xl font-bold tabular-nums text-[#0B5D3B]">
                      {shift.seats}
                      <span className="ml-1 text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                        Seats
                      </span>
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.08em] tabular-nums text-[#111827]">
                    {shift.schedule}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#374151]">
                    {shift.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Admission Process & Verification — Flush 4-Step Strip + Open Helpdesk & Checklist */}
      <section className="w-full bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={12} className="max-w-2xl">
            <SectionEyebrow index="04" label="Application Procedure" />
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827]">
              BTEB &amp; Sonali Bank Admission Process
            </h2>
          </Reveal>

          <Reveal delay={0.06} y={12} className="mt-10">
            <div className="grid gap-px border border-[#E5E7EB] bg-[#E5E7EB] sm:grid-cols-2 lg:grid-cols-4">
              {ADMISSION_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="group relative bg-white p-6 transition-colors duration-200 editorial-ease hover:bg-[#F8FAFC]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 top-0 h-[2px] bg-transparent transition-colors duration-200 editorial-ease group-hover:bg-[#0B5D3B]"
                  />
                  <span className="text-2xl font-bold tracking-tight tabular-nums text-[#0B5D3B]">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Open Required Documents Checklist */}
          <Reveal delay={0.08} y={12} className="mt-14">
            <h3 className="border-b-2 border-[#111827] pb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#111827]">
              Documents Required During Campus Verification
            </h3>
            <ul className="mt-5 grid gap-4 text-[15px] leading-relaxed text-[#374151] sm:grid-cols-2">
              {[
                "Original SSC / Equivalent Academic Transcript & Registration Card",
                "Original Testimonial from Head of Previous Institution",
                "BTEB Online Selection Slip & Sonali Bank / Payment Confirmation Receipt",
                "Recent Passport-Size Photographs & Birth Registration / NID Copy",
              ].map((doc) => (
                <li key={doc} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D3B]"
                    aria-hidden="true"
                  />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Flat Full-Width Editorial Helpdesk Band */}
          <Reveal delay={0.1} y={12} className="mt-14">
            <div className="flex flex-col justify-between gap-6 border-y border-[#E5E7EB] bg-[#F8FAFC] px-6 py-7 sm:flex-row sm:items-center sm:px-8">
              <div className="flex items-start gap-4">
                <Landmark
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0B5D3B]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-base font-bold text-[#111827]">
                    Admission Helpdesk — Administrative Building
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                    For verification queries or official circulars, contact{" "}
                    <a
                      href={`tel:${INSTITUTE_INFO.contact.primaryPhone}`}
                      className="font-semibold tabular-nums text-[#0B5D3B] hover:underline"
                    >
                      {INSTITUTE_INFO.contact.primaryPhone}
                    </a>{" "}
                    or email{" "}
                    <a
                      href={`mailto:${INSTITUTE_INFO.contact.email}`}
                      className="font-semibold text-[#0B5D3B] hover:underline"
                    >
                      {INSTITUTE_INFO.contact.email}
                    </a>
                    .
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://btebadmission.gov.bd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#0B5D3B] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 editorial-ease hover:bg-[#094A2F]"
                >
                  <span>Apply on BTEB Portal</span>
                  <ExternalLink
                    className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:translate-x-[2px]"
                    aria-hidden="true"
                  />
                </a>
                <Link
                  href="/notices"
                  className="group inline-flex items-center gap-1.5 rounded-md border border-[#D1D5DB] bg-white px-5 py-2.5 text-sm font-medium text-[#111827] transition-colors duration-200 editorial-ease hover:border-[#0B5D3B] hover:text-[#0B5D3B]"
                >
                  <span>Admission Notices</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#111827] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 editorial-ease hover:bg-[#0B5D3B]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Office</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
