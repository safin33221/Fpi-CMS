import { Weekday } from "./routine";
import { AttendanceStatus, ExamType } from "./teacher-dashboard";

export interface StudentOverviewData {
    student: {
        id: string;
        name: string;
        roll: string | null;
        registrationNo: string | null;
        session: string | null;
        batch: string | null;
        status: string;
        shift?: "MORNING" | "DAY";
        isTransferredIn?: boolean;
        joinedSemester?: number;
        transferDate?: string | null;
        tcNumber?: string | null;
        isReadOnly?: boolean;
        isIndustrialAttachment?: boolean;
        email: string | null;
        profileImage: string | null;
        department: {
            id: string;
            name: string;
            code: string;
        };
        semester: {
            id: string;
            name: string;
            number: number;
        };
    };
    currentSession: {
        id: string;
        name: string;
        startDate: string;
        endDate: string;
        isCurrent: boolean;
    } | null;
    todayWeekday: Weekday;
    kpis: {
        enrolledSubjects: number;
        totalCredits: number;
        weeklyClasses: number;
        todaysClasses: number;
        attendanceRate: number;
        mandatoryAttendanceEnforced?: boolean;
        totalAttendanceSessions: number;
        assessmentsRecorded: number;
        averagePercentage: number;
    };
    todaysClasses: Array<{
        id: string;
        subjectCode: string;
        subjectName: string;
        teacherName: string;
        roomCode: string;
        buildingName: string | null;
        startTime: string;
        endTime: string;
        day: Weekday;
        shift?: "MORNING" | "DAY";
    }>;
    weeklyCoverage: Array<{
        day: Weekday;
        slots: number;
    }>;
    subjectsSummary: Array<{
        subjectAssignmentId: string;
        code: string;
        name: string;
        credit: number | null;
        teacherName: string;
    }>;
    recentAttendance: Array<{
        id: string;
        date: string;
        status: AttendanceStatus;
        subjectCode: string;
        subjectName: string;
    }>;
    recentMarks: Array<{
        id: string;
        examType: ExamType;
        totalMarks: number;
        maxMarks: number;
        subjectCode: string;
        subjectName: string;
    }>;
    attendanceBreakdown: {
        total: number;
        present: number;
        late: number;
        absent: number;
    };
}

export interface StudentSubjectItem {
    subjectAssignmentId: string;
    subject: {
        id: string;
        code: string;
        name: string;
        credit: number | null;
        theoryMarks: number | null;
        practicalMarks: number | null;
        totalMarks: number | null;
    };
    department: {
        id: string;
        name: string;
        code: string;
    };
    semester: {
        id: string;
        name: string;
        number: number;
    };
    teachers: Array<{
        id: string;
        name: string;
        designation: string;
        email: string;
        phone: string | null;
    }>;
    routines: Array<{
        id: string;
        day: Weekday;
        shift?: "MORNING" | "DAY";
        startTime: string;
        endTime: string;
        roomCode: string;
        buildingName: string | null;
    }>;
    attendanceSummary: {
        totalSessions: number;
        presentCount: number;
        rate: number | null;
    };
    latestMark: {
        examType: ExamType;
        totalMarks: number;
    } | null;
}

export interface StudentAttendanceData {
    summary: {
        total: number;
        present: number;
        late: number;
        absent: number;
        overallRate: number;
    };
    subjectBreakdown: Array<{
        subjectAssignmentId: string;
        subjectCode: string;
        subjectName: string;
        total: number;
        present: number;
        late: number;
        absent: number;
        rate: number;
    }>;
    records: Array<{
        id: string;
        subjectAssignmentId: string;
        subjectCode: string;
        subjectName: string;
        teacherName: string;
        date: string;
        status: AttendanceStatus;
        remarks: string;
    }>;
}

export interface StudentResultItem {
    id: string;
    subjectAssignmentId: string;
    subjectCode: string;
    subjectName: string;
    credit: number | null;
    maxTheoryMarks: number | null;
    maxPracticalMarks: number | null;
    maxTotalMarks: number;
    semesterName: string;
    sessionName: string | null;
    teacherName: string;
    examType: ExamType;
    theoryMarks: number;
    practicalMarks: number;
    totalMarks: number;
    remarks: string;
    updatedAt: string;
}

export interface StudentResultsData {
    student: {
        name: string;
        roll: string | null;
        registrationNo: string | null;
        departmentName: string;
        semesterName: string;
    };
    summary: {
        totalAssessments: number;
        avgPercentage: number;
        highestPercentage: number;
        passRate: number;
    };
    results: StudentResultItem[];
}

export interface StudentFeesData {
    student: {
        name: string;
        roll: string | null;
        registrationNo: string | null;
        departmentName: string;
        semesterName: string;
        sessionName: string;
    };
    admissionStatus: {
        status: string;
        isFeeVerified: boolean;
        isDocumentVerified: boolean;
        confirmedAt: string | null;
        remarks: string | null;
    };
    summary: {
        totalBilled: number;
        totalPaid: number;
        totalDue: number;
    };
    feeItems: Array<{
        id: string;
        title: string;
        category: string;
        semesterName: string;
        amount: number;
        paidAmount: number;
        status: "PAID" | "PENDING" | "DUE";
        verifiedAt: string | null;
    }>;
}
