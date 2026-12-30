import Link from "next/link";
import { ArrowRight, Mail, Phone, ShieldCheck } from "lucide-react";
import { INSTITUTE_INFO, LEADERSHIP } from "@/data/instituteInfo";

export function PrincipalMessage() {
  const principal = LEADERSHIP[0];
  const vicePrincipal = LEADERSHIP[1];

  return (
    <section
      aria-labelledby="principal-heading"
      className="w-full border-b border-slate-200/80 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[330px_1fr] lg:items-start lg:gap-12">
          {/* Left: Prestigious Navy & Gold Crest Frame */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md shadow-[#0B1F3A]/5">
            <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#153B6B] to-[#0E4A47] px-6 text-center">
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:18px_18px] opacity-30"
                aria-hidden="true"
              />
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-amber-300/60 bg-white/10 text-xl font-bold tracking-wider text-white shadow-lg backdrop-blur-sm">
                {principal.initials}
              </div>
              <span className="relative mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/20 px-3 py-1 text-[11px] font-semibold text-emerald-100">
                <ShieldCheck className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                Office of the Principal
              </span>
            </div>

            <div className="border-t border-slate-200 bg-white p-5">
              <p className="text-base font-bold text-[#0B1F3A]">{principal.name}</p>
              <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                {principal.designation}, {INSTITUTE_INFO.name}
              </p>

              <div className="mt-4 space-y-2 border-t border-slate-100 pt-3.5 text-xs text-slate-600">
                {principal.phone && (
                  <a
                    href={`tel:${principal.phone.replace(/-/g, "")}`}
                    className="flex items-center gap-2 tabular-nums transition-colors hover:text-[#153B6B]"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#153B6B]" aria-hidden="true" />
                    <span>{principal.phone}</span>
                  </a>
                )}
                {principal.email && (
                  <a
                    href={`mailto:${principal.email}`}
                    className="flex items-center gap-2 transition-colors hover:text-[#153B6B]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#153B6B]" aria-hidden="true" />
                    <span className="truncate">{principal.email}</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right: Institutional Leadership Statement */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                <span className="h-1.5 w-6 rounded-full bg-emerald-600" aria-hidden="true" />
                Principal&apos;s Desk &amp; Administration
              </div>

              <h2
                id="principal-heading"
                className="mt-3 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl"
              >
                Committed to Disciplined Technical &amp; Engineering Education
              </h2>

              <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                {INSTITUTE_INFO.name} ({INSTITUTE_INFO.nameBn}) serves as a premier government
                polytechnic institution in Feni under the {INSTITUTE_INFO.ministry} and{" "}
                {INSTITUTE_INFO.affiliation}. With an annual intake of{" "}
                <span className="font-semibold tabular-nums text-[#0B1F3A]">
                  {INSTITUTE_INFO.intake.totalAnnualSeats.toLocaleString("en-US")}
                </span>{" "}
                students across Morning and Day shifts, the institute focuses on hands-on workshop
                proficiency, laboratory rigor, and industry-ready Diploma-in-Engineering graduates.
              </p>

              <p className="mt-3.5 text-[15px] leading-relaxed text-slate-600">
                Through this official Campus Management Portal, students, guardians, and faculty
                can access verified admission guidelines, departmental profiles, academic schedules,
                and institutional notices alongside our digital ERP services.
              </p>

              {/* Secondary Leadership Card */}
              {vicePrincipal && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-blue-100 bg-gradient-to-r from-[#F4F7FB] to-emerald-50/40 px-5 py-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#153B6B] text-xs font-bold text-white">
                      {vicePrincipal.initials}
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                        {vicePrincipal.designation}{" "}
                        {vicePrincipal.dutyNote ? `(${vicePrincipal.dutyNote})` : ""}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#0B1F3A]">
                        {vicePrincipal.name}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs font-medium text-slate-500">{vicePrincipal.office}</p>
                </div>
              )}
            </div>

            <div className="mt-7">
              <Link
                href="/about#administration"
                className="group inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50/60 px-4 py-2.5 text-sm font-semibold text-[#153B6B] transition-colors hover:border-[#153B6B] hover:bg-[#153B6B] hover:text-white"
              >
                Read full leadership profile
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
