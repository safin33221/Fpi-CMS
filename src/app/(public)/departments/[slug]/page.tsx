import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  FlaskConical,
  Mail,
  Phone,
  Users,
} from "lucide-react";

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

      <section className="w-full py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          {/* Main Left Column */}
          <div className="space-y-8">
            {/* Core Subjects */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-5 w-5 text-[#1E3A5F]" aria-hidden="true" />
                <h2 className="text-lg font-bold text-[#0F172A]">
                  Core Curriculum &amp; Key Subjects
                </h2>
              </div>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {department.coreSubjects.map((subject) => (
                  <li
                    key={subject}
                    className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-[#F8FAFC] p-3 text-sm text-slate-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <span>{subject}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Workshops & Labs */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <FlaskConical className="h-5 w-5 text-[#1E3A5F]" aria-hidden="true" />
                <h2 className="text-lg font-bold text-[#0F172A]">
                  Workshops &amp; Laboratory Facilities
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                {department.labsAndWorkshops.map((lab) => (
                  <li
                    key={lab}
                    className="flex items-center gap-2.5 rounded-lg border border-slate-200/80 px-4 py-3"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#1E3A5F]" aria-hidden="true" />
                    <span>{lab}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Career & Progression */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <Briefcase className="h-5 w-5 text-[#1E3A5F]" aria-hidden="true" />
                <h2 className="text-lg font-bold text-[#0F172A]">
                  Career Pathways &amp; Higher Study
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                {department.careerPaths.map((path) => (
                  <li key={path} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <span>{path}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">
            {/* Shift Capacity Card */}
            {department.isDiplomaTechnology && (
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A]">
                  Shift &amp; Seat Capacity
                </h3>
                <dl className="mt-4 divide-y divide-slate-200 text-sm">
                  <div className="flex justify-between py-2.5">
                    <dt className="text-slate-600">1st Shift (Morning)</dt>
                    <dd className="font-bold tabular-nums text-[#0F172A]">
                      {department.morningSeats} Seats
                    </dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="text-slate-600">2nd Shift (Day)</dt>
                    <dd className="font-bold tabular-nums text-[#0F172A]">
                      {department.daySeats} Seats
                    </dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="text-slate-600">Total Annual Intake</dt>
                    <dd className="font-bold tabular-nums text-[#1E3A5F]">
                      {department.totalSeats} Seats
                    </dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="text-slate-600">Group Structure</dt>
                    <dd className="font-medium text-[#0F172A]">{department.groups}</dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="text-slate-600">Duration</dt>
                    <dd className="font-medium text-[#0F172A]">4 Years (8 Semesters)</dd>
                  </div>
                </dl>
              </div>
            )}

            {/* Faculty & Craft Instructor Section */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-[#1E3A5F]" aria-hidden="true" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A]">
                  Faculty &amp; Craft Instructors
                </h3>
              </div>

              <div className="mt-4 space-y-3 text-sm text-slate-600">
                {liveDept?.head?.user?.name ? (
                  <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Department Head
                    </p>
                    <p className="mt-0.5 font-bold text-[#0F172A]">
                      {liveDept.head.user.name}
                    </p>
                  </div>
                ) : (
                  <p className="text-xs leading-relaxed text-slate-600">
                    Instruction is led by Chief Instructors, Senior Instructors, Junior
                    Instructors, and Craft Instructors appointed by the Directorate of Technical
                    Education (DTE) for both Morning and Day shifts.
                  </p>
                )}

                {liveDept?.morningCi?.user?.name && (
                  <p className="text-xs text-slate-700">
                    <strong>1st Shift CI:</strong> {liveDept.morningCi.user.name}
                  </p>
                )}
                {liveDept?.dayCi?.user?.name && (
                  <p className="text-xs text-slate-700">
                    <strong>2nd Shift CI:</strong> {liveDept.dayCi.user.name}
                  </p>
                )}

                <div className="space-y-1.5 border-t border-slate-100 pt-3 text-xs">
                  <a
                    href={`tel:${INSTITUTE_INFO.contact.primaryPhone}`}
                    className="flex items-center gap-2 tabular-nums text-slate-600 hover:text-[#0F172A]"
                  >
                    <Phone className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    {INSTITUTE_INFO.contact.primaryPhone}
                  </a>
                  <a
                    href={`mailto:${INSTITUTE_INFO.contact.email}`}
                    className="flex items-center gap-2 text-slate-600 hover:text-[#0F172A]"
                  >
                    <Mail className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    {INSTITUTE_INFO.contact.email}
                  </a>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <Link
                  href="/admission"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1E3A5F] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0F172A]"
                >
                  Admission Information
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/departments"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  All Departments
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
