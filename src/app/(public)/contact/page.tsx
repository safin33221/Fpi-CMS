import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";

import {
  Reveal,
  SectionEyebrow,
} from "@/components/module/public/shared/EditorialMotion";
import { PublicPageHeader } from "@/components/module/public/shared/PublicPageHeader";
import { INSTITUTE_INFO, LEADERSHIP } from "@/data/instituteInfo";

export const metadata: Metadata = {
  title: "Contact",
  description: `Official address, phone numbers, email, office hours, and campus directions for ${INSTITUTE_INFO.name}, Malipur-3900, Feni Sadar, Feni.`,
};

export default function ContactPage() {
  const principal = LEADERSHIP[0];
  const mapsQuery = encodeURIComponent(
    "Feni Polytechnic Institute, Malipur, Feni Sadar, Feni 3900, Bangladesh"
  );

  return (
    <div className="bg-white">
      <PublicPageHeader
        eyebrow="Contact & Directions"
        eyebrowIndex="01"
        title="Contact Feni Polytechnic Institute"
        description={`Reach the Administrative Office, Registrar Desk, or Academic Departments of ${INSTITUTE_INFO.name} during official government working hours.`}
        breadcrumbs={[{ label: "Contact" }]}
        meta={`Institute Code: ${INSTITUTE_INFO.instituteCode} • ${INSTITUTE_INFO.address.postal}`}
      />

      <section className="w-full py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-16">
          {/* Left: Structured Hairline Contact Directory Ledger (No Boxed Card Stack) */}
          <Reveal y={12}>
            <SectionEyebrow index="02" label="Official Channels" />
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#111827]">
              Administrative Contact Directory
            </h2>

            <dl className="mt-8 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {/* Postal Address */}
              <div className="grid gap-2 py-5 sm:grid-cols-[170px_1fr] sm:gap-6">
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                  <MapPin className="h-4 w-4 text-[#0B5D3B]" aria-hidden="true" />
                  Postal Address
                </dt>
                <dd className="space-y-1 text-sm leading-relaxed text-[#374151]">
                  <p className="font-bold text-[#111827]">
                    {INSTITUTE_INFO.name} ({INSTITUTE_INFO.nameBn})
                  </p>
                  <p>{INSTITUTE_INFO.address.postal}</p>
                  <p className="text-[13.5px] text-[#6B7280]">
                    {INSTITUTE_INFO.address.landmark}
                  </p>
                </dd>
              </div>

              {/* Official Telephone */}
              <div className="grid gap-2 py-5 sm:grid-cols-[170px_1fr] sm:gap-6">
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                  <Phone className="h-4 w-4 text-[#0B5D3B]" aria-hidden="true" />
                  Telephone
                </dt>
                <dd className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm font-semibold tabular-nums text-[#111827]">
                  <a
                    href={`tel:${INSTITUTE_INFO.contact.primaryPhone}`}
                    className="transition-colors duration-200 editorial-ease hover:text-[#0B5D3B] hover:underline"
                  >
                    {INSTITUTE_INFO.contact.primaryPhone}
                  </a>
                  <a
                    href={`tel:${INSTITUTE_INFO.contact.secondaryPhone.replace(/-/g, "")}`}
                    className="transition-colors duration-200 editorial-ease hover:text-[#0B5D3B] hover:underline"
                  >
                    {INSTITUTE_INFO.contact.secondaryPhone}
                  </a>
                </dd>
              </div>

              {/* Email & Web Portal */}
              <div className="grid gap-2 py-5 sm:grid-cols-[170px_1fr] sm:gap-6">
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                  <Mail className="h-4 w-4 text-[#0B5D3B]" aria-hidden="true" />
                  Email &amp; Web
                </dt>
                <dd className="space-y-1.5 text-sm">
                  <p className="font-semibold text-[#111827]">
                    <a
                      href={`mailto:${INSTITUTE_INFO.contact.email}`}
                      className="break-all transition-colors duration-200 editorial-ease hover:text-[#0B5D3B] hover:underline"
                    >
                      {INSTITUTE_INFO.contact.email}
                    </a>
                  </p>
                  <p>
                    <a
                      href={INSTITUTE_INFO.contact.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 font-medium text-[#0B5D3B] hover:underline"
                    >
                      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{INSTITUTE_INFO.contact.websiteDisplay}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 editorial-ease group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                        aria-hidden="true"
                      />
                    </a>
                  </p>
                </dd>
              </div>

              {/* Office Hours */}
              <div className="grid gap-2 py-5 sm:grid-cols-[170px_1fr] sm:gap-6">
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                  <Clock className="h-4 w-4 text-[#0B5D3B]" aria-hidden="true" />
                  Office Hours
                </dt>
                <dd className="text-sm text-[#374151]">
                  <p className="font-semibold text-[#111827]">Sunday – Thursday</p>
                  <p className="mt-0.5 text-[13.5px] tabular-nums text-[#4B5563]">
                    9:00 AM – 5:00 PM (Closed on Friday, Saturday &amp; Govt. Holidays)
                  </p>
                </dd>
              </div>

              {/* Office of the Principal */}
              <div className="grid gap-2 py-5 sm:grid-cols-[170px_1fr] sm:gap-6">
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                  <ShieldCheck
                    className="h-4 w-4 text-[#0B5D3B]"
                    aria-hidden="true"
                  />
                  Principal&apos;s Desk
                </dt>
                <dd className="text-sm text-[#374151]">
                  <p className="font-semibold text-[#111827]">{principal.name}</p>
                  {principal.phone && (
                    <p className="mt-0.5 text-[13.5px] tabular-nums text-[#4B5563]">
                      Mobile:{" "}
                      <a
                        href={`tel:${principal.phone.replace(/-/g, "")}`}
                        className="font-semibold text-[#0B5D3B] hover:underline"
                      >
                        {principal.phone}
                      </a>
                    </p>
                  )}
                </dd>
              </div>
            </dl>
          </Reveal>

          {/* Right: Editorial Campus Location & Directions Panel */}
          <Reveal delay={0.06} y={12}>
            <div className="border-t-2 border-[#0B5D3B] bg-[#F8FAFC] p-7 sm:p-9">
              <SectionEyebrow index="03" label="Campus Directions" />

              <h2 className="mt-3 text-xl font-bold tracking-[-0.02em] text-[#111827] sm:text-2xl">
                Faleshwar Mouza, Malipur, Feni-3900
              </h2>

              <p className="mt-3 text-[15px] leading-relaxed text-[#374151]">
                Situated on the north side of the Old Dhaka–Chattogram Highway, approximately
                0.5 km east of Feni Sadar Hospital and easily accessible from Feni Town and
                Mohipal Bus Terminal.
              </p>

              <dl className="mt-6 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB] text-sm">
                <div className="flex justify-between py-3">
                  <dt className="text-[#6B7280]">BTEB Institute Code</dt>
                  <dd className="font-bold tabular-nums text-[#0B5D3B]">
                    {INSTITUTE_INFO.instituteCode}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[#6B7280]">Post Code</dt>
                  <dd className="font-semibold tabular-nums text-[#111827]">
                    {INSTITUTE_INFO.address.postCode}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[#6B7280]">District</dt>
                  <dd className="font-medium text-[#111827]">
                    {INSTITUTE_INFO.address.district}, {INSTITUTE_INFO.address.country}
                  </dd>
                </div>
              </dl>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#111827] px-5 py-3 text-sm font-medium text-white transition-colors duration-200 editorial-ease hover:bg-[#0B5D3B]"
              >
                <span>Open Campus Location in Google Maps</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
