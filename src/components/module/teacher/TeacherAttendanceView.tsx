"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import {
  Calendar,
  Check,
  ChevronDown,
  ClipboardCheck,
  Loader2,
  QrCode,
  Search,
  Users,
} from "lucide-react";

import {
  EmptyMobileState,
  MobileCard,
  MobileSkeleton,
  StatusPill,
} from "@/components/mobile/MobilePrimitives";
import { BottomSheet } from "@/components/mobile/BottomSheet";
import { StickyActionBar } from "@/components/mobile/StickyActionBar";
import {
  getTeacherAttendanceSheet,
  saveTeacherAttendance,
} from "@/services/teacher/teacherDashboard";
import { IRoom } from "@/types/routine";
import {
  AttendanceSheetStudent,
  AttendanceStatus,
  TeacherClassItem,
} from "@/types/teacher-dashboard";
import TeacherLiveQrPanel from "./TeacherLiveQrPanel";
import { cn } from "@/lib/utils";
import { getDhakaDateString } from "@/lib/time-schedule";
import { ShiftBadge } from "@/components/shared/ShiftBadge";

interface Props {
  classes: TeacherClassItem[];
  rooms?: IRoom[];
  initialClassId?: string;
  initialShift?: "MORNING" | "DAY";
  initialMode?: "qr" | "manual";
}

export default function TeacherAttendanceView({
  classes,
  rooms = [],
  initialClassId,
  initialShift,
  initialMode = "qr",
}: Props) {
  const defaultClass =
    (initialClassId
      ? classes.find(
          (c) =>
            c.subjectAssignmentId === initialClassId &&
            (!initialShift || c.shift === initialShift)
        )
      : undefined) ??
    (initialClassId
      ? classes.find((c) => c.subjectAssignmentId === initialClassId)
      : undefined) ??
    classes[0];

  const [selectedClassId, setSelectedClassId] = useState<string>(
    defaultClass?.subjectAssignmentId ?? ""
  );
  const [selectedShift, setSelectedShift] = useState<"MORNING" | "DAY" | undefined>(
    defaultClass?.shift
  );
  const [mode, setMode] = useState<"qr" | "manual">(initialMode);
  const [date, setDate] = useState<string>(() => getDhakaDateString());
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [students, setStudents] = useState<AttendanceSheetStudent[]>([]);
  const [classPickerOpen, setClassPickerOpen] = useState(false);

  const selectedClass = useMemo(
    () =>
      classes.find(
        (c) =>
          c.subjectAssignmentId === selectedClassId &&
          (!selectedShift || c.shift === selectedShift)
      ) ?? classes.find((c) => c.subjectAssignmentId === selectedClassId),
    [classes, selectedClassId, selectedShift]
  );

  const loadSheet = useCallback(
    async (classId: string, targetDate: string, shift?: "MORNING" | "DAY") => {
      if (!classId) return;
      setLoading(true);
      const sheet = await getTeacherAttendanceSheet(classId, targetDate, shift);
      setLoading(false);
      if (!sheet) {
        toast.error("Failed to load attendance sheet");
        return;
      }
      setStudents(sheet.students);
      setIsSaved(sheet.isSaved);
    },
    []
  );

  useEffect(() => {
    if (!selectedClassId || !date) return;
    let active = true;
    Promise.resolve().then(() => {
      if (active) {
        void loadSheet(selectedClassId, date, selectedClass?.shift);
      }
    });
    return () => {
      active = false;
    };
  }, [selectedClassId, date, selectedClass?.shift, loadSheet]);

  const setStudentStatus = (studentId: string, status: AttendanceStatus) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, status } : s))
    );
  };

  const markAllPresent = () => {
    setStudents((prev) => prev.map((s) => ({ ...s, status: "PRESENT" })));
    toast.success("All students marked Present");
  };

  const stats = useMemo(() => {
    const total = students.length;
    const present = students.filter((s) => s.status === "PRESENT").length;
    const absent = students.filter((s) => s.status === "ABSENT").length;
    const late = students.filter((s) => s.status === "LATE").length;
    return { total, present, absent, late };
  }, [students]);

  const filteredStudents = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return students;
    return students.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        (s.roll ?? "").toLowerCase().includes(q)
    );
  }, [students, searchQuery]);

  const handleSave = async () => {
    if (!selectedClassId || students.length === 0) return;
    setSaving(true);
    const res = await saveTeacherAttendance({
      subjectAssignmentId: selectedClassId,
      date,
      records: students.map((s) => ({
        studentId: s.id,
        status: s.status,
        remarks: s.remarks,
      })),
    });
    setSaving(false);

    if (!res.success) {
      toast.error(res.message);
      return;
    }

    setIsSaved(true);
    toast.success(res.message);
  };

  if (classes.length === 0) {
    return (
      <EmptyMobileState
        icon={ClipboardCheck}
        title="No assigned classes"
        description="You do not have any subjects assigned yet."
      />
    );
  }

  return (
    <div className="space-y-4 pb-20">
      {/* Class & Date Selector Card */}
      <MobileCard className="p-3.5 space-y-3">
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            Class / Subject
          </label>
          <button
            type="button"
            onClick={() => setClassPickerOpen(true)}
            className="pressable touch-target flex w-full items-center justify-between gap-2 rounded-xl border border-[#E5E7EB] bg-slate-50/70 px-3.5 py-2.5 text-left"
          >
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-semibold text-slate-900 truncate">
                {selectedClass?.subject.name ?? "Select a class"}
              </p>
              {selectedClass && (
                <p className="text-[12px] text-slate-500 truncate">
                  {selectedClass.subject.code} · {selectedClass.department.code} ·{" "}
                  {selectedClass.semester.name}
                </p>
              )}
            </div>
            <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2.5">
          <div className="flex-1">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
              Date
            </label>
            <div className="relative flex items-center">
              <Calendar className="h-4 w-4 text-slate-400 absolute left-3 pointer-events-none" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-slate-50/70 pl-9 pr-3 text-[16px] font-medium text-slate-900 tabular-nums outline-none focus:border-[#3730A3]"
              />
            </div>
          </div>

          <div className="pt-5">
            {isSaved ? (
              <StatusPill tone="emerald">Saved</StatusPill>
            ) : (
              <StatusPill tone="amber">Unsaved</StatusPill>
            )}
          </div>
        </div>

        {/* Mode Toggle: Dynamic QR vs Manual Sheet */}
        <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMode("qr")}
            className={cn(
              "pressable flex h-10 items-center justify-center gap-1.5 rounded-lg text-[13px] font-semibold transition-colors",
              mode === "qr"
                ? "bg-white text-[#3730A3] shadow-xs"
                : "text-slate-600"
            )}
          >
            <QrCode className="h-4 w-4" />
            Live Code Session
          </button>
          <button
            type="button"
            onClick={() => setMode("manual")}
            className={cn(
              "pressable flex h-10 items-center justify-center gap-1.5 rounded-lg text-[13px] font-semibold transition-colors",
              mode === "manual"
                ? "bg-white text-[#3730A3] shadow-xs"
                : "text-slate-600"
            )}
          >
            <ClipboardCheck className="h-4 w-4" />
            Manual Sheet
          </button>
        </div>
      </MobileCard>

      {mode === "qr" && selectedClass ? (
        <TeacherLiveQrPanel
          subjectAssignmentId={selectedClass.subjectAssignmentId}
          date={date}
          defaultShift={selectedClass.shift}
          subjectName={selectedClass.subject.name}
          subjectCode={selectedClass.subject.code}
          departmentCode={selectedClass.department.code}
          semesterName={selectedClass.semester.name}
          rooms={rooms}
          onSwitchToManual={() => {
            setMode("manual");
            void loadSheet(selectedClassId, date, selectedClass.shift);
          }}
        />
      ) : (
        <>

      {/* Compact Stat Strip (Zero bloated cards) */}
      <div className="grid grid-cols-4 gap-2">
        <div className="rounded-xl bg-white border border-[#E5E7EB] px-2.5 py-2 text-center">
          <p className="text-[16px] font-bold text-slate-900 tabular-nums leading-tight">
            {stats.total}
          </p>
          <p className="text-[11px] font-medium text-slate-500">Total</p>
        </div>
        <div className="rounded-xl bg-emerald-50/60 border border-emerald-200/80 px-2.5 py-2 text-center">
          <p className="text-[16px] font-bold text-emerald-700 tabular-nums leading-tight">
            {stats.present}
          </p>
          <p className="text-[11px] font-medium text-emerald-700">Present</p>
        </div>
        <div className="rounded-xl bg-rose-50/60 border border-rose-200/80 px-2.5 py-2 text-center">
          <p className="text-[16px] font-bold text-rose-700 tabular-nums leading-tight">
            {stats.absent}
          </p>
          <p className="text-[11px] font-medium text-rose-700">Absent</p>
        </div>
        <div className="rounded-xl bg-amber-50/60 border border-amber-200/80 px-2.5 py-2 text-center">
          <p className="text-[16px] font-bold text-amber-700 tabular-nums leading-tight">
            {stats.late}
          </p>
          <p className="text-[11px] font-medium text-amber-700">Late</p>
        </div>
      </div>

      {/* Search & Quick All-Present */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name or roll..."
            className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white pl-9 pr-3 text-[16px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#3730A3]"
          />
        </div>
        <button
          type="button"
          onClick={markAllPresent}
          disabled={loading || students.length === 0}
          className="pressable touch-target shrink-0 rounded-xl border border-[#E5E7EB] bg-white px-3 text-[12px] font-semibold text-slate-700 disabled:opacity-50"
        >
          All Present
        </button>
      </div>

      {/* Thumb-Friendly Student Roll-Call List */}
      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          <MobileSkeleton className="h-16" />
          <MobileSkeleton className="h-16" />
          <MobileSkeleton className="h-16" />
          <MobileSkeleton className="h-16" />
        </div>
      ) : filteredStudents.length === 0 ? (
        <EmptyMobileState
          icon={Users}
          title="No students found"
          description="Try clearing your search filter or select another class."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          {filteredStudents.map((student) => (
            <div
              key={student.id}
              className={cn(
                "flex items-center justify-between gap-2.5 rounded-2xl bg-white border p-3 transition-colors",
                student.status === "ABSENT"
                  ? "border-rose-200 bg-rose-50/20"
                  : student.status === "LATE"
                    ? "border-amber-200 bg-amber-50/20"
                    : "border-[#E5E7EB]"
              )}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <p className="text-[14px] font-semibold text-slate-900 truncate">
                    {student.name}
                  </p>
                  {student.shift && <ShiftBadge shift={student.shift} />}
                </div>
                <p className="text-[12px] font-medium text-slate-500 tabular-nums mt-0.5">
                  Roll: {student.roll || "—"}
                </p>
              </div>

              {/* 1-Tap P / A / L Chips (44px+ touch height) */}
              <div className="flex items-center gap-1.5 shrink-0">
                {(
                  [
                    { key: "PRESENT", label: "P", activeCls: "bg-emerald-600 text-white border-emerald-600" },
                    { key: "ABSENT", label: "A", activeCls: "bg-rose-600 text-white border-rose-600" },
                    { key: "LATE", label: "L", activeCls: "bg-amber-500 text-white border-amber-500" },
                  ] as const
                ).map((opt) => {
                  const active = student.status === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setStudentStatus(student.id, opt.key)}
                      aria-label={`Mark ${student.name} ${opt.key.toLowerCase()}`}
                      className={cn(
                        "pressable h-11 w-11 rounded-xl border text-[13px] font-bold transition-colors",
                        active
                          ? opt.activeCls
                          : "bg-slate-50 text-slate-600 border-slate-200"
                      )}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Sticky Bottom Summary + Submit Bar */}
      <StickyActionBar
        summary={
          <div className="tabular-nums">
            <p className="text-[13px] font-semibold text-slate-900">
              Present: <span className="text-emerald-700">{stats.present}</span>{" "}
              <span className="text-slate-300 mx-1">|</span> Absent:{" "}
              <span className="text-rose-600">{stats.absent}</span>
            </p>
            {stats.late > 0 && (
              <p className="text-[11px] font-medium text-amber-700">
                Late: {stats.late}
              </p>
            )}
          </div>
        }
        action={
          <button
            type="button"
            onClick={handleSave}
            disabled={saving || loading || students.length === 0}
            className="pressable inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#3730A3] px-5 text-[14px] font-semibold text-white disabled:opacity-50"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Check className="h-4 w-4" />
            )}
            {saving ? "Saving..." : isSaved ? "Update" : "Submit"}
          </button>
        }
      />
        </>
      )}

      {/* BottomSheet Class Picker */}
      <BottomSheet
        open={classPickerOpen}
        onClose={() => setClassPickerOpen(false)}
        title="Select Class"
        subtitle="Choose a subject for attendance"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          {classes.map((cls) => {
            const active =
              cls.subjectAssignmentId === selectedClassId &&
              cls.shift === selectedClass?.shift;
            return (
              <button
                key={`${cls.subjectAssignmentId}::${cls.shift ?? "MORNING"}`}
                type="button"
                onClick={() => {
                  setSelectedClassId(cls.subjectAssignmentId);
                  setSelectedShift(cls.shift);
                  setClassPickerOpen(false);
                }}
                className={cn(
                  "pressable flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left",
                  active
                    ? "border-[#3730A3] bg-indigo-50/50"
                    : "border-[#E5E7EB] bg-white"
                )}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-[14px] font-semibold text-slate-900 truncate">
                      {cls.subject.name}
                    </p>
                    {cls.shift && <ShiftBadge shift={cls.shift} />}
                  </div>
                  <p className="text-[12px] text-slate-500 mt-0.5">
                    {cls.subject.code} · {cls.department.code} · {cls.semester.name}
                  </p>
                </div>
                {active && (
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#3730A3] text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </BottomSheet>
    </div>
  );
}
