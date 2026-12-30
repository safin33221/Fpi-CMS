import Link from "next/link";
import { MapPin, Phone, Mail, Globe, ExternalLink } from "lucide-react";
import SiteLogo from "@/components/shared/SiteLogo";
import { INSTITUTE_INFO } from "@/data/instituteInfo";

type LinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

type LinkGroup = {
  title: string;
  links: LinkItem[];
};

const LINK_GROUPS: LinkGroup[] = [
  {
    title: "Academics",
    links: [
      { label: "Diploma Technologies", href: "/departments" },
      { label: "Academic Calendar", href: "/academics#calendar" },
      { label: "Class Routine & Shifts", href: "/academics#routine" },
      { label: "BTEB Probidhan & Syllabus", href: "/academics#probidhan" },
      { label: "BTEB Exam Results", href: "https://bteb.gov.bd", external: true },
    ],
  },
  {
    title: "Campus",
    links: [
      { label: "About FPI", href: "/about" },
      { label: "Admission Information", href: "/admission" },
      { label: "Apply Online (BTEB Admission)", href: "https://btebadmission.gov.bd", external: true },
      { label: "Notice Board", href: "/notices" },
      { label: "Campus Facilities & Hostels", href: "/about#infrastructure" },
      { label: "Contact & Location", href: "/contact" },
    ],
  },
  {
    title: "Student Portal",
    links: [
      { label: "ERP Portal Login", href: "/login" },
      { label: "Official Govt. Portal", href: INSTITUTE_INFO.contact.website, external: true },
      { label: "BTEB Official Website", href: "https://bteb.gov.bd", external: true },
      { label: "Directorate of Technical Education", href: "https://techedu.gov.bd", external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="w-full border-t border-[#E5E7EB] bg-[#111827] text-[#9CA3AF]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        {/* Institute Info & Official Contact */}
        <div>
          <div className="flex items-center gap-3">
            <SiteLogo size={44} className="ring-1 ring-white/20 shadow-none" />
            <div>
              <p className="text-base font-bold text-white leading-tight">
                {INSTITUTE_INFO.name}
              </p>
              <p className="text-xs text-[#9CA3AF]">
                Government Technical Institute &bull; Est. {INSTITUTE_INFO.heritage.foundedYear}
              </p>
            </div>
          </div>

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9CA3AF]">
            {INSTITUTE_INFO.affiliation}. Under the {INSTITUTE_INFO.ministry}. Institute Code:{" "}
            <span className="font-medium tabular-nums text-white">
              {INSTITUTE_INFO.instituteCode}
            </span>
            .
          </p>

          <ul className="mt-5 space-y-2.5 text-sm text-[#D1D5DB]">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9CA3AF]" aria-hidden="true" />
              <span>{INSTITUTE_INFO.address.postal}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#9CA3AF]" aria-hidden="true" />
              <div className="flex flex-wrap items-center gap-x-2 tabular-nums">
                <a
                  href={`tel:${INSTITUTE_INFO.contact.primaryPhone}`}
                  className="transition-colors duration-150 hover:text-white"
                >
                  {INSTITUTE_INFO.contact.primaryPhone}
                </a>
                <span className="text-[#6B7280]">/</span>
                <a
                  href={`tel:${INSTITUTE_INFO.contact.secondaryPhone.replace(/-/g, "")}`}
                  className="transition-colors duration-150 hover:text-white"
                >
                  {INSTITUTE_INFO.contact.secondaryPhone}
                </a>
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#9CA3AF]" aria-hidden="true" />
              <a
                href={`mailto:${INSTITUTE_INFO.contact.email}`}
                className="transition-colors duration-150 hover:text-white"
              >
                {INSTITUTE_INFO.contact.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Globe className="h-4 w-4 shrink-0 text-[#9CA3AF]" aria-hidden="true" />
              <a
                href={INSTITUTE_INFO.contact.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-white"
              >
                {INSTITUTE_INFO.contact.websiteDisplay}
                <ExternalLink className="h-3 w-3 text-[#6B7280]" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        {/* Navigation Groups */}
        {LINK_GROUPS.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <p className="text-xs font-semibold uppercase tracking-wider text-white">
              {group.title}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {group.links.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#9CA3AF] transition-colors duration-150 hover:text-white"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3 w-3 text-[#6B7280]" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-[#9CA3AF] transition-colors duration-150 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Bottom Legal & Affiliation Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-[#9CA3AF] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {INSTITUTE_INFO.name} (Code:{" "}
            <span className="tabular-nums text-white">
              {INSTITUTE_INFO.instituteCode}
            </span>
            ). All rights reserved.
          </p>
          <p>
            Affiliated with{" "}
            <span className="text-[#D1D5DB]">{INSTITUTE_INFO.affiliation}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
