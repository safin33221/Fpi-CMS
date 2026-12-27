"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ShieldCheck, X } from "lucide-react";
import { AuditLogsResponse, SystemAuditLogItem } from "@/types/executive";

const AUDIT_ACTIONS = [
  "ROLE_CHANGED",
  "USER_STATUS_CHANGED",
  "USER_DELETED",
  "ADMISSION_CONFIRMED",
  "ADMISSION_REJECTED",
  "STUDENT_SHIFT_OVERRIDDEN",
  "STUDENT_TRANSFERRED_OUT",
  "STUDENT_DROPPED_OUT",
  "STUDENT_BULK_IMPORTED",
  "BOARD_ROLL_UPDATED",
  "DEVICE_RESET",
  "ATTENDANCE_MANUAL_OVERRIDE",
  "ATTENDANCE_SESSION_CANCELLED",
  "ATTENDANCE_CONFIG_UPDATED",
  "ROUTINE_CHANGED",
  "DEPARTMENT_CHANGED",
];

const ENTITY_TYPES = [
  "User",
  "Student",
  "AttendanceSession",
  "AttendanceRecord",
  "AttendanceConfig",
  "ClassRoutine",
  "Department",
];

interface Props {
  initialData: AuditLogsResponse;
  basePath: string;
  initialFilters?: {
    action?: string;
    entityType?: string;
    fromDate?: string;
    toDate?: string;
    search?: string;
  };
}

export default function AuditLogTableView({
  initialData,
  basePath,
  initialFilters = {},
}: Props) {
  const router = useRouter();
  const [search, setSearch] = useState(initialFilters.search ?? "");
  const [action, setAction] = useState(initialFilters.action ?? "");
  const [entityType, setEntityType] = useState(initialFilters.entityType ?? "");
  const [fromDate, setFromDate] = useState(initialFilters.fromDate ?? "");
  const [toDate, setToDate] = useState(initialFilters.toDate ?? "");
  const [selectedLog, setSelectedLog] = useState<SystemAuditLogItem | null>(null);

  const applyFilters = (nextPage = 1) => {
    const qs = new URLSearchParams();
    if (nextPage > 1) qs.set("page", String(nextPage));
    if (search.trim()) qs.set("search", search.trim());
    if (action) qs.set("action", action);
    if (entityType) qs.set("entityType", entityType);
    if (fromDate) qs.set("fromDate", fromDate);
    if (toDate) qs.set("toDate", toDate);
    const query = qs.toString();
    router.push(query ? `${basePath}?${query}` : basePath);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-indigo-600" />
            System Audit Logs
          </h1>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            Immutable read-only ledger · {initialData.meta.total} total events
          </p>
        </div>
      </div>

      {/* Filters */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          applyFilters(1);
        }}
        className="rounded-xl border border-slate-200 bg-white p-3.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5"
      >
        <div className="relative lg:col-span-2">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search summary, actor, entity ID..."
            className="w-full rounded-lg border border-slate-200 pl-9 pr-3 py-1.5 text-xs outline-none focus:border-indigo-500"
          />
        </div>

        <select
          value={action}
          onChange={(e) => setAction(e.target.value)}
          aria-label="Filter by Action"
          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs bg-white"
        >
          <option value="">All Actions</option>
          {AUDIT_ACTIONS.map((a) => (
            <option key={a} value={a}>
              {a.replace(/_/g, " ")}
            </option>
          ))}
        </select>

        <select
          value={entityType}
          onChange={(e) => setEntityType(e.target.value)}
          aria-label="Filter by Entity Type"
          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs bg-white"
        >
          <option value="">All Entities</option>
          {ENTITY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <div className="flex gap-1.5">
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            aria-label="From date"
            className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs"
          />
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            aria-label="To date"
            className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs"
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
        >
          Apply Filters
        </button>
      </form>

      {/* Read-Only Table */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="max-h-[620px] overflow-auto">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Timestamp</th>
                <th className="px-4 py-2.5 font-semibold">Actor</th>
                <th className="px-4 py-2.5 font-semibold">Action</th>
                <th className="px-4 py-2.5 font-semibold">Entity</th>
                <th className="px-4 py-2.5 font-semibold">Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {initialData.data.map((log) => (
                <tr
                  key={log.id}
                  onClick={() => setSelectedLog(log)}
                  className="hover:bg-slate-50/80 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-2.5 whitespace-nowrap text-slate-500 tabular-nums">
                    {new Date(log.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-2.5 whitespace-nowrap">
                    <p className="font-medium text-slate-900">
                      {log.actor?.name ?? "System"}
                    </p>
                    <p className="text-[11px] text-slate-500">{log.actorRole}</p>
                  </td>
                  <td className="px-4 py-2.5 whitespace-nowrap">
                    <span className="inline-flex rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                      {log.action.replace(/_/g, " ")}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 whitespace-nowrap text-slate-600 tabular-nums">
                    {log.entityType}
                    {log.entityId ? ` · ${log.entityId.slice(0, 8)}` : ""}
                  </td>
                  <td className="px-4 py-2.5 text-slate-800 max-w-md truncate">
                    {log.summary}
                  </td>
                </tr>
              ))}
              {initialData.data.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-slate-500">
                    No audit log entries match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {initialData.meta.totalPage > 1 && (
          <div className="flex items-center justify-between border-t border-slate-200 px-4 py-2.5 text-xs text-slate-600 tabular-nums">
            <span>
              Page {initialData.meta.page} of {initialData.meta.totalPage}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={initialData.meta.page <= 1}
                onClick={() => applyFilters(initialData.meta.page - 1)}
                className="rounded border border-slate-200 px-2.5 py-1 disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={initialData.meta.page >= initialData.meta.totalPage}
                onClick={() => applyFilters(initialData.meta.page + 1)}
                className="rounded border border-slate-200 px-2.5 py-1 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Slide-Over Detail Drawer */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/30 backdrop-blur-[1px]">
          <div className="w-full max-w-md bg-white h-full shadow-xl border-l border-slate-200 p-5 overflow-y-auto space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Audit Event Detail
                </h2>
                <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                  {selectedLog.id}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                aria-label="Close detail drawer"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              <div>
                <span className="text-slate-500">Action:</span>{" "}
                <span className="font-semibold text-slate-900">
                  {selectedLog.action}
                </span>
              </div>
              <div>
                <span className="text-slate-500">Timestamp:</span>{" "}
                <span className="tabular-nums text-slate-900">
                  {new Date(selectedLog.createdAt).toLocaleString()}
                </span>
              </div>
              <div>
                <span className="text-slate-500">Actor:</span>{" "}
                <span className="text-slate-900">
                  {selectedLog.actor?.name ?? "System"} ({selectedLog.actorRole})
                  {selectedLog.actor?.loginId ? ` · ${selectedLog.actor.loginId}` : ""}
                </span>
              </div>
              <div>
                <span className="text-slate-500">Entity:</span>{" "}
                <span className="font-mono text-slate-900">
                  {selectedLog.entityType}
                  {selectedLog.entityId ? ` / ${selectedLog.entityId}` : ""}
                </span>
              </div>
              <div>
                <span className="text-slate-500">Summary:</span>
                <p className="mt-1 rounded-lg bg-slate-50 border border-slate-200 p-2.5 text-slate-800">
                  {selectedLog.summary}
                </p>
              </div>
              <div>
                <span className="text-slate-500">Metadata (Before / After):</span>
                <pre className="mt-1 rounded-lg bg-slate-950 text-slate-100 p-3 text-[11px] overflow-x-auto">
                  {JSON.stringify(selectedLog.metadata ?? {}, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
