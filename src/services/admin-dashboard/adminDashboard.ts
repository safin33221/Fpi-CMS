"use server";

import { serverFetch } from "@/lib/serverFetch";
import {
    AdminOverviewData,
    AdminReportResult,
    AdminReportType,
    SystemHealthData,
} from "@/types/admin-dashboard";

export const getAdminOverview = async (): Promise<AdminOverviewData | null> => {
    try {
        const res = await serverFetch.get("/admin-dashboard/overview");
        if (!res.ok) {
            return null;
        }
        const result: { success: boolean; data?: AdminOverviewData } = await res.json();
        return result.data ?? null;
    } catch (error) {
        console.error("Failed to fetch admin overview:", error);
        return null;
    }
};

export interface GetAdminReportParams {
    type: AdminReportType;
    departmentId?: string;
    status?: string;
    role?: string;
}

export const getAdminReport = async (
    params: GetAdminReportParams
): Promise<AdminReportResult | null> => {
    try {
        const searchParams = new URLSearchParams();
        searchParams.set("type", params.type);
        if (params.departmentId && params.departmentId !== "ALL") {
            searchParams.set("departmentId", params.departmentId);
        }
        if (params.status && params.status !== "ALL") {
            searchParams.set("status", params.status);
        }
        if (params.role && params.role !== "ALL") {
            searchParams.set("role", params.role);
        }

        const res = await serverFetch.get(
            `/admin-dashboard/reports?${searchParams.toString()}`
        );
        if (!res.ok) {
            return null;
        }
        const result: { success: boolean; data?: AdminReportResult } = await res.json();
        return result.data ?? null;
    } catch (error) {
        console.error("Failed to fetch admin report:", error);
        return null;
    }
};

export const getSystemHealth = async (): Promise<SystemHealthData | null> => {
    try {
        const res = await serverFetch.get("/admin-dashboard/system-health");
        if (!res.ok) {
            return null;
        }
        const result: { success: boolean; data?: SystemHealthData } = await res.json();
        return result.data ?? null;
    } catch (error) {
        console.error("Failed to fetch system health:", error);
        return null;
    }
};
