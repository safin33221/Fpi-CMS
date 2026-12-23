import { Weekday } from "./routine";

export type AttendanceStatus = "PRESENT" | "ABSENT" | "LATE";

export type ExamType =
    | "CLASS_TEST"
    | "MID_TERM"
    | "FINAL"
    | "PRACTICAL"
    | "ASSIGNMENT";

export interface TeacherProfileSummary {
    id: string;
    teacherId: string;
    name: string;
    email: string;
    designation: string;
    qualification: string | null;
    shift?: "MORNING" | "DAY" | "BOTH";
    profileImage: string | null;
    department: {
        id: string;
        name: string;
        code: string;
    };
}

export interface TeacherTodayClass {
    id: string;
    subjectAssignmentId: string;
    shift?: "MORNING" | "DAY";
    subjectCode: string;
    subjectName: string;
    departmentName: string;
    semesterName: string;
    semesterNumber: number;
    roomCode: string;
    buildingName: string | null;
    startTime: string;
    endTime: string;
    day: Weekday;
}

export interface TeacherAssignedClassSummary {
    subjectAssignmentId: string;
    shift?: "MORNING" | "DAY";
    subjectCode: string;
    subjectName: string;
    credit: number | null;
    departmentName: string;
    departmentCode: string;
    semesterName: string;
    semesterNumber: number;
    studentCount: number;
    weeklySlotsCount: number;
}

export interface TeacherRecentAttendance {
    subjectAssignmentId: string;
    subjectCode: string;
    subjectName: string;
    semesterName: string;
    date: string;
    total: number;
    present: number;
    absent: number;
    late: number;
}

export interface TeacherOverviewData {
    teacher: TeacherProfileSummary;
    currentSession: {
        id: string;
        name: string;
        startDate: string;
        endDate: string;
        isCurrent: boolean;
    } | null;
    todayWeekday: Weekday;
    kpis: {
        assignedSubjects: number;
        totalStudents: number;
        weeklyClasses: number;
        todaysClasses: number;
        attendanceRecordsCount: number;
        marksEntriesCount: number;
    };
    todaysClasses: TeacherTodayClass[];
    assignedClasses: TeacherAssignedClassSummary[];
    weeklyCoverage: Array<{
        day: Weekday;
        slots: number;
    }>;
    recentAttendance: TeacherRecentAttendance[];
}

export interface TeacherClassItem {
    subjectAssignmentId: string;
    shift?: "MORNING" | "DAY";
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
    academicSession: {
        id: string;
        name: string;
        isCurrent: boolean;
    } | null;
    routines: Array<{
        id: string;
        day: Weekday;
        shift?: "MORNING" | "DAY";
        startTime: string;
        endTime: string;
        roomCode: string;
        buildingName: string | null;
    }>;
    studentCount: number;
    attendanceSessionsCount: number;
    marksEntriesCount: number;
}

export interface ClassStudentItem {
    id: string;
    name: string;
    roll: string | null;
    registrationNo: string | null;
    session: string | null;
    batch: string | null;
    phone: string | null;
    shift?: "MORNING" | "DAY";
    status: string;
    user?: {
        email: string;
        profileImage: string | null;
    } | null;
}

export interface ClassStudentsResponse {
    subjectAssignment: {
        id: string;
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
    };
    students: ClassStudentItem[];
}

export interface AttendanceSheetStudent {
    id: string;
    name: string;
    roll: string | null;
    registrationNo: string | null;
    session: string | null;
    shift?: "MORNING" | "DAY";
    status: AttendanceStatus;
    remarks: string;
}

export interface AttendanceSheetData {
    subjectAssignmentId: string;
    date: string;
    isSaved: boolean;
    students: AttendanceSheetStudent[];
    recentDates: Array<{
        date: string;
        count: number;
    }>;
}

export interface MarksSheetStudent {
    id: string;
    name: string;
    roll: string | null;
    registrationNo: string | null;
    session: string | null;
    theoryMarks: number;
    practicalMarks: number;
    totalMarks: number;
    remarks: string;
}

export interface MarksSheetData {
    subjectAssignment: {
        id: string;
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
    };
    examType: ExamType;
    isSaved: boolean;
    students: MarksSheetStudent[];
}
