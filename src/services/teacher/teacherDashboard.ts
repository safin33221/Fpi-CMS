"use server";

import { revalidatePath } from "next/cache";
import { serverFetch } from "@/lib/serverFetch";
import {
    AttendanceSheetData,
    AttendanceStatus,
    ClassStudentsResponse,
    ExamType,
    MarksSheetData,
    TeacherClassItem,
    TeacherOverviewData,
} from "@/types/teacher-dashboard";

export const getTeacherOverview = async (
    shift?: "MORNING" | "DAY"
): Promise<TeacherOverviewData | null> => {
    try {
        const query = shift ? `?shift=${shift}` : "";
        const res = await serverFetch.get(`/teacher-dashboard/overview${query}`);
        if (!res.ok) return null;
        const result: { success: boolean; data?: TeacherOverviewData } = await res.json();
        return result.data ?? null;
    } catch (error) {
        console.error("Failed to fetch teacher overview:", error);
        return null;
    }
};

export const getTeacherClasses = async (
    shift?: "MORNING" | "DAY"
): Promise<TeacherClassItem[]> => {
    try {
        const query = shift ? `?shift=${shift}` : "";
        const res = await serverFetch.get(`/teacher-dashboard/classes${query}`);
        if (!res.ok) return [];
        const result: { success: boolean; data?: TeacherClassItem[] } = await res.json();
        return result.data ?? [];
    } catch (error) {
        console.error("Failed to fetch teacher classes:", error);
        return [];
    }
};

export const getTeacherClassStudents = async (
    subjectAssignmentId: string,
    shift?: "MORNING" | "DAY"
): Promise<ClassStudentsResponse | null> => {
    try {
        const query = shift ? `?shift=${shift}` : "";
        const res = await serverFetch.get(
            `/teacher-dashboard/classes/${subjectAssignmentId}/students${query}`
        );
        if (!res.ok) return null;
        const result: { success: boolean; data?: ClassStudentsResponse } = await res.json();
        return result.data ?? null;
    } catch (error) {
        console.error("Failed to fetch class students:", error);
        return null;
    }
};

export const getTeacherAttendanceSheet = async (
    subjectAssignmentId: string,
    date: string,
    shift?: "MORNING" | "DAY"
): Promise<AttendanceSheetData | null> => {
    try {
        const params = new URLSearchParams({ subjectAssignmentId, date });
        if (shift) params.set("shift", shift);
        const res = await serverFetch.get(
            `/teacher-dashboard/attendance?${params.toString()}`
        );
        if (!res.ok) return null;
        const result: { success: boolean; data?: AttendanceSheetData } = await res.json();
        return result.data ?? null;
    } catch (error) {
        console.error("Failed to fetch attendance sheet:", error);
        return null;
    }
};

export const saveTeacherAttendance = async (payload: {
    subjectAssignmentId: string;
    date: string;
    records: Array<{
        studentId: string;
        status: AttendanceStatus;
        remarks?: string;
    }>;
}): Promise<{ success: boolean; message: string }> => {
    try {
        const res = await serverFetch.post("/teacher-dashboard/attendance", {
            body: JSON.stringify(payload),
        });
        const result: { success?: boolean; message?: string } = await res.json();
        if (!res.ok) {
            return {
                success: false,
                message: result.message || "Failed to save attendance",
            };
        }
        revalidatePath("/teacher/dashboard");
        revalidatePath("/teacher/dashboard/attendance");
        return {
            success: true,
            message: result.message || "Attendance saved successfully",
        };
    } catch (error) {
        console.error("Failed to save attendance:", error);
        return {
            success: false,
            message: "Network error while saving attendance",
        };
    }
};

export const getTeacherMarksSheet = async (
    subjectAssignmentId: string,
    examType: ExamType,
    shift?: "MORNING" | "DAY"
): Promise<MarksSheetData | null> => {
    try {
        const params = new URLSearchParams({ subjectAssignmentId, examType });
        if (shift) params.set("shift", shift);
        const res = await serverFetch.get(
            `/teacher-dashboard/marks?${params.toString()}`
        );
        if (!res.ok) return null;
        const result: { success: boolean; data?: MarksSheetData } = await res.json();
        return result.data ?? null;
    } catch (error) {
        console.error("Failed to fetch marks sheet:", error);
        return null;
    }
};

export const saveTeacherMarks = async (payload: {
    subjectAssignmentId: string;
    examType: ExamType;
    entries: Array<{
        studentId: string;
        theoryMarks: number;
        practicalMarks: number;
        remarks?: string;
    }>;
}): Promise<{ success: boolean; message: string }> => {
    try {
        const res = await serverFetch.post("/teacher-dashboard/marks", {
            body: JSON.stringify(payload),
        });
        const result: { success?: boolean; message?: string } = await res.json();
        if (!res.ok) {
            return {
                success: false,
                message: result.message || "Failed to save marks",
            };
        }
        revalidatePath("/teacher/dashboard");
        revalidatePath("/teacher/dashboard/marks");
        return {
            success: true,
            message: result.message || "Marks saved successfully",
        };
    } catch (error) {
        console.error("Failed to save marks:", error);
        return {
            success: false,
            message: "Network error while saving marks",
        };
    }
};
