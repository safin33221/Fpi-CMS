"use server";

import { revalidatePath } from "next/cache";
import { serverFetch } from "@/lib/serverFetch";
import type {
  BacklogFailType,
  BacklogStatus,
  BtebRegulation,
  ImportPreviewResponse,
  PreviewCandidateRow,
  PromotionPreviewResponse,
  ReferredBacklogItem,
  ResultBatchDetail,
  ResultBatchesDashboardData,
  ResultBatchSummary,
  ResultRevisionLogItem,
  ResultStatus,
  StudentBtebResultsData,
} from "@/types/result";

export async function getResultBatches(params?: {
  departmentId?: string;
  semesterId?: string;
  publishStatus?: string;
}): Promise<ResultBatchesDashboardData | null> {
  try {
    const qs = new URLSearchParams();
    if (params?.departmentId) qs.set("departmentId", params.departmentId);
    if (params?.semesterId) qs.set("semesterId", params.semesterId);
    if (params?.publishStatus) qs.set("publishStatus", params.publishStatus);
    const suffix = qs.toString() ? `?${qs.toString()}` : "";
    const res = await serverFetch.get(`/results/batches${suffix}`);
    if (!res.ok) return null;
    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
}

export async function getResultBatchById(batchId: string): Promise<ResultBatchDetail | null> {
  try {
    const res = await serverFetch.get(`/results/batches/${batchId}`);
    if (!res.ok) return null;
    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
}

export async function createResultBatch(payload: {
  academicSessionId: string;
  departmentId: string;
  semesterId: string;
  regulation: BtebRegulation;
  examName: string;
}): Promise<{ success: boolean; message: string; data?: ResultBatchSummary }> {
  try {
    const res = await serverFetch.post("/results/batches", {
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) {
      return { success: false, message: json.message || "Failed to create batch" };
    }
    revalidatePath("/exam-controller/dashboard");
    revalidatePath("/exam-controller/results");
    return { success: true, message: json.message || "Batch created", data: json.data };
  } catch {
    return { success: false, message: "Network error creating batch" };
  }
}

export async function previewResultImport(
  batchId: string,
  formData: FormData
): Promise<{ success: boolean; message: string; data?: ImportPreviewResponse }> {
  try {
    const res = await serverFetch.post(`/results/batches/${batchId}/import-preview`, {
      body: formData,
    });
    const json = await res.json();
    if (!res.ok) {
      return { success: false, message: json.message || "Failed to preview file" };
    }
    return { success: true, message: json.message || "Preview ready", data: json.data };
  } catch {
    return { success: false, message: "Network error previewing import" };
  }
}

export async function commitResultImport(
  batchId: string,
  rows: PreviewCandidateRow[]
): Promise<{ success: boolean; message: string }> {
  try {
    const res = await serverFetch.post(`/results/batches/${batchId}/import-commit`, {
      body: JSON.stringify({ rows }),
    });
    const json = await res.json();
    if (!res.ok) {
      return { success: false, message: json.message || "Failed to commit results" };
    }
    revalidatePath("/exam-controller/dashboard");
    revalidatePath("/exam-controller/results");
    revalidatePath("/exam-controller/backlogs");
    return { success: true, message: json.message || "Results committed as Draft" };
  } catch {
    return { success: false, message: "Network error committing results" };
  }
}

export async function publishResultBatch(
  batchId: string
): Promise<{ success: boolean; message: string }> {
  try {
    const res = await serverFetch.patch(`/results/batches/${batchId}/publish`, {});
    const json = await res.json();
    if (!res.ok) {
      return { success: false, message: json.message || "Failed to publish batch" };
    }
    revalidatePath("/exam-controller/dashboard");
    revalidatePath("/exam-controller/results");
    revalidatePath("/student/dashboard/results");
    return { success: true, message: json.message || "Batch published" };
  } catch {
    return { success: false, message: "Network error publishing batch" };
  }
}

export async function getPromotionPreview(
  batchId: string
): Promise<PromotionPreviewResponse | null> {
  try {
    const res = await serverFetch.get(`/results/batches/${batchId}/promotion-preview`);
    if (!res.ok) return null;
    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
}

export async function executeBatchPromotion(
  batchId: string
): Promise<{ success: boolean; message: string; data?: Record<string, number> }> {
  try {
    const res = await serverFetch.post(`/results/batches/${batchId}/execute-promotion`, {});
    const json = await res.json();
    if (!res.ok) {
      return { success: false, message: json.message || "Failed to execute promotion" };
    }
    revalidatePath("/exam-controller/dashboard");
    revalidatePath("/exam-controller/promotions");
    return { success: true, message: json.message || "Promotion executed", data: json.data };
  } catch {
    return { success: false, message: "Network error executing promotion" };
  }
}

export async function getReferredBacklogs(params?: {
  departmentId?: string;
  semesterId?: string;
  subjectCode?: string;
  failType?: BacklogFailType;
  status?: BacklogStatus;
  search?: string;
}): Promise<ReferredBacklogItem[]> {
  try {
    const qs = new URLSearchParams();
    if (params?.departmentId) qs.set("departmentId", params.departmentId);
    if (params?.semesterId) qs.set("semesterId", params.semesterId);
    if (params?.subjectCode) qs.set("subjectCode", params.subjectCode);
    if (params?.failType) qs.set("failType", params.failType);
    if (params?.status) qs.set("status", params.status);
    if (params?.search) qs.set("search", params.search);
    const suffix = qs.toString() ? `?${qs.toString()}` : "";
    const res = await serverFetch.get(`/results/backlogs${suffix}`);
    if (!res.ok) return [];
    const json = await res.json();
    return json.data ?? [];
  } catch {
    return [];
  }
}

export async function clearReferredBacklog(
  backlogId: string,
  payload?: { clearedRemark?: string; newSemesterGpa?: number }
): Promise<{ success: boolean; message: string }> {
  try {
    const res = await serverFetch.post(`/results/backlogs/${backlogId}/clear`, {
      body: JSON.stringify(payload ?? {}),
    });
    const json = await res.json();
    if (!res.ok) {
      return { success: false, message: json.message || "Failed to clear backlog" };
    }
    revalidatePath("/exam-controller/dashboard");
    revalidatePath("/exam-controller/backlogs");
    revalidatePath("/student/dashboard/results");
    return { success: true, message: json.message || "Backlog marked cleared" };
  } catch {
    return { success: false, message: "Network error clearing backlog" };
  }
}

export async function getResultRevisionLogs(
  resultId: string
): Promise<ResultRevisionLogItem[]> {
  try {
    const res = await serverFetch.get(`/results/${resultId}/revisions`);
    if (!res.ok) return [];
    const json = await res.json();
    return json.data ?? [];
  } catch {
    return [];
  }
}

export async function submitReScrutinyUpdate(
  resultId: string,
  payload: {
    status: ResultStatus;
    gpa?: number | null;
    referredCodes?: string;
    reason: string;
  }
): Promise<{ success: boolean; message: string }> {
  try {
    const res = await serverFetch.patch(`/results/${resultId}/re-scrutiny`, {
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) {
      return { success: false, message: json.message || "Failed to update result" };
    }
    revalidatePath("/exam-controller/results");
    revalidatePath("/exam-controller/backlogs");
    revalidatePath("/student/dashboard/results");
    return { success: true, message: json.message || "Re-scrutiny updated" };
  } catch {
    return { success: false, message: "Network error updating result" };
  }
}

export async function getStudentBtebResults(): Promise<StudentBtebResultsData | null> {
  try {
    const res = await serverFetch.get("/results/student/me");
    if (!res.ok) return null;
    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
}
