export interface RegistrarSessionInfo {
    id: string;
    name: string;
    startDate: string;
    endDate: string;
    isCurrent: boolean;
    isActive: boolean;
}

export interface RegistrarKPIs {
    totalStudents: number;
    activeStudents: number;
    pendingActivationStudents: number;
    graduatedStudents: number;
    suspendedStudents: number;
    admissions: {
        total: number;
        pending: number;
        confirmed: number;
        rejected: number;
    };
    feeVerifiedCount: number;
    documentVerifiedCount: number;
    pendingDocumentCount: number;
    totalDepartments: number;
}

export interface RegistrarDepartmentEnrollment {
    id: string;
    name: string;
    code: string;
    totalStudents: number;
    activeStudents: number;
    pendingStudents: number;
}

export interface RegistrarSemesterDistribution {
    id: string;
    name: string;
    number: number;
    studentCount: number;
}

export interface RegistrarAdmissionItem {
    id: string;
    studentId: string;
    studentName: string;
    roll: string | null;
    registrationNo: string | null;
    departmentCode: string;
    semesterName: string;
    isFeeVerified: boolean;
    isDocumentVerified: boolean;
    status: string;
    createdAt: string;
}

export interface RegistrarRecentStudent {
    id: string;
    name: string;
    roll: string | null;
    registrationNo: string | null;
    departmentCode: string;
    semesterName: string;
    status: string;
    createdAt: string;
}

export interface RegistrarOverviewData {
    currentSession: RegistrarSessionInfo | null;
    kpis: RegistrarKPIs;
    departmentEnrollment: RegistrarDepartmentEnrollment[];
    semesterDistribution: RegistrarSemesterDistribution[];
    recentAdmissions: RegistrarAdmissionItem[];
    recentStudents: RegistrarRecentStudent[];
}

export interface RegistrarRegistrationRecord {
    id: string;
    name: string;
    roll: string | null;
    registrationNo: string | null;
    session: string | null;
    batch: string | null;
    phone: string | null;
    status: string;
    departmentId: string;
    departmentName: string;
    departmentCode: string;
    semesterId: string;
    semesterName: string;
    semesterNumber: number;
    accountEmail: string | null;
    isAccountVerified: boolean;
    isAccountActive: boolean;
    createdAt: string;
}

export interface RegistrarDocumentRecord {
    id: string;
    studentId: string;
    studentName: string;
    roll: string | null;
    registrationNo: string | null;
    departmentId: string;
    departmentCode: string;
    departmentName: string;
    semesterName: string;
    isFeeVerified: boolean;
    isDocumentVerified: boolean;
    status: string;
    remarks: string | null;
    confirmedByName: string | null;
    confirmedAt: string | null;
    createdAt: string;
}
