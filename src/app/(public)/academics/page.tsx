import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Clock,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
} from "lucide-react";

import { PublicPageHeader } from "@/components/module/public/shared/PublicPageHeader";
import { INSTITUTE_INFO } from "@/data/instituteInfo";

export const metadata: Metadata = {
  title: "Academics",
  description: `4-Year Diploma-in-Engineering academic structure, BTEB Probidhan-2022/2016 overview, academic calendar, shift routines, and syllabus downloads at ${INSTITUTE_INFO.name}.`,
};

const SEMESTERS = [
  {
    stage: "Semesters 1 – 2 (Year 1)",
    focus: "Engineering Foundations & Basic Workshops",
    details:
      "Mathematics, Applied Physics, Chemistry, English, Engineering Drawing, and introductory technology workshops.",
  },
  {
    stage: "Semesters 3 – 4 (Year 2)",
    focus: "Core Technology Principles",
    details:
      "Foundational departmental theory courses, laboratory experiments, instrumentation, and CAD/drafting fundamentals.",
  },
  {
    stage: "Semesters 5 – 6 (Year 3)",
    focus: "Applied Engineering & Design",
    details:
      "Specialized technology systems, design studio or workshop projects, diagnostics, and estimation.",
  },
  {
    stage: "Semester 7 (Year 4)",
    focus: "Advanced Specialization & Capstone Project",
    details:
      "Advanced departmental courses, engineering management, and final-year technology project defense.",
  },
  {
    stage: "Semester 8 (Year 4)",
    focus: "Mandatory Industrial Attachment (12–16 Weeks)",
    details:
      "Full-time supervised industrial training in government agencies, power stations, construction firms, or tech enterprises.",
  },
];

const CALENDAR_MILESTONES = [
  { phase: "Odd Semesters (1st, 3rd, 5th, 7th)", period: "July – December", note: "Classes, mid-term assessments & BTEB board exams" },
  { phase: "Even Semesters (2nd, 4th, 6th, 8th)", period: "January – June", note: "Classes, workshop practicals & industrial attachment" },
  { phase: "Continuous Assessment (TC / PC)", period: "Throughout Semester", note: "Class tests, quizzes, lab reports & attendance" },
  { phase: "Board Final Examinations (TF / PF)", period: "End of Each Semester", note: "Conducted centrally under BTEB regulations" },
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
        title="Academics & BTEB Curriculum"
        description={`${INSTITUTE_INFO.programTitle} regulated by the ${INSTITUTE_INFO.affiliation}. Structured for balanced theoretical rigor and practical workshop competence.`}
        breadcrumbs={[{ label: "Academics" }]}
        meta={`Duration: 4 Years (8 Semesters) • Shifts: Morning & Day • Institute Code: ${INSTITUTE_INFO.instituteCode}`}
      />

      {/* 4-Year Diploma Structure */}
      <section
        id="structure"
        className="w-full border-b border-slate-200 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1E3A5F]">
              Program Structure
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              4-Year Diploma-in-Engineering Roadmap
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Each academic year consists of two six-month semesters. Students complete seven
              campus-based semesters followed by an industry-embedded 8th semester.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {SEMESTERS.map((item) => (
              <div
                key={item.stage}
                className="flex flex-col rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#1E3A5F]">
                  {item.stage}
                </span>
                <h3 className="mt-2 text-sm font-bold text-[#0F172A]">
                  {item.focus}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BTEB Probidhan Overview */}
      <section
        id="probidhan"
        className="w-full border-b border-slate-200 bg-[#F8FAFC] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1E3A5F]">
              Curriculum Regulations
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              BTEB Probidhan-2022 &amp; Probidhan-2016 Overview
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-[#1E3A5F]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#0F172A]">
                  Probidhan-2022 (Current Standard)
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Adopted for current intakes across all Diploma-in-Engineering technologies.
                Emphasizes competency-based practical training, updated digital and industrial
                modules, continuous assessment (TC/PC), and GPA/CGPA grading on a 4.00 scale.
              </p>
              <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                <li>• 60% practical &amp; workshop orientation across core technical courses</li>
                <li>• Standardized 4.00 CGPA scale with mandatory 8th-semester attachment</li>
                <li>• Modernized Computer Science &amp; Technology (CST) and Architecture tracks</li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-5 w-5 text-[#1E3A5F]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#0F172A]">
                  Probidhan-2016 (Legacy &amp; Backlog Reference)
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Applicable to prior cohorts and irregular/referred examinees completing remaining
                credits under the 2016 BTEB examination framework.
              </p>
              <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                <li>• Governed by BTEB transitional credit &amp; referred-subject rules</li>
                <li>• Official archived syllabus available via Bangladesh Technical Education Board</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Calendar & Shift Routine */}
      <section
        id="calendar"
        className="w-full border-b border-slate-200 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
          {/* Calendar */}
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1E3A5F]">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              Academic Calendar
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A]">
              Semester Cycle &amp; Assessment Timeline
            </h2>

            <div className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {CALENDAR_MILESTONES.map((row) => (
                <div key={row.phase} className="p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#0F172A]">{row.phase}</p>
                    <span className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[#1E3A5F]">
                      {row.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{row.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Shift Routine */}
          <div id="routine">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1E3A5F]">
              <Clock className="h-4 w-4" aria-hidden="true" />
              Class Routine &amp; Shifts
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A]">
              Two-Shift Daily Academic Operations
            </h2>

            <div className="mt-6 space-y-4">
              {INSTITUTE_INFO.shifts.map((shift) => (
                <div
                  key={shift.code}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[#0F172A]">{shift.name}</h3>
                    <span className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[#1E3A5F]">
                      {shift.seats} Annual Seats
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-semibold tabular-nums text-slate-700">
                    {shift.schedule}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {shift.description}
                  </p>
                </div>
              ))}

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-xs leading-relaxed text-slate-600">
                  Enrolled students and teachers can view their live section-wise class routine
                  and room assignments inside the FPI Smart Campus ERP portal.
                </p>
                <Link
                  href="/login"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A5F] hover:text-[#0F172A]"
                >
                  Sign in to view live class routine
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Syllabus & Downloads */}
      <section id="downloads" className="w-full bg-[#F8FAFC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1E3A5F]">
              Official Resources
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A]">
              Syllabus, Forms &amp; Academic Downloads
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {DOWNLOAD_RESOURCES.map((item) => {
              const inner = (
                <>
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#1E3A5F]">
                      {item.internal ? (
                        <FileText className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Download className="h-4 w-4" aria-hidden="true" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#0F172A] group-hover:text-[#1E3A5F]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">{item.meta}</p>
                    </div>
                  </div>
                  {item.internal ? (
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#1E3A5F]" />
                  ) : (
                    <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#1E3A5F]" />
                  )}
                </>
              );

              if (item.internal) {
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#1E3A5F]/40"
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
                  className="group flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#1E3A5F]/40"
                >
                  {inner}
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
