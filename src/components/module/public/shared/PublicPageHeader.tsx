import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Reveal, SectionEyebrow } from "./EditorialMotion";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PublicPageHeaderProps {
  eyebrow: string;
  eyebrowIndex?: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  meta?: string;
}

export function PublicPageHeader({
  eyebrow,
  eyebrowIndex,
  title,
  description,
  breadcrumbs,
  meta,
}: PublicPageHeaderProps) {
  return (
    <section className="w-full border-b border-[#E5E7EB] bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <Reveal y={10}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B7280]">
              <li>
                <Link
                  href="/"
                  className="transition-colors duration-200 editorial-ease hover:text-[#0B5D3B]"
                >
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb) => (
                <li key={crumb.label} className="inline-flex items-center gap-1.5">
                  <ChevronRight
                    className="h-3.5 w-3.5 text-[#9CA3AF]"
                    aria-hidden="true"
                  />
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors duration-200 editorial-ease hover:text-[#0B5D3B]"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="font-medium text-[#111827]" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <SectionEyebrow
            label={eyebrow}
            index={eyebrowIndex}
            className="mt-6"
          />

          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.03em] text-[#111827] sm:text-4xl lg:text-[42px] lg:leading-[1.1]">
            {title}
          </h1>

          <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[#374151] sm:text-[15.5px]">
            {description}
          </p>

          {meta && (
            <div className="mt-6 border-t border-[#E5E7EB] pt-4">
              <p className="text-xs font-medium tracking-wide tabular-nums text-[#4B5563]">
                {meta}
              </p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
