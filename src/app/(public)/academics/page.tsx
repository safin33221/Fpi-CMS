import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Download,
  FileText,
  ShieldCheck,
} from "lucide-react";

import { AcademicFaqAccordion } from "@/components/module/public/academics/AcademicFaqAccordion";
import { BtebCgpaCalculator } from "@/components/module/public/academics/BtebCgpaCalculator";
import {
  BTEB_GRADING_SCALE,
  EVALUATION_COMPONENTS,
  RESULT_CODE_DECODER,
} from "@/components/module/public/academics/btebAcademicData";
import { CgpaWeightageChart } from "@/components/module/public/academics/CgpaWeightageChart";
import {
  Reveal,
  SectionEyebrow,
} from "@/components/module/public/shared/EditorialMotion";
import { INSTITUTE_INFO } from "@/data/instituteInfo";

export const metadata: Metadata = {
  title: "Academics & BTEB Curriculum",
  description: `Interactive BTEB Academic Guide for ${INSTITUTE_INFO.name}: 4-Year Diploma-in-Engineering structure, TC/TF/PC/PF evaluation, 8-semester CGPA weightage, live CGPA calculator, grading scale, Probidhan-2022/2016 rules, shifts, and syllabus downloads.`,
};

const SEMESTERS = [
  {
    index: "01",
    stage: "Semesters 1 – 2",
    year: "Year 1",
    weightTag: "10% Weight",
    isPeak: false,
    focus: "Engineering Foundations & Basic Workshops",
    details:
      "Mathematics, Applied Physics, Chemistry, English, Engineering Drawing, and introductory technology workshops.",
  },
  {
    index: "02",
    stage: "Semesters 3 – 4",
    year: "Year 2",
    weightTag: "20% Weight",
    isPeak: false,
    focus: "Core Technology Principles",
    details:
      "Foundational departmental theory courses, laboratory experiments, instrumentation, and CAD/drafting fundamentals.",
  },
  {
    index: "03",
    stage: "Semesters 5 – 6",
    year: "Year 3",
    weightTag: "40% Weight",
    isPeak: true,
    focus: "Applied Engineering & Design",
    details:
      "Specialized technology systems, design studio or workshop projects, diagnostics, and estimation.",
  },
  {
    index: "04",
    stage: "Semester 7",
    year: "Year 4",
    weightTag: "20% Weight",
    isPeak: true,
    focus: "Advanced Specialization & Capstone",
    details:
      "Advanced departmental courses, engineering management, and final-year technology project defense.",
  },
  {
    index: "05",
    stage: "Semester 8",
    year: "Year 4",
    weightTag: "10% Weight",
    isPeak: false,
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
      {/* 01. Hero Section — Split Editorial Layout with BTEB Subject Evaluation Panel */}
      <section className="w-full border-b border-[#E5E7EB] bg-[#F8FAFC]">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12 lg:py-16">
          {/* Left: Eyebrow, Headline, Lead, Actions, Meta */}
          <Reveal y={10}>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B7280]">
                <li>
                  <Link
                    href="/"
                    className="transition-colors duration-200 editorial-ease hover:text-[#0B5D3B]"
                  >
                    Home
                  </Link>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <ChevronRight
                    className="h-3.5 w-3.5 text-[#9CA3AF]"
                    aria-hidden="true"
                  />
                  <span
                    className="font-medium text-[#111827]"
                    aria-current="page"
                  >
                    Academics
                  </span>
                </li>
              </ol>
            </nav>

            <SectionEyebrow
              label="Academic Affairs"
              index="01"
              className="mt-6"
            />

            <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-[-0.03em] text-[#111827] sm:text-4xl lg:text-[44px] lg:leading-[1.08]">
              Academics &amp; BTEB Curriculum
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#374151] sm:text-base">
              Your complete academic guide to the{" "}
              <span className="font-semibold text-[#111827]">
                {INSTITUTE_INFO.programTitle}
              </span>{" "}
              regulated by the {INSTITUTE_INFO.affiliation} — covering subject
              evaluation, CGPA weightage, grading rules, and shift schedules.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/departments"
                className="group inline-flex items-center gap-2 rounded-sm bg-[#0B5D3B] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 editorial-ease hover:bg-[#111827]"
              >
                <span>Explore Departments</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </Link>

              <a
                href="#downloads"
                className="group inline-flex items-center gap-2 rounded-sm border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] transition-colors duration-200 editorial-ease hover:border-[#111827] hover:bg-[#F8FAFC]"
              >
                <Download
                  className="h-4 w-4 text-[#0B5D3B] transition-transform duration-200 editorial-ease group-hover:translate-y-[1px]"
                  aria-hidden="true"
                />
                <span>Download Syllabus</span>
              </a>
            </div>

            {/* Hairline Meta Strip */}
            <div className="mt-7 border-t border-[#E5E7EB] pt-4">
              <p className="text-xs font-medium tracking-wide tabular-nums text-[#4B5563]">
                Duration: 4 Years (8 Semesters) &bull; Shifts: Morning &amp; Day
                &bull; Institute Code: {INSTITUTE_INFO.instituteCode}
              </p>
            </div>
          </Reveal>

          {/* Right: Open Visual Summary Panel — Crisp White Surface, Zero Dark Box */}
          <Reveal delay={0.06} y={12}>
            <div className="border border-[#E5E7EB] bg-white">
              <div className="flex items-center justify-between gap-3 border-b border-[#E5E7EB] px-5 py-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B5D3B]">
                    BTEB Assessment Breakdown
                  </p>
                  <h2 className="mt-0.5 text-base font-bold text-[#111827]">
                    How Each Subject Is Evaluated (BTEB)
                  </h2>
                </div>
                <span className="shrink-0 rounded-sm bg-[#F8FAFC] px-2 py-1 text-[11px] font-semibold tabular-nums text-[#374151] border border-[#E5E7EB]">
                  4 Components
                </span>
              </div>

              <div className="grid grid-cols-1 gap-px bg-[#E5E7EB] sm:grid-cols-2">
                {EVALUATION_COMPONENTS.map((comp) => (
                  <div key={comp.code} className="bg-white p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-sm bg-[#ECFDF5] px-2 py-0.5 text-xs font-bold tracking-wider tabular-nums text-[#0B5D3B]">
                        {comp.code}
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
                        {comp.category}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-sm font-bold text-[#111827]">
                      {comp.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                      {comp.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Highlighted #0B5D3B Pass Requirement Note */}
              <div className="flex items-start gap-2.5 border-t border-[#E5E7EB] bg-[#ECFDF5] px-5 py-3.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D3B]"
                  aria-hidden="true"
                />
                <p className="text-xs font-semibold leading-relaxed text-[#0B5D3B] sm:text-[13px]">
                  <span className="tabular-nums">40%</span> minimum pass mark
                  required in each component (TC, TF, PC &amp; PF) separately to
                  pass a subject.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 02. Official BTEB 8-Semester CGPA Weightage */}
      <section
        id="cgpa-weightage"
        className="w-full scroll-mt-24 border-b border-[#E5E7EB] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={12} className="max-w-2xl">
            <SectionEyebrow index="02" label="CGPA Weightage" />
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl">
              Official BTEB 8-Semester CGPA Weightage
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#374151]">
              Not every semester carries equal weight toward your final Diploma
              CGPA. Semesters{" "}
              <span className="font-semibold text-[#0B5D3B] tabular-nums">
                5, 6, and 7 account for 60%
              </span>{" "}
              of your final score combined — making your 3rd and 4th years the
              most decisive phase.
            </p>
          </Reveal>

          <Reveal delay={0.06} y={12} className="mt-8">
            <CgpaWeightageChart />
          </Reveal>
        </div>
      </section>

      {/* 03. Interactive Mini-Tool: Live BTEB CGPA Calculator */}
      <section
        id="cgpa-calculator"
        className="w-full scroll-mt-24 border-b border-[#E5E7EB] bg-[#F8FAFC] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={12} className="max-w-2xl">
            <SectionEyebrow index="03" label="Interactive Tool" />
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl">
              Live BTEB CGPA Calculator
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#374151]">
              Enter your completed semester GPAs below to calculate your
              official weighted Diploma-in-Engineering CGPA and automatic letter
              grade — works for both final 8-semester transcripts and
              in-progress provisional estimates.
            </p>
          </Reveal>

          <Reveal delay={0.06} y={12} className="mt-8">
            <BtebCgpaCalculator />
          </Reveal>
        </div>
      </section>

      {/* 04. Grading Scale & Result Code Decoder + Probidhan Comparison */}
      <section
        id="grading"
        className="w-full scroll-mt-24 border-b border-[#E5E7EB] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={12} className="max-w-2xl">
            <SectionEyebrow index="04" label="Grading &amp; Promotion Rules" />
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl">
              Grading Scale &amp; Result Code Decoder
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#374151]">
              Official BTEB 4.00 grade point conversion alongside practical
              explanations of referred subject codes and semester promotion
              thresholds under Probidhan-2022 and Probidhan-2016.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12">
            {/* Left Column: Official BTEB Grading Scale Table */}
            <Reveal delay={0.04} y={12}>
              <div className="border border-[#E5E7EB] bg-white">
                <div className="flex items-center justify-between gap-2 border-b border-[#E5E7EB] bg-[#F8FAFC] px-5 py-3.5">
                  <h3 className="text-sm font-bold text-[#111827]">
                    Official BTEB Grading Scale
                  </h3>
                  <span className="text-xs font-semibold tabular-nums text-[#0B5D3B]">
                    4.00 Scale
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#E5E7EB] bg-white text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
                        <th scope="col" className="px-5 py-3">
                          Letter Grade
                        </th>
                        <th scope="col" className="px-5 py-3">
                          Marks Interval
                        </th>
                        <th scope="col" className="px-5 py-3 text-right">
                          Grade Point
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB]">
                      {BTEB_GRADING_SCALE.map((row) => (
                        <tr
                          key={row.grade}
                          className={`transition-colors duration-150 editorial-ease ${
                            row.isFail
                              ? "bg-[#FFF1F2]/70"
                              : row.grade === "A+"
                                ? "bg-[#ECFDF5]/60"
                                : "hover:bg-[#F8FAFC]"
                          }`}
                        >
                          <td className="px-5 py-2.5 font-bold tabular-nums">
                            <span
                              className={
                                row.isFail
                                  ? "text-[#BE123C]"
                                  : row.grade === "A+"
                                    ? "text-[#0B5D3B]"
                                    : "text-[#111827]"
                              }
                            >
                              {row.grade}
                            </span>
                          </td>
                          <td className="px-5 py-2.5 tabular-nums text-[#374151]">
                            {row.marksRange}
                          </td>
                          <td className="px-5 py-2.5 text-right font-semibold tabular-nums text-[#111827]">
                            {row.gradePoint}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Result Code Decoder + Probidhan-2022 vs 2016 */}
            <Reveal delay={0.08} y={12} className="space-y-8">
              {/* Referred Code Decoder */}
              <div>
                <h3 className="text-base font-bold text-[#111827]">
                  Referred &amp; Result Sheet Code Decoder
                </h3>
                <p className="mt-1 text-[13.5px] text-[#4B5563]">
                  When a subject appears in the referred list on your BTEB
                  result sheet, the suffix tag identifies the exact component to
                  retake:
                </p>

                <div className="mt-4 grid gap-px border border-[#E5E7EB] bg-[#E5E7EB] sm:grid-cols-2">
                  {RESULT_CODE_DECODER.map((item) => (
                    <div key={item.code} className="bg-white p-4">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex rounded-sm border border-[#0B5D3B]/20 bg-[#ECFDF5] px-2 py-0.5 font-mono text-xs font-bold text-[#0B5D3B]">
                          {item.code}
                        </span>
                        <h4 className="text-sm font-bold text-[#111827]">
                          {item.title}
                        </h4>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#374151]">
                        {item.meaning}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                        {item.action}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Probidhan-2022 vs Probidhan-2016 Promotion Comparison */}
              <div id="probidhan" className="scroll-mt-24">
                <h3 className="text-base font-bold text-[#111827]">
                  Semester Promotion Rules: Probidhan-2022 vs. Probidhan-2016
                </h3>
                <div className="mt-4 grid gap-px border border-[#E5E7EB] bg-[#E5E7EB] sm:grid-cols-2">
                  {/* Probidhan-2022 */}
                  <div className="bg-white p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-sm bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#0B5D3B]">
                        Current Standard
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-base font-bold text-[#111827]">
                      Probidhan-2022
                    </h4>
                    <p className="text-xs font-medium text-[#0B5D3B]">
                      Revised Clause 5.0
                    </p>

                    <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#374151]">
                      <li className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B5D3B]"
                          aria-hidden="true"
                        />
                        <span>
                          <strong className="font-semibold text-[#111827]">
                            Sem 1–5:
                          </strong>{" "}
                          &ge;2 subjects passed ={" "}
                          <span className="font-semibold text-[#0B5D3B]">
                            Promoted
                          </span>
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B5D3B]"
                          aria-hidden="true"
                        />
                        <span>
                          <strong className="font-semibold text-[#111827]">
                            Sem 6:
                          </strong>{" "}
                          &ge;2 passed &amp; &le;12 total backlogs ={" "}
                          <span className="font-semibold text-[#0B5D3B]">
                            Promoted
                          </span>
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B5D3B]"
                          aria-hidden="true"
                        />
                        <span>
                          <strong className="font-semibold text-[#111827]">
                            Sem 7 &rarr; 8:
                          </strong>{" "}
                          Promoted to mandatory Industrial Attachment
                        </span>
                      </li>
                    </ul>
                  </div>

                  {/* Probidhan-2016 */}
                  <div className="bg-[#F8FAFC] p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-sm bg-[#E5E7EB] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#374151]">
                        Legacy Reference
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-base font-bold text-[#111827]">
                      Probidhan-2016
                    </h4>
                    <p className="text-xs font-medium text-[#6B7280]">
                      Prior Cohorts &amp; Irregular Examinees
                    </p>

                    <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#374151]">
                      <li className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B7280]"
                          aria-hidden="true"
                        />
                        <span>
                          <strong className="font-semibold text-[#111827]">
                            &le;3 referred subjects:
                          </strong>{" "}
                          Promoted to the next semester with referred status
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B7280]"
                          aria-hidden="true"
                        />
                        <span>
                          <strong className="font-semibold text-[#111827]">
                            4+ referred subjects:
                          </strong>{" "}
                          Dropped — must repeat the semester before advancing
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 05. 4-Year Diploma Structure — Flush Shared-Border 5-Column Architectural Timeline */}
      <section
        id="structure"
        className="w-full scroll-mt-24 border-b border-[#E5E7EB] bg-[#F8FAFC] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={12} className="max-w-2xl">
            <SectionEyebrow index="05" label="Program Structure" />
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl">
              4-Year Diploma-in-Engineering Roadmap
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#374151]">
              Each academic year consists of two six-month semesters. Students
              complete seven campus-based semesters followed by an
              industry-embedded 8th semester.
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
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      {item.stage}
                    </p>
                    <span
                      className={`rounded-sm px-1.5 py-0.5 text-[10px] font-semibold tabular-nums ${
                        item.isPeak
                          ? "bg-[#ECFDF5] text-[#0B5D3B]"
                          : "bg-[#F3F4F6] text-[#4B5563]"
                      }`}
                    >
                      {item.weightTag}
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-[#111827]">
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

      {/* 06 & 07. Academic Calendar & Two-Shift Operations — Open Ledger Split */}
      <section
        id="calendar"
        className="w-full scroll-mt-24 border-b border-[#E5E7EB] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          {/* Calendar Ledger */}
          <Reveal y={12}>
            <SectionEyebrow index="06" label="Academic Calendar" />
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827]">
              Semester Cycle &amp; Assessment Timeline
            </h2>

            <ul className="mt-7 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {CALENDAR_MILESTONES.map((row) => (
                <li key={row.phase} className="py-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#111827]">
                      {row.phase}
                    </p>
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
            <div id="routine" className="scroll-mt-24">
              <SectionEyebrow index="07" label="Class Routine &amp; Shifts" />
              <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827]">
                Two-Shift Daily Academic Operations
              </h2>

              <div className="mt-7 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
                {INSTITUTE_INFO.shifts.map((shift) => (
                  <div key={shift.code} className="py-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-[#111827]">
                        {shift.name}
                      </h3>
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
                  Enrolled students and teachers can view their live
                  section-wise class routine and room assignments inside the FPI
                  Smart Campus ERP portal.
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

      {/* 08. Syllabus & Downloads — Clean 2-Column Typographic Directory */}
      <section
        id="downloads"
        className="w-full scroll-mt-24 border-b border-[#E5E7EB] bg-[#F8FAFC] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={12} className="max-w-2xl">
            <SectionEyebrow index="08" label="Official Resources" />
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
                        <p className="mt-1 text-[13.5px] text-[#4B5563]">
                          {item.meta}
                        </p>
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

      {/* 09. Academic FAQ Accordion */}
      <section id="faq" className="w-full scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-14">
            <Reveal y={12}>
              <SectionEyebrow index="09" label="Academic FAQ" />
              <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#374151]">
                Quick answers to the most common questions from BTEB
                Diploma-in-Engineering students and guardians regarding CGPA,
                shifts, result codes, and industrial attachment.
              </p>

              <div className="mt-6 border-l-2 border-[#0B5D3B] bg-[#F8FAFC] px-4 py-3.5">
                <p className="text-xs leading-relaxed text-[#4B5563]">
                  Need official academic guidance or transcript verification?
                </p>
                <Link
                  href="/contact"
                  className="group mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B5D3B] transition-colors duration-200 editorial-ease hover:text-[#111827]"
                >
                  <span>Contact Academic Office</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.06} y={12}>
              <AcademicFaqAccordion />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
