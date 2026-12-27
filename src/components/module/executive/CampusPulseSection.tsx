"use client";

import { Radio, Clock, MapPin, UserCheck, TrendingUp } from "lucide-react";
import { AttendanceTrendDay, LiveSessionItem } from "@/types/executive";

interface CampusPulseSectionProps {
  trend: AttendanceTrendDay[];
  liveSessions: LiveSessionItem[];
  todayAttendanceRate: number;
  morningAttendanceRate: number;
  dayAttendanceRate: number;
  sessionsSummary: {
    total: number;
    active: number;
    paused: number;
    ended: number;
    cancelled: number;
    proxy: number;
    extraClass: number;
  };
}

function formatTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

function getSessionStatusBadge(status: string): string {
  switch (status) {
    case "ACTIVE":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "PAUSED":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "CANCELLED":
      return "bg-rose-50 text-rose-700 border-rose-200";
    default:
      return "bg-slate-100 text-slate-600 border-slate-200";
  }
}

export default function CampusPulseSection({
  trend,
  liveSessions,
  todayAttendanceRate,
  morningAttendanceRate,
  dayAttendanceRate,
  sessionsSummary,
}: CampusPulseSectionProps) {
  const avg7d =
    trend.filter((d) => d.totalCount > 0).length > 0
      ? Math.round(
          trend
            .filter((d) => d.totalCount > 0)
            .reduce((sum, d) => sum + d.rate, 0) /
            trend.filter((d) => d.totalCount > 0).length
        )
      : 0;

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* 7-Day Attendance Trend */}
      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 lg:col-span-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              <h2 className="text-sm font-semibold text-slate-900">
                7-Day Campus Attendance Trend
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Weighted daily attendance across active classes (excludes cancelled &amp; 8th-sem)
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs tabular-nums">
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1">
              <span className="text-slate-500">7d Avg: </span>
              <span className="font-semibold text-slate-900">{avg7d}%</span>
            </div>
            <div className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1">
              <span className="text-indigo-700">Today: </span>
              <span className="font-semibold text-indigo-900">
                {todayAttendanceRate}%
              </span>
            </div>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="mt-6 grid h-44 grid-cols-7 items-end gap-2.5 border-b border-slate-100 pb-3 sm:gap-4">
          {trend.map((day, idx) => {
            const isToday = idx === trend.length - 1;
            const barHeight = day.totalCount > 0 ? Math.max(8, day.rate) : 4;
            return (
              <div
                key={day.date}
                className="group relative flex h-full flex-col items-center justify-end gap-1.5"
              >
                {/* Hover Tooltip */}
                <div className="pointer-events-none absolute -top-11 z-10 hidden whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[10px] font-medium text-white shadow-md group-hover:block">
                  {day.date} · {day.rate}% ({day.sessionsCount} cls)
                </div>

                <span className="text-[11px] font-semibold tabular-nums text-slate-700">
                  {day.totalCount > 0 ? `${day.rate}%` : "—"}
                </span>

                <div className="flex h-28 w-full max-w-[38px] items-end overflow-hidden rounded-t-md bg-slate-100">
                  <div
                    className={`w-full rounded-t-md transition-all duration-300 ${
                      day.totalCount === 0
                        ? "bg-slate-200"
                        : isToday
                          ? "bg-primary"
                          : day.rate >= 75
                            ? "bg-indigo-400/90"
                            : day.rate >= 60
                              ? "bg-amber-400"
                              : "bg-rose-400"
                    }`}
                    style={{ height: `${barHeight}%` }}
                  />
                </div>

                <div className="text-center leading-tight">
                  <p
                    className={`text-[11px] font-medium ${
                      isToday ? "text-primary font-semibold" : "text-slate-600"
                    }`}
                  >
                    {day.label}
                  </p>
                  <p className="text-[10px] tabular-nums text-slate-400">
                    {day.sessionsCount} cls
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Shift Attendance Comparison Footer */}
        <div className="mt-4 grid grid-cols-2 gap-3 pt-1">
          <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600">Morning Shift</span>
              <span className="font-semibold tabular-nums text-slate-900">
                {morningAttendanceRate}%
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-sky-600 transition-all"
                style={{ width: `${Math.min(100, morningAttendanceRate)}%` }}
              />
            </div>
          </div>

          <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600">Day Shift</span>
              <span className="font-semibold tabular-nums text-slate-900">
                {dayAttendanceRate}%
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-indigo-600 transition-all"
                style={{ width: `${Math.min(100, dayAttendanceRate)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Live Campus Sessions Monitor */}
      <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Radio
              className={`h-4 w-4 ${
                sessionsSummary.active > 0
                  ? "text-emerald-600 animate-pulse"
                  : "text-slate-400"
              }`}
            />
            <h2 className="text-sm font-semibold text-slate-900">
              Live Campus Classes
            </h2>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] tabular-nums">
            <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
              {sessionsSummary.active} Live
            </span>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600">
              {sessionsSummary.ended} Ended
            </span>
          </div>
        </div>

        <div className="mt-3.5 max-h-[268px] flex-1 space-y-2.5 overflow-y-auto pr-1">
          {liveSessions.map((session) => (
            <div
              key={session.id}
              className="rounded-lg border border-slate-100 bg-slate-50/60 p-3 transition-colors hover:border-slate-200 hover:bg-slate-50"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700">
                      {session.departmentCode} · S{session.semesterNumber}
                    </span>
                    <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">
                      {session.shift === "MORNING" ? "Morning" : "Day"}
                    </span>
                    {session.isProxy && (
                      <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                        Proxy
                      </span>
                    )}
                  </div>
                  <p className="mt-1 truncate text-xs font-semibold text-slate-900">
                    {session.subjectName}{" "}
                    <span className="font-normal text-slate-500">
                      ({session.subjectCode})
                    </span>
                  </p>
                </div>

                <span
                  className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-semibold ${getSessionStatusBadge(
                    session.status
                  )}`}
                >
                  {session.status}
                </span>
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1 truncate">
                  <UserCheck className="h-3 w-3 shrink-0 text-slate-400" />
                  <span className="truncate">
                    {session.isProxy && session.conductedByName
                      ? `${session.conductedByName} (for ${session.teacherName})`
                      : session.teacherName}
                  </span>
                </span>

                <div className="flex items-center gap-2.5 shrink-0 tabular-nums">
                  {session.roomLabel && (
                    <span className="inline-flex items-center gap-0.5">
                      <MapPin className="h-3 w-3 text-slate-400" />
                      {session.roomLabel}
                    </span>
                  )}
                  <span className="font-medium text-slate-700">
                    {session.markedCount} marked
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-slate-400">
                    <Clock className="h-3 w-3" />
                    {formatTime(session.startedAt)}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {liveSessions.length === 0 && (
            <div className="flex h-48 flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/40 px-4 text-center">
              <Radio className="h-6 w-6 text-slate-300" />
              <p className="mt-2 text-xs font-medium text-slate-600">
                No class sessions recorded today yet
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Live QR &amp; manual attendance sessions will appear here in real time.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
