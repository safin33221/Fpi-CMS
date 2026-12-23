export interface AdminDashboardKPIs {
    totalStudents: number;
    activeStudents: number;
    pendingStudents: number;
    totalStaff: number;
    activeStaff: number;
    totalTeachers: number;
    totalDepartments: number;
    activeDepartments: number;
    departmentsWithHead: number;
    totalSubjects: number;
    activeSubjects: number;
    totalSubjectAssignments: number;
    totalRooms: number;
    activeRooms: number;
    totalRoomCapacity: number;
    totalRoutines: number;
    admissions: {
        total: number;
        pending: number;
        confirmed: number;
        rejected: number;
    };
}

export interface CurrentSessionSummary {
    id: string;
    name: string;
    startDate: string;
    endDate: string;
    isCurrent: boolean;
    isActive: boolean;
}

export interface DepartmentSummaryItem {
    id: string;
    name: string;
    code: string;
    isActive: boolean;
    headName: string | null;
    headDesignation: string | null;
    studentCount: number;
    teacherCount: number;
    subjectCount: number;
    assignmentCount: number;
}

export interface StudentStatusCount {
    status: string;
    count: number;
}

export interface SemesterDistributionItem {
    id: string;
    name: string;
    number: number;
    studentCount: number;
    subjectAssignmentCount: number;
}

export interface StaffRoleCount {
    role: string;
    count: number;
}

export interface BuildingRoomSummary {
    buildingName: string;
    roomCount: number;
    activeRooms: number;
    totalCapacity: number;
    scheduledSlots: number;
}

export interface RecentAdmissionItem {
    id: string;
    status: string;
    isFeeVerified: boolean;
    isDocumentVerified: boolean;
    createdAt: string;
    studentId: string;
    studentName: string;
    roll: string | null;
    departmentName: string;
    departmentCode: string;
}

export interface RecentStaffItem {
    id: string;
    name: string;
    email: string;
    role: string;
    isActive: boolean;
    createdAt: string;
    designation: string | null;
    departmentCode: string | null;
}

export interface AdminOverviewData {
    kpis: AdminDashboardKPIs;
    currentSession: CurrentSessionSummary | null;
    curriculumMetrics: {
        totalCredits: number;
        theorySubjects: number;
        practicalSubjects: number;
    };
    departmentsSummary: DepartmentSummaryItem[];
    studentsByStatus: StudentStatusCount[];
    studentsBySemester: SemesterDistributionItem[];
    staffByRole: StaffRoleCount[];
    roomsByBuilding: BuildingRoomSummary[];
    recentAdmissions: RecentAdmissionItem[];
    recentStaff: RecentStaffItem[];
}

export type AdminReportType =
    | "departments"
    | "students"
    | "staff"
    | "rooms"
    | "admissions";

export type ReportRow = Record<string, string | number | boolean | null>;

export interface AdminReportResult {
    type: AdminReportType;
    generatedAt: string;
    totalRecords: number;
    rows: ReportRow[];
}

export interface SystemHealthData {
    database: {
        status: string;
        latencyMs: number;
    };
    users: {
        totalUsers: number;
        activeUsers: number;
        inactiveUsers: number;
        verifiedUsers: number;
        unverifiedUsers: number;
        mustChangePasswordUsers: number;
    };
    academicConfig: {
        totalSessions: number;
        activeSessions: number;
        currentSession: CurrentSessionSummary | null;
    };
    roleBreakdown: StaffRoleCount[];
    checkedAt: string;
}
