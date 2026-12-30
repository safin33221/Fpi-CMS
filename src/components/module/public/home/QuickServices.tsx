import Link from "next/link";
import {
  Award,
  CalendarDays,
  Clock,
  Compass,
  Download,
  ExternalLink,
  FileCheck2,
  Home,
  type LucideIcon,
} from "lucide-react";
import { QUICK_SERVICES } from "@/data/instituteInfo";

const SERVICE_STYLES: Record<string, { icon: LucideIcon; box: string }> = {
  "Academic Calendar": {
    icon: CalendarDays,
    box: "border-blue-100 bg-blue-50 text-blue-700 group-hover:bg-blue-700 group-hover:text-white",
  },
  "Class Routine": {
    icon: Clock,
    box: "border-indigo-100 bg-indigo-50 text-indigo-700 group-hover:bg-indigo-700 group-hover:text-white",
  },
  "Exam Results": {
    icon: Award,
    box: "border-amber-100 bg-amber-50 text-amber-700 group-hover:bg-amber-600 group-hover:text-white",
  },
  "Citizen Charter": {
    icon: FileCheck2,
    box: "border-emerald-100 bg-emerald-50 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white",
  },
  "Forms & Downloads": {
    icon: Download,
    box: "border-cyan-100 bg-cyan-50 text-cyan-800 group-hover:bg-cyan-700 group-hover:text-white",
  },
  "Hostel Info": {
    icon: Home,
    box: "border-teal-100 bg-teal-50 text-teal-700 group-hover:bg-teal-700 group-hover:text-white",
  },
  "Rover Scouts": {
    icon: Compass,
    box: "border-emerald-100 bg-emerald-50 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white",
  },
};

export function QuickServices() {
  return (
    <section
      aria-labelledby="quick-services-heading"
      className="w-full bg-gradient-to-b from-[#F4F7FB] to-[#EDF3FA] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
            <span className="h-1.5 w-6 rounded-full bg-emerald-600" aria-hidden="true" />
            Student &amp; Citizen E-Services
          </div>
          <h2
            id="quick-services-heading"
            className="mt-2.5 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl"
          >
            Quick Access &amp; Institutional Resources
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_SERVICES.map((service) => {
            const style =
              SERVICE_STYLES[service.label] ?? SERVICE_STYLES["Citizen Charter"];
            const Icon = style.icon;
            const content = (
              <>
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${style.box}`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 text-sm font-bold text-[#0B1F3A] group-hover:text-[#153B6B]">
                    <span className="truncate">{service.label}</span>
                    {service.external && (
                      <ExternalLink
                        className="h-3 w-3 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />
                    )}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {service.description}
                  </p>
                </div>
              </>
            );

            if (service.external) {
              return (
                <a
                  key={service.label}
                  href={service.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3.5 rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md hover:shadow-[#0B1F3A]/5"
                >
                  {content}
                </a>
              );
            }

            return (
              <Link
                key={service.label}
                href={service.href}
                className="group flex items-start gap-3.5 rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md hover:shadow-[#0B1F3A]/5"
              >
                {content}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
