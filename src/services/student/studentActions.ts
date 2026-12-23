"use server";

import { revalidatePath } from "next/cache";
import { serverFetch } from "@/lib/serverFetch";

export interface CreateStudentPayload {
  name: string;
  departmentId: string;
  semesterId: string;
  shift: "MORNING" | "DAY";
  roll?: string | null;
  registrationNo?: string | null;
  session?: string | null;
  batch?: string | null;
  phone?: string | null;
  isTransferredIn?: boolean;
  joinedSemester?: number;
  transferDate?: string | null;
  tcNumber?: string | null;
}

export interface UpdateStudentPayload extends Partial<CreateStudentPayload> {
  status?: string;
  overrideShift?: boolean;
}

export interface TransferOutPayload {
  tcNumber: string;
  transferDate?: string;
}

export async function createStudentAction(payload: CreateStudentPayload) {
  try {
    const res = await serverFetch.post("/student", {
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      return { success: false, message: json.message || "Failed to create student" };
    }
    revalidatePath("/admin/dashboard/students");
    revalidatePath("/registrar/dashboard/students");
    return { success: true, message: json.message || "Student admitted", data: json.data };
  } catch (err) {
    return {
      success: false,
      message: err instanceof Error ? err.message : "Failed to create student",
    };
  }
}

export async function updateStudentAction(id: string, payload: UpdateStudentPayload) {
  try {
    const res = await serverFetch.patch(`/student/${id}`, {
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      return { success: false, message: json.message || "Failed to update student" };
    }
    revalidatePath("/admin/dashboard/students");
    revalidatePath("/registrar/dashboard/students");
    return { success: true, message: json.message || "Student updated", data: json.data };
  } catch (err) {
    return {
      success: false,
      message: err instanceof Error ? err.message : "Failed to update student",
    };
  }
}

export async function transferOutStudentAction(
  id: string,
  payload: TransferOutPayload
) {
  try {
    const res = await serverFetch.patch(`/student/${id}/transfer-out`, {
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      return {
        success: false,
        message: json.message || "Failed to mark student as transferred out",
      };
    }
    revalidatePath("/admin/dashboard/students");
    revalidatePath("/registrar/dashboard/students");
    return {
      success: true,
      message: json.message || "Student marked as transferred out",
      data: json.data,
    };
  } catch (err) {
    return {
      success: false,
      message: err instanceof Error ? err.message : "Failed to transfer out student",
    };
  }
}
