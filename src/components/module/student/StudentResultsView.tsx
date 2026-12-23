"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Award, Search } from "lucide-react";

import {
  EmptyMobileState,
  MobileCard,
  StatusPill,
} from "@/components/mobile/MobilePrimitives";
import { StudentAcademicsNav } from "./StudentAcademicsNav";
import { StudentResultsData } from "@/types/student-dashboard";
import { cn } from "@/lib/utils";

interface Props {
  data: StudentResultsData | null;
}

const EXAM_FILTERS = [
  { key: "ALL", label: "All" },
  { key: "CLASS_TEST", label: "Class Test" },
  { key: "MID_TERM", label: "Mid-Term" },
  { key: "FINAL", label: "Final" },
  { key: "PRACTICAL", label: "Practical" },
];

function getGradeBadge(score: number, maxMarks: number) {
  const pct = maxMarks > 0 ? (score / maxMarks) * 100 : score;
  if (pct >= 80) return { label: "A+", tone: "emerald" as const };
  if (pct >= 70) return { label: "A", tone: "emerald" as const };
  if (pct >= 60) return { label: "B", tone: "indigo" as const };
  if (pct >= 50) return { label: "C", tone: "amber" as const };
  if (pct >= 40) return { label: "D", tone: "amber" as const };
  return { label: "F", tone: "rose" as const };
}

export default function StudentResultsView({ data }: Props) {
  const [examFilter, setExamFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredResults = useMemo(() => {
    if (!data) return [];
    const q = searchQuery.toLowerCase().trim();
    return data.results.filter((r) => {
      const matchesExam = examFilter === "ALL" || r.examType === examFilter;
      const matchesQuery =
        !q ||
        r.subjectName.toLowerCase().includes(q) ||
        r.subjectCode.toLowerCase().includes(q);
      return matchesExam && matchesQuery;
    });
  }, [data, examFilter, searchQuery]);

  if (!data) {
    return (
      <div className="space-y-4">
        <StudentAcademicsNav />
        <EmptyMobileState
          icon={AlertTriangle}
          title="Unable to load results"
          description="Could not fetch your exam results right now."
        />
      </div>
    );
  }

  const { summary } = data;

  return (
    <div className="space-y-4">
      <StudentAcademicsNav />

      {/* Compact 3-Metric Strip */}
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-white border border-[#E5E7EB] px-3 py-2.5 text-center">
          <p className="text-[17px] font-bold text-slate-900 tabular-nums leading-tight">
            {summary.avgPercentage}%
          </p>
          <p className="text-[11px] font-medium text-slate-500 mt-0.5">
            Average
          </p>
        </div>
        <div className="rounded-xl bg-white border border-[#E5E7EB] px-3 py-2.5 text-center">
          <p className="text-[17px] font-bold text-indigo-700 tabular-nums leading-tight">
            {summary.highestPercentage}%
          </p>
          <p className="text-[11px] font-medium text-slate-500 mt-0.5">
            Highest
          </p>
        </div>
        <div className="rounded-xl bg-emerald-50/60 border border-emerald-200/80 px-3 py-2.5 text-center">
          <p className="text-[17px] font-bold text-emerald-700 tabular-nums leading-tight">
            {summary.passRate}%
          </p>
          <p className="text-[11px] font-medium text-emerald-700 mt-0.5">
            Pass Rate
          </p>
        </div>
      </div>

      {/* Exam Type Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {EXAM_FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setExamFilter(f.key)}
            className={cn(
              "pressable shrink-0 rounded-full border px-3 py-1.5 text-[12px] font-semibold",
              examFilter === f.key
                ? "bg-[#3730A3] text-white border-[#3730A3]"
                : "bg-white text-slate-600 border-[#E5E7EB]"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="relative">
        <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search subject..."
          className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white pl-9 pr-3 text-[16px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#3730A3]"
        />
      </div>

      {filteredResults.length === 0 ? (
        <EmptyMobileState
          icon={Award}
          title="No results yet"
          description="Published assessment marks will appear here."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
          {filteredResults.map((res) => {
            const grade = getGradeBadge(res.totalMarks, res.maxTotalMarks);
            return (
              <MobileCard key={res.id} className="p-3.5 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[15px] font-semibold text-slate-900 truncate">
                      {res.subjectName}
                    </p>
                    <p className="text-[12px] text-slate-500 mt-0.5">
                      {res.subjectCode} · {res.examType.replace(/_/g, " ")}
                    </p>
                  </div>
                  <StatusPill tone={grade.tone}>{grade.label}</StatusPill>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[12px] tabular-nums">
                  <span className="text-slate-500">
                    Theory: <strong className="text-slate-800">{res.theoryMarks}</strong> ·
                    Practical: <strong className="text-slate-800">{res.practicalMarks}</strong>
                  </span>
                  <span className="text-[14px] font-bold text-slate-900">
                    {res.totalMarks}
                    <span className="text-[11px] font-normal text-slate-400">
                      /{res.maxTotalMarks}
                    </span>
                  </span>
                </div>
              </MobileCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
