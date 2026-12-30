import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  FileText,
  Mail,
  Phone,
} from "lucide-react";

import { DepartmentVisualImage } from "@/components/module/public/departments/DepartmentVisualImage";
import {
  Reveal,
  SectionEyebrow,
} from "@/components/module/public/shared/EditorialMotion";
import { getDepartmentRichContent } from "@/data/departmentsData";
import {
  ALL_DEPARTMENTS,
  getDepartmentBySlug,
  INSTITUTE_INFO,
} from "@/data/instituteInfo";
import { getCookies } from "@/services/auth/tokenHandler";
import { getAllDepartment } from "@/services/department/getDepartment";
import type { IDepartment } from "@/types/department";

interface DepartmentDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_DEPARTMENTS.map((dept) => ({ slug: dept.slug }));
}

export async function generateMetadata({
  params,
}: DepartmentDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const department = getDepartmentBySlug(slug);
  const rich = getDepartmentRichContent(slug);

  if (!department) {
    return { title: "Department Not Found" };
  }

  return {
    title: department.name,
    description: rich
      ? `${department.name} at ${INSTITUTE_INFO.name} — ${rich.tagline}`
      : `${department.name} at ${INSTITUTE_INFO.name} — ${department.summary}`,
  };
}

export default async function DepartmentDetailPage({
  params,
}: DepartmentDetailPageProps) {
  const { slug } = await params;
  const department = getDepartmentBySlug(slug);
  const rich = getDepartmentRichContent(slug);

  if (!department || !rich) {
    notFound();
  }

  const accessToken = await getCookies("accessToken");
  const liveDepartments: IDepartment[] | null = accessToken
    ? await getAllDepartment()
    : null;
  const liveDept = Array.isArray(liveDepartments)
    ? liveDepartments.find(
        (item) => item.code?.toLowerCase() === department.code.toLowerCase()
      )
    : undefined;

  const hasPublicAsset = (src: string) =>
    existsSync(path.join(process.cwd(), "public", src.replace(/^\/+/, "")));

  const metrics = department.isDiplomaTechnology
    ? [
        {
          label: "Annual Seats",
          value: String(department.totalSeats),
          subtext: `${department.morningSeats} Morning + ${department.daySeats} Day`,
          accent: true,
        },
        {
          label: "Program Duration",
          value: "4 Years",
          subtext: "8 Semesters (BTEB Probidhan)",
          accent: false,
        },
        {
          label: "Shift Groups",
          value: department.totalSeats === 200 ? "A & B" : "Single",
          subtext: department.groups,
          accent: false,
        },
        {
          label: "8th Semester",
          value: "Attachment",
          subtext: "12–16 Weeks Industrial Training",
          accent: true,
        },
      ]
    : [
        {
          label: "Academic Scope",
          value: "All 6 Tech",
          subtext: "Supports 1st & 2nd Shift Students",
          accent: true,
        },
        {
          label: "Core Semesters",
          value: "Sem 1 – 4",
          subtext: "Foundational Sciences & Humanities",
          accent: false,
        },
        {
          label: "Dedicated Labs",
          value: String(department.labsAndWorkshops.length),
          subtext: "Physics, Chemistry & Communication",
          accent: false,
        },
        {
          label: "Higher Study Prep",
          value: "DUET Core",
          subtext: "Math, Physics, Chemistry & English",
          accent: true,
        },
      ];

  return (
    <div className="bg-white">
      {/* 1. Asymmetric Split Editorial Hero */}
      <section className="w-full bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.18fr_1fr] lg:gap-14 lg:py-16">
          {/* Left Column (~55%) */}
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
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-[#9CA3AF]" />
                </li>
                <li>
                  <Link
                    href="/departments"
                    className="transition-colors duration-200 editorial-ease hover:text-[#0B5D3B]"
                  >
                    Departments
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-[#9CA3AF]" />
                </li>
                <li className="font-medium text-[#111827]" aria-current="page">
                  {department.name}
                </li>
              </ol>
            </nav>

            <SectionEyebrow
              label={
                department.isDiplomaTechnology
                  ? `Diploma-in-Engineering • BTEB Code ${department.code}`
                  : "Foundation Academic Department"
              }
              className="mt-6"
            />

            <h1 className="mt-3.5 text-3xl font-bold tracking-[-0.03em] text-[#111827] sm:text-4xl lg:text-[44px] lg:leading-[1.08]">
              {department.name}
            </h1>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#374151] sm:text-base">
              {rich.editorialOverview}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="https://btebadmission.gov.bd"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-2 rounded-md bg-[#0B5D3B] px-6 text-sm font-medium text-white transition-colors duration-200 editorial-ease hover:bg-[#094A2F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5D3B] focus-visible:ring-offset-2"
              >
                <span>Apply for Admission</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </a>

              <Link
                href="/academics#downloads"
                className="group inline-flex h-11 items-center gap-2 rounded-md border border-[#D1D5DB] bg-white px-5 text-sm font-medium text-[#111827] transition-colors duration-200 editorial-ease hover:border-[#0B5D3B] hover:bg-[#F8FAFC] hover:text-[#0B5D3B]"
              >
                <FileText
                  className="h-4 w-4 text-[#6B7280] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B]"
                  aria-hidden="true"
                />
                <span>Syllabus &amp; Routine</span>
              </Link>
            </div>
          </Reveal>

          {/* Right Column (~45%): Clean Unobstructed Department Hero Image */}
          <Reveal delay={0.06} y={10}>
            <DepartmentVisualImage
              src={rich.visuals[0].src}
              alt={rich.visuals[0].alt}
              label={`${department.shortName} Lab`}
              exists={hasPublicAsset(rich.visuals[0].src)}
              aspectClass="aspect-[4/3]"
              priority
              sizes="(max-width: 1024px) 100vw, 46vw"
            />
          </Reveal>
        </div>
      </section>

      {/* Open Typographic Metrics Strip (No Boxed Cards) */}
      <section
        aria-label="Department key metrics"
        className="w-full border-y border-[#E5E7EB] bg-[#F8FAFC]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={10}>
            <dl className="grid grid-cols-1 divide-y divide-[#E5E7EB] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {metrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`py-6 sm:py-8 ${
                    idx === 0
                      ? "lg:pr-8"
                      : idx === metrics.length - 1
                        ? "lg:pl-8"
                        : "lg:px-8"
                  } ${
                    idx % 2 === 1
                      ? "sm:border-l sm:border-[#E5E7EB] sm:pl-8 lg:border-l-0"
                      : "sm:pr-8 lg:pr-8"
                  } ${
                    idx >= 2 ? "sm:border-t sm:border-[#E5E7EB] lg:border-t-0" : ""
                  }`}
                >
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                    {metric.label}
                  </dt>
                  <dd
                    className={`mt-2 text-2xl font-bold leading-none tracking-[-0.025em] tabular-nums sm:text-[30px] ${
                      metric.accent ? "text-[#0B5D3B]" : "text-[#111827]"
                    }`}
                  >
                    {metric.value}
                  </dd>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#4B5563]">
                    {metric.subtext}
                  </p>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* 2. Industry Value & Future Demand (Open 2-Column Editorial Split) */}
      <section className="w-full border-b border-[#E5E7EB] bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[320px_1fr] lg:items-start lg:gap-16">
          <Reveal y={10} className="lg:sticky lg:top-28">
            <SectionEyebrow index="01" label="Industry Value" />
            <h2 className="mt-3.5 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl">
              Why This Field Matters
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
              {rich.tagline}
            </p>
          </Reveal>

          <Reveal delay={0.05} y={10}>
            <ol className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {rich.industryHighlights.map((item, idx) => (
                <li
                  key={item.title}
                  className="grid gap-3 py-6 sm:grid-cols-[52px_1fr] sm:gap-5"
                >
                  <span className="text-xl font-bold tracking-tight tabular-nums text-[#0B5D3B]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#111827] sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-[#374151]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* 3. Career Opportunities & Job Fields (Structured 2-Column Directory) */}
      <section className="w-full border-b border-[#E5E7EB] bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={10} className="max-w-2xl">
            <SectionEyebrow index="02" label="Career Opportunities" />
            <h2 className="mt-3.5 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl">
              {department.isDiplomaTechnology
                ? "Job Roles & Employment Sectors"
                : "Academic & Professional Foundations"}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#374151]">
              {department.isDiplomaTechnology
                ? `Verified public-sector cadres and private industry tracks open to ${department.name} diploma graduates.`
                : "Core competencies developed through the Non-Tech curriculum across all six engineering technologies."}
            </p>
          </Reveal>

          <Reveal delay={0.05} y={10}>
            <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-14">
              {/* Public / Govt. Sector */}
              <div>
                <div className="flex items-center justify-between border-b-2 border-[#111827] pb-3">
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#111827]">
                    {department.isDiplomaTechnology
                      ? "Government & Public Sector Roles"
                      : "Academic & Competitive Readiness"}
                  </h3>
                  <span className="text-xs font-semibold tabular-nums text-[#0B5D3B]">
                    Public
                  </span>
                </div>

                <ul className="divide-y divide-[#E5E7EB] border-b border-[#E5E7EB]">
                  {rich.publicSectorRoles.map((role) => (
                    <li
                      key={role.title}
                      className="group px-2 py-4 transition-colors duration-200 editorial-ease hover:bg-white"
                    >
                      <p className="text-[15px] font-semibold text-[#111827] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B]">
                        {role.title}
                      </p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#4B5563]">
                        {role.sectorHint}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Private / Industry / Global */}
              <div>
                <div className="flex items-center justify-between border-b-2 border-[#0B5D3B] pb-3">
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#111827]">
                    {department.isDiplomaTechnology
                      ? "Private Industry & Global Opportunities"
                      : "Workplace & Leadership Readiness"}
                  </h3>
                  <span className="text-xs font-semibold tabular-nums text-[#0B5D3B]">
                    Industry
                  </span>
                </div>

                <ul className="divide-y divide-[#E5E7EB] border-b border-[#E5E7EB]">
                  {rich.privateSectorRoles.map((role) => (
                    <li
                      key={role.title}
                      className="group px-2 py-4 transition-colors duration-200 editorial-ease hover:bg-white"
                    >
                      <p className="text-[15px] font-semibold text-[#111827] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B]">
                        {role.title}
                      </p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#4B5563]">
                        {role.sectorHint}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Core Skills & Tools Mastered (Clean Flat Tags — No Rainbow) */}
          <Reveal delay={0.08} y={10} className="mt-12 border-t border-[#E5E7EB] pt-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B7280]">
              Core Skills &amp; Tools Mastered
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {rich.coreSkills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-sm border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#111827] transition-colors duration-200 editorial-ease hover:border-[#0B5D3B] hover:bg-[#ECFDF5] hover:text-[#0B5D3B]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 4. Visual Lab & Practical Showcase (3-Image Gallery + Workshops & Faculty Ledger) */}
      <section className="w-full border-b border-[#E5E7EB] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={10} className="max-w-2xl">
            <SectionEyebrow index="03" label="Practical Showcase" />
            <h2 className="mt-3.5 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl">
              Laboratories, Equipment &amp; Practical Environment
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#374151]">
              Hands-on training environments where students translate BTEB theory into measurable
              engineering competence.
            </p>
          </Reveal>

          {/* 3-Image Editorial Gallery */}
          <Reveal delay={0.05} y={10} className="mt-10">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {rich.visuals.map((visual, idx) => (
                <DepartmentVisualImage
                  key={visual.src}
                  src={visual.src}
                  alt={visual.alt}
                  caption={visual.caption}
                  label={`${department.shortName} • 0${idx + 1}`}
                  exists={hasPublicAsset(visual.src)}
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  hoverZoom
                />
              ))}
            </div>
          </Reveal>

          {/* Compact 2-Column Ledger: Workshops & Departmental Office */}
          <Reveal delay={0.08} y={10}>
            <div className="mt-14 grid gap-10 border-t border-[#E5E7EB] pt-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#111827]">
                  Dedicated Workshops &amp; Core Curriculum
                </h3>
                <div className="mt-4 grid gap-8 sm:grid-cols-2">
                  <ul className="space-y-2.5 text-sm text-[#374151]">
                    {department.labsAndWorkshops.map((lab) => (
                      <li key={lab} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B5D3B]"
                          aria-hidden="true"
                        />
                        <span>{lab}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-2.5 text-sm text-[#374151]">
                    {department.coreSubjects.slice(0, 4).map((subject) => (
                      <li key={subject} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D3B]"
                          aria-hidden="true"
                        />
                        <span>{subject}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-[#E5E7EB] pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#111827]">
                  Departmental Office &amp; Faculty
                </h3>
                <div className="mt-4 space-y-2.5 text-sm text-[#374151]">
                  {liveDept?.head?.user?.name ? (
                    <p>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#0B5D3B]">
                        Head of Department:
                      </span>{" "}
                      <strong className="text-[#111827]">{liveDept.head.user.name}</strong>
                    </p>
                  ) : (
                    <p className="leading-relaxed text-[#4B5563]">
                      Led by Chief Instructors, Senior Instructors, Junior Instructors, and
                      Craft Instructors appointed by DTE for both Morning and Day shifts.
                    </p>
                  )}

                  {liveDept?.morningCi?.user?.name && (
                    <p>
                      <strong className="text-[#111827]">1st Shift CI:</strong>{" "}
                      {liveDept.morningCi.user.name}
                    </p>
                  )}
                  {liveDept?.dayCi?.user?.name && (
                    <p>
                      <strong className="text-[#111827]">2nd Shift CI:</strong>{" "}
                      {liveDept.dayCi.user.name}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-sm">
                    <a
                      href={`tel:${INSTITUTE_INFO.contact.primaryPhone}`}
                      className="inline-flex items-center gap-1.5 tabular-nums text-[#374151] transition-colors duration-200 editorial-ease hover:text-[#0B5D3B]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#0B5D3B]" aria-hidden="true" />
                      {INSTITUTE_INFO.contact.primaryPhone}
                    </a>
                    <a
                      href={`mailto:${INSTITUTE_INFO.contact.email}`}
                      className="inline-flex items-center gap-1.5 text-[#374151] transition-colors duration-200 editorial-ease hover:text-[#0B5D3B]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#0B5D3B]" aria-hidden="true" />
                      {INSTITUTE_INFO.contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. 4-Stage Learning Roadmap (Connected Horizontal Timeline — NO Heavy Cards) */}
      <section className="w-full border-b border-[#E5E7EB] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={10} className="max-w-2xl">
            <SectionEyebrow index="04" label="Learning Roadmap" />
            <h2 className="mt-3.5 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl">
              4-Stage Academic Progression
            </h2>
          </Reveal>

          <Reveal delay={0.05} y={10} className="mt-12">
            <div className="relative">
              {/* Horizontal Connecting Line (Desktop) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 top-[15px] hidden h-px bg-[#E5E7EB] lg:block"
              />

              <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                {rich.learningRoadmap.map((stage) => (
                  <li key={stage.step} className="relative">
                    <div className="flex items-center gap-3">
                      <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#0B5D3B] bg-white text-xs font-bold tabular-nums text-[#0B5D3B]">
                        {stage.step}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0B5D3B]">
                        {stage.semesters}
                      </span>
                    </div>

                    <h3 className="mt-5 text-base font-bold text-[#111827]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      {stage.milestone}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Bottom CTA Band — Higher Study Pathways & Next Steps */}
      <section className="w-full bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal y={10}>
            <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-14">
              <div>
                <SectionEyebrow index="05" label="Higher Study & Next Steps" />
                <h2 className="mt-3.5 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-3xl">
                  DUET, B.Sc. Engineering &amp; Lifelong Progression
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#374151]">
                  {rich.higherStudyPathways.summary}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-[#374151]">
                  {rich.higherStudyPathways.options.map((option) => (
                    <li key={option} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D3B]"
                        aria-hidden="true"
                      />
                      <span>{option}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
                <a
                  href="https://btebadmission.gov.bd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#0B5D3B] px-6 text-sm font-medium text-white transition-colors duration-200 editorial-ease hover:bg-[#094A2F]"
                >
                  <span>Apply on BTEB Admission Portal</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                    aria-hidden="true"
                  />
                </a>

                <Link
                  href="/departments"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-md border border-[#D1D5DB] bg-white px-6 text-sm font-medium text-[#111827] transition-colors duration-200 editorial-ease hover:border-[#0B5D3B] hover:text-[#0B5D3B]"
                >
                  <ArrowLeft
                    className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:-translate-x-[3px]"
                    aria-hidden="true"
                  />
                  <span>Explore Other Departments</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
