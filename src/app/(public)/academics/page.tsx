import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Download,
  FileText,
} from "lucide-react";

import {
  Reveal,
  SectionEyebrow,
} from "@/components/module/public/shared/EditorialMotion";
import { PublicPageHeader } from "@/components/module/public/shared/PublicPageHeader";
import { INSTITUTE_INFO } from "@/data/instituteInfo";

export const metadata: Metadata = {
  title: "Academics",
  description: `4-Year Diploma-in-Engineering academic structure, BTEB Probidhan-2022/2016 overview, academic calendar, shift routines, and syllabus downloads at ${INSTITUTE_INFO.name}.`,
};

const SEMESTERS = [
  {
    index: "01",
    stage: "Semesters 1 – 2",
    year: "Year 1",
    focus: "Engineering Foundations & Basic Workshops",
    details:
      "Mathematics, Applied Physics, Chemistry, English, Engineering Drawing, and introductory technology workshops.",
  },
  {
    index: "02",
    stage: "Semesters 3 – 4",
    year: "Year 2",
    focus: "Core Technology Principles",
    details:
      "Foundational departmental theory courses, laboratory experiments, instrumentation, and CAD/drafting fundamentals.",
  },
  {
    index: "03",
    stage: "Semesters 5 – 6",
    year: "Year 3",
    focus: "Applied Engineering & Design",
    details:
      "Specialized technology systems, design studio or workshop projects, diagnostics, and estimation.",
  },
  {
    index: "04",
    stage: "Semester 7",
    year: "Year 4",
    focus: "Advanced Specialization & Capstone",
    details:
      "Advanced departmental courses, engineering management, and final-year technology project defense.",
  },
  {
    index: "05",
    stage: "Semester 8",
    year: "Year 4",
    focus: "Mandatory Industrial Attachment",
    details:
      "12–16 weeks full-time supervised industrial training in government agencies, power stations, construction firms, or tech enterprises.",
  },
];

const CALENDAR_MILESTONES = [
  {
    phase: "Odd Semesters (1st, 3rd, 5th, 7th)",
    period: "July – December",
    note: "Classes, mid-term assessments & BTEB board exams",
  },
  {
    phase: "Even Semesters (2nd, 4th, 6th, 8th)",
    period: "January – June",
    note: "Classes, workshop practicals & industrial attachment",
  },
  {
    phase: "Continuous Assessment (TC / PC)",
    period: "Throughout Semester",
    note: "Class tests, quizzes, lab reports & attendance",
  },
  {
    phase: "Board Final Examinations (TF / PF)",
    period: "End of Each Semester",
    note: "Conducted centrally under BTEB regulations",
  },
];

const DOWNLOAD_RESOURCES = [
  {
    title: "BTEB Probidhan-2022 Curriculum & Syllabus",
    meta: "Bangladesh Technical Education Board (bteb.gov.bd)",
    href: "https://bteb.gov.bd",
  },
  {
    title: "Official Academic Calendar & Notices",
    meta: "Feni Polytechnic Institute Official Portal (feni.polytech.gov.bd)",
    href: INSTITUTE_INFO.contact.website,
  },
  {
    title: "Diploma-in-Engineering Exam Results Portal",
    meta: "BTEB Online Result Publication",
    href: "https://bteb.gov.bd",
  },
  {
    title: "Student Class Routine & Attendance (ERP)",
    meta: "Sign in to FPI Campus ERP Portal",
    href: "/login",
    internal: true,
  },
];

export default function AcademicsPage() {
  return (
    <div className="bg-white">
      <PublicPageHeader
        eyebrow="Academic Affairs"
        eyebrowIndex="01"
        title="Academics & BTEB Curriculum"
        description={`${INSTITUTE_INFO.programTitle} regulated by the ${INSTITUTE_INFO.affiliation}. Structured for balanced theoretical rigor and practical workshop competence.`}
        breadcrumbs={[{ label: "Academics" }]}
        meta={`Duration: 4 Years (8 Semesters) • Shifts: Morning & Day • Institute Code: ${INSTITUTE_INFO.instituteCode}`}
      />

      {/* 4-Year Diploma Structure — Flush Shared-Border 5-Column Architectural Timeline */}
      <section
        id="structure"
        className="w-full border-b border-[#E5E7EB] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={12} className="max-w-2xl">
            <SectionEyebrow index="02" label="Program Structure" />
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl">
              4-Year Diploma-in-Engineering Roadmap
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#374151]">
              Each academic year consists of two six-month semesters. Students complete seven
              campus-based semesters followed by an industry-embedded 8th semester.
            </p>
          </Reveal>

          <Reveal delay={0.06} y={12} className="mt-10">
            <div className="grid gap-px border border-[#E5E7EB] bg-[#E5E7EB] md:grid-cols-2 lg:grid-cols-5">
              {SEMESTERS.map((item) => (
                <div
                  key={item.stage}
                  className="group relative flex flex-col bg-white p-5 transition-colors duration-200 editorial-ease hover:bg-[#F8FAFC] sm:p-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 top-0 h-[2px] bg-transparent transition-colors duration-200 editorial-ease group-hover:bg-[#0B5D3B]"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tabular-nums text-[#9CA3AF] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B]">
                      {item.index}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0B5D3B]">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                    {item.stage}
                  </p>
                  <h3 className="mt-1.5 text-sm font-bold text-[#111827]">
                    {item.focus}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#4B5563]">
                    {item.details}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* BTEB Probidhan Overview — Open 2-Column Editorial Split */}
      <section
        id="probidhan"
        className="w-full border-b border-[#E5E7EB] bg-[#F8FAFC] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={12} className="max-w-2xl">
            <SectionEyebrow index="03" label="Curriculum Regulations" />
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl">
              BTEB Probidhan-2022 &amp; Probidhan-2016 Overview
            </h2>
          </Reveal>

          <Reveal delay={0.06} y={12}>
            <div className="mt-10 grid gap-10 border-t border-[#E5E7EB] pt-8 md:grid-cols-2 md:divide-x md:divide-[#E5E7EB] md:gap-0">
              <div className="md:pr-12">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-sm bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B5D3B]">
                    Current Standard
                  </span>
                  <h3 className="text-xl font-bold text-[#111827]">Probidhan-2022</h3>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-[#374151]">
                  Adopted for current intakes across all Diploma-in-Engineering technologies.
                  Emphasizes competency-based practical training, updated digital and industrial
                  modules, continuous assessment (TC/PC), and GPA/CGPA grading on a 4.00 scale.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#374151]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D3B]"
                      aria-hidden="true"
                    />
                    <span>60% practical &amp; workshop orientation across core technical courses</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D3B]"
                      aria-hidden="true"
                    />
                    <span>Standardized 4.00 CGPA scale with mandatory 8th-semester attachment</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D3B]"
                      aria-hidden="true"
                    />
                    <span>Modernized Computer Science &amp; Technology (CST) and Architecture tracks</span>
                  </li>
                </ul>
              </div>

              <div className="md:pl-12">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-sm bg-[#F3F4F6] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#374151]">
                    Legacy Reference
                  </span>
                  <h3 className="text-xl font-bold text-[#111827]">Probidhan-2016</h3>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-[#374151]">
                  Applicable to prior cohorts and irregular/referred examinees completing
                  remaining credits under the 2016 BTEB examination framework.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#374151]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7280]"
                      aria-hidden="true"
                    />
                    <span>Governed by BTEB transitional credit &amp; referred-subject rules</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7280]"
                      aria-hidden="true"
                    />
                    <span>
                      Official archived syllabus available via Bangladesh Technical Education
                      Board
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Academic Calendar & Shift Routine — Open Ledger Split */}
      <section
        id="calendar"
        className="w-full border-b border-[#E5E7EB] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          {/* Calendar Ledger */}
          <Reveal y={12}>
            <SectionEyebrow index="04" label="Academic Calendar" />
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827]">
              Semester Cycle &amp; Assessment Timeline
            </h2>

            <ul className="mt-7 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {CALENDAR_MILESTONES.map((row) => (
                <li key={row.phase} className="py-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#111827]">{row.phase}</p>
                    <span className="rounded-sm bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[#0B5D3B]">
                      {row.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4B5563]">
                    {row.note}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Shift Routine Ledger */}
          <Reveal delay={0.06} y={12} className="scroll-mt-24">
            <div id="routine">
              <SectionEyebrow index="05" label="Class Routine & Shifts" />
              <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827]">
                Two-Shift Daily Academic Operations
              </h2>

              <div className="mt-7 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
                {INSTITUTE_INFO.shifts.map((shift) => (
                  <div key={shift.code} className="py-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-[#111827]">{shift.name}</h3>
                      <span className="rounded-sm bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[#0B5D3B]">
                        {shift.seats} Annual Seats
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-semibold tabular-nums text-[#111827]">
                      {shift.schedule}
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4B5563]">
                      {shift.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-l-[3px] border-[#0B5D3B] bg-[#F8FAFC] px-5 py-4">
                <p className="text-sm leading-relaxed text-[#374151]">
                  Enrolled students and teachers can view their live section-wise class routine
                  and room assignments inside the FPI Smart Campus ERP portal.
                </p>
                <Link
                  href="/login"
                  className="group mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5D3B] transition-colors duration-200 editorial-ease hover:text-[#111827]"
                >
                  <span>Sign in to view live class routine</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Syllabus & Downloads — Clean 2-Column Typographic Directory */}
      <section id="downloads" className="w-full bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={12} className="max-w-2xl">
            <SectionEyebrow index="06" label="Official Resources" />
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827]">
              Syllabus, Forms &amp; Academic Downloads
            </h2>
          </Reveal>

          <Reveal delay={0.06} y={12}>
            <div className="mt-8 grid gap-x-12 border-t border-[#E5E7EB] sm:grid-cols-2">
              {DOWNLOAD_RESOURCES.map((item) => {
                const inner = (
                  <div className="flex items-start justify-between gap-4 py-5">
                    <div className="flex items-start gap-3.5">
                      {item.internal ? (
                        <FileText
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D3B]"
                          aria-hidden="true"
                        />
                      ) : (
                        <Download
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D3B]"
                          aria-hidden="true"
                        />
                      )}
                      <div>
                        <p className="text-[15px] font-semibold text-[#111827] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B]">
                          {item.title}
                        </p>
                        <p className="mt-1 text-[13.5px] text-[#4B5563]">{item.meta}</p>
                      </div>
                    </div>

                    {item.internal ? (
                      <ArrowRight
                        className="mt-1 h-4 w-4 shrink-0 text-[#6B7280] transition-transform duration-200 editorial-ease group-hover:translate-x-[3px] group-hover:text-[#0B5D3B]"
                        aria-hidden="true"
                      />
                    ) : (
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-[#6B7280] transition-transform duration-200 editorial-ease group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:text-[#0B5D3B]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );

                if (item.internal) {
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="group block border-b border-[#E5E7EB] px-1 transition-colors duration-200 editorial-ease hover:bg-white"
                    >
                      {inner}
                    </Link>
                  );
                }

                return (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block border-b border-[#E5E7EB] px-1 transition-colors duration-200 editorial-ease hover:bg-white"
                  >
                    {inner}
                  </a>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
