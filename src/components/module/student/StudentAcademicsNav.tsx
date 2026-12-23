"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const ACADEMICS_TABS = [
  { label: "Results", href: "/student/dashboard/results" },
  { label: "Attendance", href: "/student/dashboard/attendance" },
  { label: "Subjects", href: "/student/dashboard/subjects" },
];

export function StudentAcademicsNav() {
  const pathname = usePathname();

  return (
    <div className="grid grid-cols-3 gap-1 rounded-2xl bg-slate-200/70 p-1">
      {ACADEMICS_TABS.map((tab) => {
        const active = pathname.startsWith(tab.href);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={cn(
              "pressable flex h-9 items-center justify-center rounded-xl text-[13px] font-semibold transition-all",
              active
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
