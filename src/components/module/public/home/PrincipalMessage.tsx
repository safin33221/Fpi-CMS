import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";

import {
  Reveal,
  SectionEyebrow,
} from "@/components/module/public/shared/EditorialMotion";
import { INSTITUTE_INFO, LEADERSHIP } from "@/data/instituteInfo";

export function PrincipalMessage() {
  const principal = LEADERSHIP[0];
  const vicePrincipal = LEADERSHIP[1];

  return (
    <section
      aria-labelledby="principal-heading"
      className="w-full border-b border-[#E5E7EB] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[300px_1fr] lg:items-start lg:gap-16">
          {/* Left: Tall Crisp Portrait Frame + Open Typography Underneath */}
          <Reveal y={12}>
            <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#F1F5F9] px-6 text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#D1D5DB] bg-white text-2xl font-bold tracking-[0.08em] text-[#111827]">
                {principal.initials}
              </div>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                Office of the Principal
              </p>
              <p className="mt-1 text-xs tabular-nums text-[#6B7280]">
                BTEB Code {INSTITUTE_INFO.instituteCode}
              </p>
            </div>

            <div className="mt-5">
              <p className="text-lg font-bold tracking-[-0.015em] text-[#111827]">
                {principal.name}
              </p>
              <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0B5D3B]">
                {principal.designation}, {INSTITUTE_INFO.shortName}
              </p>

              <div className="mt-4 space-y-2 border-t border-[#E5E7EB] pt-3.5 text-sm text-[#374151]">
                {principal.phone && (
                  <a
                    href={`tel:${principal.phone.replace(/-/g, "")}`}
                    className="flex items-center gap-2 tabular-nums transition-colors duration-200 editorial-ease hover:text-[#0B5D3B]"
                  >
                    <Phone
                      className="h-3.5 w-3.5 shrink-0 text-[#0B5D3B]"
                      aria-hidden="true"
                    />
                    <span>{principal.phone}</span>
                  </a>
                )}
                {principal.email && (
                  <a
                    href={`mailto:${principal.email}`}
                    className="flex items-center gap-2 transition-colors duration-200 editorial-ease hover:text-[#0B5D3B]"
                  >
                    <Mail
                      className="h-3.5 w-3.5 shrink-0 text-[#0B5D3B]"
                      aria-hidden="true"
                    />
                    <span className="truncate">{principal.email}</span>
                  </a>
                )}
              </div>
            </div>
          </Reveal>

          {/* Right: Open Magazine Leadership Statement */}
          <Reveal delay={0.06} y={12} className="flex flex-col">
            <SectionEyebrow index="01" label="Principal's Desk" />

            <h2
              id="principal-heading"
              className="mt-3.5 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-4xl sm:leading-[1.15]"
            >
              Committed to Disciplined Technical &amp; Engineering Education
            </h2>

            {/* Editorial Pull-Quote with Thick 3px Solid #0B5D3B Left Bar */}
            <blockquote className="mt-7 border-l-[3px] border-[#0B5D3B] pl-5 sm:pl-6">
              <p className="text-base font-medium leading-relaxed text-[#111827] sm:text-lg">
                &ldquo;Our mission is to build hands-on workshop proficiency, laboratory rigor,
                and ethical discipline—preparing every Diploma-in-Engineering graduate to serve
                national industry with competence.&rdquo;
              </p>
            </blockquote>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#374151]">
              <p>
                {INSTITUTE_INFO.name} ({INSTITUTE_INFO.nameBn}) serves as a flagship government
                polytechnic institution in Feni under the {INSTITUTE_INFO.ministry} and{" "}
                {INSTITUTE_INFO.affiliation}. With an annual intake of{" "}
                <span className="font-semibold tabular-nums text-[#0B5D3B]">
                  {INSTITUTE_INFO.intake.totalAnnualSeats.toLocaleString("en-US")} students
                </span>{" "}
                across Morning and Day shifts, we deliver practical technical education across
                six engineering technologies.
              </p>

              <p>
                Through this official Campus Management Portal, students, guardians, and faculty
                can access verified admission guidelines, departmental profiles, academic schedules,
                and institutional notices alongside our digital ERP services.
              </p>
            </div>

            <div className="mt-7">
              <Link
                href="/about#administration"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0B5D3B] transition-colors duration-200 editorial-ease hover:text-[#111827]"
              >
                <span>Read full leadership &amp; administration profile</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Flat #F8FAFC Horizontal Vice Principal Strip Separated by Top Hairline Rule */}
            {vicePrincipal && (
              <div className="mt-10 border-t border-[#E5E7EB] bg-[#F8FAFC] px-5 py-4 sm:px-6">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#E5E7EB] bg-white text-xs font-bold tracking-wider text-[#111827]">
                      {vicePrincipal.initials}
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B5D3B]">
                        {vicePrincipal.designation}
                        {vicePrincipal.dutyNote ? ` — ${vicePrincipal.dutyNote}` : ""}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#111827]">
                        {vicePrincipal.name}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs font-medium text-[#6B7280]">
                    {vicePrincipal.office}
                  </p>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
