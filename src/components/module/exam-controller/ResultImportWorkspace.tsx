"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import {
  CheckCircle2,
  FileSpreadsheet,
  History,
  Loader2,
  Plus,
  Send,
  UploadCloud,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  commitResultImport,
  createResultBatch,
  getResultBatchById,
  getResultRevisionLogs,
  previewResultImport,
  publishResultBatch,
  submitReScrutinyUpdate,
} from "@/services/result/resultService";
import type {
  BtebRegulation,
  ImportPreviewResponse,
  PreviewCandidateRow,
  ResultBatchDetail,
  ResultBatchSummary,
  ResultRevisionLogItem,
  ResultStatus,
  SemesterResultItem,
} from "@/types/result";

interface OptionItem {
  id: string;
  name: string;
  code?: string;
  number?: number;
}

interface Props {
  initialBatches: ResultBatchSummary[];
  departments: OptionItem[];
  semesters: OptionItem[];
  sessions: OptionItem[];
}

type PreviewTab = "passed" | "referred" | "dropped" | "held" | "unmatched";

export default function ResultImportWorkspace({
  initialBatches,
  departments,
  semesters,
  sessions,
}: Props) {
  const [batches, setBatches] = useState<ResultBatchSummary[]>(initialBatches);
  const [selectedBatchId, setSelectedBatchId] = useState<string>(initialBatches[0]?.id ?? "");
  const [batchDetail, setBatchDetail] = useState<ResultBatchDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // Create batch state
  const [showCreate, setShowCreate] = useState(false);
  const [examName, setExamName] = useState("");
  const [sessionId, setSessionId] = useState(sessions[0]?.id ?? "");
  const [deptId, setDeptId] = useState(departments[0]?.id ?? "");
  const [semId, setSemId] = useState(semesters[0]?.id ?? "");
  const [regulation, setRegulation] = useState<BtebRegulation>("REGULATION_2022");
  const [creating, setCreating] = useState(false);

  // Import wizard state
  const [file, setFile] = useState<File | null>(null);
  const [previewing, setPreviewing] = useState(false);
  const [previewData, setPreviewData] = useState<ImportPreviewResponse | null>(null);
  const [previewTab, setPreviewTab] = useState<PreviewTab>("passed");
  const [committing, setCommitting] = useState(false);
  const [publishing, setPublishing] = useState(false);

  // Re-scrutiny drawer state
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingResult, setEditingResult] = useState<SemesterResultItem | null>(null);
  const [revisionLogs, setRevisionLogs] = useState<ResultRevisionLogItem[]>([]);
  const [rsStatus, setRsStatus] = useState<ResultStatus>("PASSED");
  const [rsGpa, setRsGpa] = useState("");
  const [rsReferredCodes, setRsReferredCodes] = useState("");
  const [rsReason, setRsReason] = useState("");
  const [savingRs, setSavingRs] = useState(false);

  const loadBatchDetail = async (batchId: string) => {
    if (!batchId) return;
    setSelectedBatchId(batchId);
    setPreviewData(null);
    setLoadingDetail(true);
    const detail = await getResultBatchById(batchId);
    setBatchDetail(detail);
    setLoadingDetail(false);
  };

  const handleCreateBatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!examName.trim() || !sessionId || !deptId || !semId) {
      toast.error("Please fill all batch fields");
      return;
    }
    setCreating(true);
    const res = await createResultBatch({
      examName: examName.trim(),
      academicSessionId: sessionId,
      departmentId: deptId,
      semesterId: semId,
      regulation,
    });
    setCreating(false);

    if (!res.success || !res.data) {
      toast.error(res.message);
      return;
    }

    toast.success("Draft batch created");
    setBatches((prev) => [res.data!, ...prev]);
    setExamName("");
    setShowCreate(false);
    await loadBatchDetail(res.data.id);
  };

  const handlePreview = async () => {
    if (!selectedBatchId || !file) {
      toast.error("Select a batch and choose a CSV/Excel file");
      return;
    }
    setPreviewing(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await previewResultImport(selectedBatchId, fd);
    setPreviewing(false);

    if (!res.success || !res.data) {
      toast.error(res.message);
      return;
    }
    setPreviewData(res.data);
    toast.success(`Previewed ${res.data.summary.totalRows} rows`);
  };

  const handleCommit = async () => {
    if (!selectedBatchId || !previewData || previewData.commitCandidates.length === 0) return;
    setCommitting(true);
    const res = await commitResultImport(selectedBatchId, previewData.commitCandidates);
    setCommitting(false);

    if (!res.success) {
      toast.error(res.message);
      return;
    }
    toast.success(res.message);
    setPreviewData(null);
    setFile(null);
    await loadBatchDetail(selectedBatchId);
  };

  const handlePublish = async () => {
    if (!selectedBatchId) return;
    setPublishing(true);
    const res = await publishResultBatch(selectedBatchId);
    setPublishing(false);

    if (!res.success) {
      toast.error(res.message);
      return;
    }
    toast.success("Batch published to students");
    setBatches((prev) =>
      prev.map((b) => (b.id === selectedBatchId ? { ...b, publishStatus: "PUBLISHED" } : b))
    );
    await loadBatchDetail(selectedBatchId);
  };

  const openReScrutinyDrawer = async (row: SemesterResultItem) => {
    setEditingResult(row);
    setRsStatus(row.status);
    setRsGpa(row.gpa !== null && row.gpa !== undefined ? String(row.gpa) : "");
    setRsReferredCodes(
      row.referredBacklogs
        .filter((b) => b.status === "PENDING")
        .map((b) => `${b.subjectCode}(${b.failType})`)
        .join(", ")
    );
    setRsReason("");
    setDrawerOpen(true);
    const logs = await getResultRevisionLogs(row.id);
    setRevisionLogs(logs);
  };

  const handleSaveReScrutiny = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingResult || !rsReason.trim()) {
      toast.error("Please enter a re-scrutiny reason");
      return;
    }
    setSavingRs(true);
    const res = await submitReScrutinyUpdate(editingResult.id, {
      status: rsStatus,
      gpa: rsStatus === "PASSED" && rsGpa !== "" ? Number(rsGpa) : null,
      referredCodes: rsStatus === "PASSED" ? "" : rsReferredCodes,
      reason: rsReason.trim(),
    });
    setSavingRs(false);

    if (!res.success) {
      toast.error(res.message);
      return;
    }
    toast.success("Re-scrutiny updated & logged");
    setDrawerOpen(false);
    await loadBatchDetail(selectedBatchId);
  };

  const activePreviewRows: PreviewCandidateRow[] = previewData
    ? previewTab === "passed"
      ? previewData.passed
      : previewTab === "referred"
        ? previewData.referred
        : previewTab === "dropped"
          ? previewData.dropped
          : previewTab === "held"
            ? previewData.held
            : []
    : [];

  return (
    <div className="space-y-6">
      {/* Top Batch Selector + New Batch Button */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full max-w-md space-y-1.5">
          <Label className="text-xs uppercase tracking-wider text-slate-500">
            Active Result Batch
          </Label>
          <Select
            value={selectedBatchId}
            onValueChange={(v) => {
              if (v) void loadBatchDetail(v);
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select a result batch" />
            </SelectTrigger>
            <SelectContent>
              {batches.map((b) => (
                <SelectItem key={b.id} value={b.id}>
                  {b.examName} ({b.department.code} Sem {b.semester.number}) — {b.publishStatus}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-2">
          {selectedBatchId && batchDetail?.publishStatus === "DRAFT" && (
            <Button
              onClick={handlePublish}
              disabled={publishing}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              {publishing ? (
                <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
              ) : (
                <Send className="mr-1.5 h-4 w-4" />
              )}
              Publish Batch
            </Button>
          )}
          <Button variant="outline" onClick={() => setShowCreate((s) => !s)}>
            <Plus className="mr-1.5 h-4 w-4" />
            New Draft Batch
          </Button>
        </div>
      </div>

      {/* Create Draft Batch Form */}
      {showCreate && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Create Draft Result Batch</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateBatch} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-1.5 sm:col-span-2">
                <Label>Exam Name</Label>
                <Input
                  placeholder="e.g. Diploma Final Dec 2026"
                  value={examName}
                  onChange={(e) => setExamName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label>BTEB Regulation</Label>
                <Select
                  value={regulation}
                  onValueChange={(v) => setRegulation(v as BtebRegulation)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="REGULATION_2022">Regulation 2022 (Revised)</SelectItem>
                    <SelectItem value="REGULATION_2016">Regulation 2016</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Academic Session</Label>
                <Select value={sessionId} onValueChange={(v) => v && setSessionId(v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {sessions.map((s) => (
                      <SelectItem key={s.id} value={s.id}>
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Department</Label>
                <Select value={deptId} onValueChange={(v) => v && setDeptId(v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((d) => (
                      <SelectItem key={d.id} value={d.id}>
                        {d.name} ({d.code})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Semester</Label>
                <Select value={semId} onValueChange={(v) => v && setSemId(v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {semesters.map((s) => (
                      <SelectItem key={s.id} value={s.id}>
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end gap-2 sm:col-span-3">
                <Button type="button" variant="ghost" onClick={() => setShowCreate(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={creating}>
                  {creating && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />}
                  Create Draft Batch
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* BTEB CSV/Excel Import Wizard */}
      {selectedBatchId && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <FileSpreadsheet className="h-4 w-4 text-indigo-600" />
              BTEB Result Import Wizard
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Input
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                className="max-w-md"
              />
              <Button onClick={handlePreview} disabled={!file || previewing}>
                {previewing ? (
                  <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
                ) : (
                  <UploadCloud className="mr-1.5 h-4 w-4" />
                )}
                Preview Categorization
              </Button>
            </div>
            <p className="text-xs text-slate-500">
              Expected columns: <code>roll</code>, <code>status</code> (PASSED / REFERRED / DROPPED /
              WITHHELD), <code>gpa</code>, <code>referred</code> (e.g.{" "}
              <code>25912(T), 28511(P), 25913(T,P)</code>).
            </p>

            {previewData && (
              <div className="space-y-4 rounded-lg border bg-slate-50/50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { key: "passed", label: `Passed (${previewData.summary.passedCount})` },
                        { key: "referred", label: `Referred (${previewData.summary.referredCount})` },
                        { key: "dropped", label: `Dropped (${previewData.summary.droppedCount})` },
                        { key: "held", label: `Held (${previewData.summary.heldCount})` },
                        {
                          key: "unmatched",
                          label: `Unmatched (${previewData.summary.unmatchedCount})`,
                        },
                      ] as const
                    ).map((t) => (
                      <Button
                        key={t.key}
                        size="sm"
                        variant={previewTab === t.key ? "default" : "outline"}
                        onClick={() => setPreviewTab(t.key)}
                        className="tabular-nums"
                      >
                        {t.label}
                      </Button>
                    ))}
                  </div>

                  <Button
                    onClick={handleCommit}
                    disabled={committing || previewData.commitCandidates.length === 0}
                  >
                    {committing ? (
                      <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
                    ) : (
                      <CheckCircle2 className="mr-1.5 h-4 w-4" />
                    )}
                    Commit {previewData.commitCandidates.length} Rows as Draft
                  </Button>
                </div>

                {previewTab === "unmatched" ? (
                  <div className="overflow-x-auto rounded border bg-white">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b bg-slate-50 text-slate-500">
                          <th className="p-2.5">Roll</th>
                          <th className="p-2.5">Status</th>
                          <th className="p-2.5">Raw Remark</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {previewData.unmatchedRolls.map((u, i) => (
                          <tr key={i}>
                            <td className="p-2.5 font-mono">{u.roll}</td>
                            <td className="p-2.5">{u.status}</td>
                            <td className="p-2.5 text-slate-500">{u.rawRemark ?? "—"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded border bg-white">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b bg-slate-50 text-slate-500">
                          <th className="p-2.5">Roll</th>
                          <th className="p-2.5">Student</th>
                          <th className="p-2.5">Status</th>
                          <th className="p-2.5 text-right">GPA</th>
                          <th className="p-2.5">Referred Subjects</th>
                          <th className="p-2.5">Predicted Promotion</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {activePreviewRows.map((row) => (
                          <tr key={row.studentId}>
                            <td className="p-2.5 font-mono tabular-nums">{row.rollSnapshot}</td>
                            <td className="p-2.5 font-medium">{row.studentName}</td>
                            <td className="p-2.5">{row.status}</td>
                            <td className="p-2.5 text-right tabular-nums">
                              {row.gpa !== null ? row.gpa.toFixed(2) : "—"}
                            </td>
                            <td className="p-2.5">
                              <div className="flex flex-wrap gap-1">
                                {row.referredSubjects.map((s) => (
                                  <Badge key={s.subjectCode} variant="outline" className="text-[11px]">
                                    {s.subjectCode}({s.failType})
                                  </Badge>
                                ))}
                              </div>
                            </td>
                            <td className="p-2.5">
                              <Badge variant="secondary" className="text-[11px]">
                                {row.promotionOutcome.replace(/_/g, " ")}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Committed Results Table + Re-Scrutiny Trigger */}
      {selectedBatchId && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">
              Committed Batch Results {batchDetail ? `(${batchDetail.semesterResults.length})` : ""}
            </CardTitle>
            {batchDetail && (
              <Badge
                className={
                  batchDetail.publishStatus === "PUBLISHED"
                    ? "bg-emerald-600 text-white"
                    : "bg-amber-100 text-amber-800"
                }
              >
                {batchDetail.publishStatus}
              </Badge>
            )}
          </CardHeader>
          <CardContent>
            {loadingDetail ? (
              <div className="flex items-center justify-center py-8 text-sm text-slate-500">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading batch results...
              </div>
            ) : !batchDetail || batchDetail.semesterResults.length === 0 ? (
              <div className="py-8 text-center text-sm text-slate-500">
                No results committed to this batch yet. Use the Import Wizard above.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b text-xs uppercase text-slate-500">
                      <th className="py-2 pr-3">Roll</th>
                      <th className="py-2 pr-3">Student</th>
                      <th className="py-2 pr-3">Status</th>
                      <th className="py-2 pr-3 text-right">GPA</th>
                      <th className="py-2 pr-3">Referred</th>
                      <th className="py-2 pr-3">Outcome</th>
                      <th className="py-2 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {batchDetail.semesterResults.map((r) => (
                      <tr key={r.id} className="hover:bg-slate-50/70">
                        <td className="py-2.5 pr-3 font-mono text-xs tabular-nums">
                          {r.rollSnapshot}
                        </td>
                        <td className="py-2.5 pr-3 font-medium text-slate-900">
                          {r.student.name}
                          {r.isReScrutinyUpdated && (
                            <Badge variant="outline" className="ml-2 text-[10px] text-indigo-600">
                              Rev {r.revision}
                            </Badge>
                          )}
                        </td>
                        <td className="py-2.5 pr-3 text-xs font-medium">{r.status}</td>
                        <td className="py-2.5 pr-3 text-right tabular-nums">
                          {r.gpa !== null && r.gpa !== undefined ? r.gpa.toFixed(2) : "—"}
                        </td>
                        <td className="py-2.5 pr-3">
                          <div className="flex flex-wrap gap-1">
                            {r.referredBacklogs.map((b) => (
                              <Badge
                                key={b.id}
                                variant={b.status === "CLEARED" ? "secondary" : "outline"}
                                className="text-[11px]"
                              >
                                {b.subjectCode}({b.failType})
                              </Badge>
                            ))}
                          </div>
                        </td>
                        <td className="py-2.5 pr-3 text-xs text-slate-600">
                          {r.promotionOutcome?.replace(/_/g, " ") ?? "—"}
                        </td>
                        <td className="py-2.5 text-right">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => openReScrutinyDrawer(r)}
                          >
                            <History className="mr-1 h-3.5 w-3.5" />
                            Re-Scrutiny
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Re-Scrutiny Slide-Over Drawer */}
      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>Re-Scrutiny &amp; Revision History</SheetTitle>
            <SheetDescription>
              {editingResult?.student.name} (Roll: {editingResult?.rollSnapshot})
            </SheetDescription>
          </SheetHeader>

          <form onSubmit={handleSaveReScrutiny} className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Updated Status</Label>
                <Select
                  value={rsStatus}
                  onValueChange={(v) => setRsStatus(v as ResultStatus)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PASSED">PASSED</SelectItem>
                    <SelectItem value="REFERRED">REFERRED</SelectItem>
                    <SelectItem value="DROPPED">DROPPED</SelectItem>
                    <SelectItem value="WITHHELD">WITHHELD</SelectItem>
                    <SelectItem value="ABSENT">ABSENT</SelectItem>
                    <SelectItem value="EXPELLED">EXPELLED</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>GPA (if Passed)</Label>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  max="4"
                  disabled={rsStatus !== "PASSED"}
                  value={rsGpa}
                  onChange={(e) => setRsGpa(e.target.value)}
                  placeholder="e.g. 3.45"
                />
              </div>
            </div>

            {rsStatus !== "PASSED" && (
              <div className="space-y-1.5">
                <Label>Referred Subject Codes</Label>
                <Input
                  value={rsReferredCodes}
                  onChange={(e) => setRsReferredCodes(e.target.value)}
                  placeholder="25912(T), 28511(P)"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <Label>Board Challenge / Correction Reason</Label>
              <Textarea
                rows={3}
                value={rsReason}
                onChange={(e) => setRsReason(e.target.value)}
                placeholder="e.g. BTEB Re-scrutiny Gazette #412 — 25912(T) cleared"
              />
            </div>

            <Button type="submit" disabled={savingRs} className="w-full">
              {savingRs && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />}
              Save Re-Scrutiny Update
            </Button>
          </form>

          <div className="mt-8 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Immutable Revision Log ({revisionLogs.length})
            </h4>
            {revisionLogs.length === 0 ? (
              <p className="text-xs text-slate-500">No revisions recorded yet.</p>
            ) : (
              <div className="space-y-2.5">
                {revisionLogs.map((log) => (
                  <div key={log.id} className="rounded-md border p-3 text-xs">
                    <div className="flex items-center justify-between font-medium text-slate-900">
                      <span>
                        {log.previousStatus} &rarr; {log.newStatus}
                      </span>
                      <span className="tabular-nums text-slate-500">
                        {new Date(log.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="mt-1 text-slate-600">{log.reason}</p>
                    <p className="mt-1 text-[11px] text-slate-400">
                      By {log.changedBy.name} ({log.changedBy.role})
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
