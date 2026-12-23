export interface DepartmentHeadDepartmentInfo {
    id: string;
    name: string;
    code: string;
    description: string | null;
    isActive: boolean;
}

export interface DepartmentHeadSessionInfo {
    id: string;
    name: string;
    startDate: string;
    endDate: string;
    isCurrent: boolean;
    isActive: boolean;
}

export interface DepartmentHeadKPIs {
    totalStudents: number;
    activeStudents: number;
    pendingStudents: number;
    totalTeachers: number;
    totalSubjects: number;
    totalCurriculumAssignments: number;
    unassignedSubjectsCount: number;
    totalRoutineSlots: number;
}

export interface DepartmentSemesterBreakdown {
    id: string;
    name: string;
    number: number;
    studentCount: number;
    activeStudentCount: number;
    subjectCount: number;
}

export interface TeacherWorkloadItem {
    id: string;
    teacherId: string;
    name: string;
    email: string;
    designation: string;
    isActive: boolean;
    assignedSubjectsCount: number;
    weeklyRoutineSlots: number;
}

export interface WeeklyRoutineCoverageItem {
    day: string;
    slots: number;
}

export interface DepartmentRecentStudent {
    id: string;
    name: string;
    roll: string | null;
    registrationNo: string | null;
    status: string;
    semesterName: string;
    createdAt: string;
}

export interface DepartmentRecentRoutine {
    id: string;
    day: string;
    startTime: string;
    endTime: string;
    subjectCode: string;
    subjectName: string;
    semesterName: string;
    teacherName: string;
    roomCode: string;
    buildingName: string;
}

export interface DepartmentLeadershipScopeInfo {
    role: string;
    allowedShifts: ("MORNING" | "DAY")[];
    activeShift: "ALL" | "MORNING" | "DAY";
    isDepartmentHead: boolean;
    isMorningCi: boolean;
    isDayCi: boolean;
}

export interface DepartmentHeadOverviewData {
    scope?: DepartmentLeadershipScopeInfo;
    department: DepartmentHeadDepartmentInfo;
    currentSession: DepartmentHeadSessionInfo | null;
    kpis: DepartmentHeadKPIs;
    semesterBreakdown: DepartmentSemesterBreakdown[];
    teacherWorkload: TeacherWorkloadItem[];
    weeklyRoutineCoverage: WeeklyRoutineCoverageItem[];
    recentStudents: DepartmentRecentStudent[];
    recentRoutines: DepartmentRecentRoutine[];
}
