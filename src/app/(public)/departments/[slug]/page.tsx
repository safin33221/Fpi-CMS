import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  Phone,
} from "lucide-react";

import {
  Reveal,
  SectionEyebrow,
} from "@/components/module/public/shared/EditorialMotion";
import { PublicPageHeader } from "@/components/module/public/shared/PublicPageHeader";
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

  if (!department) {
    return { title: "Department Not Found" };
  }

  return {
    title: department.name,
    description: `${department.name} at ${INSTITUTE_INFO.name} — ${department.summary}`,
  };
}

export default async function DepartmentDetailPage({
  params,
}: DepartmentDetailPageProps) {
  const { slug } = await params;
  const department = getDepartmentBySlug(slug);

  if (!department) {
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

  return (
    <div className="bg-white">
      <PublicPageHeader
        eyebrow={
          department.isDiplomaTechnology
            ? `Diploma-in-Engineering • BTEB Code ${department.code}`
            : "Foundation Academic Department"
        }
        title={department.name}
        description={department.overview}
        breadcrumbs={[
          { label: "Departments", href: "/departments" },
          { label: department.name },
        ]}
        meta={
          department.isDiplomaTechnology
            ? `Annual Capacity: ${department.totalSeats} Seats (${department.morningSeats} Morning + ${department.daySeats} Day) • ${department.groups}`
            : department.groups
        }
      />

      <section className="w-full py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-16">
          {/* Main Left Column — Open Hairline-Separated Editorial Sections */}
          <div className="space-y-14">
            {/* Core Subjects */}
            <Reveal y={12}>
              <SectionEyebrow index="01" label="Curriculum" />
              <h2 className="mt-3 text-xl font-bold tracking-[-0.02em] text-[#111827] sm:text-2xl">
                Core Curriculum &amp; Key Subjects
              </h2>
              <ul className="mt-6 grid gap-px border border-[#E5E7EB] bg-[#E5E7EB] sm:grid-cols-2">
                {department.coreSubjects.map((subject, idx) => (
                  <li
                    key={subject}
                    className="flex items-start gap-3 bg-white p-4 text-sm text-[#374151] transition-colors duration-200 editorial-ease hover:bg-[#F8FAFC]"
                  >
                    <span className="mt-0.5 text-xs font-bold tabular-nums text-[#0B5D3B]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="leading-relaxed">{subject}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Workshops & Labs */}
            <Reveal delay={0.04} y={12}>
              <SectionEyebrow index="02" label="Practical Training" />
              <h2 className="mt-3 text-xl font-bold tracking-[-0.02em] text-[#111827] sm:text-2xl">
                Workshops &amp; Laboratory Facilities
              </h2>
              <ul className="mt-6 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB] text-sm text-[#374151]">
                {department.labsAndWorkshops.map((lab, idx) => (
                  <li
                    key={lab}
                    className="flex items-center justify-between gap-4 px-2 py-3.5 transition-colors duration-200 editorial-ease hover:bg-[#F8FAFC]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold tabular-nums text-[#9CA3AF]">
                        L{String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-medium text-[#111827]">{lab}</span>
                    </div>
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B5D3B]" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Career & Progression */}
            <Reveal delay={0.06} y={12}>
              <SectionEyebrow index="03" label="Career Outcomes" />
              <h2 className="mt-3 text-xl font-bold tracking-[-0.02em] text-[#111827] sm:text-2xl">
                Career Pathways &amp; Higher Study
              </h2>
              <ul className="mt-6 space-y-3.5 border-l-[3px] border-[#0B5D3B] pl-5 text-[15px] leading-relaxed text-[#374151]">
                {department.careerPaths.map((path) => (
                  <li key={path} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D3B]"
                      aria-hidden="true"
                    />
                    <span>{path}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Right Sticky Sidebar — Open Specification Ledger */}
          <aside className="space-y-10 lg:sticky lg:top-28">
            {department.isDiplomaTechnology && (
              <Reveal y={12}>
                <h3 className="border-b-2 border-[#111827] pb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#111827]">
                  Shift &amp; Seat Capacity
                </h3>
                <dl className="divide-y divide-[#E5E7EB] border-b border-[#E5E7EB] text-sm">
                  <div className="flex justify-between py-3">
                    <dt className="text-[#6B7280]">1st Shift (Morning)</dt>
                    <dd className="font-bold tabular-nums text-[#111827]">
                      {department.morningSeats} Seats
                    </dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#6B7280]">2nd Shift (Day)</dt>
                    <dd className="font-bold tabular-nums text-[#111827]">
                      {department.daySeats} Seats
                    </dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#6B7280]">Total Annual Intake</dt>
                    <dd className="rounded-sm bg-[#ECFDF5] px-2 py-0.5 font-bold tabular-nums text-[#0B5D3B]">
                      {department.totalSeats} Seats
                    </dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#6B7280]">Group Structure</dt>
                    <dd className="font-medium text-[#111827]">{department.groups}</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#6B7280]">Duration</dt>
                    <dd className="font-medium text-[#111827]">4 Years (8 Semesters)</dd>
                  </div>
                </dl>
              </Reveal>
            )}

            {/* Faculty & Contact Specification */}
            <Reveal delay={0.05} y={12}>
              <h3 className="border-b-2 border-[#111827] pb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#111827]">
                Faculty &amp; Craft Instructors
              </h3>

              <div className="mt-4 space-y-3.5 text-sm text-[#374151]">
                {liveDept?.head?.user?.name ? (
                  <div className="border-l-[3px] border-[#0B5D3B] bg-[#F8FAFC] px-4 py-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B5D3B]">
                      Department Head
                    </p>
                    <p className="mt-0.5 font-bold text-[#111827]">
                      {liveDept.head.user.name}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed text-[#4B5563]">
                    Instruction is led by Chief Instructors, Senior Instructors, Junior
                    Instructors, and Craft Instructors appointed by the Directorate of Technical
                    Education (DTE) for both Morning and Day shifts.
                  </p>
                )}

                {liveDept?.morningCi?.user?.name && (
                  <p className="text-sm text-[#374151]">
                    <strong className="text-[#111827]">1st Shift CI:</strong>{" "}
                    {liveDept.morningCi.user.name}
                  </p>
                )}
                {liveDept?.dayCi?.user?.name && (
                  <p className="text-sm text-[#374151]">
                    <strong className="text-[#111827]">2nd Shift CI:</strong>{" "}
                    {liveDept.dayCi.user.name}
                  </p>
                )}

                <div className="space-y-2 border-t border-[#E5E7EB] pt-4 text-sm">
                  <a
                    href={`tel:${INSTITUTE_INFO.contact.primaryPhone}`}
                    className="flex items-center gap-2 tabular-nums text-[#374151] transition-colors duration-200 editorial-ease hover:text-[#0B5D3B]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#0B5D3B]" aria-hidden="true" />
                    {INSTITUTE_INFO.contact.primaryPhone}
                  </a>
                  <a
                    href={`mailto:${INSTITUTE_INFO.contact.email}`}
                    className="flex items-center gap-2 text-[#374151] transition-colors duration-200 editorial-ease hover:text-[#0B5D3B]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#0B5D3B]" aria-hidden="true" />
                    {INSTITUTE_INFO.contact.email}
                  </a>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <Link
                  href="/admission"
                  className="group inline-flex items-center justify-center gap-2 rounded-md bg-[#0B5D3B] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 editorial-ease hover:bg-[#094A2F]"
                >
                  <span>Admission Information</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/departments"
                  className="group inline-flex items-center justify-center gap-2 rounded-md border border-[#D1D5DB] bg-white px-5 py-2.5 text-sm font-medium text-[#111827] transition-colors duration-200 editorial-ease hover:border-[#0B5D3B] hover:bg-[#F8FAFC] hover:text-[#0B5D3B]"
                >
                  <ArrowLeft
                    className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:-translate-x-[3px]"
                    aria-hidden="true"
                  />
                  <span>All Departments</span>
                </Link>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </div>
  );
}
