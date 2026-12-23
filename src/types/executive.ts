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

export interface ExecutiveOverviewData {
  date: string;
  snapshot: {
    totalActiveStudents: number;
    morningStudents: number;
    dayStudents: number;
    totalTeachers: number;
    todayAttendanceRate: number;
    sessions: {
      total: number;
      active: number;
      ended: number;
      cancelled: number;
      proxy: number;
    };
  };
  departmentSummary: Array<{
    id: string;
    name: string;
    code: string;
    activeStudents: number;
    morningStudents: number;
    dayStudents: number;
    todayAttendanceRate: number;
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
