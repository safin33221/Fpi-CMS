"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  MapPin,
  PenSquare,
  QrCode,
  RefreshCw,
  Sparkles,
} from "lucide-react";

import {
  EmptyMobileState,
  MobileCard,
  MobileListTile,
  SectionHeader,
  StatusPill,
} from "@/components/mobile/MobilePrimitives";
import { BottomSheet } from "@/components/mobile/BottomSheet";
import {
  formatCountdown,
  formatTimeDisplay,
  getGreetingByHour,
  resolveDaySchedule,
} from "@/lib/time-schedule";
import { TeacherOverviewData, TeacherTodayClass } from "@/types/teacher-dashboard";
import { cn } from "@/lib/utils";
import {
  ShiftBadge,
  ShiftFilterToggle,
  ShiftFilterValue,
} from "@/components/shared/ShiftBadge";

interface Props {
  data: TeacherOverviewData | null;
}

const CACHE_KEY = "fpi_teacher_overview_cache";

export default function TeacherOverview({ data }: Props) {
  const router = useRouter();
  const [now, setNow] = useState<Date>(() => new Date());
  const [cachedData, setCachedData] = useState<TeacherOverviewData | null>(null);
  const [selectedClass, setSelectedClass] = useState<TeacherTodayClass | null>(
    null
  );
  const [shiftFilter, setShiftFilter] = useState<ShiftFilterValue>("ALL");
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (data) {
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(data));
      } catch {
        // ignore storage quota errors
      }
      return;
    }
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        setCachedData(JSON.parse(raw) as TeacherOverviewData);
      }
    } catch {
      // ignore parse errors
    }
  }, [data]);

  const activeData = data ?? cachedData;

  const filteredTodaysClasses = useMemo(() => {
    const list = activeData?.todaysClasses ?? [];
    if (shiftFilter === "ALL") return list;
    return list.filter((c) => c.shift === shiftFilter);
  }, [activeData?.todaysClasses, shiftFilter]);

  const schedule = useMemo(
    () => resolveDaySchedule(filteredTodaysClasses, now),
    [filteredTodaysClasses, now]
  );

  const todayIso = useMemo(() => now.toISOString().split("T")[0], [now]);

  const submittedTodayIds = useMemo(() => {
    const set = new Set<string>();
    for (const rec of activeData?.recentAttendance ?? []) {
      const recDate = rec.date?.split("T")[0];
      if (recDate === todayIso) {
        set.add(rec.subjectAssignmentId);
      }
    }
    return set;
  }, [activeData?.recentAttendance, todayIso]);

  const handleRefresh = () => {
    setRefreshing(true);
    router.refresh();
    setTimeout(() => setRefreshing(false), 600);
  };

  if (!activeData) {
    return (
      <EmptyMobileState
        icon={AlertTriangle}
        title="Unable to load teacher home"
        description="Check your connection or ensure your teacher profile is configured."
        action={
          <button
            type="button"
            onClick={handleRefresh}
            className="pressable inline-flex items-center gap-2 rounded-xl bg-[#3730A3] px-4 py-2.5 text-[14px] font-semibold text-white"
          >
            <RefreshCw className={cn("h-4 w-4", refreshing && "animate-spin")} />
            Retry
          </button>
        }
      />
    );
  }

  const { teacher, currentSession, todaysClasses, recentAttendance } = activeData;
  const heroSlot = schedule.current ?? schedule.next;
  const isOngoing = Boolean(schedule.current);
  const heroAlreadySubmitted = heroSlot
    ? submittedTodayIds.has(heroSlot.item.subjectAssignmentId)
    : false;

  const greeting = getGreetingByHour(now.getHours());
  const firstName = teacher.name.split(" ")[0] || teacher.name;

  return (
    <div className="space-y-5">
      {/* Compact Greeting Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[12px] font-medium text-slate-500">
            {greeting}, {firstName}
          </p>
          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
            <span className="text-[13px] font-semibold text-slate-800 truncate">
              {teacher.department.code} · {teacher.designation}
            </span>
            {teacher.shift && <ShiftBadge shift={teacher.shift} />}
            {currentSession && (
              <StatusPill tone="neutral" className="text-[10px] px-2 py-0">
                {currentSession.name}
              </StatusPill>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          aria-label="Refresh schedule"
          className="pressable touch-target flex items-center justify-center rounded-full bg-white border border-[#E5E7EB] text-slate-600"
        >
          <RefreshCw className={cn("h-4 w-4", refreshing && "animate-spin")} />
        </button>
      </div>

      {teacher.shift === "BOTH" && (
        <div className="flex items-center justify-between gap-2">
          <span className="text-[12px] font-medium text-slate-500">Shift View</span>
          <ShiftFilterToggle value={shiftFilter} onChange={setShiftFilter} />
        </div>
      )}

      {/* Pinned Top Hero Card: Now / Up Next */}
      {heroSlot ? (
        <MobileCard className="relative overflow-hidden border-indigo-200/90 bg-white p-0">
          <div className="h-1.5 w-full bg-[#3730A3]" />
          <div className="p-4 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              {isOngoing ? (
                <StatusPill tone="emerald" pulse>
                  Ongoing · {formatCountdown(heroSlot.minutesRemaining)} left
                </StatusPill>
              ) : (
                <StatusPill tone="amber">
                  Up Next · Starts in {formatCountdown(heroSlot.minutesUntilStart)}
                </StatusPill>
              )}

              <span className="text-[12px] font-semibold text-slate-500 tabular-nums">
                {formatTimeDisplay(heroSlot.item.startTime)} –{" "}
                {formatTimeDisplay(heroSlot.item.endTime)}
              </span>
            </div>

            <div>
              <h2 className="text-[19px] font-bold tracking-tight text-slate-900 leading-snug">
                {heroSlot.item.subjectName}
              </h2>
              <p className="text-[13px] font-medium text-slate-500 mt-1">
                {heroSlot.item.subjectCode} · {heroSlot.item.departmentName} ·{" "}
                {heroSlot.item.semesterName}
              </p>
            </div>

            <div className="flex items-center gap-4 text-[12px] font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#3730A3]" />
                Room {heroSlot.item.roomCode}
                {heroSlot.item.buildingName
                  ? ` (${heroSlot.item.buildingName})`
                  : ""}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href={`/teacher/dashboard/attendance?classId=${heroSlot.item.subjectAssignmentId}&mode=qr`}
                className="pressable flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#3730A3] text-[15px] font-semibold text-white shadow-xs"
              >
                <QrCode className="h-4.5 w-4.5" />
                {heroAlreadySubmitted ? "Live Attendance" : "Start Attendance"}
              </Link>
              <Link
                href={`/teacher/dashboard/attendance?classId=${heroSlot.item.subjectAssignmentId}&mode=manual`}
                className="pressable flex h-12 items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-slate-50 px-3.5 text-[13px] font-semibold text-slate-700"
              >
                <ClipboardCheck className="h-4 w-4" />
                Manual
              </Link>
            </div>
          </div>
        </MobileCard>
      ) : (
        <MobileCard className="border-slate-200 bg-white">
          <div className="flex items-start gap-3">
     
            <div className="min-w-0 flex-1">
              <h2 className="text-[16px] font-semibold text-slate-900">
                {schedule.allCompleted
                  ? "All classes completed today"
                  : "No classes scheduled today"}
              </h2>
              <p className="text-[13px] text-slate-500 mt-0.5">
                {schedule.allCompleted
                  ? "You can review attendance logs or enter class test marks."
                  : "Check your weekly routine or upcoming assessments."}
              </p>
            </div>
          </div>
        </MobileCard>
      )}

      {/* Quick Actions Strip */}
      <div className="grid grid-cols-2 gap-2.5">
        <Link
          href="/teacher/dashboard/marks"
          className="pressable flex items-center gap-3 rounded-2xl bg-white border border-[#E5E7EB] p-3.5"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-[#3730A3]">
            <PenSquare className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[14px] font-semibold text-slate-900">
              Marks Entry
            </p>
            <p className="text-[11px] text-slate-500 truncate">
              CT &amp; Midterm
            </p>
          </div>
        </Link>

        <Link
          href="/teacher/dashboard/routine"
          className="pressable flex items-center gap-3 rounded-2xl bg-white border border-[#E5E7EB] p-3.5"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
            <CalendarDays className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[14px] font-semibold text-slate-900">
              Routine
            </p>
            <p className="text-[11px] text-slate-500 truncate">
              {todaysClasses.length} today
            </p>
          </div>
        </Link>
      </div>

      {/* Today's Timeline */}
      <section className="space-y-2.5">
        <SectionHeader
          title="Today's Timeline"
          actionLabel="Full Routine"
          actionHref="/teacher/dashboard/routine"
        />

        {schedule.timeline.length === 0 ? (
          <EmptyMobileState
            icon={CalendarDays}
            title="Free day"
            description="No routine slots are assigned to you for today."
          />
        ) : (
          <div className="space-y-2">
            {schedule.timeline.map(({ item, phase }) => {
              const submitted = submittedTodayIds.has(item.subjectAssignmentId);
              return (
                <MobileListTile
                  key={item.id}
                  onClick={() => setSelectedClass(item)}
                  showChevron
                  className={cn(
                    phase === "ONGOING" && "border-[#3730A3]/50 bg-indigo-50/30",
                    phase === "COMPLETED" && "opacity-75"
                  )}
                  leading={
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl text-[12px] font-bold tabular-nums",
                        phase === "ONGOING"
                          ? "bg-[#3730A3] text-white"
                          : phase === "COMPLETED"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-700"
                      )}
                    >
                      {phase === "COMPLETED" ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : (
                        <Clock className="h-4.5 w-4.5" />
                      )}
                    </div>
                  }
                  title={item.subjectName}
                  subtitle={`${item.semesterName} · Room ${item.roomCode}`}
                  meta={`${formatTimeDisplay(item.startTime)} – ${formatTimeDisplay(item.endTime)}`}
                  trailing={
                    <div className="flex items-center gap-1.5">
                      {item.shift && <ShiftBadge shift={item.shift} />}
                      {submitted ? (
                        <StatusPill tone="emerald">Done</StatusPill>
                      ) : phase === "ONGOING" ? (
                        <StatusPill tone="indigo">Now</StatusPill>
                      ) : null}
                    </div>
                  }
                />
              );
            })}
          </div>
        )}
      </section>

      {/* Recent Attendance Submissions */}
      {recentAttendance.length > 0 && (
        <section className="space-y-2.5">
          <SectionHeader
            title="Recent Attendance"
            actionLabel="History"
            actionHref="/teacher/dashboard/attendance"
          />
          <div className="space-y-2">
            {recentAttendance.slice(0, 4).map((rec, idx) => (
              <MobileListTile
                key={`${rec.subjectAssignmentId}-${rec.date}-${idx}`}
                href={`/teacher/dashboard/attendance?classId=${rec.subjectAssignmentId}`}
                title={rec.subjectName}
                subtitle={`${rec.semesterName} · ${new Date(rec.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`}
                trailing={
                  <div className="text-right tabular-nums">
                    <span className="text-[13px] font-semibold text-emerald-700">
                      {rec.present}P
                    </span>
                    <span className="text-[12px] text-slate-400 mx-1">/</span>
                    <span className="text-[13px] font-semibold text-rose-600">
                      {rec.absent}A
                    </span>
                  </div>
                }
              />
            ))}
          </div>
        </section>
      )}

      {/* Class Action Bottom Sheet */}
      <BottomSheet
        open={Boolean(selectedClass)}
        onClose={() => setSelectedClass(null)}
        title={selectedClass?.subjectName}
        subtitle={
          selectedClass
            ? `${selectedClass.subjectCode} · ${selectedClass.semesterName}`
            : undefined
        }
      >
        {selectedClass && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Time</span>
                <span className="font-semibold text-slate-900 tabular-nums">
                  {formatTimeDisplay(selectedClass.startTime)} –{" "}
                  {formatTimeDisplay(selectedClass.endTime)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Room</span>
                <span className="font-semibold text-slate-900">
                  {selectedClass.roomCode}
                  {selectedClass.buildingName
                    ? ` · ${selectedClass.buildingName}`
                    : ""}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Department</span>
                <span className="font-semibold text-slate-900">
                  {selectedClass.departmentName}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <Link
                href={`/teacher/dashboard/attendance?classId=${selectedClass.subjectAssignmentId}`}
                onClick={() => setSelectedClass(null)}
                className="pressable flex h-12 items-center justify-center gap-2 rounded-xl bg-[#3730A3] text-[15px] font-semibold text-white"
              >
                <ClipboardCheck className="h-4.5 w-4.5" />
                Take Attendance
              </Link>
              <Link
                href={`/teacher/dashboard/marks?classId=${selectedClass.subjectAssignmentId}`}
                onClick={() => setSelectedClass(null)}
                className="pressable flex h-12 items-center justify-center gap-2 rounded-xl bg-white border border-[#E5E7EB] text-[15px] font-semibold text-slate-800"
              >
                <PenSquare className="h-4.5 w-4.5" />
                Enter Marks
              </Link>
            </div>
          </div>
        )}
      </BottomSheet>
    </div>
  );
}
