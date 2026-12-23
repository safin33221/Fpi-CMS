"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { CheckCircle2, Loader2, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  clearReferredBacklog,
  getReferredBacklogs,
} from "@/services/result/resultService";
import type {
  BacklogFailType,
  BacklogStatus,
  ReferredBacklogItem,
} from "@/types/result";

interface OptionItem {
  id: string;
  name: string;
  code?: string;
}

interface Props {
  initialBacklogs: ReferredBacklogItem[];
  departments: OptionItem[];
  semesters: OptionItem[];
}

export default function BacklogManager({
  initialBacklogs,
  departments,
  semesters,
}: Props) {
  const [backlogs, setBacklogs] = useState<ReferredBacklogItem[]>(initialBacklogs);
  const [search, setSearch] = useState("");
  const [departmentId, setDepartmentId] = useState("ALL");
  const [semesterId, setSemesterId] = useState("ALL");
  const [failType, setFailType] = useState("ALL");
  const [status, setStatus] = useState<BacklogStatus>("PENDING");
  const [loading, setLoading] = useState(false);
  const [clearingId, setClearingId] = useState<string | null>(null);

  const fetchFiltered = async (overrides?: {
    search?: string;
    departmentId?: string;
    semesterId?: string;
    failType?: string;
    status?: BacklogStatus;
  }) => {
    setLoading(true);
    const s = overrides?.search ?? search;
    const d = overrides?.departmentId ?? departmentId;
    const sem = overrides?.semesterId ?? semesterId;
    const ft = overrides?.failType ?? failType;
    const st = overrides?.status ?? status;

    const data = await getReferredBacklogs({
      ...(s.trim() ? { search: s.trim() } : {}),
      ...(d !== "ALL" ? { departmentId: d } : {}),
      ...(sem !== "ALL" ? { semesterId: sem } : {}),
      ...(ft !== "ALL" ? { failType: ft as BacklogFailType } : {}),
      status: st,
    });
    setBacklogs(data);
    setLoading(false);
  };

  const handleClear = async (id: string) => {
    setClearingId(id);
    const res = await clearReferredBacklog(id, {
      clearedRemark: "Cleared in retake examination",
    });
    setClearingId(null);

    if (!res.success) {
      toast.error(res.message);
      return;
    }
    toast.success("Backlog marked as cleared");
    await fetchFiltered();
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="grid grid-cols-1 gap-3 pt-6 sm:grid-cols-5">
          <div className="relative sm:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Search roll or student name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") fetchFiltered();
              }}
              className="pl-9"
            />
          </div>

          <Select
            value={departmentId}
            onValueChange={(v) => {
              const next = v ?? "ALL";
              setDepartmentId(next);
              fetchFiltered({ departmentId: next });
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Departments</SelectItem>
              {departments.map((d) => (
                <SelectItem key={d.id} value={d.id}>
                  {d.code ?? d.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={semesterId}
            onValueChange={(v) => {
              const next = v ?? "ALL";
              setSemesterId(next);
              fetchFiltered({ semesterId: next });
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Origin Semester" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Semesters</SelectItem>
              {semesters.map((s) => (
                <SelectItem key={s.id} value={s.id}>
                  {s.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex gap-2">
            <Select
              value={failType}
              onValueChange={(v) => {
                const next = v ?? "ALL";
                setFailType(next);
                fetchFiltered({ failType: next });
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Fail Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Types</SelectItem>
                <SelectItem value="T">Theory (T)</SelectItem>
                <SelectItem value="P">Practical (P)</SelectItem>
                <SelectItem value="TP">Both (TP)</SelectItem>
                <SelectItem value="TC">TC</SelectItem>
                <SelectItem value="PC">PC</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={status}
              onValueChange={(v) => {
                const st = v as BacklogStatus;
                setStatus(st);
                fetchFiltered({ status: st });
              }}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PENDING">Pending</SelectItem>
                <SelectItem value="CLEARED">Cleared</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base tabular-nums">
            Referred Backlogs ({backlogs.length})
          </CardTitle>
          <Button variant="outline" size="sm" onClick={() => fetchFiltered()} disabled={loading}>
            {loading && <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />}
            Refresh
          </Button>
        </CardHeader>
        <CardContent>
          {backlogs.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              No {status.toLowerCase()} referred backlogs match the current filters.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b text-xs uppercase text-slate-500">
                    <th className="py-2 pr-3">Roll</th>
                    <th className="py-2 pr-3">Student</th>
                    <th className="py-2 pr-3">Dept</th>
                    <th className="py-2 pr-3">Origin Sem</th>
                    <th className="py-2 pr-3">Subject Code</th>
                    <th className="py-2 pr-3">Fail Type</th>
                    <th className="py-2 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {backlogs.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50/70">
                      <td className="py-2.5 pr-3 font-mono text-xs tabular-nums">
                        {b.student?.roll ?? "—"}
                      </td>
                      <td className="py-2.5 pr-3 font-medium">{b.student?.name ?? "—"}</td>
                      <td className="py-2.5 pr-3 text-xs text-slate-600">
                        {b.student?.department?.code ?? "—"}
                      </td>
                      <td className="py-2.5 pr-3 text-xs">
                        Sem {b.semester?.number ?? "—"}
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-xs font-semibold">
                        {b.subjectCode}
                      </td>
                      <td className="py-2.5 pr-3">
                        <Badge variant="outline" className="text-[11px]">
                          {b.failType}
                        </Badge>
                      </td>
                      <td className="py-2.5 text-right">
                        {b.status === "PENDING" ? (
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={clearingId === b.id}
                            onClick={() => handleClear(b.id)}
                          >
                            {clearingId === b.id ? (
                              <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <CheckCircle2 className="mr-1 h-3.5 w-3.5 text-emerald-600" />
                            )}
                            Mark Cleared (Retake)
                          </Button>
                        ) : (
                          <Badge className="bg-emerald-600 text-white">CLEARED</Badge>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
