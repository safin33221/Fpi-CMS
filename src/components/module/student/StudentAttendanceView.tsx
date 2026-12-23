"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, ClipboardCheck, QrCode, Search } from "lucide-react";

import {
  EmptyMobileState,
  MobileCard,
  MobileListTile,
  SectionHeader,
  StatusPill,
} from "@/components/mobile/MobilePrimitives";
import { StudentAcademicsNav } from "./StudentAcademicsNav";
import StudentQRScannerModal from "./StudentQRScannerModal";
import { StudentAttendanceData } from "@/types/student-dashboard";
import { cn } from "@/lib/utils";

interface Props {
  data: StudentAttendanceData | null;
  isReadOnly?: boolean;
  statusLabel?: string;
}

export default function StudentAttendanceView({
  data,
  isReadOnly = false,
  statusLabel,
}: Props) {
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [scannerOpen, setScannerOpen] = useState<boolean>(false);

  const filteredRecords = useMemo(() => {
    if (!data) return [];
    const q = searchQuery.toLowerCase().trim();
    return data.records.filter((r) => {
      const matchesStatus = statusFilter === "ALL" || r.status === statusFilter;
      const matchesQuery =
        !q ||
        r.subjectName.toLowerCase().includes(q) ||
        r.subjectCode.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [data, statusFilter, searchQuery]);

  if (!data) {
    return (
      <div className="space-y-4">
        <StudentAcademicsNav />
        <EmptyMobileState
          icon={AlertTriangle}
          title="Unable to load attendance"
          description="Could not fetch your attendance summary right now."
        />
      </div>
    );
  }

  const { summary, subjectBreakdown } = data;
  const isSafe = summary.overallRate >= 75;

  return (
    <div className="space-y-4">
      <StudentAcademicsNav />

      {isReadOnly && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-amber-950 space-y-1">
          <div className="flex items-center gap-2 text-[13px] font-bold">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
            <span>Read-Only Mode ({(statusLabel ?? "INACTIVE").replace(/_/g, " ")})</span>
          </div>
          <p className="text-[12px] text-amber-800">
            Attendance submission is disabled for your current status.
          </p>
        </div>
      )}

      <button
        type="button"
        disabled={isReadOnly}
        onClick={() => !isReadOnly && setScannerOpen(true)}
        className="pressable flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#3730A3] text-[15px] font-semibold text-white shadow-xs disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <QrCode className="h-4.5 w-4.5" />
        {isReadOnly ? "Attendance Disabled (Read-Only)" : "Scan Attendance QR"}
      </button>

      {/* Overall Attendance Hero Strip */}
      <MobileCard className="p-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-[12px] font-medium text-slate-500">
            Overall Attendance
          </p>
          <p className="text-[28px] font-bold text-slate-900 tabular-nums leading-tight mt-0.5">
            {summary.overallRate}%
          </p>
          <p className="text-[12px] text-slate-500 tabular-nums mt-1">
            {summary.present} Present · {summary.absent} Absent · {summary.late} Late
          </p>
        </div>
        <StatusPill tone={isSafe ? "emerald" : "rose"}>
          {isSafe ? "Safe (≥75%)" : "Low (<75%)"}
        </StatusPill>
      </MobileCard>

      {/* Subject-wise Breakdown */}
      {subjectBreakdown.length > 0 && (
        <section className="space-y-2">
          <SectionHeader title="By Subject" />
          <div className="space-y-2">
            {subjectBreakdown.map((sub) => (
              <MobileCard key={sub.subjectAssignmentId} className="p-3.5 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-slate-900 truncate">
                      {sub.subjectName}
                    </p>
                    <p className="text-[12px] text-slate-500 tabular-nums">
                      {sub.subjectCode} · {sub.present}/{sub.total} classes
                    </p>
                  </div>
                  <StatusPill tone={sub.rate >= 75 ? "emerald" : "rose"}>
                    {sub.rate}%
                  </StatusPill>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full",
                      sub.rate >= 75 ? "bg-emerald-600" : "bg-rose-600"
                    )}
                    style={{ width: `${Math.min(100, sub.rate)}%` }}
                  />
                </div>
              </MobileCard>
            ))}
          </div>
        </section>
      )}

      {/* Recent Logs */}
      <section className="space-y-2.5">
        <SectionHeader title="Attendance Log" />

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {["ALL", "PRESENT", "ABSENT", "LATE"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={cn(
                "pressable shrink-0 rounded-full border px-3 py-1.5 text-[12px] font-semibold",
                statusFilter === st
                  ? "bg-[#3730A3] text-white border-[#3730A3]"
                  : "bg-white text-slate-600 border-[#E5E7EB]"
              )}
            >
              {st === "ALL" ? "All" : st.charAt(0) + st.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by subject..."
            className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white pl-9 pr-3 text-[16px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#3730A3]"
          />
        </div>

        {filteredRecords.length === 0 ? (
          <EmptyMobileState
            icon={ClipboardCheck}
            title="No records found"
            description="No attendance entries match your current filter."
          />
        ) : (
          <div className="space-y-2">
            {filteredRecords.slice(0, 30).map((rec) => (
              <MobileListTile
                key={rec.id}
                title={rec.subjectName}
                subtitle={`${rec.teacherName} · ${new Date(rec.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`}
                trailing={
                  <StatusPill
                    tone={
                      rec.status === "PRESENT"
                        ? "emerald"
                        : rec.status === "ABSENT"
                          ? "rose"
                          : "amber"
                    }
                  >
                    {rec.status}
                  </StatusPill>
                }
              />
            ))}
          </div>
        )}
      </section>

      <StudentQRScannerModal
        open={scannerOpen}
        onClose={() => setScannerOpen(false)}
      />
    </div>
  );
}
