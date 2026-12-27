"use client";

import { useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Award,
  Building2,
  CalendarRange,
  CheckCircle2,
  GraduationCap,
  Printer,
  RefreshCw,
  Users,
} from "lucide-react";
import { ExecutiveOverviewData } from "@/types/executive";
import CampusPulseSection from "./CampusPulseSection";
import DepartmentMatrixCard from "./DepartmentMatrixCard";
import CampusOperationsGrid from "./CampusOperationsGrid";

interface Props {
  data: ExecutiveOverviewData | null;
  auditLogsHref?: string;
}

export default function ExecutiveOverviewView({
  data,
  auditLogsHref = "/principal/dashboard/audit-logs",
}: Props) {
  const router = useRouter();
  const [isRefreshing, startTransition] = useTransition();

  if (!data) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-sm font-semibold text-slate-800">
          Unable to load Campus Command Center.
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Verify your session or refresh the page to retry.
        </p>
      </div>
    );
  }

  const {
    currentSession,
    snapshot,
    attendanceTrend7d,
    liveSessions,
    departmentSummary,
    academics,
    infrastructure,
    riskSignals,
  } = data;

  const overallRatio =
    snapshot.totalTeachers > 0
      ? Math.round(snapshot.totalActiveStudents / snapshot.totalTeachers)
      : 0;

  const attentionAlerts: Array<{ label: string; count: number; tone: string }> = [];
  if (riskSignals.pendingAdmissions > 0) {
    attentionAlerts.push({
      label: "Pending Admissions",
      count: riskSignals.pendingAdmissions,
      tone: "border-amber-200 bg-amber-50 text-amber-800",
    });
  }
  if (riskSignals.anomalyTotalToday > 0) {
    attentionAlerts.push({
      label: "Attendance Anomalies Today",
      count: riskSignals.anomalyTotalToday,
      tone: "border-rose-200 bg-rose-50 text-rose-700",
    });
  }
  if (riskSignals.departmentsWithoutHead > 0) {
    attentionAlerts.push({
      label: "Departments Without Head",
      count: riskSignals.departmentsWithoutHead,
      tone: "border-amber-200 bg-amber-50 text-amber-800",
    });
  }
  if (academics.draftBatches > 0) {
    attentionAlerts.push({
      label: "Unpublished Result Batches",
      count: academics.draftBatches,
      tone: "border-indigo-200 bg-indigo-50 text-indigo-700",
    });
  }

  return (
    <div className="space-y-5">
      {/* Executive Command Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground">
              Principal Campus Command Center
            </h1>
            {currentSession && (
              <span className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-medium text-indigo-700">
                <CalendarRange className="h-3 w-3" />
                Session {currentSession.name}
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            Feni Polytechnic Institute · Live executive overview for{" "}
            <span className="font-medium text-slate-700">{data.date}</span> ·{" "}
            {snapshot.totalDepartments} departments · {snapshot.totalSubjects} active
            subjects · {infrastructure.totalRoutines} scheduled routine slots
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => startTransition(() => router.refresh())}
            disabled={isRefreshing}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`}
            />
            Refresh
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="hidden h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 sm:inline-flex"
          >
            <Printer className="h-3.5 w-3.5" />
            Print Brief
          </button>

          <Link
            href={auditLogsHref}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Audit Logs
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Actionable Governance Alerts Strip */}
      {attentionAlerts.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
            Needs Attention:
          </span>
          {attentionAlerts.map((alert) => (
            <span
              key={alert.label}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium tabular-nums ${alert.tone}`}
            >
              <span>{alert.label}</span>
              <strong className="font-semibold">{alert.count}</strong>
            </span>
          ))}
        </div>
      )}

      {/* 6-Card Campus KPI Strip */}
      <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 xl:grid-cols-6">
        {/* 1. Active Students */}
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Active Students</span>
            <GraduationCap className="h-4 w-4 text-primary" />
          </div>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-slate-900">
            {snapshot.totalActiveStudents}
          </p>
          <p className="mt-1 text-[11px] tabular-nums text-slate-500">
            {snapshot.morningStudents}M · {snapshot.dayStudents}D ({snapshot.totalStudents}{" "}
            total)
          </p>
        </div>

        {/* 2. Today's Attendance */}
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Attendance Today</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-slate-900">
            {snapshot.todayAttendanceRate}%
          </p>
          <p className="mt-1 text-[11px] tabular-nums text-slate-500">
            Morning {snapshot.morningAttendanceRate}% · Day{" "}
            {snapshot.dayAttendanceRate}%
          </p>
        </div>

        {/* 3. Live Sessions */}
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Classes Today</span>
            <Activity className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-slate-900">
            {snapshot.sessions.active}
            <span className="ml-1 text-sm font-normal text-slate-400">
              / {snapshot.sessions.total}
            </span>
          </p>
          <p className="mt-1 text-[11px] tabular-nums text-slate-500">
            {snapshot.sessions.proxy} proxy · {snapshot.sessions.cancelled} cancelled
          </p>
        </div>

        {/* 4. Faculty & Staff */}
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Faculty &amp; Staff</span>
            <Users className="h-4 w-4 text-sky-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-slate-900">
            {snapshot.totalTeachers}
            <span className="ml-1 text-sm font-normal text-slate-400">
              / {snapshot.totalStaff}
            </span>
          </p>
          <p className="mt-1 text-[11px] tabular-nums text-slate-500">
            Ratio 1:{overallRatio} · {snapshot.activeStaff} active staff
          </p>
        </div>

        {/* 5. BTEB Results */}
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>BTEB Pass Rate</span>
            <Award className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-slate-900">
            {academics.passRate}%
          </p>
          <p className="mt-1 text-[11px] tabular-nums text-slate-500">
            {academics.pendingBacklogs} pending backlogs
          </p>
        </div>

        {/* 6. Campus Facilities */}
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Rooms &amp; Labs</span>
            <Building2 className="h-4 w-4 text-slate-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-slate-900">
            {infrastructure.activeRooms}
            <span className="ml-1 text-sm font-normal text-slate-400">
              / {infrastructure.totalRooms}
            </span>
          </p>
          <p className="mt-1 text-[11px] tabular-nums text-slate-500">
            {infrastructure.totalRoomCapacity} total seats
          </p>
        </div>
      </div>

      {/* Section 1: 7-Day Attendance Trend + Live Classes Monitor */}
      <CampusPulseSection
        trend={attendanceTrend7d}
        liveSessions={liveSessions}
        todayAttendanceRate={snapshot.todayAttendanceRate}
        morningAttendanceRate={snapshot.morningAttendanceRate}
        dayAttendanceRate={snapshot.dayAttendanceRate}
        sessionsSummary={snapshot.sessions}
      />

      {/* Section 2: Full Department Performance & Leadership Matrix */}
      <DepartmentMatrixCard departments={departmentSummary} />

      {/* Section 3: Semesters, BTEB Results, Admissions, Infrastructure & Audit */}
      <CampusOperationsGrid data={data} auditLogsHref={auditLogsHref} />
    </div>
  );
}
