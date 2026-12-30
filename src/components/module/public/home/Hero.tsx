"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";

import {
  Reveal,
  SectionEyebrow,
} from "@/components/module/public/shared/EditorialMotion";
import { INSTITUTE_INFO } from "@/data/instituteInfo";
import { SLIDES } from "./hero-data";

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(interval);
  }, []);

  const next = () => setIndex((prev) => (prev + 1) % SLIDES.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <section className="w-full bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pt-6 pb-10 sm:px-6 lg:grid-cols-[1fr_1.08fr] lg:gap-14 lg:pt-9 lg:pb-12">
        {/* Left: Open Asymmetric Editorial Identity & Actions */}
        <Reveal y={12} className="flex flex-col items-start">
          <SectionEyebrow
            label={`Government Technical Institute • BTEB Code ${INSTITUTE_INFO.instituteCode}`}
          />

          <h1 className="mt-5 text-3xl font-bold tracking-[-0.035em] text-[#111827] sm:text-5xl lg:text-[50px] lg:leading-[1.06]">
            Feni{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Polytechnic</span>
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-0 right-0 -z-0 h-[4px] bg-[#0B5D3B]"
              />
            </span>{" "}
            Institute
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="text-base font-medium text-[#374151] sm:text-lg">
              Established {INSTITUTE_INFO.heritage.foundedDate}
            </p>
            <span className="text-[#D1D5DB]" aria-hidden="true">
              /
            </span>
            <span className="text-sm font-semibold tabular-nums text-[#0B5D3B]">
              Code {INSTITUTE_INFO.instituteCode}
            </span>
          </div>

          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#374151] sm:text-base">
            Advancing 4-year Diploma-in-Engineering excellence across{" "}
            <span className="font-semibold text-[#111827]">
              {INSTITUTE_INFO.intake.diplomaTechnologiesCount} core technologies
            </span>{" "}
            under the Directorate of Technical Education and Bangladesh Technical Education Board.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/admission"
              className="group inline-flex h-11 items-center gap-2 rounded-md bg-[#0B5D3B] px-6 text-sm font-medium text-white transition-colors duration-200 editorial-ease hover:bg-[#094A2F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5D3B] focus-visible:ring-offset-2"
            >
              <span>Admission Info</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/notices"
              className="group inline-flex h-11 items-center gap-2 rounded-md border border-[#D1D5DB] bg-white px-6 text-sm font-medium text-[#111827] transition-colors duration-200 editorial-ease hover:border-[#0B5D3B] hover:bg-[#F8FAFC] hover:text-[#0B5D3B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5D3B] focus-visible:ring-offset-2"
            >
              <span>Notice Board</span>
              <ArrowRight
                className="h-4 w-4 text-[#6B7280] transition-transform duration-200 editorial-ease group-hover:translate-x-[3px] group-hover:text-[#0B5D3B]"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-9 flex w-full flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E5E7EB] pt-5 text-xs text-[#6B7280]">
            <span className="inline-flex items-center gap-1.5 text-[#374151]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0B5D3B]" aria-hidden="true" />
              {INSTITUTE_INFO.address.postal}
            </span>
            <span className="hidden text-[#D1D5DB] sm:inline" aria-hidden="true">
              •
            </span>
            <span className="font-medium text-[#374151]">
              Ministry of Education, Bangladesh
            </span>
          </div>
        </Reveal>

        {/* Right: Clean Edge-Rounded Campus Photograph Carousel */}
        <Reveal delay={0.08} y={12} className="w-full">
          <div className="relative overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F1F5F9]">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1F5F9] lg:aspect-auto lg:h-[400px] xl:h-[430px]">
              {SLIDES.map((slide, i) => (
                <div
                  key={slide.src}
                  aria-hidden={i !== index}
                  className={`absolute inset-0 transition-opacity duration-500 editorial-ease ${
                    i === index
                      ? "z-10 opacity-100"
                      : "pointer-events-none z-0 opacity-0"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    priority={i === 0}
                    className="object-cover object-center"
                  />
                </div>
              ))}

              {/* Subtle Floating Solid White Status Tag at Bottom-Left */}
              <div className="absolute bottom-4 left-4 z-20 inline-flex items-center gap-2.5 rounded-md border border-[#E5E7EB] bg-white px-3.5 py-2 shadow-xs">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-[#0B5D3B]"
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold tracking-tight tabular-nums text-[#111827]">
                  {INSTITUTE_INFO.intake.totalAnnualSeats.toLocaleString("en-US")}{" "}
                  Annual Seats
                </span>
                <span className="text-[#D1D5DB]" aria-hidden="true">
                  •
                </span>
                <span className="text-xs font-medium tabular-nums text-[#0B5D3B]">
                  {INSTITUTE_INFO.intake.shiftsCount} Shifts
                </span>
              </div>
            </div>
          </div>

          {/* Minimal Open Carousel Controls Bar Below Image */}
          <div className="mt-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {SLIDES.map((slide, i) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`View slide ${i + 1}`}
                  className={`h-[3px] transition-all duration-200 editorial-ease ${
                    i === index
                      ? "w-7 bg-[#0B5D3B]"
                      : "w-2.5 bg-[#D1D5DB] hover:bg-[#6B7280]"
                  }`}
                />
              ))}
              <span className="ml-2 text-xs font-medium tabular-nums text-[#6B7280]">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(SLIDES.length).padStart(2, "0")}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous campus photo"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E7EB] bg-white text-[#111827] transition-colors duration-200 editorial-ease hover:border-[#0B5D3B] hover:bg-[#F8FAFC] hover:text-[#0B5D3B]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next campus photo"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E7EB] bg-white text-[#111827] transition-colors duration-200 editorial-ease hover:border-[#0B5D3B] hover:bg-[#F8FAFC] hover:text-[#0B5D3B]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
