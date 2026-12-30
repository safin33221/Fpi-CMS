"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  MapPin,
  ShieldCheck,
} from "lucide-react";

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
    <section className="relative w-full overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-[#EEF4FB] via-white to-[#ECFDF5]/70">
      {/* Subtle Architectural Dot Grid & Atmospheric Color Wash */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#153B6B_0.75px,transparent_0.75px)] [background-size:24px_24px] opacity-[0.045]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-28 top-0 h-80 w-80 rounded-full bg-blue-400/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-emerald-400/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:py-12">
        {/* Left: Institutional Identity & Primary Actions */}
        <div className="flex flex-col items-start">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/90 bg-emerald-50/90 px-3.5 py-1.5 text-xs font-semibold text-emerald-900 shadow-2xs">
            <GraduationCap className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
            <span>Government Technical Institute • Affiliated with BTEB</span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl lg:text-[44px] xl:text-[48px] lg:leading-[1.1]">
            {INSTITUTE_INFO.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <p className="text-base font-semibold text-[#153B6B] sm:text-lg">
              {INSTITUTE_INFO.nameBn}
            </p>
            <span className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-bold tabular-nums text-amber-800">
              Code {INSTITUTE_INFO.instituteCode}
            </span>
          </div>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
            Advancing 4-year Diploma-in-Engineering excellence across 6 core technologies under
            the Directorate of Technical Education and Bangladesh Technical Education Board.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/admission"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0B1F3A] to-[#153B6B] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#153B6B]/20 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#153B6B]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
            >
              Admission Info
              <ArrowRight
                className="h-4 w-4 text-amber-300 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/notices"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300/90 bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1F3A] shadow-xs transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 hover:bg-emerald-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              <Bell className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              Notice Board
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200/80 pt-5 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
              {INSTITUTE_INFO.address.postal}
            </span>
            <span className="hidden text-slate-300 sm:inline">•</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#153B6B]">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
              Ministry of Education, Bangladesh
            </span>
          </div>
        </div>

        {/* Right: Framed Authentic Campus Photograph Carousel */}
        <div className="relative w-full">
          {/* Refined Subtle Navy/Emerald Frame Accent */}
          <div
            className="pointer-events-none absolute -inset-2 rounded-[26px] bg-gradient-to-tr from-[#153B6B]/15 via-transparent to-emerald-500/15 blur-md"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-2xl border border-white bg-slate-900 shadow-xl shadow-[#0B1F3A]/15 ring-1 ring-slate-200/80">
            <div className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:h-[340px] xl:h-[380px]">
              {SLIDES.map((slide, i) => (
                <div
                  key={slide.src}
                  aria-hidden={i !== index}
                  className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                    i === index
                      ? "z-10 scale-100 opacity-100"
                      : "pointer-events-none z-0 scale-105 opacity-0"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    priority={i === 0}
                    className="object-cover object-center"
                  />
                </div>
              ))}
              <div
                className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                aria-hidden="true"
              />

              {/* Top-left Official Campus Pill */}
              <div className="absolute left-3.5 top-3.5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0B1F3A]/70 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                Official Campus Gallery
              </div>

              {/* Bottom Controls (Transparent Bar) */}
              <div className="absolute inset-x-4 bottom-3.5 z-20 flex items-center justify-between gap-3 bg-transparent px-1 py-1">
                <div className="flex items-center gap-1.5">
                  {SLIDES.map((slide, i) => (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`View slide ${i + 1}`}
                      className={`h-1.5 rounded-full shadow-xs transition-all ${
                        i === index
                          ? "w-7 bg-amber-400"
                          : "w-1.5 bg-white/60 hover:bg-white/90"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous campus photo"
                    className="rounded-lg border border-white/25 bg-black/25 p-1.5 text-white backdrop-blur-xs transition-colors hover:bg-black/45"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next campus photo"
                    className="rounded-lg border border-white/25 bg-black/25 p-1.5 text-white backdrop-blur-xs transition-colors hover:bg-black/45"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
