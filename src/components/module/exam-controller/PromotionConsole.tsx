"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { ArrowUpCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  executeBatchPromotion,
  getPromotionPreview,
} from "@/services/result/resultService";
import type {
  PromotionOutcome,
  PromotionPreviewResponse,
  ResultBatchSummary,
} from "@/types/result";

const BUCKET_META: Array<{
  key: PromotionOutcome;
  label: string;
  description: string;
  colorClass: string;
}> = [
  {
    key: "PROMOTED",
    label: "Promoted",
    description: "Clean pass — advances to next semester",
    colorClass: "border-emerald-200 bg-emerald-50/50 text-emerald-900",
  },
  {
    key: "PROMOTED_WITH_REFERRED",
    label: "Promoted w/ Referred",
    description: "Advances with pending backlogs",
    colorClass: "border-indigo-200 bg-indigo-50/50 text-indigo-900",
  },
  {
    key: "DROPPED_RETAINED",
    label: "Dropped / Retained",
    description: "Stays on current semester (Irregular)",
    colorClass: "border-rose-200 bg-rose-50/50 text-rose-900",
  },
  {
    key: "HELD_PENDING_RESULT",
    label: "Held Pending Result",
    description: "Withheld / Absent / Expelled — untouched",
    colorClass: "border-amber-200 bg-amber-50/50 text-amber-900",
  },
  {
    key: "GRADUATED",
    label: "Graduated",
    description: "8th sem passed + 0 pending backlogs",
    colorClass: "border-teal-200 bg-teal-50/50 text-teal-900",
  },
  {
    key: "COMPLETED_WITH_PENDING_REFERRED",
    label: "Completed w/ Referred",
    description: "8th sem done, pending Sem 1–7 backlogs",
    colorClass: "border-slate-200 bg-slate-50 text-slate-900",
  },
];

interface Props {
  batches: ResultBatchSummary[];
}

export default function PromotionConsole({ batches }: Props) {
  const [selectedBatchId, setSelectedBatchId] = useState<string>("");
  const [preview, setPreview] = useState<PromotionPreviewResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [executing, setExecuting] = useState(false);
  const [activeBucket, setActiveBucket] = useState<PromotionOutcome>("PROMOTED");

  const handleSelectBatch = async (batchId: string) => {
    setSelectedBatchId(batchId);
    setLoading(true);
    const data = await getPromotionPreview(batchId);
    setPreview(data);
    setLoading(false);
  };

  const handleExecute = async () => {
    if (!selectedBatchId) return;
    setExecuting(true);
    const res = await executeBatchPromotion(selectedBatchId);
    setExecuting(false);

    if (!res.success) {
      toast.error(res.message);
      return;
    }
    toast.success("Semester promotion executed successfully");
    await handleSelectBatch(selectedBatchId);
  };

  const activeStudents = preview ? preview.buckets[activeBucket] : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full max-w-md space-y-1.5">
          <Label className="text-xs uppercase tracking-wider text-slate-500">
            Select Result Batch for Promotion
          </Label>
          <Select
            value={selectedBatchId}
            onValueChange={(v) => {
              if (v) void handleSelectBatch(v);
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Choose a batch..." />
            </SelectTrigger>
            <SelectContent>
              {batches.map((b) => (
                <SelectItem key={b.id} value={b.id}>
                  {b.examName} — {b.department.code} Sem {b.semester.number} (
                  {b.regulation === "REGULATION_2022" ? "2022" : "2016"})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {preview && (
          <AlertDialog>
            <AlertDialogTrigger
              disabled={executing}
              className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-xs hover:bg-primary/90 disabled:pointer-events-none disabled:opacity-50"
            >
              {executing ? (
                <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
              ) : (
                <ArrowUpCircle className="mr-1.5 h-4 w-4" />
              )}
              Execute Semester Promotion
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Confirm Semester Promotion</AlertDialogTitle>
                <AlertDialogDescription>
                  This will update student semester enrollments and statuses for{" "}
                  <strong>{preview.examName}</strong> (Semester {preview.semesterNumber}).
                </AlertDialogDescription>
              </AlertDialogHeader>
              <ul className="grid grid-cols-2 gap-2 rounded-md border bg-slate-50 p-3 text-xs tabular-nums text-slate-700">
                <li>Promoted: <strong>{preview.counts.PROMOTED}</strong></li>
                <li>Promoted w/ Ref: <strong>{preview.counts.PROMOTED_WITH_REFERRED}</strong></li>
                <li>Dropped/Retained: <strong>{preview.counts.DROPPED_RETAINED}</strong></li>
                <li>Held (Untouched): <strong>{preview.counts.HELD_PENDING_RESULT}</strong></li>
                <li>Graduated: <strong>{preview.counts.GRADUATED}</strong></li>
                <li>
                  Completed w/ Ref:{" "}
                  <strong>{preview.counts.COMPLETED_WITH_PENDING_REFERRED}</strong>
                </li>
              </ul>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleExecute}>
                  Confirm &amp; Execute
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </div>

      {loading && (
        <div className="flex items-center justify-center py-12 text-sm text-slate-500">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Computing BTEB promotion buckets...
        </div>
      )}

      {preview && !loading && (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BUCKET_META.map((bucket) => {
              const count = preview.counts[bucket.key];
              const isSelected = activeBucket === bucket.key;
              return (
                <button
                  key={bucket.key}
                  type="button"
                  onClick={() => setActiveBucket(bucket.key)}
                  className={`rounded-lg border p-4 text-left transition ${bucket.colorClass} ${
                    isSelected ? "ring-2 ring-indigo-600" : "hover:opacity-90"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      {bucket.label}
                    </span>
                    <span className="text-2xl font-bold tabular-nums">{count}</span>
                  </div>
                  <p className="mt-1 text-xs opacity-80">{bucket.description}</p>
                </button>
              );
            })}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                {BUCKET_META.find((b) => b.key === activeBucket)?.label} ({activeStudents.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {activeStudents.length === 0 ? (
                <p className="py-6 text-center text-sm text-slate-500">
                  No students in this bucket.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b text-xs uppercase text-slate-500">
                        <th className="py-2 pr-4">Roll</th>
                        <th className="py-2 pr-4">Name</th>
                        <th className="py-2 pr-4">Status</th>
                        <th className="py-2 pr-4 text-right">GPA</th>
                        <th className="py-2 text-right">Pending Ref</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {activeStudents.map((s) => (
                        <tr key={s.semesterResultId}>
                          <td className="py-2.5 pr-4 font-mono text-xs tabular-nums">{s.roll}</td>
                          <td className="py-2.5 pr-4 font-medium">{s.name}</td>
                          <td className="py-2.5 pr-4 text-xs">{s.status}</td>
                          <td className="py-2.5 pr-4 text-right tabular-nums">
                            {s.gpa !== null ? s.gpa.toFixed(2) : "—"}
                          </td>
                          <td className="py-2.5 text-right tabular-nums">{s.referredCount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
