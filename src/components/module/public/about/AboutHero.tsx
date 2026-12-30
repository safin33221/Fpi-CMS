import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import {
  Reveal,
  SectionEyebrow,
} from "@/components/module/public/shared/EditorialMotion";
import { INSTITUTE_INFO } from "@/data/instituteInfo";

export default function AboutHero() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-8 pb-12 sm:px-6 lg:grid-cols-[1.14fr_0.86fr] lg:gap-14 lg:pt-12 lg:pb-16">
        <Reveal y={10}>
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-xs text-[#6B7280]">
              <li>
                <Link
                  href="/"
                  className="transition-colors duration-200 editorial-ease hover:text-[#0B5D3B]"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-[#9CA3AF]" />
              </li>
              <li className="font-medium text-[#111827]" aria-current="page">
                About
              </li>
            </ol>
          </nav>

          <SectionEyebrow
            label={`${INSTITUTE_INFO.heritage.foundedShort} • BTEB CODE ${INSTITUTE_INFO.instituteCode}`}
            className="mt-6"
          />

          <h1 className="mt-3.5 max-w-3xl text-3xl font-bold tracking-[-0.03em] text-[#111827] sm:text-4xl lg:text-[46px] lg:leading-[1.08]">
            About {INSTITUTE_INFO.name}
          </h1>

          <p className="mt-2.5 text-base font-medium text-[#374151]">
            {INSTITUTE_INFO.nameBn}
          </p>

          {/* Official Motto with Subtle 2px Solid #0B5D3B Left Bar */}
          <blockquote className="mt-5 border-l-2 border-[#0B5D3B] pl-4">
            <p className="font-serif text-base italic tracking-[-0.01em] text-[#111827] sm:text-lg">
              &ldquo;{INSTITUTE_INFO.heritage.motto}&rdquo;
            </p>
          </blockquote>

          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#374151]">
            Founded on{" "}
            <span className="font-semibold text-[#111827]">
              {INSTITUTE_INFO.heritage.foundedDate}
            </span>{" "}
            as <em>{INSTITUTE_INFO.heritage.originalName}</em> and upgraded in{" "}
            <span className="font-semibold tabular-nums text-[#111827]">
              {INSTITUTE_INFO.heritage.upgradedYear}
            </span>
            , FPI is a premier government Diploma-in-Engineering institution under the{" "}
            {INSTITUTE_INFO.ministry} and {INSTITUTE_INFO.affiliation}.
          </p>
        </Reveal>

        {/* Right: Crisp Archival Campus Photo Frame */}
        <Reveal delay={0.06} y={12}>
          <figure className="w-full">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F1F5F9]">
              <Image
                src="/about.jpg"
                alt="Feni Polytechnic Institute Main Campus Entrance — 15.97 Acres, Faleshwar Mouza"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 44vw"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="mt-2.5 flex items-center justify-between gap-2 text-xs text-[#6B7280]">
              <span>
                Feni Polytechnic Institute Campus —{" "}
                <span className="font-medium tabular-nums text-[#374151]">
                  {INSTITUTE_INFO.heritage.campusAreaAcres} Acres
                </span>
                , Faleshwar Mouza
              </span>
              <span className="shrink-0 font-semibold tabular-nums text-[#0B5D3B]">
                Est. {INSTITUTE_INFO.heritage.foundedYear}
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
