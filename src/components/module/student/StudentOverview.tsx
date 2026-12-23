"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  Award,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  MapPin,
  QrCode,
  Radio,
  RefreshCw,
  Sparkles,
  User,
  Wallet,
} from "lucide-react";

import {
  EmptyMobileState,
  MobileCard,
  MobileListTile,
  SectionHeader,
  StatusPill,
} from "@/components/mobile/MobilePrimitives";
import {
  formatCountdown,
  formatTimeDisplay,
  getGreetingByHour,
  resolveDaySchedule,
} from "@/lib/time-schedule";
import {
  StudentFeesData,
  StudentOverviewData,
} from "@/types/student-dashboard";
import { StudentActiveSessionItem } from "@/types/attendance";
import { fetchStudentActiveSessions } from "@/services/attendance/attendanceClient";
import StudentCheckInSheet from "./StudentCheckInSheet";
import StudentQRScannerModal from "./StudentQRScannerModal";
import { cn } from "@/lib/utils";
import { ShiftBadge } from "@/components/shared/ShiftBadge";

interface Props {
  data: StudentOverviewData | null;
  fees?: StudentFeesData | null;
}

const CACHE_KEY = "fpi_student_overview_cache";

export default function StudentOverview({ data, fees }: Props) {
  const router = useRouter();
  const [now, setNow] = useState<Date>(() => new Date());
  const [cachedData, setCachedData] = useState<StudentOverviewData | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [liveSessions, setLiveSessions] = useState<StudentActiveSessionItem[]>(
    []
  );
  const [activeCheckInSession, setActiveCheckInSession] =
    useState<StudentActiveSessionItem | null>(null);

  const activeData = data ?? cachedData;
  const isReadOnlyPortal = Boolean(
    activeData?.student.isReadOnly ||
      (activeData?.student.status &&
        [
          "TRANSFERRED_OUT",
          "DROPPED_OUT",
          "GRADUATED",
          "TRANSFERRED",
          "DROPPED",
          "SUSPENDED",
        ].includes(activeData.student.status))
  );

  useEffect(() => {
    if (isReadOnlyPortal) return;
    const loadActive = async () => {
      const res = await fetchStudentActiveSessions();
      if (res.success && res.data) {
        setLiveSessions(res.data);
      }
    };
    void loadActive();
    const timer = setInterval(() => {
      void loadActive();
    }, 8000);
    return () => clearInterval(timer);
  }, [isReadOnlyPortal]);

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
        setCachedData(JSON.parse(raw) as StudentOverviewData);
      }
    } catch {
      // ignore parse errors
    }
  }, [data]);

  const activeDataForSchedule = data ?? cachedData;

  const schedule = useMemo(
    () => resolveDaySchedule(activeDataForSchedule?.todaysClasses ?? [], now),
    [activeDataForSchedule?.todaysClasses, now]
  );

  const handleRefresh = () => {
    setRefreshing(true);
    router.refresh();
    setTimeout(() => setRefreshing(false), 600);
  };

  if (!activeData) {
    return (
      <EmptyMobileState
        icon={AlertTriangle}
        title="Unable to load student home"
        description="Check your connection or ensure your student profile is linked."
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

  const { student, kpis, todaysClasses, recentAttendance } = activeData;
  const heroSlot = schedule.current ?? schedule.next;
  const isOngoing = Boolean(schedule.current);

  const greeting = getGreetingByHour(now.getHours());
  const firstName = student.name.split(" ")[0] || student.name;

  const attendanceSafe = kpis.attendanceRate >= 75;
  const totalDue = fees?.summary?.totalDue ?? 0;
  const hasDue = totalDue > 0;

  return (
    <div className="space-y-5">
      {/* Compact Greeting Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[12px] font-medium text-slate-500">
            {greeting}, {firstName}
          </p>
          <p className="text-[13px] font-semibold text-slate-800 truncate mt-0.5 tabular-nums flex items-center gap-1.5 flex-wrap">
            <span>
              {student.department.code} · {student.semester.name}
              {student.roll ? ` · Roll ${student.roll}` : ""}
            </span>
            {student.shift && <ShiftBadge shift={student.shift} />}
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          aria-label="Refresh dashboard"
          className="pressable touch-target flex items-center justify-center rounded-full bg-white border border-[#E5E7EB] text-slate-600"
        >
          <RefreshCw className={cn("h-4 w-4", refreshing && "animate-spin")} />
        </button>
      </div>

      {/* Read-Only Portal Banner for Inactive / Transferred / Graduated Students */}
      {isReadOnlyPortal && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-amber-950 space-y-1">
          <div className="flex items-center gap-2 text-[13px] font-bold">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
            <span>Read-Only Portal ({student.status.replace(/_/g, " ")})</span>
          </div>
          <p className="text-[12px] text-amber-800 leading-relaxed">
            Your account is in read-only mode. You can still view your past results,
            attendance history, and fee receipts, but attendance submission and new
            requests are disabled.
            {student.tcNumber ? ` (TC No: ${student.tcNumber})` : ""}
          </p>
        </div>
      )}

      {/* 8th Semester Industrial Attachment Notice */}
      {student.isIndustrialAttachment && !isReadOnlyPortal && (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 px-3.5 py-2.5 text-[12px] font-medium text-indigo-900">
          8th Semester · Industrial Attachment — Classroom routine and mandatory attendance are exempt.
        </div>
      )}

      {/* Auto-Appearing Live Attendance Open Hero Card */}
      {!isReadOnlyPortal && liveSessions.length > 0 && (
        <div className="space-y-2.5">
          {liveSessions.map((live) => (
            <MobileCard
              key={live.sessionId}
              className={cn(
                "relative overflow-hidden p-0 border-2",
                live.alreadyMarked
                  ? "border-emerald-300 bg-emerald-50/40"
                  : "border-emerald-500 bg-white shadow-sm"
              )}
            >
              <div className="h-1.5 w-full bg-emerald-500" />
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <StatusPill tone="emerald" pulse={!live.alreadyMarked}>
                    <Radio className="h-3 w-3 mr-1 inline" />
                    {live.alreadyMarked
                      ? "Attendance Recorded"
                      : "Live Attendance Open"}
                  </StatusPill>
                  <span className="text-[12px] font-medium text-slate-500">
                    {live.subjectCode}
                  </span>
                </div>
                <div>
                  <h2 className="text-[18px] font-bold text-slate-900 leading-snug">
                    {live.subjectName}
                  </h2>
                  <p className="text-[12px] text-slate-500 mt-0.5">
                    {live.teacherName}
                  </p>
                </div>

                {live.alreadyMarked ? (
                  <div className="flex items-center gap-2 rounded-xl bg-emerald-100/80 px-3.5 py-2.5 text-[13px] font-semibold text-emerald-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Marked {live.markedStatus ?? "PRESENT"}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveCheckInSession(live)}
                    className="pressable flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 text-[15px] font-semibold text-white shadow-xs"
                  >
                    <CheckCircle2 className="h-4.5 w-4.5" />
                    Mark Present
                  </button>
                )}
              </div>
            </MobileCard>
          ))}
        </div>
      )}

      {/* Pinned Top Hero Card: Current / Next Class */}
      {heroSlot ? (
        <MobileCard className="relative overflow-hidden border-indigo-200/90 bg-white p-0">
          <div className="h-1.5 w-full bg-[#3730A3]" />
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              {isOngoing ? (
                <StatusPill tone="emerald" pulse>
                  Ongoing · {formatCountdown(heroSlot.minutesRemaining)} left
                </StatusPill>
              ) : (
                <StatusPill tone="amber">
                  Next Class · In {formatCountdown(heroSlot.minutesUntilStart)}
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
              <p className="text-[13px] font-medium text-slate-500 mt-0.5">
                {heroSlot.item.subjectCode}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-0.5 text-[12px] font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-[#3730A3]" />
                {heroSlot.item.teacherName}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#3730A3]" />
                Room {heroSlot.item.roomCode}
                {heroSlot.item.buildingName
                  ? ` (${heroSlot.item.buildingName})`
                  : ""}
              </span>
            </div>

            <button
              type="button"
              disabled={isReadOnlyPortal}
              onClick={() => !isReadOnlyPortal && setScannerOpen(true)}
              className="pressable flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#3730A3] text-[15px] font-semibold text-white shadow-xs disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <QrCode className="h-4.5 w-4.5" />
              {isReadOnlyPortal ? "Attendance Disabled (Read-Only)" : "Scan Attendance"}
            </button>
          </div>
        </MobileCard>
      ) : (
        <MobileCard className="border-slate-200 bg-white space-y-3">
          <div className="flex items-start gap-3">

            <div className="min-w-0 flex-1">
              <h2 className="text-[16px] font-semibold text-slate-900">
                {schedule.allCompleted
                  ? "Classes done for today"
                  : "No classes today"}
              </h2>
              <p className="text-[13px] text-slate-500 mt-0.5">
                Check your weekly routine, attendance, or exam results below.
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={isReadOnlyPortal}
            onClick={() => !isReadOnlyPortal && setScannerOpen(true)}
            className="pressable flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#3730A3] text-[14px] font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <QrCode className="h-4 w-4" />
            {isReadOnlyPortal ? "Attendance Disabled (Read-Only)" : "Scan Attendance"}
          </button>
        </MobileCard>
      )}

      {/* At-a-Glance Status Strip (3 Glanceable Cards) */}
      <div className="grid grid-cols-3 gap-2.5">
        <Link
          href="/student/dashboard/attendance"
          className="pressable rounded-2xl bg-white border border-[#E5E7EB] p-3 flex flex-col justify-between min-h-[88px]"
        >
          <div className="flex items-center justify-between">
            <ClipboardCheck
              className={cn(
                "h-4 w-4",
                attendanceSafe ? "text-emerald-600" : "text-rose-600"
              )}
            />
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                attendanceSafe ? "bg-emerald-500" : "bg-rose-500"
              )}
            />
          </div>
          <div className="mt-2">
            <p className="text-[18px] font-bold text-slate-900 tabular-nums leading-none">
              {kpis.attendanceRate}%
            </p>
            <p className="text-[11px] font-medium text-slate-500 mt-1">
              Attendance
            </p>
          </div>
        </Link>

        <Link
          href="/student/dashboard/fees"
          className="pressable rounded-2xl bg-white border border-[#E5E7EB] p-3 flex flex-col justify-between min-h-[88px]"
        >
          <div className="flex items-center justify-between">
            <Wallet
              className={cn(
                "h-4 w-4",
                hasDue ? "text-rose-600" : "text-emerald-600"
              )}
            />
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                hasDue ? "bg-rose-500" : "bg-emerald-500"
              )}
            />
          </div>
          <div className="mt-2">
            <p
              className={cn(
                "text-[15px] font-bold tabular-nums leading-none truncate",
                hasDue ? "text-rose-700" : "text-emerald-700"
              )}
            >
              {fees ? (hasDue ? `৳${totalDue.toLocaleString()}` : "Paid") : "Fees"}
            </p>
            <p className="text-[11px] font-medium text-slate-500 mt-1">
              {hasDue ? "Due Amount" : "Fee Status"}
            </p>
          </div>
        </Link>

        <Link
          href="/student/dashboard/results"
          className="pressable rounded-2xl bg-white border border-[#E5E7EB] p-3 flex flex-col justify-between min-h-[88px]"
        >
          <div className="flex items-center justify-between">
            <Award className="h-4 w-4 text-[#3730A3]" />
          </div>
          <div className="mt-2">
            <p className="text-[18px] font-bold text-slate-900 tabular-nums leading-none">
              {kpis.averagePercentage > 0 ? `${kpis.averagePercentage}%` : "—"}
            </p>
            <p className="text-[11px] font-medium text-slate-500 mt-1">
              Avg Score
            </p>
          </div>
        </Link>
      </div>

      {/* Today's Class Schedule */}
      <section className="space-y-2.5">
        <SectionHeader
          title={`Today's Classes (${todaysClasses.length})`}
          actionLabel="Full Routine"
          actionHref="/student/dashboard/routine"
        />

        {schedule.timeline.length === 0 ? (
          <EmptyMobileState
            icon={CalendarDays}
            title="No classes today"
            description="Enjoy your day off or review your subjects."
          />
        ) : (
          <div className="space-y-2">
            {schedule.timeline.map(({ item, phase }) => (
              <MobileListTile
                key={item.id}
                href="/student/dashboard/routine"
                className={cn(
                  phase === "ONGOING" && "border-[#3730A3]/50 bg-indigo-50/30",
                  phase === "COMPLETED" && "opacity-75"
                )}
                leading={
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-xl",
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
                subtitle={`${item.teacherName} · Room ${item.roomCode}`}
                meta={`${formatTimeDisplay(item.startTime)} – ${formatTimeDisplay(item.endTime)}`}
                trailing={
                  <div className="flex items-center gap-1.5">
                    {item.shift && <ShiftBadge shift={item.shift} />}
                    {phase === "ONGOING" && <StatusPill tone="indigo">Now</StatusPill>}
                  </div>
                }
              />
            ))}
          </div>
        )}
      </section>

      {/* Recent Attendance Log */}
      {recentAttendance.length > 0 && (
        <section className="space-y-2.5">
          <SectionHeader
            title="Recent Attendance"
            actionLabel="View All"
            actionHref="/student/dashboard/attendance"
          />
          <div className="space-y-2">
            {recentAttendance.slice(0, 3).map((rec) => (
              <MobileListTile
                key={rec.id}
                href="/student/dashboard/attendance"
                title={rec.subjectName}
                subtitle={new Date(rec.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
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
        </section>
      )}

      <StudentCheckInSheet
        session={activeCheckInSession}
        onClose={() => setActiveCheckInSession(null)}
        onSubmitted={() => {
          void fetchStudentActiveSessions().then((res) => {
            if (res.success && res.data) setLiveSessions(res.data);
          });
        }}
      />

      <StudentQRScannerModal
        open={scannerOpen}
        onClose={() => setScannerOpen(false)}
      />
    </div>
  );
}
