import Link from "next/link";
import { ArrowRight, Building2, Mail, Phone, ShieldCheck } from "lucide-react";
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
      className="w-full border-t border-slate-200 bg-[#F4F7FB] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
            <span className="h-1.5 w-6 rounded-full bg-emerald-600" aria-hidden="true" />
            Leadership &amp; Academic Council
          </div>
          <h2
            id="admin-heading"
            className="mt-2.5 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl"
          >
            Institute Administration &amp; Departmental Offices
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            Official administrative leadership and academic departments operating under{" "}
            {INSTITUTE_INFO.name} (Institute Code{" "}
            <span className="font-semibold tabular-nums text-[#0B1F3A]">
              {INSTITUTE_INFO.instituteCode}
            </span>
            ).
          </p>
        </div>

        {/* Executive Leadership Grid */}
        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {LEADERSHIP.map((member) => (
            <li
              key={member.name}
              className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-shadow hover:shadow-md sm:flex-row sm:items-start"
            >
              {/* Navy-Gold Institutional Monogram Crest */}
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0B1F3A] via-[#153B6B] to-[#0E4A47] text-lg font-bold tracking-wider text-white ring-2 ring-amber-300/40">
                {member.initials}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#153B6B]">
                    <ShieldCheck className="h-3 w-3 text-emerald-700" aria-hidden="true" />
                    {member.designation}
                  </span>
                  {member.dutyNote && (
                    <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                      {member.dutyNote}
                    </span>
                  )}
                </div>

                <h3 className="mt-2.5 text-lg font-bold text-[#0B1F3A]">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{member.office}</p>

                <ul className="mt-4 space-y-1.5 text-xs text-slate-600 sm:text-sm">
                  {member.phone && (
                    <li>
                      <a
                        href={`tel:${member.phone.replace(/[^+\d]/g, "")}`}
                        className="inline-flex items-center gap-2 tabular-nums transition-colors hover:text-[#153B6B]"
                      >
                        <Phone className="h-3.5 w-3.5 shrink-0 text-[#153B6B]" aria-hidden="true" />
                        <span>{member.phone}</span>
                      </a>
                    </li>
                  )}
                  {member.email && (
                    <li>
                      <a
                        href={`mailto:${member.email}`}
                        className="inline-flex items-center gap-2 transition-colors hover:text-[#153B6B]"
                      >
                        <Mail className="h-3.5 w-3.5 shrink-0 text-[#153B6B]" aria-hidden="true" />
                        <span className="truncate">{member.email}</span>
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            </li>
          ))}
        </ul>

        {/* Academic Council & Departmental Offices */}
        <div className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
              Academic Council — Departmental Offices (6 Technologies + Non-Tech)
            </h3>
            <Link
              href="/departments"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#153B6B] hover:text-[#1D4ED8]"
            >
              Explore all departments
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_DEPARTMENTS.map((dept) => {
              const live = liveByCode.get(dept.code.toLowerCase());
              const headName = live?.head?.user?.name;

              return (
                <li
                  key={dept.slug}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-2xs transition-all hover:border-blue-200 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-[#153B6B]">
                        <Building2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                        {dept.isDiplomaTechnology ? `Code ${dept.code}` : "Foundation Dept."}
                      </span>
                      {dept.isDiplomaTechnology && (
                        <span className="text-xs font-semibold tabular-nums text-emerald-700">
                          {dept.morningSeats} M + {dept.daySeats} D
                        </span>
                      )}
                    </div>

                    <h4 className="mt-2.5 text-base font-bold text-[#0B1F3A]">
                      {dept.name}
                    </h4>

                    <p className="mt-1 text-xs text-slate-600">
                      {headName
                        ? `Head of Department: ${headName}`
                        : "Office of the Chief Instructor (1st & 2nd Shift)"}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                    <span className="tabular-nums text-slate-500">
                      {INSTITUTE_INFO.contact.primaryPhone}
                    </span>
                    <Link
                      href={`/departments/${dept.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#153B6B] hover:text-[#1D4ED8]"
                    >
                      Profile
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
