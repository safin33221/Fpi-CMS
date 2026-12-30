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
    <footer className="relative w-full overflow-hidden border-t-4 border-emerald-600 bg-gradient-to-b from-[#0B1F3A] to-[#071427] text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        {/* Institute Info & Official Contact */}
        <div>
          <div className="flex items-center gap-3">
            <SiteLogo size={48} className="ring-2 ring-white/25 shadow-sm" />
            <div>
              <p className="text-base font-bold text-white leading-tight">
                {INSTITUTE_INFO.name}
              </p>
              <p className="text-xs text-emerald-300/90">{INSTITUTE_INFO.nameBn}</p>
            </div>
          </div>

          <p className="mt-4 max-w-sm text-xs leading-relaxed text-blue-100/70">
            {INSTITUTE_INFO.affiliation}. Under the {INSTITUTE_INFO.ministry}. Institute Code:{" "}
            <span className="font-semibold tabular-nums text-amber-200">
              {INSTITUTE_INFO.instituteCode}
            </span>
            .
          </p>

          <ul className="mt-5 space-y-2.5 text-sm text-blue-100/85">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>{INSTITUTE_INFO.address.postal}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <div className="flex flex-wrap items-center gap-x-2 tabular-nums">
                <a
                  href={`tel:${INSTITUTE_INFO.contact.primaryPhone}`}
                  className="transition-colors hover:text-white"
                >
                  {INSTITUTE_INFO.contact.primaryPhone}
                </a>
                <span className="text-blue-300/40">/</span>
                <a
                  href={`tel:${INSTITUTE_INFO.contact.secondaryPhone.replace(/-/g, "")}`}
                  className="transition-colors hover:text-white"
                >
                  {INSTITUTE_INFO.contact.secondaryPhone}
                </a>
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <a
                href={`mailto:${INSTITUTE_INFO.contact.email}`}
                className="transition-colors hover:text-white"
              >
                {INSTITUTE_INFO.contact.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Globe className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <a
                href={INSTITUTE_INFO.contact.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-white"
              >
                {INSTITUTE_INFO.contact.websiteDisplay}
                <ExternalLink className="h-3 w-3 text-blue-300/60" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        {/* Navigation Groups */}
        {LINK_GROUPS.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-300/90">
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
                      className="inline-flex items-center gap-1.5 text-blue-100/75 transition-colors hover:text-white"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3 w-3 text-blue-300/50" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-blue-100/75 transition-colors hover:text-white"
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
      <div className="border-t border-white/10 bg-[#06101F]/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-blue-200/70 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {INSTITUTE_INFO.name} (Code:{" "}
            <span className="tabular-nums text-amber-200/90">
              {INSTITUTE_INFO.instituteCode}
            </span>
            ). All rights reserved.
          </p>
          <p>
            Affiliated with{" "}
            <span className="font-medium text-emerald-300/90">
              {INSTITUTE_INFO.affiliation}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
