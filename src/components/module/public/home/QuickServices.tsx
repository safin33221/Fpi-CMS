import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import {
  Reveal,
  SectionEyebrow,
} from "@/components/module/public/shared/EditorialMotion";
import { INSTITUTE_INFO, QUICK_SERVICES } from "@/data/instituteInfo";

interface DirectoryLink {
  label: string;
  description: string;
  href: string;
  external?: boolean;
}

interface DirectoryColumn {
  heading: string;
  index: string;
  items: DirectoryLink[];
}

function findService(label: string): DirectoryLink {
  const found = QUICK_SERVICES.find((s) => s.label === label);
  return (
    found ?? {
      label,
      description: "",
      href: "/",
    }
  );
}

const DIRECTORY_COLUMNS: DirectoryColumn[] = [
  {
    index: "A",
    heading: "Academics",
    items: [
      findService("Academic Calendar"),
      findService("Class Routine"),
      findService("Exam Results"),
    ],
  },
  {
    index: "B",
    heading: "Student Services",
    items: [
      findService("Forms & Downloads"),
      findService("Hostel Info"),
      {
        label: "Campus ERP Portal",
        description: "Student & faculty attendance, routine & records",
        href: "/login",
      },
    ],
  },
  {
    index: "C",
    heading: "Campus & Governance",
    items: [
      findService("Citizen Charter"),
      findService("Rover Scouts"),
      {
        label: "Official Govt. Portal",
        description: `Verified notices on ${INSTITUTE_INFO.contact.websiteDisplay}`,
        href: INSTITUTE_INFO.contact.website,
        external: true,
      },
    ],
  },
];

export function QuickServices() {
  return (
    <section
      aria-labelledby="quick-services-heading"
      className="w-full bg-[#F8FAFC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal y={12} className="max-w-2xl">
          <SectionEyebrow index="04" label="E-Services & Directory" />
          <h2
            id="quick-services-heading"
            className="mt-3.5 text-2xl font-bold tracking-[-0.025em] text-[#111827] sm:text-4xl"
          >
            Quick Access &amp; Institutional Resources
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#374151]">
            Direct links to academic schedules, BTEB examinations, student residential services,
            and government public charters.
          </p>
        </Reveal>

        {/* Clean 3-Column Typographic Directory List */}
        <Reveal delay={0.06} y={12}>
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
            {DIRECTORY_COLUMNS.map((column) => (
              <div key={column.heading}>
                <div className="flex items-center justify-between border-b-2 border-[#111827] pb-3">
                  <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#111827]">
                    {column.heading}
                  </h3>
                  <span className="text-xs font-semibold tabular-nums text-[#0B5D3B]">
                    {column.index}
                  </span>
                </div>

                <ul className="divide-y divide-[#E5E7EB]">
                  {column.items.map((item) => {
                    const rowInner = (
                      <div className="flex items-start justify-between gap-4 py-4">
                        <div className="min-w-0">
                          <p className="text-[15px] font-semibold text-[#111827] transition-colors duration-200 editorial-ease group-hover:text-[#0B5D3B]">
                            {item.label}
                          </p>
                          <p className="mt-1 text-[13.5px] leading-relaxed text-[#4B5563]">
                            {item.description}
                          </p>
                        </div>

                        <ArrowUpRight
                          className="mt-1 h-4 w-4 shrink-0 text-[#6B7280] transition-transform duration-200 editorial-ease group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:text-[#0B5D3B]"
                          aria-hidden="true"
                        />
                      </div>
                    );

                    return (
                      <li key={item.label} className="border-b border-[#E5E7EB] last:border-b">
                        {item.external ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block px-1 transition-colors duration-200 editorial-ease hover:bg-white"
                          >
                            {rowInner}
                          </a>
                        ) : (
                          <Link
                            href={item.href}
                            className="group block px-1 transition-colors duration-200 editorial-ease hover:bg-white"
                          >
                            {rowInner}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
