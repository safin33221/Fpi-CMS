"use server";

import { revalidatePath } from "next/cache";
import { serverFetch } from "@/lib/serverFetch";
import {
    RegistrarDocumentRecord,
    RegistrarOverviewData,
    RegistrarRegistrationRecord,
} from "@/types/registrar-dashboard";

export const getRegistrarOverview = async (): Promise<RegistrarOverviewData | null> => {
    try {
        const res = await serverFetch.get("/registrar-dashboard/overview");
        if (!res.ok) return null;
        const result: { success: boolean; data?: RegistrarOverviewData } = await res.json();
        return result.data ?? null;
    } catch (error) {
        console.error("Failed to fetch registrar overview:", error);
        return null;
    }
};

export const getRegistrarRegistrations = async (params?: {
    departmentId?: string;
    semesterId?: string;
    status?: string;
    search?: string;
}): Promise<RegistrarRegistrationRecord[]> => {
    try {
        const sp = new URLSearchParams();
        if (params?.departmentId && params.departmentId !== "ALL") {
            sp.set("departmentId", params.departmentId);
        }
        if (params?.semesterId && params.semesterId !== "ALL") {
            sp.set("semesterId", params.semesterId);
        }
        if (params?.status && params.status !== "ALL") {
            sp.set("status", params.status);
        }
        if (params?.search) {
            sp.set("search", params.search);
        }

        const res = await serverFetch.get(`/registrar-dashboard/registrations?${sp.toString()}`);
        if (!res.ok) return [];
        const result: { success: boolean; data?: RegistrarRegistrationRecord[] } =
            await res.json();
        return result.data ?? [];
    } catch (error) {
        console.error("Failed to fetch registrations:", error);
        return [];
    }
};

export const promoteStudentsAction = async (payload: {
    studentIds: string[];
    targetSemesterId: string;
}): Promise<{ success: boolean; message: string; promotedCount?: number }> => {
    try {
        const res = await serverFetch.post("/registrar-dashboard/promote", {
            body: JSON.stringify(payload),
        });
        const result: {
            success?: boolean;
            message?: string;
            data?: { promotedCount: number };
        } = await res.json();

        if (!res.ok) {
            return {
                success: false,
                message: result.message ?? "Failed to promote students",
            };
        }

        revalidatePath("/registrar/dashboard");
        revalidatePath("/registrar/dashboard/promotions");
        revalidatePath("/registrar/dashboard/registrations");
        revalidatePath("/registrar/dashboard/students");

        return {
            success: true,
            message: result.message ?? "Students promoted successfully",
            promotedCount: result.data?.promotedCount,
        };
    } catch (error) {
        return {
            success: false,
            message: error instanceof Error ? error.message : "Failed to promote students",
        };
    }
};

export const getRegistrarDocuments = async (params?: {
    departmentId?: string;
    status?: string;
}): Promise<RegistrarDocumentRecord[]> => {
    try {
        const sp = new URLSearchParams();
        if (params?.departmentId && params.departmentId !== "ALL") {
            sp.set("departmentId", params.departmentId);
        }
        if (params?.status && params.status !== "ALL") {
            sp.set("status", params.status);
        }
        const res = await serverFetch.get(`/registrar-dashboard/documents?${sp.toString()}`);
        if (!res.ok) return [];
        const result: { success: boolean; data?: RegistrarDocumentRecord[] } =
            await res.json();
        return result.data ?? [];
    } catch (error) {
        console.error("Failed to fetch documents:", error);
        return [];
    }
};

export const verifyAdmissionDocumentAction = async (
    admissionId: string,
    payload: {
        isDocumentVerified?: boolean;
        isFeeVerified?: boolean;
        remarks?: string;
    }
): Promise<{ success: boolean; message: string }> => {
    try {
        const res = await serverFetch.patch(
            `/registrar-dashboard/documents/${admissionId}/verify`,
            {
                body: JSON.stringify(payload),
            }
        );
        const result: { message?: string } = await res.json();

        if (!res.ok) {
            return {
                success: false,
                message: result.message ?? "Failed to update verification",
            };
        }

        revalidatePath("/registrar/dashboard");
        revalidatePath("/registrar/dashboard/documents");
        revalidatePath("/registrar/dashboard/admissions");

        return {
            success: true,
            message: result.message ?? "Verification updated successfully",
        };
    } catch (error) {
        return {
            success: false,
            message: error instanceof Error ? error.message : "Failed to update verification",
        };
    }
};
