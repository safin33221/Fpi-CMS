export interface AuditLogActor {
  id: string;
  name: string;
  email: string;
  loginId: string;
  role: string;
}

export interface SystemAuditLogItem {
  id: string;
  actorId: string | null;
  actor: AuditLogActor | null;
  actorRole: string;
  action: string;
  entityType: string;
  entityId: string | null;
  summary: string;
  metadata: Record<string, unknown> | null;
  ipAddress: string | null;
  createdAt: string;
}

export interface AttendanceTrendDay {
  date: string;
  label: string;
  rate: number;
  sessionsCount: number;
  presentCount: number;
  totalCount: number;
}

export interface LiveSessionItem {
  id: string;
  subjectName: string;
  subjectCode: string;
  departmentCode: string;
  semesterNumber: number;
  shift: string;
  teacherName: string;
  conductedByName: string | null;
  isProxy: boolean;
  roomLabel: string | null;
  status: string;
  markedCount: number;
  startedAt: string;
}

export interface ExecutiveDepartmentSummary {
  id: string;
  name: string;
  code: string;
  headName: string | null;
  morningCiName: string | null;
  dayCiName: string | null;
  activeStudents: number;
  morningStudents: number;
  dayStudents: number;
  teacherCount: number;
  subjectCount: number;
  studentTeacherRatio: number;
  todayAttendanceRate: number;
  sessionsToday: number;
  activeSessionsNow: number;
  pendingBacklogs: number;
}

export interface SemesterDistributionItem {
  id: string;
  number: number;
  name: string;
  totalStudents: number;
  morningStudents: number;
  dayStudents: number;
}

export interface BuildingSummaryItem {
  buildingName: string;
  roomCount: number;
  activeRooms: number;
  totalCapacity: number;
  scheduledSlots: number;
}

export interface RecentResultBatchItem {
  id: string;
  examName: string;
  departmentCode: string;
  semesterName: string;
  publishStatus: string;
  totalResults: number;
  publishedAt: string | null;
}

export interface ExecutiveOverviewData {
  date: string;
  currentSession: {
    id: string;
    name: string;
    startDate: string;
    endDate: string;
    isActive: boolean;
  } | null;
  snapshot: {
    totalStudents: number;
    totalActiveStudents: number;
    morningStudents: number;
    dayStudents: number;
    totalTeachers: number;
    teachersByShift: {
      morning: number;
      day: number;
      both: number;
    };
    totalStaff: number;
    activeStaff: number;
    totalDepartments: number;
    departmentsWithHead: number;
    totalSubjects: number;
    todayAttendanceRate: number;
    morningAttendanceRate: number;
    dayAttendanceRate: number;
    sessions: {
      total: number;
      active: number;
      paused: number;
      ended: number;
      cancelled: number;
      proxy: number;
      extraClass: number;
    };
  };
  attendanceTrend7d: AttendanceTrendDay[];
  liveSessions: LiveSessionItem[];
  departmentSummary: ExecutiveDepartmentSummary[];
  semesterDistribution: SemesterDistributionItem[];
  academics: {
    totalResultBatches: number;
    publishedBatches: number;
    draftBatches: number;
    passRate: number;
    totalPublishedResults: number;
    resultBreakdown: {
      passed: number;
      referred: number;
      dropped: number;
      withheld: number;
      absent: number;
      expelled: number;
    };
    pendingBacklogs: number;
    clearedBacklogs: number;
    recentBatches: RecentResultBatchItem[];
  };
  admissions: {
    total: number;
    pending: number;
    confirmed: number;
    rejected: number;
    feeVerifiedPending: number;
    docVerifiedPending: number;
  };
  infrastructure: {
    totalRooms: number;
    activeRooms: number;
    totalRoomCapacity: number;
    totalRoutines: number;
    buildings: BuildingSummaryItem[];
  };
  staffByRole: Array<{
    role: string;
    count: number;
  }>;
  riskSignals: {
    pendingAdmissions: number;
    anomalyTotalToday: number;
    anomaliesByReason: Array<{
      reason: string;
      count: number;
    }>;
    deviceResetsLast7d: number;
    shiftOverridesLast7d: number;
    departmentsWithoutHead: number;
  };
  lifecycle: {
    ACTIVE: number;
    PENDING_ACTIVATION: number;
    TRANSFERRED_OUT: number;
    DROPPED_OUT: number;
    GRADUATED: number;
  };
  recentActivity: SystemAuditLogItem[];
}

export interface AuditLogsResponse {
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
  data: SystemAuditLogItem[];
}
