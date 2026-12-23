import { AttendanceStatus } from "./teacher-dashboard";

export type AttendanceSessionStatus = "ACTIVE" | "PAUSED" | "ENDED";
export type AttendanceMethod = "MANUAL" | "QR";

export interface QrTokenPayload {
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
  rotationSeconds: number;
  graceSeconds: number;
  geofenceRequired: boolean;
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
}

export interface LiveFeedResponse {
  session: {
    id: string;
    status: AttendanceSessionStatus;
    date: string;
    startedAt: string;
    endedAt: string | null;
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
  };
  recentScans: RosterStudent[];
  roster: RosterStudent[];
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
