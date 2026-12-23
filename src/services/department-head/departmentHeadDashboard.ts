"use server";

import { serverFetch } from "@/lib/serverFetch";
import { DepartmentHeadOverviewData } from "@/types/department-head-dashboard";

export const getDepartmentHeadOverview = async (): Promise<DepartmentHeadOverviewData | null> => {
    try {
        const res = await serverFetch.get("/department-head-dashboard/overview");
        if (!res.ok) {
            return null;
        }
        const result: { success: boolean; data?: DepartmentHeadOverviewData } = await res.json();
        return result.data ?? null;
    } catch (error) {
        console.error("Failed to fetch department head overview:", error);
        return null;
    }
};
