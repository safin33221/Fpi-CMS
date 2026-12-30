import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Landmark,
  Phone,
} from "lucide-react";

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
    title: "Fee Payment via Sonali Bank / Designated Channels",
    description:
      "Complete application and admission confirmation fees through Sonali Bank or authorized mobile banking channels specified in the BTEB circular.",
  },
  {
    step: "04",
    title: "Physical Document Verification at FPI Campus",
    description:
      "Report to the Administrative Building at Malipur, Feni with original SSC transcript, testimonial, photographs, and BTEB selection slip to finalize enrollment.",
  },
];

export default function AdmissionPage() {
  return (
    <div className="bg-white">
      <PublicPageHeader
        eyebrow="Diploma-in-Engineering Admission"
        title="Admission Information & Seat Matrix"
        description={`Centralized BTEB admission for 4-Year Diploma-in-Engineering programs at ${INSTITUTE_INFO.name} (Institute Code: ${INSTITUTE_INFO.instituteCode}).`}
        breadcrumbs={[{ label: "Admission" }]}
        meta={`Annual Capacity: ${INSTITUTE_INFO.intake.totalAnnualSeats.toLocaleString("en-US")} Seats (${INSTITUTE_INFO.intake.morningShiftSeats} Morning + ${INSTITUTE_INFO.intake.dayShiftSeats} Day) • 6 Technologies`}
      />

      {/* Seat Matrix Table */}
      <section className="w-full border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1E3A5F]">
                Official Seat Matrix
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Annual Intake Breakdown (1,000 Seats)
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Seats are distributed equally between 1st Shift (Morning) and 2nd Shift (Day)
                across six engineering technologies.
              </p>
            </div>

            <a
              href="https://btebadmission.gov.bd"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A5F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F172A]"
            >
              BTEB Admission Portal
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#0B1F3A] text-xs font-semibold uppercase tracking-wider text-blue-100">
                  <th className="px-5 py-3.5">SL</th>
                  <th className="px-5 py-3.5">Technology Name</th>
                  <th className="px-5 py-3.5">BTEB Code</th>
                  <th className="px-5 py-3.5">Groups</th>
                  <th className="px-5 py-3.5 text-right">Morning (1st Shift)</th>
                  <th className="px-5 py-3.5 text-right">Day (2nd Shift)</th>
                  <th className="px-5 py-3.5 text-right">Total Seats</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {DIPLOMA_TECHNOLOGIES.map((dept, idx) => (
                  <tr key={dept.slug} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 tabular-nums text-slate-500">
                      {String(idx + 1).padStart(2, "0")}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-[#0F172A]">
                      <Link
                        href={`/departments/${dept.slug}`}
                        className="hover:text-[#1E3A5F] hover:underline"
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
                    <td className="px-5 py-3.5 text-right font-bold tabular-nums text-[#0F172A]">
                      {dept.totalSeats}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-slate-300 bg-emerald-50/60 font-bold text-[#0B1F3A]">
                  <td className="px-5 py-3.5" colSpan={4}>
                    Total Annual Seats — {INSTITUTE_INFO.name} (Code {INSTITUTE_INFO.instituteCode})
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

      {/* Morning vs. Day Shift Details */}
      <section className="w-full border-b border-slate-200 bg-[#F8FAFC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1E3A5F]">
              Shift Comparison
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A]">
              1st Shift (Morning) vs. 2nd Shift (Day)
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {INSTITUTE_INFO.shifts.map((shift) => (
              <div
                key={shift.code}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-5 w-5 text-[#1E3A5F]" aria-hidden="true" />
                    <h3 className="text-lg font-bold text-[#0F172A]">{shift.name}</h3>
                  </div>
                  <span className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs font-bold tabular-nums text-[#1E3A5F]">
                    {shift.seats} Seats
                  </span>
                </div>
                <p className="mt-3 text-xs font-semibold tabular-nums text-slate-700">
                  {shift.schedule}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {shift.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Process & Sonali Bank / BTEB Guidelines */}
      <section className="w-full bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1E3A5F]">
              Application Procedure
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A]">
              BTEB &amp; Sonali Bank Admission Process
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ADMISSION_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0B1F3A] to-[#153B6B] text-xs font-bold tabular-nums text-amber-300">
                  {item.step}
                </span>
                <h3 className="mt-4 text-sm font-bold text-[#0F172A]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Helpdesk Banner */}
          <div className="mt-10 flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <Landmark className="mt-0.5 h-5 w-5 shrink-0 text-[#1E3A5F]" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-bold text-[#0F172A]">
                  Admission Helpdesk — Administrative Building
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  For verification queries or official circulars, contact{" "}
                  <a
                    href={`tel:${INSTITUTE_INFO.contact.primaryPhone}`}
                    className="font-semibold tabular-nums text-[#1E3A5F] hover:underline"
                  >
                    {INSTITUTE_INFO.contact.primaryPhone}
                  </a>{" "}
                  or email{" "}
                  <a
                    href={`mailto:${INSTITUTE_INFO.contact.email}`}
                    className="font-semibold text-[#1E3A5F] hover:underline"
                  >
                    {INSTITUTE_INFO.contact.email}
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/notices"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
              >
                Admission Notices
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E3A5F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F172A]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Contact Office
              </Link>
            </div>
          </div>

          {/* Required Documents Checklist */}
          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A]">
              Documents Typically Required During Campus Verification
            </h3>
            <ul className="mt-4 grid gap-2.5 text-sm text-slate-600 sm:grid-cols-2">
              {[
                "Original SSC / Equivalent Academic Transcript & Registration Card",
                "Original Testimonial from Head of Previous Institution",
                "BTEB Online Selection Slip & Sonali Bank / Payment Confirmation Receipt",
                "Recent Passport-Size Photographs & Birth Registration / NID Copy",
              ].map((doc) => (
                <li key={doc} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
