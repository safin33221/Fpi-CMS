import type { Metadata } from "next";
import {
  Clock,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";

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
        eyebrow="Contact & Campus Directions"
        title="Contact Feni Polytechnic Institute"
        description={`Reach the Administrative Office, Registrar Desk, or Academic Departments of ${INSTITUTE_INFO.name} during official government working hours.`}
        breadcrumbs={[{ label: "Contact" }]}
        meta={`Institute Code: ${INSTITUTE_INFO.instituteCode} • ${INSTITUTE_INFO.address.postal}`}
      />

      <section className="w-full py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          {/* Left: Verified Official Contact Details */}
          <div className="space-y-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold text-[#0F172A]">
                Official Postal Address
              </h2>
              <div className="mt-4 flex items-start gap-3 text-sm text-slate-600">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#1E3A5F]"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="font-semibold text-[#0F172A]">
                    {INSTITUTE_INFO.name} ({INSTITUTE_INFO.nameBn})
                  </p>
                  <p>{INSTITUTE_INFO.address.postal}</p>
                  <p className="text-xs leading-relaxed text-slate-500">
                    {INSTITUTE_INFO.address.landmark}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Phone className="h-4 w-4 text-[#1E3A5F]" aria-hidden="true" />
                  Official Telephone
                </div>
                <div className="mt-3 space-y-1.5 text-sm font-semibold tabular-nums text-[#0F172A]">
                  <p>
                    <a
                      href={`tel:${INSTITUTE_INFO.contact.primaryPhone}`}
                      className="hover:text-[#1E3A5F] hover:underline"
                    >
                      {INSTITUTE_INFO.contact.primaryPhone}
                    </a>
                  </p>
                  <p>
                    <a
                      href={`tel:${INSTITUTE_INFO.contact.secondaryPhone.replace(/-/g, "")}`}
                      className="hover:text-[#1E3A5F] hover:underline"
                    >
                      {INSTITUTE_INFO.contact.secondaryPhone}
                    </a>
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Mail className="h-4 w-4 text-[#1E3A5F]" aria-hidden="true" />
                  Email &amp; Web Portal
                </div>
                <div className="mt-3 space-y-1.5 text-sm">
                  <p className="font-semibold text-[#0F172A]">
                    <a
                      href={`mailto:${INSTITUTE_INFO.contact.email}`}
                      className="break-all hover:text-[#1E3A5F] hover:underline"
                    >
                      {INSTITUTE_INFO.contact.email}
                    </a>
                  </p>
                  <p>
                    <a
                      href={INSTITUTE_INFO.contact.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A5F] hover:underline"
                    >
                      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                      {INSTITUTE_INFO.contact.websiteDisplay}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Clock className="h-4 w-4 text-[#1E3A5F]" aria-hidden="true" />
                  Office Hours
                </div>
                <p className="mt-2.5 text-sm font-semibold text-[#0F172A]">
                  Sunday – Thursday
                </p>
                <p className="mt-0.5 text-xs tabular-nums text-slate-600">
                  9:00 AM – 5:00 PM (Closed on Friday, Saturday &amp; Govt. Holidays)
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <ShieldCheck className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  Office of the Principal
                </div>
                <p className="mt-2.5 text-sm font-semibold text-[#0F172A]">
                  {principal.name}
                </p>
                {principal.phone && (
                  <p className="mt-0.5 text-xs tabular-nums text-slate-600">
                    Mobile:{" "}
                    <a
                      href={`tel:${principal.phone.replace(/-/g, "")}`}
                      className="font-medium text-[#1E3A5F] hover:underline"
                    >
                      {principal.phone}
                    </a>
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right: Campus Location Map Panel */}
          <div className="overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-b from-[#F4F7FB] to-emerald-50/40 shadow-2xs">
            <div className="border-b border-slate-200 bg-white px-6 py-4">
              <h2 className="text-base font-bold text-[#0B1F3A]">
                Campus Location &amp; Directions
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Malipur-3900, Feni Sadar — approx. 0.5 km east of Feni Sadar Hospital
              </p>
            </div>

            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-700 shadow-xs">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-4 text-sm font-bold text-[#0B1F3A]">
                Faleshwar Mouza, Malipur, Feni-3900
              </p>
              <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-slate-600">
                Situated on the north side of the Old Dhaka–Chattogram Highway, easily
                accessible from Feni Town and Mohipal Bus Terminal.
              </p>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#0B1F3A] to-[#153B6B] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:opacity-95"
              >
                Open Campus Location in Google Maps
                <ExternalLink className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
