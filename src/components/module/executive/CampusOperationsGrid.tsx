"use client";

import Link from "next/link";
import {
  Award,
  Building,
  Clock,
  Layers,
  ShieldAlert,
  UserCheck,
  Users,
} from "lucide-react";
import { ExecutiveOverviewData } from "@/types/executive";

interface CampusOperationsGridProps {
  data: ExecutiveOverviewData;
  auditLogsHref: string;
}

function formatRelativeTime(iso: string): string {
  const diffSec = Math.max(
    0,
    Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
  );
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

function formatRoleLabel(role: string): string {
  return role
    .split("_")
    .map((part) => part.charAt(0) + part.slice(1).toLowerCase())
    .join(" ");
}

export default function CampusOperationsGrid({
  data,
  auditLogsHref,
}: CampusOperationsGridProps) {
  const {
    semesterDistribution,
    academics,
    admissions,
    infrastructure,
    staffByRole,
    riskSignals,
    lifecycle,
    recentActivity,
  } = data;

  const maxSemStudents = Math.max(
    1,
    ...semesterDistribution.map((s) => s.totalStudents)
  );

  return (
    <div className="space-y-5">
      {/* Row 1: Semester Distribution + BTEB Results & Backlogs */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Semester-Wise Distribution */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-primary" />
              <h2 className="text-sm font-semibold text-slate-900">
                Semester-Wise Student Distribution
              </h2>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-sky-500" />
                Morning
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-indigo-600" />
                Day
              </span>
            </div>
          </div>

          <div className="mt-4 space-y-2.5">
            {semesterDistribution.map((sem) => {
              const totalWidth = Math.round(
                (sem.totalStudents / maxSemStudents) * 100
              );
              const morningPct =
                sem.totalStudents > 0
                  ? Math.round((sem.morningStudents / sem.totalStudents) * 100)
                  : 0;
              return (
                <div key={sem.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs tabular-nums">
                    <span className="font-medium text-slate-700">{sem.name}</span>
                    <span className="text-slate-500">
                      <strong className="text-slate-900">{sem.totalStudents}</strong>{" "}
                      ({sem.morningStudents}M · {sem.dayStudents}D)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="flex h-full overflow-hidden rounded-full"
                      style={{ width: `${totalWidth}%` }}
                    >
                      <div
                        className="bg-sky-500"
                        style={{ width: `${morningPct}%` }}
                      />
                      <div
                        className="bg-indigo-600"
                        style={{ width: `${100 - morningPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
            {semesterDistribution.length === 0 && (
              <p className="py-6 text-center text-xs text-slate-500">
                No semester records found.
              </p>
            )}
          </div>
        </div>

        {/* BTEB Results & Backlogs */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-primary" />
              <h2 className="text-sm font-semibold text-slate-900">
                Examination Results &amp; Backlogs
              </h2>
            </div>
            <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-indigo-700">
              {academics.publishedBatches}/{academics.totalResultBatches} Batches Published
            </span>
          </div>

          {/* Pass Rate & Backlog Summary */}
          <div className="mt-4 grid grid-cols-3 gap-2.5 tabular-nums">
            <div className="rounded-lg border border-emerald-100 bg-emerald-50/60 p-3">
              <p className="text-[11px] font-medium text-emerald-700">Pass Rate</p>
              <p className="mt-1 text-xl font-semibold text-emerald-900">
                {academics.passRate}%
              </p>
              <p className="text-[10px] text-emerald-700/80">
                {academics.resultBreakdown.passed} / {academics.totalPublishedResults} passed
              </p>
            </div>
            <div className="rounded-lg border border-rose-100 bg-rose-50/60 p-3">
              <p className="text-[11px] font-medium text-rose-700">Pending Backlogs</p>
              <p className="mt-1 text-xl font-semibold text-rose-900">
                {academics.pendingBacklogs}
              </p>
              <p className="text-[10px] text-rose-700/80">
                {academics.resultBreakdown.referred} referred results
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-[11px] font-medium text-slate-600">Cleared Backlogs</p>
              <p className="mt-1 text-xl font-semibold text-slate-900">
                {academics.clearedBacklogs}
              </p>
              <p className="text-[10px] text-slate-500">
                {academics.draftBatches} draft batches
              </p>
            </div>
          </div>

          {/* Recent Result Batches */}
          <div className="mt-4">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Recent Result Batches
            </p>
            <div className="space-y-1.5">
              {academics.recentBatches.map((batch) => (
                <div
                  key={batch.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2 text-xs"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-800">
                      {batch.examName}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {batch.departmentCode} · {batch.semesterName} ·{" "}
                      <span className="tabular-nums">{batch.totalResults} students</span>
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded px-2 py-0.5 text-[10px] font-semibold ${
                      batch.publishStatus === "PUBLISHED"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-800"
                    }`}
                  >
                    {batch.publishStatus}
                  </span>
                </div>
              ))}
              {academics.recentBatches.length === 0 && (
                <p className="py-4 text-center text-xs text-slate-400">
                  No BTEB result batches imported yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Admissions & Lifecycle + Infrastructure & Staff + Security & Activity */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Admissions & Student Lifecycle */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-5">
          <div>
            <div className="flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-primary" />
              <h2 className="text-sm font-semibold text-slate-900">
                Admissions Pipeline
              </h2>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center tabular-nums">
              <div className="rounded-lg border border-amber-200/80 bg-amber-50/70 p-2.5">
                <p className="text-lg font-semibold text-amber-900">
                  {admissions.pending}
                </p>
                <p className="text-[11px] text-amber-800">Pending</p>
              </div>
              <div className="rounded-lg border border-emerald-200/80 bg-emerald-50/70 p-2.5">
                <p className="text-lg font-semibold text-emerald-900">
                  {admissions.confirmed}
                </p>
                <p className="text-[11px] text-emerald-800">Confirmed</p>
              </div>
              <div className="rounded-lg border border-rose-200/80 bg-rose-50/70 p-2.5">
                <p className="text-lg font-semibold text-rose-900">
                  {admissions.rejected}
                </p>
                <p className="text-[11px] text-rose-800">Rejected</p>
              </div>
            </div>
            {admissions.pending > 0 && (
              <p className="mt-2 text-[11px] text-slate-500 tabular-nums">
                Pending check: {admissions.feeVerifiedPending} fee verified ·{" "}
                {admissions.docVerifiedPending} doc verified
              </p>
            )}
          </div>

          <div className="border-t border-slate-100 pt-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
              <Users className="h-3.5 w-3.5 text-slate-500" />
              Student Lifecycle Breakdown
            </div>
            <div className="mt-2.5 space-y-1.5 tabular-nums">
              {[
                { label: "Active Enrolled", value: lifecycle.ACTIVE, tone: "text-emerald-700 bg-emerald-50" },
                { label: "Pending Activation", value: lifecycle.PENDING_ACTIVATION, tone: "text-slate-700 bg-slate-100" },
                { label: "Transferred Out (TC)", value: lifecycle.TRANSFERRED_OUT, tone: "text-amber-800 bg-amber-50" },
                { label: "Dropped Out", value: lifecycle.DROPPED_OUT, tone: "text-rose-700 bg-rose-50" },
                { label: "Graduated", value: lifecycle.GRADUATED, tone: "text-indigo-700 bg-indigo-50" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-md border border-slate-100 px-2.5 py-1.5 text-xs"
                >
                  <span className="text-slate-600">{row.label}</span>
                  <span className={`rounded px-2 py-0.5 font-semibold ${row.tone}`}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Campus Infrastructure & Workforce */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-5">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Building className="h-4 w-4 text-primary" />
                <h2 className="text-sm font-semibold text-slate-900">
                  Campus Buildings &amp; Rooms
                </h2>
              </div>
              <span className="text-[11px] font-medium tabular-nums text-slate-500">
                {infrastructure.activeRooms}/{infrastructure.totalRooms} active
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {infrastructure.buildings.slice(0, 5).map((b) => (
                <div
                  key={b.buildingName}
                  className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/60 px-3 py-2 text-xs tabular-nums"
                >
                  <div>
                    <p className="font-medium text-slate-800">{b.buildingName}</p>
                    <p className="text-[11px] text-slate-500">
                      {b.activeRooms} rooms · {b.totalCapacity} seats
                    </p>
                  </div>
                  <span className="rounded bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 border border-slate-200/80">
                    {b.scheduledSlots} slots
                  </span>
                </div>
              ))}
              {infrastructure.buildings.length === 0 && (
                <p className="py-4 text-center text-xs text-slate-400">
                  No rooms configured yet.
                </p>
              )}
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <p className="text-xs font-semibold text-slate-800">
              Institutional Workforce by Role
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5 tabular-nums">
              {staffByRole.map((item) => (
                <span
                  key={item.role}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] text-slate-700"
                >
                  <span>{formatRoleLabel(item.role)}</span>
                  <strong className="text-slate-900">{item.count}</strong>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Security Signals & Recent Sensitive Activity */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-rose-600" />
              <h2 className="text-sm font-semibold text-slate-900">
                Governance &amp; Audit Feed
              </h2>
            </div>
            <Link
              href={auditLogsHref}
              className="text-xs font-medium text-primary hover:underline"
            >
              All logs
            </Link>
          </div>

          {/* Compact Security Signal Counters */}
          <div className="mt-3 grid grid-cols-3 gap-2 text-center tabular-nums">
            <div className="rounded-lg border border-slate-100 bg-slate-50 p-2">
              <p className="text-sm font-semibold text-slate-900">
                {riskSignals.anomalyTotalToday}
              </p>
              <p className="text-[10px] text-slate-500">Anomalies (24h)</p>
            </div>
            <div className="rounded-lg border border-slate-100 bg-slate-50 p-2">
              <p className="text-sm font-semibold text-slate-900">
                {riskSignals.deviceResetsLast7d}
              </p>
              <p className="text-[10px] text-slate-500">Device Resets</p>
            </div>
            <div className="rounded-lg border border-slate-100 bg-slate-50 p-2">
              <p className="text-sm font-semibold text-slate-900">
                {riskSignals.shiftOverridesLast7d}
              </p>
              <p className="text-[10px] text-slate-500">Shift Overrides</p>
            </div>
          </div>

          {/* Scrollable Audit Activity */}
          <div className="mt-3.5 max-h-[290px] flex-1 space-y-2 overflow-y-auto pr-1">
            {recentActivity.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-slate-100 bg-slate-50/50 p-2.5 space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-semibold ${getActionTone(
                      item.action
                    )}`}
                  >
                    {item.action.replace(/_/g, " ")}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] text-slate-400 tabular-nums">
                    <Clock className="h-3 w-3" />
                    {formatRelativeTime(item.createdAt)}
                  </span>
                </div>
                <p className="text-xs leading-snug text-slate-800">{item.summary}</p>
                <p className="text-[10px] text-slate-500">
                  {item.actor?.name ?? "System"} ({item.actorRole})
                </p>
              </div>
            ))}

            {recentActivity.length === 0 && (
              <p className="py-8 text-center text-xs text-slate-400">
                No sensitive activity recorded yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
