import type { Metadata } from "next";
import { Building2, CheckCircle2, Compass, MapPin, Target } from "lucide-react";

import AboutHero from "@/components/module/public/about/AboutHero";
import { Administration } from "@/components/module/public/about/Administration";
import {
  INFRASTRUCTURE_FACILITIES,
  INSTITUTE_INFO,
} from "@/data/instituteInfo";
import { getCookies } from "@/services/auth/tokenHandler";
import { getAllDepartment } from "@/services/department/getDepartment";
import type { IDepartment } from "@/types/department";

export const metadata: Metadata = {
  title: "About",
  description: `Official profile, history, vision & mission, campus infrastructure, and administration of ${INSTITUTE_INFO.name} (BTEB Code ${INSTITUTE_INFO.instituteCode}).`,
};

export default async function AboutPage() {
  const accessToken = await getCookies("accessToken");
  const liveDepartments: IDepartment[] | null = accessToken
    ? await getAllDepartment()
    : null;

  return (
    <div className="bg-white">
      <AboutHero />

      {/* Overview & History */}
      <section
        id="overview"
        className="w-full border-b border-slate-200 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1E3A5F]">
              Overview &amp; Institutional Mandate
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Advancing Diploma Engineering in Feni
            </h2>

            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
              {INSTITUTE_INFO.name} ({INSTITUTE_INFO.nameBn}) is a flagship government polytechnic
              institute situated in Faleshwar Mouza, Malipur, Feni Sadar — on the north side of
              the Old Dhaka–Chattogram Highway, approximately 0.5 km east of Feni Sadar Hospital.
            </p>

            <p className="mt-3.5 text-[15px] leading-relaxed text-slate-600">
              Operating under the {INSTITUTE_INFO.directorate} and {INSTITUTE_INFO.ministry}, the
              institute conducts {INSTITUTE_INFO.programTitle} curricula regulated by the{" "}
              {INSTITUTE_INFO.affiliation}. With two full academic shifts (Morning and Day) and an
              annual intake of{" "}
              <span className="font-semibold tabular-nums text-[#0F172A]">
                {INSTITUTE_INFO.intake.totalAnnualSeats.toLocaleString("en-US")}
              </span>{" "}
              students, FPI equips young technologists with practical workshop mastery and
              applied engineering competence for national infrastructure, power, manufacturing,
              architecture, and IT sectors.
            </p>
          </div>

          {/* Institutional Facts Card */}
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A]">
              Official Institutional Facts
            </h3>
            <dl className="mt-4 divide-y divide-slate-200 text-sm">
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-500">Institute Code</dt>
                <dd className="font-semibold tabular-nums text-[#0F172A]">
                  {INSTITUTE_INFO.instituteCode}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-500">Affiliation</dt>
                <dd className="text-right font-medium text-[#0F172A]">BTEB, Dhaka</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-500">Program</dt>
                <dd className="text-right font-medium text-[#0F172A]">
                  4-Year Diploma-in-Engineering
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-500">Annual Intake</dt>
                <dd className="font-semibold tabular-nums text-[#0F172A]">
                  1,000 (500 M + 500 D)
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-500">Technologies</dt>
                <dd className="font-semibold tabular-nums text-[#0F172A]">
                  6 Diploma + Non-Tech
                </dd>
              </div>
              <div className="py-2.5">
                <dt className="flex items-center gap-1.5 text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-[#1E3A5F]" aria-hidden="true" />
                  Location
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-slate-700">
                  {INSTITUTE_INFO.address.postal}. {INSTITUTE_INFO.address.landmark}.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section
        id="vision-mission"
        className="w-full border-b border-slate-200 bg-[#F8FAFC] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#1E3A5F]">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#0F172A]">Our Vision</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                To stand as a center of excellence in Diploma-in-Engineering education in
                Bangladesh—developing ethically grounded, technically proficient, and adaptable
                mid-level engineers ready to drive national industrial growth and global
                workforce standards.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#1E3A5F]">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#0F172A]">Our Mission</h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <span>
                    Deliver hands-on laboratory and workshop instruction aligned with BTEB
                    Probidhan curricula.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <span>
                    Strengthen industry-institute collaboration through mandatory 8th-semester
                    industrial attachment.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <span>
                    Foster discipline, digital literacy, and civic responsibility through hostels,
                    library resources, and Rover Scouts.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Infrastructure */}
      <section
        id="infrastructure"
        className="w-full bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1E3A5F]">
              Campus Infrastructure
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Buildings, Workshops &amp; Student Facilities
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Core physical infrastructure supporting theoretical instruction, practical workshop
              training, residential accommodation, and co-curricular life.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INFRASTRUCTURE_FACILITIES.map((facility) => (
              <div
                key={facility.title}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E3A5F]">
                    <Building2 className="h-3 w-3" aria-hidden="true" />
                    {facility.category}
                  </span>
                </div>
                <h3 className="mt-3.5 text-base font-bold text-[#0F172A]">
                  {facility.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {facility.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Academic Council */}
      <Administration liveDepartments={liveDepartments} />
    </div>
  );
}
