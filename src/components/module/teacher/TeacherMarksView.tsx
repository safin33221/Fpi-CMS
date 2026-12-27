"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import {
  Check,
  ChevronDown,
  Loader2,
  PenSquare,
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
  getTeacherMarksSheet,
  saveTeacherMarks,
} from "@/services/teacher/teacherDashboard";
import {
  ExamType,
  MarksSheetStudent,
  TeacherClassItem,
} from "@/types/teacher-dashboard";
import { cn } from "@/lib/utils";
import { ShiftBadge } from "@/components/shared/ShiftBadge";

interface Props {
  classes: TeacherClassItem[];
  initialClassId?: string;
  initialShift?: "MORNING" | "DAY";
}

const EXAM_TYPES: Array<{ value: ExamType; label: string }> = [
  { value: "CLASS_TEST", label: "Class Test" },
  { value: "MID_TERM", label: "Mid-Term Exam" },
  { value: "FINAL", label: "Final Exam" },
  { value: "PRACTICAL", label: "Practical" },
  { value: "ASSIGNMENT", label: "Assignment" },
];

function getGradeTone(score: number, maxMarks: number) {
  const pct = maxMarks > 0 ? (score / maxMarks) * 100 : score;
  if (pct >= 80) return { label: "A+", tone: "emerald" as const };
  if (pct >= 70) return { label: "A", tone: "emerald" as const };
  if (pct >= 60) return { label: "B", tone: "indigo" as const };
  if (pct >= 50) return { label: "C", tone: "amber" as const };
  if (pct >= 40) return { label: "D", tone: "amber" as const };
  return { label: "F", tone: "rose" as const };
}

export default function TeacherMarksView({
  classes,
  initialClassId,
  initialShift,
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
  const [examType, setExamType] = useState<ExamType>("MID_TERM");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [students, setStudents] = useState<MarksSheetStudent[]>([]);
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

  const maxTotalMarks = selectedClass?.subject.totalMarks ?? 100;

  const loadSheet = useCallback(
    async (classId: string, type: ExamType, shift?: "MORNING" | "DAY") => {
      if (!classId) return;
      setLoading(true);
      const sheet = await getTeacherMarksSheet(classId, type, shift);
      setLoading(false);
      if (!sheet) {
        toast.error("Failed to load marks sheet");
        return;
      }
      setStudents(sheet.students);
      setIsSaved(sheet.isSaved);
    },
    []
  );

  useEffect(() => {
    if (!selectedClassId || !examType) return;
    let active = true;
    Promise.resolve().then(() => {
      if (active) {
        void loadSheet(selectedClassId, examType, selectedClass?.shift);
      }
    });
    return () => {
      active = false;
    };
  }, [selectedClassId, examType, selectedClass?.shift, loadSheet]);

  const updateMarks = (
    studentId: string,
    field: "theoryMarks" | "practicalMarks",
    raw: string
  ) => {
    const num = Math.max(0, Number(raw) || 0);
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        const nextTheory = field === "theoryMarks" ? num : s.theoryMarks;
        const nextPractical = field === "practicalMarks" ? num : s.practicalMarks;
        return {
          ...s,
          theoryMarks: nextTheory,
          practicalMarks: nextPractical,
          totalMarks: nextTheory + nextPractical,
        };
      })
    );
  };

  const stats = useMemo(() => {
    if (students.length === 0) return { avg: 0, highest: 0, passCount: 0 };
    const totals = students.map((s) => s.totalMarks);
    const sum = totals.reduce((a, b) => a + b, 0);
    const passCount = totals.filter(
      (t) => (maxTotalMarks > 0 ? (t / maxTotalMarks) * 100 : t) >= 40
    ).length;
    return {
      avg: Math.round((sum / students.length) * 10) / 10,
      highest: Math.max(...totals),
      passCount,
    };
  }, [students, maxTotalMarks]);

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
    const res = await saveTeacherMarks({
      subjectAssignmentId: selectedClassId,
      examType,
      entries: students.map((s) => ({
        studentId: s.id,
        theoryMarks: s.theoryMarks,
        practicalMarks: s.practicalMarks,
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
        icon={PenSquare}
        title="No assigned classes"
        description="You do not have any subjects assigned yet."
      />
    );
  }

  return (
    <div className="space-y-4 pb-20">
      {/* Class Picker + Exam Type Pill Switcher */}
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

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Assessment Type
            </label>
            {isSaved ? (
              <StatusPill tone="emerald">Saved</StatusPill>
            ) : (
              <StatusPill tone="amber">Unsaved</StatusPill>
            )}
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {EXAM_TYPES.map((t) => {
              const active = examType === t.value;
              return (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setExamType(t.value)}
                  className={cn(
                    "pressable shrink-0 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors",
                    active
                      ? "bg-[#3730A3] text-white border-[#3730A3]"
                      : "bg-white text-slate-600 border-[#E5E7EB]"
                  )}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </MobileCard>

      {/* Compact 3-Metric Strip */}
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-white border border-[#E5E7EB] px-3 py-2 text-center">
          <p className="text-[16px] font-bold text-slate-900 tabular-nums leading-tight">
            {stats.avg}
          </p>
          <p className="text-[11px] font-medium text-slate-500">Average</p>
        </div>
        <div className="rounded-xl bg-white border border-[#E5E7EB] px-3 py-2 text-center">
          <p className="text-[16px] font-bold text-indigo-700 tabular-nums leading-tight">
            {stats.highest}
          </p>
          <p className="text-[11px] font-medium text-slate-500">Highest</p>
        </div>
        <div className="rounded-xl bg-emerald-50/60 border border-emerald-200/80 px-3 py-2 text-center">
          <p className="text-[16px] font-bold text-emerald-700 tabular-nums leading-tight">
            {stats.passCount}/{students.length}
          </p>
          <p className="text-[11px] font-medium text-emerald-700">Passing</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search student or roll..."
          className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white pl-9 pr-3 text-[16px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#3730A3]"
        />
      </div>

      {/* Student Marks Cards */}
      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
          <MobileSkeleton className="h-24" />
          <MobileSkeleton className="h-24" />
          <MobileSkeleton className="h-24" />
        </div>
      ) : filteredStudents.length === 0 ? (
        <EmptyMobileState
          icon={Users}
          title="No students found"
          description="Try clearing your search or selecting another class."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
          {filteredStudents.map((student) => {
            const grade = getGradeTone(student.totalMarks, maxTotalMarks);
            return (
              <MobileCard key={student.id} className="p-3.5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-slate-900 truncate">
                      {student.name}
                    </p>
                    <p className="text-[12px] font-medium text-slate-500 tabular-nums">
                      Roll: {student.roll || "—"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[14px] font-bold text-slate-900 tabular-nums">
                      {student.totalMarks}
                      <span className="text-[11px] font-normal text-slate-400">
                        /{maxTotalMarks}
                      </span>
                    </span>
                    <StatusPill tone={grade.tone}>{grade.label}</StatusPill>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">
                      Theory
                    </label>
                    <input
                      type="number"
                      inputMode="decimal"
                      min={0}
                      value={student.theoryMarks}
                      onChange={(e) =>
                        updateMarks(student.id, "theoryMarks", e.target.value)
                      }
                      className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-slate-50/70 px-3 text-[16px] font-semibold text-slate-900 tabular-nums outline-none focus:border-[#3730A3] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">
                      Practical
                    </label>
                    <input
                      type="number"
                      inputMode="decimal"
                      min={0}
                      value={student.practicalMarks}
                      onChange={(e) =>
                        updateMarks(student.id, "practicalMarks", e.target.value)
                      }
                      className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-slate-50/70 px-3 text-[16px] font-semibold text-slate-900 tabular-nums outline-none focus:border-[#3730A3] focus:bg-white"
                    />
                  </div>
                </div>
              </MobileCard>
            );
          })}
        </div>
      )}

      {/* Sticky Bottom Save Bar */}
      <StickyActionBar
        summary={
          <div className="tabular-nums">
            <p className="text-[13px] font-semibold text-slate-900">
              {students.length} Students
            </p>
            <p className="text-[11px] text-slate-500">
              Avg: {stats.avg} · Pass: {stats.passCount}
            </p>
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
            {saving ? "Saving..." : isSaved ? "Update" : "Save Marks"}
          </button>
        }
      />

      {/* BottomSheet Class Picker */}
      <BottomSheet
        open={classPickerOpen}
        onClose={() => setClassPickerOpen(false)}
        title="Select Class"
        subtitle="Choose a subject for marks entry"
      >
        <div className="space-y-2">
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
