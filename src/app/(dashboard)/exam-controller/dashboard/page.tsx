import Link from "next/link";
import {
  AlertCircle,
  ArrowUpCircle,
  Award,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
} from "lucide-react";
import { getResultBatches } from "@/services/result/resultService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function ExamControllerDashboardPage() {
  const data = await getResultBatches();
  const kpis = data?.kpis ?? {
    draftBatches: 0,
    publishedBatches: 0,
    totalPendingBacklogs: 0,
    heldResults: 0,
  };
  const batches = data?.batches ?? [];

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground">
            Exam Controller Workspace
          </h1>
          <p className="text-sm text-slate-500">
            BTEB Result Processing, Referred Backlogs &amp; Semester Promotion Engine
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/exam-controller/backlogs"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <Award className="mr-1.5 h-4 w-4" />
            Backlogs
          </Link>
          <Link
            href="/exam-controller/promotions"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <ArrowUpCircle className="mr-1.5 h-4 w-4" />
            Promotion Console
          </Link>
          <Link
            href="/exam-controller/results"
            className={buttonVariants({ size: "sm" })}
          >
            <FileSpreadsheet className="mr-1.5 h-4 w-4" />
            Import Results
          </Link>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Active Draft Batches
            </CardTitle>
            <FileText className="h-4 w-4 text-amber-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums text-slate-900">
              {kpis.draftBatches}
            </div>
            <p className="mt-1 text-xs text-slate-500">Awaiting review &amp; publish</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Published Batches
            </CardTitle>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums text-slate-900">
              {kpis.publishedBatches}
            </div>
            <p className="mt-1 text-xs text-slate-500">Visible to students</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Total Pending Backlogs
            </CardTitle>
            <Award className="h-4 w-4 text-indigo-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums text-slate-900">
              {kpis.totalPendingBacklogs}
            </div>
            <p className="mt-1 text-xs text-slate-500">Un-cleared referred subjects</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Held / Withheld Results
            </CardTitle>
            <AlertCircle className="h-4 w-4 text-rose-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums text-slate-900">
              {kpis.heldResults}
            </div>
            <p className="mt-1 text-xs text-slate-500">Withheld, Absent or Expelled</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Batches */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base font-semibold">Recent Result Batches</CardTitle>
          <Link
            href="/exam-controller/results"
            className="text-xs font-medium text-indigo-600 hover:underline"
          >
            Manage all batches &rarr;
          </Link>
        </CardHeader>
        <CardContent>
          {batches.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              No result batches created yet. Start by creating a Draft batch in Result Batches &amp; Import.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b text-xs uppercase text-slate-500">
                    <th className="py-2.5 pr-4 font-medium">Exam Name</th>
                    <th className="py-2.5 pr-4 font-medium">Dept &amp; Sem</th>
                    <th className="py-2.5 pr-4 font-medium">Regulation</th>
                    <th className="py-2.5 pr-4 font-medium text-right">Records</th>
                    <th className="py-2.5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {batches.slice(0, 8).map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50/70">
                      <td className="py-3 pr-4 font-medium text-slate-900">{b.examName}</td>
                      <td className="py-3 pr-4 text-slate-600">
                        {b.department.code} &middot; Sem {b.semester.number} ({b.academicSession.name})
                      </td>
                      <td className="py-3 pr-4 text-xs text-slate-500">
                        {b.regulation === "REGULATION_2022" ? "2022" : "2016"}
                      </td>
                      <td className="py-3 pr-4 text-right tabular-nums font-medium">
                        {b._count?.semesterResults ?? 0}
                      </td>
                      <td className="py-3">
                        <Badge
                          variant={b.publishStatus === "PUBLISHED" ? "default" : "secondary"}
                          className={
                            b.publishStatus === "PUBLISHED"
                              ? "bg-emerald-600 text-white"
                              : "bg-amber-100 text-amber-800"
                          }
                        >
                          {b.publishStatus}
                        </Badge>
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
