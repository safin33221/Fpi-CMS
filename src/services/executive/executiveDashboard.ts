"use server";

import { serverFetch } from "@/lib/serverFetch";
import { AuditLogsResponse, ExecutiveOverviewData } from "@/types/executive";

export async function getExecutiveOverview(): Promise<ExecutiveOverviewData | null> {
  try {
    const res = await serverFetch.get("/executive-dashboard/overview", {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
}

export interface AuditLogsQueryParams {
  page?: number;
  limit?: number;
  action?: string;
  entityType?: string;
  fromDate?: string;
  toDate?: string;
  search?: string;
}

export async function getSystemAuditLogs(
  params?: AuditLogsQueryParams
): Promise<AuditLogsResponse> {
  const empty: AuditLogsResponse = {
    meta: { page: 1, limit: 20, total: 0, totalPage: 0 },
    data: [],
  };
  try {
    const qs = new URLSearchParams();
    Object.entries(params ?? {}).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") {
        qs.append(k, String(v));
      }
    });
    const res = await serverFetch.get(`/audit-logs?${qs.toString()}`, {
      cache: "no-store",
    });
    if (!res.ok) return empty;
    const json = await res.json();
    return {
      meta: json.meta ?? empty.meta,
      data: json.data ?? [],
    };
  } catch {
    return empty;
  }
}
