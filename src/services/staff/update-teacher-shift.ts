"use server";

import { revalidatePath } from "next/cache";
import { serverFetch } from "@/lib/serverFetch";

export async function updateTeacherShift(
    teacherId: string,
    shiftOrPrimary: "MORNING" | "DAY" | "BOTH" | null
): Promise<{ success: boolean; message: string }> {
    try {
        const shift = shiftOrPrimary ?? "BOTH";
        const res = await serverFetch.patch(`/staff/teachers/${teacherId}/shift`, {
            body: JSON.stringify({ shift }),
        });
        const json = await res.json();
        if (!res.ok) {
            return {
                success: false,
                message: json.message || "Failed to update teacher shift",
            };
        }
        revalidatePath("/department-head/dashboard/teachers");
        return {
            success: true,
            message: json.message || "Shift updated",
        };
    } catch {
        return {
            success: false,
            message: "Network error updating shift",
        };
    }
}
