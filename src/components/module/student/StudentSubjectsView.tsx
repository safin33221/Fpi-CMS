"use client";

import { useMemo, useState } from "react";
import { BookOpen, Search, User } from "lucide-react";

import {
  EmptyMobileState,
  MobileCard,
  StatusPill,
} from "@/components/mobile/MobilePrimitives";
import { StudentAcademicsNav } from "./StudentAcademicsNav";
import { StudentSubjectItem } from "@/types/student-dashboard";

interface Props {
  subjects: StudentSubjectItem[];
}

export default function StudentSubjectsView({ subjects }: Props) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSubjects = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return subjects;
    return subjects.filter(
      (s) =>
        s.subject.name.toLowerCase().includes(q) ||
        s.subject.code.toLowerCase().includes(q) ||
        s.teachers.some((t) => t.name.toLowerCase().includes(q))
    );
  }, [subjects, searchQuery]);

  return (
    <div className="space-y-4">
      <StudentAcademicsNav />

      <div className="relative">
        <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search subject, code, or teacher..."
          className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white pl-9 pr-3 text-[16px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#3730A3]"
        />
      </div>

      {filteredSubjects.length === 0 ? (
        <EmptyMobileState
          icon={BookOpen}
          title="No subjects found"
          description="No enrolled subjects match your search."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredSubjects.map((item) => {
            const rate = item.attendanceSummary.rate;
            return (
              <MobileCard key={item.subjectAssignmentId} className="p-3.5 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-semibold text-slate-900 leading-snug">
                      {item.subject.name}
                    </h3>
                    <p className="text-[12px] text-slate-500 mt-0.5 tabular-nums">
                      {item.subject.code}
                      {item.subject.credit ? ` · ${item.subject.credit} Credits` : ""}
                    </p>
                  </div>
                  {rate !== null && (
                    <StatusPill tone={rate >= 75 ? "emerald" : "rose"}>
                      {rate}% Att.
                    </StatusPill>
                  )}
                </div>

                {item.teachers.length > 0 && (
                  <div className="flex items-center gap-1.5 text-[12px] font-medium text-slate-600 pt-1 border-t border-slate-100">
                    <User className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">
                      {item.teachers.map((t) => t.name).join(", ")}
                    </span>
                  </div>
                )}
              </MobileCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
