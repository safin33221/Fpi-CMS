import {
  AttendanceConfigData,
  AttendanceSessionStatus,
  LiveFeedResponse,
  QrTokenPayload,
  ScanVerifyResponse,
  StartQrSessionResponse,
  StudentActiveSessionItem,
} from "@/types/attendance";
import { AttendanceStatus } from "@/types/teacher-dashboard";

interface ApiResult<T> {
  success: boolean;
  message: string;
  data?: T;
}

async function requestJson<T>(
  url: string,
  options?: RequestInit
): Promise<ApiResult<T>> {
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers ?? {}),
      },
      cache: "no-store",
    });

    const json = (await res.json().catch(() => ({}))) as {
      success?: boolean;
      message?: string;
      data?: T;
    };

    if (!res.ok || json.success === false) {
      return {
        success: false,
        message: json.message || "Request failed",
      };
    }

    return {
      success: true,
      message: json.message || "OK",
      data: json.data,
    };
  } catch {
    return {
      success: false,
      message: "Network error — please check your connection",
    };
  }
}

export const startQrSession = (payload: {
  subjectAssignmentId: string;
  date?: string;
  shift?: string;
  isProxy?: boolean;
  scheduledTeacherId?: string;
  overrideRoomId?: string;
  isExtraClass?: boolean;
  periodCount?: number;
  latitude?: number;
  longitude?: number;
  accuracy?: number;
}) =>
  requestJson<StartQrSessionResponse>("/api/attendance/sessions/start", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const fetchQrToken = (sessionId: string) =>
  requestJson<{ status: AttendanceSessionStatus; qr: QrTokenPayload | null }>(
    `/api/attendance/sessions/${sessionId}/live-code`
  );

export const fetchLiveFeed = (sessionId: string) =>
  requestJson<LiveFeedResponse>(`/api/attendance/sessions/${sessionId}/live`);

export const updateQrSessionStatus = (
  sessionId: string,
  status: AttendanceSessionStatus
) =>
  requestJson<{ id: string; status: AttendanceSessionStatus }>(
    `/api/attendance/sessions/${sessionId}/status`,
    {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }
  );

/**
 * Best-effort beacon/keepalive request to end an active session when the teacher
 * leaves the page, switches tabs/apps, locks their phone, or closes the browser.
 */
export const endQrSessionKeepalive = (sessionId: string) => {
  const url = `/api/attendance/sessions/${sessionId}/status`;
  const payload = JSON.stringify({ status: "ENDED" });

  if (
    typeof navigator !== "undefined" &&
    typeof navigator.sendBeacon === "function"
  ) {
    try {
      const blob = new Blob([payload], { type: "application/json" });
      if (navigator.sendBeacon(url, blob)) {
        return;
      }
    } catch {
      // fall through to keepalive fetch
    }
  }

  if (typeof fetch === "undefined") return;
  try {
    void fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
      credentials: "include",
      cache: "no-store",
    }).catch(() => {});
  } catch {
    // ignore unload errors
  }
};

export const manualOverrideStudent = (
  sessionId: string,
  payload: { studentId: string; status: AttendanceStatus; remarks?: string }
) =>
  requestJson(`/api/attendance/sessions/${sessionId}/manual`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

export const verifyQrScan = (payload: {
  token: string;
  deviceHash: string;
  latitude?: number;
  longitude?: number;
  accuracy?: number;
}) =>
  requestJson<ScanVerifyResponse>("/api/attendance/scan", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const fetchStudentActiveSessions = () =>
  requestJson<StudentActiveSessionItem[]>(
    "/api/attendance/student/active-sessions"
  );

export const submitWirelessAttendance = (payload: {
  sessionId: string;
  code: string;
  deviceHash: string;
  latitude?: number;
  longitude?: number;
  accuracy?: number;
}) =>
  requestJson<ScanVerifyResponse>("/api/attendance/submit", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const resetStudentDevice = (studentId: string) =>
  requestJson(`/api/attendance/students/${studentId}/reset-device`, {
    method: "POST",
  });

export const fetchAttendanceConfig = () =>
  requestJson<AttendanceConfigData>("/api/attendance/config");

export const updateAttendanceConfig = (
  payload: Partial<Omit<AttendanceConfigData, "id">>
) =>
  requestJson<AttendanceConfigData>("/api/attendance/config", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
