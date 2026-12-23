"use server";

import { serverFetch } from "@/lib/serverFetch";
import {
    StudentAttendanceData,
    StudentFeesData,
    StudentOverviewData,
    StudentResultsData,
    StudentSubjectItem,
} from "@/types/student-dashboard";

export const getStudentOverview = async (): Promise<StudentOverviewData | null> => {
    try {
        const res = await serverFetch.get("/student-dashboard/overview");
        if (!res.ok) return null;
        const result: { success: boolean; data?: StudentOverviewData } = await res.json();
        return result.data ?? null;
    } catch (error) {
        console.error("Failed to fetch student overview:", error);
        return null;
    }
};

export const getStudentSubjects = async (): Promise<StudentSubjectItem[]> => {
    try {
        const res = await serverFetch.get("/student-dashboard/subjects");
        if (!res.ok) return [];
        const result: { success: boolean; data?: StudentSubjectItem[] } = await res.json();
        return result.data ?? [];
    } catch (error) {
        console.error("Failed to fetch student subjects:", error);
        return [];
    }
};

export const getStudentAttendance = async (): Promise<StudentAttendanceData | null> => {
    try {
        const res = await serverFetch.get("/student-dashboard/attendance");
        if (!res.ok) return null;
        const result: { success: boolean; data?: StudentAttendanceData } = await res.json();
        return result.data ?? null;
    } catch (error) {
        console.error("Failed to fetch student attendance:", error);
        return null;
    }
};

export const getStudentResults = async (): Promise<StudentResultsData | null> => {
    try {
        const res = await serverFetch.get("/student-dashboard/results");
        if (!res.ok) return null;
        const result: { success: boolean; data?: StudentResultsData } = await res.json();
        return result.data ?? null;
    } catch (error) {
        console.error("Failed to fetch student results:", error);
        return null;
    }
};

export const getStudentFees = async (): Promise<StudentFeesData | null> => {
    try {
        const res = await serverFetch.get("/student-dashboard/fees");
        if (!res.ok) return null;
        const result: { success: boolean; data?: StudentFeesData } = await res.json();
        return result.data ?? null;
    } catch (error) {
        console.error("Failed to fetch student fees:", error);
        return null;
    }
};
