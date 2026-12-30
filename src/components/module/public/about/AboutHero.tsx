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
    <section className="w-full border-b border-[#E5E7EB] bg-[#F8FAFC]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14 lg:py-16">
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
            label={`Institute Profile • Code ${INSTITUTE_INFO.instituteCode}`}
            className="mt-6"
          />

          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.03em] text-[#111827] sm:text-4xl lg:text-[44px] lg:leading-[1.08]">
            About {INSTITUTE_INFO.name}
          </h1>

          <p className="mt-3 text-base font-medium text-[#374151]">
            {INSTITUTE_INFO.nameBn}
          </p>

          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#374151]">
            A government Diploma-in-Engineering institution under the {INSTITUTE_INFO.ministry},
            affiliated with the {INSTITUTE_INFO.affiliation}, dedicated to producing skilled
            mid-level engineers across six core technologies.
          </p>
        </Reveal>

        <Reveal delay={0.06} y={12}>
          <div className="relative overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F1F5F9]">
            <div className="relative aspect-[16/10] w-full bg-[#F1F5F9]">
              <Image
                src="/about.jpg"
                alt="Main Entrance Gate of Feni Polytechnic Institute"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 44vw"
                className="object-cover object-center"
              />

              <div className="absolute bottom-3.5 left-3.5 z-10 inline-flex items-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-3 py-1.5 shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[#0B5D3B]" aria-hidden="true" />
                <span className="text-xs font-semibold tabular-nums text-[#111827]">
                  Main Entrance Gate • Malipur, Feni
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
