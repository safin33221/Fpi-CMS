"use client";

import { useMemo, useState } from "react";
import { Building2, Search, AlertTriangle } from "lucide-react";
import { ExecutiveDepartmentSummary } from "@/types/executive";

interface DepartmentMatrixCardProps {
  departments: ExecutiveDepartmentSummary[];
}

type SortKey = "code" | "attendance" | "students" | "backlogs";

export default function DepartmentMatrixCard({
  departments,
}: DepartmentMatrixCardProps) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("students");

  const filteredDepartments = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = q
      ? departments.filter(
          (d) =>
            d.name.toLowerCase().includes(q) ||
            d.code.toLowerCase().includes(q) ||
            (d.headName?.toLowerCase().includes(q) ?? false)
        )
      : [...departments];

    list.sort((a, b) => {
      if (sortBy === "attendance") return b.todayAttendanceRate - a.todayAttendanceRate;
      if (sortBy === "students") return b.activeStudents - a.activeStudents;
      if (sortBy === "backlogs") return b.pendingBacklogs - a.pendingBacklogs;
      return a.code.localeCompare(b.code);
    });
    return list;
  }, [departments, search, sortBy]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-semibold text-slate-900">
              Department Performance &amp; Leadership Matrix
            </h2>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium tabular-nums text-slate-600">
              {departments.length} Active
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Enrollment, faculty load, leadership assignment, attendance, and backlog pressure by department
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter department or head..."
              className="h-8 w-48 rounded-lg border border-slate-200 bg-slate-50/70 pl-8 pr-3 text-xs text-slate-800 outline-none transition-colors placeholder:text-slate-400 focus:border-primary focus:bg-white"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            aria-label="Sort departments"
            className="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 outline-none focus:border-primary"
          >
            <option value="students">Sort: Students</option>
            <option value="attendance">Sort: Attendance</option>
            <option value="backlogs">Sort: Backlogs</option>
            <option value="code">Sort: Code (A–Z)</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <th className="px-5 py-2.5">Department</th>
              <th className="px-4 py-2.5">Leadership</th>
              <th className="px-4 py-2.5">Active Students (M / D)</th>
              <th className="px-4 py-2.5">Faculty &amp; Load</th>
              <th className="px-4 py-2.5">Today&apos;s Attendance</th>
              <th className="px-4 py-2.5 text-right">Pending Backlogs</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredDepartments.map((dept) => {
              const morningPct =
                dept.activeStudents > 0
                  ? Math.round((dept.morningStudents / dept.activeStudents) * 100)
                  : 0;
              return (
                <tr
                  key={dept.id}
                  className="transition-colors hover:bg-slate-50/80"
                >
                  {/* Department */}
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-800">
                        {dept.code}
                      </span>
                      <div className="min-w-0">
                        <p className="font-medium text-slate-900">{dept.name}</p>
                        <p className="text-[11px] text-slate-400 tabular-nums">
                          {dept.subjectCount} subjects · {dept.sessionsToday} classes today
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Leadership */}
                  <td className="px-4 py-3">
                    {dept.headName ? (
                      <p className="font-medium text-slate-800">{dept.headName}</p>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium text-amber-800">
                        <AlertTriangle className="h-3 w-3" />
                        No Head Assigned
                      </span>
                    )}
                    {(dept.morningCiName || dept.dayCiName) && (
                      <p className="mt-0.5 text-[10px] text-slate-400">
                        CI: {dept.morningCiName ?? "—"} (M) · {dept.dayCiName ?? "—"} (D)
                      </p>
                    )}
                  </td>

                  {/* Enrollment */}
                  <td className="px-4 py-3 tabular-nums">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900">
                        {dept.activeStudents}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {dept.morningStudents}M / {dept.dayStudents}D
                      </span>
                    </div>
                    <div className="mt-1.5 flex h-1.5 w-32 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="bg-sky-500"
                        style={{ width: `${morningPct}%` }}
                      />
                      <div
                        className="bg-indigo-500"
                        style={{ width: `${100 - morningPct}%` }}
                      />
                    </div>
                  </td>

                  {/* Faculty & Ratio */}
                  <td className="px-4 py-3 tabular-nums">
                    <p className="font-medium text-slate-800">
                      {dept.teacherCount} teachers
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Ratio: {dept.teacherCount > 0 ? `1:${dept.studentTeacherRatio}` : "N/A"}
                    </p>
                  </td>

                  {/* Attendance */}
                  <td className="px-4 py-3 tabular-nums">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${
                            dept.todayAttendanceRate >= 75
                              ? "bg-emerald-600"
                              : dept.todayAttendanceRate >= 50
                                ? "bg-amber-500"
                                : dept.todayAttendanceRate > 0
                                  ? "bg-rose-500"
                                  : "bg-slate-300"
                          }`}
                          style={{
                            width: `${Math.min(100, dept.todayAttendanceRate)}%`,
                          }}
                        />
                      </div>
                      <span className="w-9 font-semibold text-slate-900">
                        {dept.todayAttendanceRate}%
                      </span>
                      {dept.activeSessionsNow > 0 && (
                        <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                          {dept.activeSessionsNow} live
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Backlogs */}
                  <td className="px-4 py-3 text-right tabular-nums">
                    <span
                      className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                        dept.pendingBacklogs > 0
                          ? "bg-rose-50 text-rose-700"
                          : "bg-emerald-50 text-emerald-700"
                      }`}
                    >
                      {dept.pendingBacklogs}
                    </span>
                  </td>
                </tr>
              );
            })}

            {filteredDepartments.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-8 text-center text-xs text-slate-500"
                >
                  No departments match your filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
