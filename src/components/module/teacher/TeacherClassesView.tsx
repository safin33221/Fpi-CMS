"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "react-hot-toast";
import {
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  PenSquare,
  Search,
  Users,
} from "lucide-react";

import {
  EmptyMobileState,
  MobileCard,
  MobileListTile,
  MobileSkeleton,
  StatusPill,
} from "@/components/mobile/MobilePrimitives";
import { BottomSheet } from "@/components/mobile/BottomSheet";
import { getTeacherClassStudents } from "@/services/teacher/teacherDashboard";
import {
  ClassStudentsResponse,
  TeacherClassItem,
} from "@/types/teacher-dashboard";
import { cn } from "@/lib/utils";
import { ShiftBadge } from "@/components/shared/ShiftBadge";

interface Props {
  classes: TeacherClassItem[];
}

export default function TeacherClassesView({ classes }: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [semesterFilter, setSemesterFilter] = useState<string>("ALL");
  const [rosterOpen, setRosterOpen] = useState(false);
  const [rosterLoading, setRosterLoading] = useState(false);
  const [rosterData, setRosterData] = useState<ClassStudentsResponse | null>(
    null
  );
  const [rosterSearch, setRosterSearch] = useState("");

  const semesterOptions = useMemo(() => {
    const map = new Map<
      string,
      { id: string; name: string; number: number }
    >();
    for (const cls of classes) {
      map.set(cls.semester.id, cls.semester);
    }
    return Array.from(map.values()).sort((a, b) => a.number - b.number);
  }, [classes]);

  const filteredClasses = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return classes.filter((cls) => {
      const matchesSemester =
        semesterFilter === "ALL" || cls.semester.id === semesterFilter;
      const matchesQuery =
        !q ||
        cls.subject.name.toLowerCase().includes(q) ||
        cls.subject.code.toLowerCase().includes(q) ||
        cls.department.name.toLowerCase().includes(q);
      return matchesSemester && matchesQuery;
    });
  }, [classes, searchQuery, semesterFilter]);

  const openRoster = async (
    subjectAssignmentId: string,
    shift?: "MORNING" | "DAY"
  ) => {
    setRosterOpen(true);
    setRosterLoading(true);
    setRosterSearch("");
    setRosterData(null);

    const res = await getTeacherClassStudents(subjectAssignmentId, shift);
    setRosterLoading(false);
    if (!res) {
      toast.error("Failed to load student roster");
      return;
    }
    setRosterData(res);
  };

  const filteredRosterStudents = useMemo(() => {
    if (!rosterData) return [];
    const q = rosterSearch.toLowerCase().trim();
    if (!q) return rosterData.students;
    return rosterData.students.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        (s.roll ?? "").toLowerCase().includes(q)
    );
  }, [rosterData, rosterSearch]);

  return (
    <div className="space-y-4">
      {/* Search + Weekly Routine Shortcut */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search subject or code..."
            className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white pl-9 pr-3 text-[16px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#3730A3]"
          />
        </div>
        <Link
          href="/teacher/dashboard/routine"
          className="pressable touch-target flex items-center gap-1.5 rounded-xl bg-white border border-[#E5E7EB] px-3 text-[13px] font-semibold text-slate-700 shrink-0"
        >
          <CalendarDays className="h-4 w-4 text-[#3730A3]" />
          Routine
        </Link>
      </div>

      {/* Horizontal Semester Pill Switcher */}
      {semesterOptions.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => setSemesterFilter("ALL")}
            className={cn(
              "pressable shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold",
              semesterFilter === "ALL"
                ? "bg-[#3730A3] text-white border-[#3730A3]"
                : "bg-white text-slate-600 border-[#E5E7EB]"
            )}
          >
            All Semesters
          </button>
          {semesterOptions.map((sem) => {
            const active = semesterFilter === sem.id;
            return (
              <button
                key={sem.id}
                type="button"
                onClick={() => setSemesterFilter(sem.id)}
                className={cn(
                  "pressable shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold",
                  active
                    ? "bg-[#3730A3] text-white border-[#3730A3]"
                    : "bg-white text-slate-600 border-[#E5E7EB]"
                )}
              >
                {sem.name}
              </button>
            );
          })}
        </div>
      )}

      {/* Class Cards */}
      {filteredClasses.length === 0 ? (
        <EmptyMobileState
          icon={BookOpen}
          title="No classes found"
          description="Try clearing your search or semester filter."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {filteredClasses.map((cls) => (
            <MobileCard
              key={`${cls.subjectAssignmentId}::${cls.shift ?? "MORNING"}`}
              className="space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h3 className="text-[16px] font-semibold text-slate-900 leading-snug">
                      {cls.subject.name}
                    </h3>
                    {cls.shift && <ShiftBadge shift={cls.shift} />}
                  </div>
                  <p className="text-[12px] font-medium text-slate-500 mt-0.5">
                    {cls.subject.code} · {cls.department.code} ·{" "}
                    {cls.semester.name}
                  </p>
                </div>
                <StatusPill tone="indigo" className="shrink-0 tabular-nums">
                  {cls.studentCount} Students
                </StatusPill>
              </div>

              <div className="flex items-center gap-4 text-[12px] text-slate-500 tabular-nums">
                <span>{cls.routines.length} weekly slots</span>
                <span>·</span>
                <span>{cls.attendanceSessionsCount} sessions</span>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => openRoster(cls.subjectAssignmentId, cls.shift)}
                  className="pressable flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-slate-50 text-[12px] font-semibold text-slate-700"
                >
                  <Users className="h-3.5 w-3.5" />
                  Roster
                </button>
                <Link
                  href={`/teacher/dashboard/attendance?classId=${cls.subjectAssignmentId}${cls.shift ? `&shift=${cls.shift}` : ""}`}
                  className="pressable flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#3730A3] text-[12px] font-semibold text-white"
                >
                  <ClipboardCheck className="h-3.5 w-3.5" />
                  Attend
                </Link>
                <Link
                  href={`/teacher/dashboard/marks?classId=${cls.subjectAssignmentId}${cls.shift ? `&shift=${cls.shift}` : ""}`}
                  className="pressable flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white text-[12px] font-semibold text-slate-700"
                >
                  <PenSquare className="h-3.5 w-3.5" />
                  Marks
                </Link>
              </div>
            </MobileCard>
          ))}
        </div>
      )}

      {/* Student Roster BottomSheet */}
      <BottomSheet
        open={rosterOpen}
        onClose={() => setRosterOpen(false)}
        title={rosterData?.subjectAssignment.subject.name ?? "Class Roster"}
        subtitle={
          rosterData
            ? `${rosterData.subjectAssignment.department.code} · ${rosterData.subjectAssignment.semester.name} · ${rosterData.students.length} students`
            : "Loading students..."
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <div className="relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={rosterSearch}
              onChange={(e) => setRosterSearch(e.target.value)}
              placeholder="Search student or roll..."
              className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-slate-50 pl-9 pr-3 text-[16px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#3730A3] focus:bg-white"
            />
          </div>

          {rosterLoading ? (
            <div className="space-y-2">
              <MobileSkeleton className="h-14" />
              <MobileSkeleton className="h-14" />
              <MobileSkeleton className="h-14" />
            </div>
          ) : filteredRosterStudents.length === 0 ? (
            <EmptyMobileState
              icon={Users}
              title="No students found"
              description="No matching students in this class roster."
            />
          ) : (
            <div className="space-y-2">
              {filteredRosterStudents.map((st) => (
                <MobileListTile
                  key={st.id}
                  title={st.name}
                  subtitle={`Roll: ${st.roll || "—"}`}
                  meta={st.registrationNo ? `Reg: ${st.registrationNo}` : undefined}
                  trailing={
                    <StatusPill
                      tone={st.status === "ACTIVE" ? "emerald" : "neutral"}
                    >
                      {st.status}
                    </StatusPill>
                  }
                />
              ))}
            </div>
          )}
        </div>
      </BottomSheet>
    </div>
  );
}
