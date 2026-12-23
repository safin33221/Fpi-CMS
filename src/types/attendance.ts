import { AttendanceStatus } from "./teacher-dashboard";

export type AttendanceSessionStatus = "ACTIVE" | "PAUSED" | "ENDED" | "CANCELLED";
export type AttendanceMethod = "MANUAL" | "QR" | "WIRELESS_CODE";

export interface QrTokenPayload {
  code: string;
  token: string;
  bucket: number;
  serverUtcMs: number;
  expiresAtMs: number;
  rotationSeconds: number;
  graceSeconds: number;
}

export interface QrAttendanceSession {
  id: string;
  status: AttendanceSessionStatus;
  date: string;
  shift: string | null;
  isExtraClass?: boolean;
  periodCount?: number;
  isProxy?: boolean;
  overrideRoom?: { id: string; roomCode: string; buildingName: string } | null;
  rotationSeconds: number;
  graceSeconds: number;
  geofenceRequired: boolean;
  teacherGpsActive: boolean;
  startedAt: string;
  subject: { id: string; code: string; name: string };
  department: { id: string; code: string; name: string };
  semester: { id: string; name: string; number: number };
}

export interface StartQrSessionResponse {
  session: QrAttendanceSession;
  qr: QrTokenPayload;
}

export interface RosterStudent {
  id: string;
  name: string;
  roll: string | null;
  registrationNo: string | null;
  status: AttendanceStatus | null;
  markedVia: AttendanceMethod | null;
  scannedAt: string | null;
  hasBoundDevice: boolean;
  isFlagged: boolean;
  flagReason: string | null;
  gpsAccuracy: number | null;
}

export interface LiveFeedResponse {
  session: {
    id: string;
    status: AttendanceSessionStatus;
    date: string;
    shift?: string | null;
    isExtraClass?: boolean;
    periodCount?: number;
    isProxy?: boolean;
    conductedByTeacherName?: string | null;
    overrideRoom?: { id: string; roomCode: string; buildingName: string } | null;
    startedAt: string;
    endedAt: string | null;
    teacherGpsActive: boolean;
    subject: { id: string; code: string; name: string };
    department: { id: string; code: string; name: string };
    semester: { id: string; name: string; number: number };
  };
  stats: {
    totalStudents: number;
    presentCount: number;
    lateCount: number;
    absentCount: number;
    unmarkedCount: number;
    auditWarningsCount: number;
    flaggedCount: number;
  };
  recentScans: RosterStudent[];
  roster: RosterStudent[];
}

export interface StudentActiveSessionItem {
  sessionId: string;
  subjectAssignmentId: string;
  subjectName: string;
  subjectCode: string;
  teacherName: string;
  startedAt: string;
  geofenceRequired: boolean;
  alreadyMarked: boolean;
  markedStatus: AttendanceStatus | null;
  markedAt: string | null;
}

export interface ScanVerifyResponse {
  alreadyMarked: boolean;
  status: AttendanceStatus;
  subjectName: string;
  subjectCode: string;
  teacherName: string;
  scannedAt: string;
  message: string;
}

export interface AttendanceConfigData {
  id: string;
  campusLatitude: number;
  campusLongitude: number;
  geofenceRadiusMeters: number;
  geofenceEnabled: boolean;
  strictDeviceBinding: boolean;
  qrRotationSeconds: number;
  graceWindowSeconds: number;
}
