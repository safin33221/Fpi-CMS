import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";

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
        title="Notices, Circulars & Announcements"
        description={`Browse official academic, examination, admission, and administrative circulars for ${INSTITUTE_INFO.name}.`}
        breadcrumbs={[{ label: "Notices" }]}
        meta={`Official Archive: ${INSTITUTE_INFO.contact.websiteDisplay} • Institute Code: ${INSTITUTE_INFO.instituteCode}`}
      />

      <section className="w-full py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <NoticesClient initialCategory={category} />

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
            <p className="text-xs leading-relaxed text-slate-600">
              For signed government PDF gazettes and historical BTEB circulars, visit the
              official institute website.
            </p>
            <a
              href={INSTITUTE_INFO.contact.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A5F] hover:text-[#0F172A]"
            >
              Visit {INSTITUTE_INFO.contact.websiteDisplay}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
