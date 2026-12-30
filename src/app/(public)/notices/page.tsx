import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { NoticesClient } from "@/components/module/public/notices/NoticesClient";
import { PublicPageHeader } from "@/components/module/public/shared/PublicPageHeader";
import { INSTITUTE_INFO } from "@/data/instituteInfo";

export const metadata: Metadata = {
  title: "Notices",
  description: `Official academic, examination, admission, and administrative notices from ${INSTITUTE_INFO.name} (BTEB Code ${INSTITUTE_INFO.instituteCode}).`,
};

interface NoticesPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function NoticesPage({ searchParams }: NoticesPageProps) {
  const { category } = await searchParams;

  return (
    <div className="bg-white">
      <PublicPageHeader
        eyebrow="Official Notice Board"
        eyebrowIndex="01"
        title="Notices, Circulars & Announcements"
        description={`Browse official academic, examination, admission, and administrative circulars for ${INSTITUTE_INFO.name}.`}
        breadcrumbs={[{ label: "Notices" }]}
        meta={`Official Archive: ${INSTITUTE_INFO.contact.websiteDisplay} • Institute Code: ${INSTITUTE_INFO.instituteCode}`}
      />

      <section className="w-full py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <NoticesClient initialCategory={category} />

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-y border-[#E5E7EB] bg-[#F8FAFC] px-6 py-5">
            <p className="text-sm leading-relaxed text-[#374151]">
              For signed government PDF gazettes and historical BTEB circulars, visit the
              official institute website.
            </p>
            <a
              href={INSTITUTE_INFO.contact.website}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5D3B] transition-colors duration-200 editorial-ease hover:text-[#111827]"
            >
              <span>Visit {INSTITUTE_INFO.contact.websiteDisplay}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
