import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";

import {
  Reveal,
  SectionEyebrow,
} from "@/components/module/public/shared/EditorialMotion";
import {
  ALL_DEPARTMENTS,
  INSTITUTE_INFO,
  LEADERSHIP,
} from "@/data/instituteInfo";
import type { IDepartment } from "@/types/department";

interface AdministrationProps {
  liveDepartments?: IDepartment[] | null;
}

export function Administration({ liveDepartments }: AdministrationProps) {
  const liveByCode = new Map<string, IDepartment>();
  if (Array.isArray(liveDepartments)) {
    for (const dept of liveDepartments) {
      if (dept.code) {
        liveByCode.set(dept.code.toLowerCase(), dept);
      }
    }
  }

  return (
    <section
      id="administration"
      aria-labelledby="admin-heading"
      className="w-full border-t border-[#E5E7EB] bg-[#F8FAFC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal y={12} className="max-w-2xl">
          <SectionEyebrow index="05" label="Leadership & Council" />
          <h2
            id="admin-heading"
            className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl"
          >
            Institute Administration &amp; Departmental Offices
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#374151]">
            Official administrative leadership and academic departments operating under{" "}
            {INSTITUTE_INFO.name} (Institute Code{" "}
            <span className="font-semibold tabular-nums text-[#0B5D3B]">
              {INSTITUTE_INFO.instituteCode}
            </span>
            ).
          </p>
        </Reveal>

        {/* Executive Leadership — Open 2-Column Split with Hairline Divider */}
        <Reveal delay={0.05} y={12}>
          <ul className="mt-10 grid border-y border-[#E5E7EB] md:grid-cols-2 md:divide-x md:divide-[#E5E7EB]">
            {LEADERSHIP.map((member, idx) => (
              <li
                key={member.name}
                className={`flex flex-col gap-5 py-7 sm:flex-row sm:items-start ${
                  idx === 0 ? "md:pr-10" : "border-t border-[#E5E7EB] md:border-t-0 md:pl-10"
                }`}
              >
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-lg font-bold tracking-wider text-[#111827]">
                  {member.initials}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0B5D3B]">
                      {member.designation}
                    </span>
                    {member.dutyNote && (
                      <span className="rounded-sm bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-semibold text-[#0B5D3B]">
                        {member.dutyNote}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-lg font-bold text-[#111827]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#4B5563]">{member.office}</p>

                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#374151]">
                    {member.phone && (
                      <li>
                        <a
                          href={`tel:${member.phone.replace(/[^+\d]/g, "")}`}
                          className="inline-flex items-center gap-2 tabular-nums transition-colors duration-200 editorial-ease hover:text-[#0B5D3B]"
                        >
                          <Phone
                            className="h-3.5 w-3.5 shrink-0 text-[#0B5D3B]"
                            aria-hidden="true"
                          />
                          <span>{member.phone}</span>
                        </a>
                      </li>
                    )}
                    {member.email && (
                      <li>
                        <a
                          href={`mailto:${member.email}`}
                          className="inline-flex items-center gap-2 transition-colors duration-200 editorial-ease hover:text-[#0B5D3B]"
                        >
                          <Mail
                            className="h-3.5 w-3.5 shrink-0 text-[#0B5D3B]"
                            aria-hidden="true"
                          />
                          <span className="truncate">{member.email}</span>
                        </a>
                      </li>
                    )}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Academic Council & Departmental Offices — Clean Hairline Ledger */}
        <Reveal delay={0.08} y={12} className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#111827] pb-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#111827]">
              Academic Council — Departmental Offices (6 Technologies + Non-Tech)
            </h3>
            <Link
              href="/departments"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5D3B] transition-colors duration-200 editorial-ease hover:text-[#111827]"
            >
              <span>Explore all departments</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </Link>
          </div>

          <ul className="divide-y divide-[#E5E7EB] border-b border-[#E5E7EB]">
            {ALL_DEPARTMENTS.map((dept, idx) => {
              const live = liveByCode.get(dept.code.toLowerCase());
              const headName = live?.head?.user?.name;

              return (
                <li
                  key={dept.slug}
                  className="group flex flex-col justify-between gap-3 px-2 py-4 transition-colors duration-200 editorial-ease hover:bg-white sm:flex-row sm:items-center sm:px-4"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="w-6 shrink-0 text-xs font-bold tabular-nums text-[#9CA3AF] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B]">
                      {dept.isDiplomaTechnology ? String(idx + 1).padStart(2, "0") : "NT"}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h4 className="text-sm font-bold text-[#111827] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B] sm:text-base">
                          {dept.name}
                        </h4>
                        <span className="text-xs font-medium tabular-nums text-[#6B7280]">
                          {dept.isDiplomaTechnology ? `Code ${dept.code}` : "Foundation"}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[13.5px] text-[#4B5563]">
                        {headName
                          ? `Head of Department: ${headName}`
                          : "Office of the Chief Instructor (1st & 2nd Shift)"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-5 pl-10 sm:justify-end sm:pl-0">
                    {dept.isDiplomaTechnology && (
                      <span className="rounded-sm bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[#0B5D3B]">
                        {dept.morningSeats}M + {dept.daySeats}D
                      </span>
                    )}
                    <Link
                      href={`/departments/${dept.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#111827] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B]"
                    >
                      <span>Profile</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
