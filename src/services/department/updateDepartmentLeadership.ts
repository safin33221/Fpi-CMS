"use server";

import { revalidatePath } from "next/cache";
import { serverFetch } from "@/lib/serverFetch";

export interface UpdateDepartmentLeadershipPayload {
    headId: string | null;
    morningCiId: string | null;
    dayCiId: string | null;
}

export const updateDepartmentLeadership = async (
    departmentId: string,
    payload: UpdateDepartmentLeadershipPayload
) => {
    const res = await serverFetch.patch(`/department/${departmentId}/leadership`, {
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    const result = await res.json();

    if (!res.ok) {
        throw new Error(result?.message || "Failed to update department leadership");
    }

    revalidatePath("/admin/dashboard/departments");
    return result.data;
};
