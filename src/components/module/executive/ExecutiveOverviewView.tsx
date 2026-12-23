"use client";

import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ShieldAlert,
  UserCheck,
  Users,
} from "lucide-react";
import { ExecutiveOverviewData } from "@/types/executive";

interface Props {
  data: ExecutiveOverviewData | null;
  auditLogsHref?: string;
}

function formatRelativeTime(iso: string): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return "just now";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function getActionTone(action: string): string {
  if (
    action.includes("DELETED") ||
    action.includes("CANCELLED") ||
    action.includes("DROPPED")
  ) {
    return "bg-rose-50 text-rose-700 border-rose-200";
  }
  if (
    action.includes("OVERRIDDEN") ||
    action.includes("DEVICE_RESET") ||
    action.includes("ROLE_CHANGED") ||
    action.includes("TRANSFERRED")
  ) {
    return "bg-amber-50 text-amber-800 border-amber-200";
  }
  return "bg-emerald-50 text-emerald-700 border-emerald-200";
}

export default function ExecutiveOverviewView({
  data,
  auditLogsHref = "/principal/dashboard/audit-logs",
}: Props) {
  if (!data) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-sm font-medium text-slate-700">
          Unable to load executive overview.
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Verify your session or try refreshing the page.
        </p>
      </div>
    );
  }

  const { snapshot, departmentSummary, riskSignals, lifecycle, recentActivity } = data;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            Executive Overview
          </h1>
          <p className="text-xs text-slate-500 tabular-nums mt-0.5">
            Campus snapshot for {data.date} · {snapshot.totalActiveStudents} active
            students ({snapshot.morningStudents} Morning · {snapshot.dayStudents} Day) ·{" "}
            {snapshot.totalTeachers} faculty
          </p>
        </div>
        <Link
          href={auditLogsHref}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
        >
          View Full Audit Log
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Top KPI Strip (4 compact cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Today&apos;s Attendance</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 tabular-nums">
            {snapshot.todayAttendanceRate}%
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            Excludes cancelled &amp; 8th-sem attachment
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Sessions Today</span>
            <Activity className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 tabular-nums">
            {snapshot.sessions.active}{" "}
            <span className="text-sm font-normal text-slate-500">
              / {snapshot.sessions.total} total
            </span>
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1.5 text-[11px] tabular-nums">
            <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 font-medium text-indigo-700">
              {snapshot.sessions.proxy} Proxy
            </span>
            <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-medium text-slate-600">
              {snapshot.sessions.cancelled} Cancelled
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Pending Admissions</span>
            <UserCheck className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 tabular-nums">
            {riskSignals.pendingAdmissions}
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            Awaiting Registrar verification
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Security Signals</span>
            <ShieldAlert className="h-4 w-4 text-rose-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 tabular-nums">
            {riskSignals.anomalyTotalToday}{" "}
            <span className="text-sm font-normal text-slate-500">today</span>
          </p>
          <p className="mt-1 text-[11px] text-slate-500 tabular-nums">
            7d: {riskSignals.deviceResetsLast7d} device resets ·{" "}
            {riskSignals.shiftOverridesLast7d} shift overrides
          </p>
        </div>
      </div>

      {/* Main Grid: Department Breakdown + Recent Sensitive Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Department Breakdown */}
        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">
              Department-Wise Enrollment &amp; Attendance
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">
              {departmentSummary.length} departments
            </span>
          </div>

          <div className="space-y-3.5">
            {departmentSummary.map((dept) => (
              <div key={dept.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700">
                      {dept.code}
                    </span>
                    <span className="font-medium text-slate-800 truncate">
                      {dept.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 tabular-nums">
                    <span className="text-slate-500">
                      {dept.activeStudents} ({dept.morningStudents}M / {dept.dayStudents}D)
                    </span>
                    <span className="w-10 text-right font-semibold text-slate-900">
                      {dept.todayAttendanceRate}%
                    </span>
                  </div>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all"
                    style={{ width: `${Math.min(100, dept.todayAttendanceRate)}%` }}
                  />
                </div>
              </div>
            ))}
            {departmentSummary.length === 0 && (
              <p className="text-xs text-slate-500 py-4 text-center">
                No active departments found.
              </p>
            )}
          </div>
        </div>

        {/* Recent Sensitive Activity Feed */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">
              Recent Sensitive Activity
            </h2>
            <Link
              href={auditLogsHref}
              className="text-xs font-medium text-indigo-600 hover:underline"
            >
              All logs
            </Link>
          </div>

          <div className="space-y-3">
            {recentActivity.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-slate-100 bg-slate-50/50 p-3 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-semibold ${getActionTone(
                      item.action
                    )}`}
                  >
                    {item.action.replace(/_/g, " ")}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 tabular-nums">
                    <Clock className="h-3 w-3" />
                    {formatRelativeTime(item.createdAt)}
                  </span>
                </div>
                <p className="text-xs text-slate-800 leading-snug">{item.summary}</p>
                <p className="text-[11px] text-slate-500">
                  {item.actor?.name ?? "System"} ({item.actorRole})
                </p>
              </div>
            ))}
            {recentActivity.length === 0 && (
              <p className="text-xs text-slate-500 py-6 text-center">
                No sensitive activity recorded yet.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Student Lifecycle Strip */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-3">
          <Users className="h-4 w-4 text-slate-500" />
          Student Lifecycle Breakdown
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label: "Active", value: lifecycle.ACTIVE, tone: "text-emerald-700 bg-emerald-50" },
            { label: "Pending Activation", value: lifecycle.PENDING_ACTIVATION, tone: "text-slate-700 bg-slate-100" },
            { label: "Transferred Out (TC)", value: lifecycle.TRANSFERRED_OUT, tone: "text-amber-800 bg-amber-50" },
            { label: "Dropped Out", value: lifecycle.DROPPED_OUT, tone: "text-rose-700 bg-rose-50" },
            { label: "Graduated", value: lifecycle.GRADUATED, tone: "text-indigo-700 bg-indigo-50" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-slate-100 px-3 py-2.5 flex items-center justify-between"
            >
              <span className="text-xs text-slate-600">{item.label}</span>
              <span
                className={`rounded-md px-2 py-0.5 text-xs font-semibold tabular-nums ${item.tone}`}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
