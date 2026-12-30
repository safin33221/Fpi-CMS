import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { INSTITUTE_INFO } from "@/data/instituteInfo";

export default function AboutHero() {
  return (
    <section className="relative w-full overflow-hidden border-b border-emerald-500/20 bg-[#0B1F3A]">
      <Image
        src="/about.jpg"
        alt="Main Entrance Gate of Feni Polytechnic Institute"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-30"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/95 via-[#13345E]/85 to-[#0E4345]/75"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-xs text-blue-200/80">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-blue-300/50" />
            </li>
            <li className="font-semibold text-white" aria-current="page">
              About
            </li>
          </ol>
        </nav>

        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-200">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          Institute Profile • Code {INSTITUTE_INFO.instituteCode}
        </div>

        <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          About {INSTITUTE_INFO.name}
        </h1>

        <p className="mt-2 text-base font-medium text-amber-200">
          {INSTITUTE_INFO.nameBn}
        </p>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-blue-100/85 sm:text-base">
          A government Diploma-in-Engineering institution under the {INSTITUTE_INFO.ministry},
          affiliated with the {INSTITUTE_INFO.affiliation}, dedicated to producing skilled
          mid-level engineers across six core technologies.
        </p>
      </div>
    </section>
  );
}
