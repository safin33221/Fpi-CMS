"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import QRCode from "qrcode";
import { toast } from "react-hot-toast";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  MapPin,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  QrCode,
  Radio,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Square,
  Users,
} from "lucide-react";

import {
  EmptyMobileState,
  MobileCard,
  StatusPill,
} from "@/components/mobile/MobilePrimitives";
import {
  endQrSessionKeepalive,
  fetchLiveFeed,
  fetchQrToken,
  manualOverrideStudent,
  resetStudentDevice,
  startQrSession,
  updateQrSessionStatus,
} from "@/services/attendance/attendanceClient";
import {
  AttendanceSessionStatus,
  LiveFeedResponse,
  QrAttendanceSession,
  QrTokenPayload,
} from "@/types/attendance";
import { IRoom } from "@/types/routine";
import { AttendanceStatus } from "@/types/teacher-dashboard";
import { cn } from "@/lib/utils";

interface Props {
  subjectAssignmentId: string;
  date: string;
  defaultShift?: "MORNING" | "DAY";
  subjectName: string;
  subjectCode: string;
  departmentCode: string;
  semesterName: string;
  rooms?: IRoom[];
  onSwitchToManual?: () => void;
}

function getTeacherGps(): Promise<{
  latitude?: number;
  longitude?: number;
  accuracy?: number;
}> {
  if (typeof navigator === "undefined" || !navigator.geolocation) {
    return Promise.resolve({});
  }
  const readOnce = (highAccuracy: boolean, timeout: number) =>
    new Promise<{
      latitude?: number;
      longitude?: number;
      accuracy?: number;
    } | null>((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (pos) =>
          resolve({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
          }),
        () => resolve(null),
        {
          enableHighAccuracy: highAccuracy,
          timeout,
          maximumAge: highAccuracy ? 15000 : 60000,
        }
      );
    });

  return readOnce(true, 5000).then((first) => {
    if (first) return first;
    // Fallback to network/Wi-Fi geolocation on desktop/indoor devices
    return readOnce(false, 5000).then((second) => second ?? {});
  });
}

export default function TeacherLiveQrPanel({
  subjectAssignmentId,
  date,
  defaultShift,
  subjectName,
  subjectCode,
  departmentCode,
  semesterName,
  rooms = [],
  onSwitchToManual,
}: Props) {
  const [session, setSession] = useState<QrAttendanceSession | null>(null);
  const [isProxy, setIsProxy] = useState<boolean>(false);
  const [isExtraClass, setIsExtraClass] = useState<boolean>(false);
  const [overrideRoomId, setOverrideRoomId] = useState<string>("");
  const [periodCount, setPeriodCount] = useState<1 | 2 | 3>(1);
  const [sessionShift, setSessionShift] = useState<"" | "MORNING" | "DAY">(
    defaultShift ?? ""
  );

  useEffect(() => {
    setSessionShift(defaultShift ?? "");
  }, [defaultShift, subjectAssignmentId]);
  const [qrData, setQrData] = useState<QrTokenPayload | null>(null);
  const [qrSvg, setQrSvg] = useState<string>("");
  const [showQrMode, setShowQrMode] = useState<boolean>(false);
  const [liveFeed, setLiveFeed] = useState<LiveFeedResponse | null>(null);
  const [starting, setStarting] = useState<boolean>(false);
  const [updatingStatus, setUpdatingStatus] = useState<boolean>(false);
  const [projectorMode, setProjectorMode] = useState<boolean>(false);
  const [progressPct, setProgressPct] = useState<number>(100);
  const [secondsLeft, setSecondsLeft] = useState<number>(15);
  const [elapsedText, setElapsedText] = useState<string>("00:00");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [overridingId, setOverridingId] = useState<string | null>(null);
  const [resettingId, setResettingId] = useState<string | null>(null);

  const clockOffsetRef = useRef<number>(0);
  const rotationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number | null>(null);
  const mountedRef = useRef<boolean>(true);
  const activeSessionRef = useRef<{
    id: string;
    status: AttendanceSessionStatus;
  } | null>(null);

  useEffect(() => {
    if (session) {
      activeSessionRef.current = { id: session.id, status: session.status };
    } else {
      activeSessionRef.current = null;
    }
  }, [session]);

  const autoEndActiveSession = useCallback((updateLocalState = false) => {
    const current = activeSessionRef.current;
    if (
      current &&
      (current.status === "ACTIVE" || current.status === "PAUSED")
    ) {
      activeSessionRef.current = null;
      if (rotationTimerRef.current) clearTimeout(rotationTimerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      endQrSessionKeepalive(current.id);
      if (updateLocalState && mountedRef.current) {
        setProjectorMode(false);
        setSession((prev) =>
          prev && prev.id === current.id ? { ...prev, status: "ENDED" } : prev
        );
      }
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        autoEndActiveSession(true);
      }
    };
    const handlePageHide = () => {
      autoEndActiveSession(true);
    };
    const handleBeforeUnload = () => {
      autoEndActiveSession(false);
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pagehide", handlePageHide);
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      mountedRef.current = false;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pagehide", handlePageHide);
      window.removeEventListener("beforeunload", handleBeforeUnload);
      if (rotationTimerRef.current) clearTimeout(rotationTimerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      autoEndActiveSession(false);
    };
  }, [autoEndActiveSession]);

  // Optional secondary QR rendering in memory
  useEffect(() => {
    if (!qrData?.token || (!showQrMode && !projectorMode)) return;
    let cancelled = false;
    QRCode.toString(qrData.token, {
      type: "svg",
      margin: 2,
      errorCorrectionLevel: "M",
      color: {
        dark: "#0F172A",
        light: "#FFFFFF",
      },
    })
      .then((svg) => {
        if (!cancelled && mountedRef.current) {
          setQrSvg(svg);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [qrData?.token, showQrMode, projectorMode]);

  const loadFeed = useCallback(async (sessionId: string) => {
    const res = await fetchLiveFeed(sessionId);
    if (res.success && res.data && mountedRef.current) {
      setLiveFeed(res.data);
      setSession((prev) =>
        prev ? { ...prev, status: res.data!.session.status } : prev
      );
    }
  }, []);

  const scheduleNextTokenFetch = useCallback(
    (sessionId: string, tokenPayload: QrTokenPayload) => {
      if (rotationTimerRef.current) clearTimeout(rotationTimerRef.current);
      clockOffsetRef.current = tokenPayload.serverUtcMs - Date.now();
      const remainingMs = Math.max(
        400,
        tokenPayload.expiresAtMs - tokenPayload.serverUtcMs + 60
      );

      rotationTimerRef.current = setTimeout(async () => {
        if (!mountedRef.current) return;
        const res = await fetchQrToken(sessionId);
        if (!mountedRef.current) return;

        if (res.success && res.data) {
          if (res.data.status !== "ACTIVE" || !res.data.qr) {
            setSession((prev) =>
              prev ? { ...prev, status: res.data!.status } : prev
            );
            return;
          }
          setQrData(res.data.qr);
          scheduleNextTokenFetch(sessionId, res.data.qr);
        } else {
          rotationTimerRef.current = setTimeout(() => {
            if (mountedRef.current) {
              void fetchQrToken(sessionId).then((retry) => {
                if (
                  retry.success &&
                  retry.data?.status === "ACTIVE" &&
                  retry.data.qr &&
                  mountedRef.current
                ) {
                  setQrData(retry.data.qr);
                  scheduleNextTokenFetch(sessionId, retry.data.qr);
                }
              });
            }
          }, 1000);
        }
      }, remainingMs);
    },
    []
  );

  // Smooth linear progress bar synced to server UTC
  useEffect(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (!qrData || session?.status !== "ACTIVE") {
      return;
    }

    const stepMs = qrData.rotationSeconds * 1000;
    const tick = () => {
      const serverNow = Date.now() + clockOffsetRef.current;
      const msLeft = Math.max(0, qrData.expiresAtMs - serverNow);
      const pct = Math.min(100, Math.max(0, (msLeft / stepMs) * 100));
      setProgressPct(pct);
      setSecondsLeft(Math.max(1, Math.ceil(msLeft / 1000)));
      if (mountedRef.current && session?.status === "ACTIVE") {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [qrData, session?.status]);

  // Elapsed session live timer (MM:SS)
  useEffect(() => {
    if (!session?.startedAt) {
      setElapsedText("00:00");
      return;
    }
    const startMs = new Date(session.startedAt).getTime();
    const updateElapsed = () => {
      const diffSec = Math.max(0, Math.floor((Date.now() - startMs) / 1000));
      const mins = String(Math.floor(diffSec / 60)).padStart(2, "0");
      const secs = String(diffSec % 60).padStart(2, "0");
      setElapsedText(`${mins}:${secs}`);
    };
    updateElapsed();
    if (session.status !== "ACTIVE") return;
    const timer = setInterval(updateElapsed, 1000);
    return () => clearInterval(timer);
  }, [session?.startedAt, session?.status]);

  // Lightweight live feed polling
  useEffect(() => {
    if (!session?.id) return;
    void loadFeed(session.id);
    if (session.status === "ENDED" || session.status === "CANCELLED") return;

    const interval = setInterval(() => {
      void loadFeed(session.id);
    }, 2500);

    return () => clearInterval(interval);
  }, [session?.id, session?.status, loadFeed]);

  const handleStartOrResume = useCallback(async () => {
    if (!subjectAssignmentId) return;
    const isPageLeft = () =>
      !mountedRef.current ||
      (typeof document !== "undefined" && document.visibilityState === "hidden");

    if (isPageLeft()) return;
    setStarting(true);
    const gps = await getTeacherGps();
    if (isPageLeft()) {
      if (mountedRef.current) setStarting(false);
      return;
    }
    const res = await startQrSession({
      subjectAssignmentId,
      date,
      isProxy,
      isExtraClass,
      periodCount,
      ...(overrideRoomId ? { overrideRoomId } : {}),
      ...(sessionShift ? { shift: sessionShift } : {}),
      ...gps,
    });
    if (mountedRef.current) setStarting(false);

    if (!res.success || !res.data) {
      if (mountedRef.current) {
        toast.error(res.message || "Could not start attendance session");
      }
      return;
    }

    if (isPageLeft()) {
      if (
        res.data.session.status === "ACTIVE" ||
        res.data.session.status === "PAUSED"
      ) {
        endQrSessionKeepalive(res.data.session.id);
      }
      if (mountedRef.current) {
        setSession({ ...res.data.session, status: "ENDED" });
      }
      return;
    }

    activeSessionRef.current = {
      id: res.data.session.id,
      status: res.data.session.status,
    };
    setSession(res.data.session);
    setQrData(res.data.qr);
    scheduleNextTokenFetch(res.data.session.id, res.data.qr);
    void loadFeed(res.data.session.id);
  }, [
    subjectAssignmentId,
    date,
    isProxy,
    isExtraClass,
    periodCount,
    overrideRoomId,
    sessionShift,
    scheduleNextTokenFetch,
    loadFeed,
  ]);

  useEffect(() => {
    if (rotationTimerRef.current) clearTimeout(rotationTimerRef.current);
    autoEndActiveSession();
    setSession(null);
    setQrData(null);
    setQrSvg("");
    setLiveFeed(null);
    void handleStartOrResume();
  }, [handleStartOrResume, autoEndActiveSession]);

  const handleStatusChange = async (nextStatus: AttendanceSessionStatus) => {
    if (!session) return;
    setUpdatingStatus(true);
    const res = await updateQrSessionStatus(session.id, nextStatus);
    setUpdatingStatus(false);

    if (!res.success) {
      toast.error(res.message);
      return;
    }

    setSession((prev) => (prev ? { ...prev, status: nextStatus } : prev));

    if (nextStatus === "ACTIVE") {
      const tokenRes = await fetchQrToken(session.id);
      if (tokenRes.success && tokenRes.data?.qr) {
        setQrData(tokenRes.data.qr);
        scheduleNextTokenFetch(session.id, tokenRes.data.qr);
      }
      toast.success("Attendance resumed");
    } else {
      if (rotationTimerRef.current) clearTimeout(rotationTimerRef.current);
      toast.success(
        nextStatus === "PAUSED"
          ? "Session paused"
          : nextStatus === "CANCELLED"
            ? "Class marked as cancelled"
            : "Session ended"
      );
    }
    void loadFeed(session.id);
  };

  const handleManualOverride = async (
    studentId: string,
    status: AttendanceStatus
  ) => {
    if (!session) return;
    setOverridingId(studentId);
    const res = await manualOverrideStudent(session.id, { studentId, status });
    setOverridingId(null);

    if (!res.success) {
      toast.error(res.message);
      return;
    }
    await loadFeed(session.id);
  };

  const handleResetDevice = async (studentId: string, name: string) => {
    setResettingId(studentId);
    const res = await resetStudentDevice(studentId);
    setResettingId(null);

    if (!res.success) {
      toast.error(res.message);
      return;
    }
    toast.success(`Device reset for ${name}`);
    if (session) void loadFeed(session.id);
  };

  const filteredRoster = useMemo(() => {
    const roster = liveFeed?.roster ?? [];
    const q = searchQuery.toLowerCase().trim();
    if (!q) return roster;
    return roster.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        (s.roll ?? "").toLowerCase().includes(q)
    );
  }, [liveFeed?.roster, searchQuery]);

  const stats = liveFeed?.stats;
  const presentTotal = (stats?.presentCount ?? 0) + (stats?.lateCount ?? 0);

  return (
    <div className="space-y-4">
      {/* Pinned Live 4-Digit Code Card */}
      <MobileCard className="p-4 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <StatusPill
                tone={
                  session?.status === "ACTIVE"
                    ? "emerald"
                    : session?.status === "PAUSED"
                      ? "amber"
                      : "neutral"
                }
                pulse={session?.status === "ACTIVE"}
              >
                {session?.status === "ACTIVE"
                  ? "Live Open"
                  : session?.status === "PAUSED"
                    ? "Paused"
                    : session?.status === "ENDED"
                      ? "Ended"
                      : "Starting..."}
              </StatusPill>
              {session?.geofenceRequired && (
                <StatusPill tone="indigo">
                  <MapPin className="h-3 w-3 mr-0.5 inline" />
                  {session.teacherGpsActive ? "Teacher GPS" : "Campus GPS"}
                </StatusPill>
              )}
              {session?.startedAt && (
                <StatusPill tone="neutral" className="tabular-nums">
                  <Clock className="h-3 w-3 mr-1 inline" />
                  {elapsedText}
                </StatusPill>
              )}
            </div>
            <p className="text-[12px] text-slate-500 mt-1 truncate">
              {subjectCode} · {departmentCode} · {semesterName}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowQrMode((v) => !v)}
              disabled={session?.status !== "ACTIVE"}
              className={cn(
                "pressable touch-target inline-flex items-center gap-1 rounded-xl border px-2.5 text-[12px] font-semibold disabled:opacity-40",
                showQrMode
                  ? "border-[#3730A3] bg-indigo-50 text-[#3730A3]"
                  : "border-[#E5E7EB] bg-slate-50 text-slate-700"
              )}
              title="Toggle optional QR display"
            >
              <QrCode className="h-4 w-4" />
              QR
            </button>
            <button
              type="button"
              onClick={() => setProjectorMode(true)}
              disabled={!qrData?.code || session?.status !== "ACTIVE"}
              className="pressable touch-target inline-flex items-center gap-1 rounded-xl border border-[#E5E7EB] bg-slate-50 px-2.5 text-[12px] font-semibold text-slate-700 disabled:opacity-40"
            >
              <Maximize2 className="h-4 w-4" />
              Projector
            </button>
          </div>
        </div>

        {/* High-Contrast 4-Digit Rotating Code Box (Zero Flicker) */}
        <div className="relative rounded-2xl bg-slate-900 px-4 py-6 text-white text-center overflow-hidden">
          <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-emerald-400 mb-2">
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            Live Class Code
          </div>

          <div className="text-[52px] sm:text-[60px] font-black tracking-[0.24em] pl-[0.24em] tabular-nums leading-none text-white select-all">
            {qrData?.code ?? (starting ? "••••" : "----")}
          </div>

          {showQrMode && qrSvg && session?.status === "ACTIVE" && (
            <div className="mx-auto mt-4 w-40 h-40 rounded-2xl bg-white p-2.5 shadow-lg">
              <div
                className="w-full h-full [&>svg]:w-full [&>svg]:h-full"
                dangerouslySetInnerHTML={{ __html: qrSvg }}
              />
            </div>
          )}

          {/* Subtle thin linear progress bar */}
          <div className="w-full max-w-[260px] mx-auto mt-5 space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-400 transition-none"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-300 tabular-nums">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Device-locked · {qrData?.graceSeconds ?? 4}s grace
              </span>
              <span>
                {session?.status === "ACTIVE"
                  ? `Refreshes in ${secondsLeft}s`
                  : session?.status ?? ""}
              </span>
            </div>
          </div>

          {session?.status === "PAUSED" && (
            <div className="absolute inset-0 bg-slate-900/85 backdrop-blur-[2px] flex flex-col items-center justify-center p-4">
              <Pause className="h-8 w-8 text-amber-400 mb-1.5" />
              <p className="text-[15px] font-semibold">Session Paused</p>
              <p className="text-[12px] text-slate-300 mt-0.5">
                Tap Resume to accept student check-ins
              </p>
            </div>
          )}

          {(session?.status === "ENDED" || session?.status === "CANCELLED") && (
            <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-[2px] flex flex-col items-center justify-center p-4">
              <CheckCircle2 className="h-8 w-8 text-emerald-400 mb-1.5" />
              <p className="text-[15px] font-semibold">
                {session.status === "CANCELLED" ? "Class Cancelled" : "Session Ended"}
              </p>
              <p className="text-[12px] text-slate-300 mt-0.5">
                {session.status === "CANCELLED"
                  ? "Excluded from student attendance % calculations"
                  : "You can still mark or adjust students manually below"}
              </p>
            </div>
          )}
        </div>

        {/* Flexible Session Options */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Session Options
            </p>
            <button
              type="button"
              disabled={starting}
              onClick={handleStartOrResume}
              className="text-[12px] font-semibold text-[#3730A3] hover:underline disabled:opacity-50"
            >
              {starting ? "Applying..." : "Apply & Restart Session"}
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-[12px]">
            <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isProxy}
                onChange={(e) => setIsProxy(e.target.checked)}
                className="rounded border-slate-300"
              />
              <span className="font-medium text-slate-700">Take as Proxy Teacher</span>
            </label>
            <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isExtraClass}
                onChange={(e) => setIsExtraClass(e.target.checked)}
                className="rounded border-slate-300"
              />
              <span className="font-medium text-slate-700">Extra Class</span>
            </label>
            <select
              value={periodCount}
              onChange={(e) => setPeriodCount(Number(e.target.value) as 1 | 2 | 3)}
              aria-label="Period Weight"
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 font-medium text-slate-700"
            >
              <option value={1}>Period Weight: 1 (Theory)</option>
              <option value={2}>Period Weight: 2 (2-hr Lab)</option>
              <option value={3}>Period Weight: 3 (3-hr Lab)</option>
            </select>
            <select
              value={sessionShift}
              onChange={(e) => setSessionShift(e.target.value as "" | "MORNING" | "DAY")}
              aria-label="Session Shift"
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 font-medium text-slate-700"
            >
              <option value="">Shift: All / Default</option>
              <option value="MORNING">Shift: Morning Only</option>
              <option value="DAY">Shift: Day Only</option>
            </select>
            <select
              value={overrideRoomId}
              onChange={(e) => setOverrideRoomId(e.target.value)}
              aria-label="Change Room (Today Only)"
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 font-medium text-slate-700 sm:col-span-2 lg:col-span-2"
            >
              <option value="">Change Room (Today Only): Default Routine Room</option>
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.roomCode} ({r.buildingName})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Live Counter & Session Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2">
              <p className="text-[11px] font-medium text-emerald-700">Present</p>
              <p className="text-[18px] font-bold text-emerald-800 tabular-nums leading-tight">
                {presentTotal} / {stats?.totalStudents ?? "—"}
              </p>
            </div>
            {stats && stats.flaggedCount > 0 && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2">
                <p className="text-[11px] font-medium text-amber-700 flex items-center gap-1">
                  <ShieldAlert className="h-3 w-3" /> Flagged
                </p>
                <p className="text-[18px] font-bold text-amber-800 tabular-nums leading-tight">
                  {stats.flaggedCount}
                </p>
              </div>
            )}
            {stats && stats.auditWarningsCount > 0 && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2">
                <p className="text-[11px] font-medium text-rose-700 flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3" /> Blocked
                </p>
                <p className="text-[18px] font-bold text-rose-800 tabular-nums leading-tight">
                  {stats.auditWarningsCount}
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            {session?.status === "ACTIVE" && (
              <button
                type="button"
                disabled={updatingStatus}
                onClick={() => handleStatusChange("PAUSED")}
                className="pressable touch-target inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 text-[13px] font-semibold text-amber-800"
              >
                <Pause className="h-4 w-4" />
                Pause
              </button>
            )}
            {session?.status === "PAUSED" && (
              <button
                type="button"
                disabled={updatingStatus}
                onClick={() => handleStatusChange("ACTIVE")}
                className="pressable touch-target inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 text-[13px] font-semibold text-white"
              >
                <Play className="h-4 w-4" />
                Resume
              </button>
            )}
            {session && session.status !== "ENDED" && session.status !== "CANCELLED" && (
              <>
                <button
                  type="button"
                  disabled={updatingStatus}
                  onClick={() => handleStatusChange("CANCELLED")}
                  className="pressable touch-target inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 text-[13px] font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Mark Class Cancelled
                </button>
                <button
                  type="button"
                  disabled={updatingStatus}
                  onClick={() => handleStatusChange("ENDED")}
                  className="pressable touch-target inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 text-[13px] font-semibold text-white"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                  End
                </button>
              </>
            )}
            {(session?.status === "ENDED" || session?.status === "CANCELLED") && (
              <button
                type="button"
                onClick={handleStartOrResume}
                className="pressable touch-target inline-flex items-center gap-1.5 rounded-xl bg-[#3730A3] px-3.5 text-[13px] font-semibold text-white"
              >
                <RefreshCw className="h-4 w-4" />
                Reopen
              </button>
            )}
          </div>
        </div>

        {/* Recent Check-Ins Strip */}
        {liveFeed && liveFeed.recentScans.length > 0 && (
          <div className="pt-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Recent Check-Ins
            </p>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {liveFeed.recentScans.map((scan) => (
                <span
                  key={scan.id}
                  className={cn(
                    "shrink-0 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium",
                    scan.isFlagged
                      ? "bg-amber-50 border-amber-200 text-amber-800"
                      : "bg-emerald-50 border-emerald-200 text-emerald-800"
                  )}
                >
                  <CheckCircle2 className="h-3 w-3" />
                  {scan.roll ? `${scan.roll} · ` : ""}
                  {scan.name.split(" ")[0]}
                </span>
              ))}
            </div>
          </div>
        )}
      </MobileCard>

      {/* Live Roster + Instant Manual Override */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[14px] font-semibold text-slate-900">
            Live Class Roster
          </h3>
          {onSwitchToManual && (
            <button
              type="button"
              onClick={onSwitchToManual}
              className="text-[12px] font-semibold text-[#3730A3]"
            >
              Open Full Manual Sheet →
            </button>
          )}
        </div>

        <div className="relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search student or roll for manual override..."
            className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white pl-9 pr-3 text-[15px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#3730A3]"
          />
        </div>

        {filteredRoster.length === 0 ? (
          <EmptyMobileState
            icon={Users}
            title="No students in roster"
            description="No enrolled students match your filter."
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
            {filteredRoster.map((student) => (
              <div
                key={student.id}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-2xl bg-white border p-3 transition-colors",
                  student.status === "PRESENT"
                    ? "border-emerald-200 bg-emerald-50/30"
                    : student.status === "LATE"
                      ? "border-amber-200 bg-amber-50/30"
                      : student.status === "ABSENT"
                        ? "border-rose-200 bg-rose-50/30"
                        : "border-[#E5E7EB]"
                )}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="text-[14px] font-semibold text-slate-900 truncate">
                      {student.name}
                    </p>
                    {student.markedVia === "WIRELESS_CODE" && (
                      <span className="shrink-0 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
                        LIVE
                      </span>
                    )}
                    {student.markedVia === "QR" && (
                      <span className="shrink-0 rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold text-[#3730A3]">
                        QR
                      </span>
                    )}
                    {student.isFlagged && (
                      <span
                        className="shrink-0 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800"
                        title={student.flagReason ?? "Soft anomaly flag"}
                      >
                        FLAG
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <p className="text-[12px] text-slate-500 tabular-nums">
                      Roll: {student.roll || "—"}
                    </p>
                    {student.hasBoundDevice && (
                      <button
                        type="button"
                        disabled={resettingId === student.id}
                        onClick={() => handleResetDevice(student.id, student.name)}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-[#3730A3]"
                        title="Reset student's primary device"
                      >
                        <Smartphone className="h-3 w-3" />
                        {resettingId === student.id ? "Resetting..." : "Reset Device"}
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {(
                    [
                      {
                        key: "PRESENT",
                        label: "P",
                        activeCls: "bg-emerald-600 text-white border-emerald-600",
                      },
                      {
                        key: "ABSENT",
                        label: "A",
                        activeCls: "bg-rose-600 text-white border-rose-600",
                      },
                      {
                        key: "LATE",
                        label: "L",
                        activeCls: "bg-amber-500 text-white border-amber-500",
                      },
                    ] as const
                  ).map((opt) => {
                    const active = student.status === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={overridingId === student.id}
                        onClick={() => handleManualOverride(student.id, opt.key)}
                        className={cn(
                          "pressable h-10 w-10 rounded-xl border text-[12px] font-bold transition-colors",
                          active
                            ? opt.activeCls
                            : "bg-slate-50 text-slate-600 border-slate-200"
                        )}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Full-Screen Classroom Projector Mode */}
      {projectorMode && (
        <div className="fixed inset-0 z-50 bg-slate-950 text-white flex flex-col justify-between p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">{subjectName}</h2>
              <p className="text-sm text-slate-400">
                {subjectCode} · {departmentCode} · {semesterName}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-500/20 border border-emerald-400/30 px-4 py-2 text-right">
                <p className="text-xs text-emerald-300">Live Attendance</p>
                <p className="text-xl font-bold text-emerald-200 tabular-nums">
                  {presentTotal} / {stats?.totalStudents ?? "—"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setProjectorMode(false)}
                className="pressable inline-flex items-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 px-4 py-2.5 text-sm font-semibold"
              >
                <Minimize2 className="h-4 w-4" />
                Exit
              </button>
            </div>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center gap-6">
            <div className="text-center">
              <p className="text-sm uppercase tracking-widest text-emerald-400 font-semibold mb-2">
                Enter Attendance Code
              </p>
              <div className="text-[96px] sm:text-[140px] font-black tracking-[0.22em] pl-[0.22em] tabular-nums leading-none">
                {qrData?.code ?? "----"}
              </div>
            </div>

            {showQrMode && qrSvg && (
              <div className="w-56 h-56 rounded-3xl bg-white p-4 shadow-2xl">
                <div
                  className="w-full h-full [&>svg]:w-full [&>svg]:h-full"
                  dangerouslySetInnerHTML={{ __html: qrSvg }}
                />
              </div>
            )}

            <div className="w-72 sm:w-96 space-y-2">
              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-none"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <p className="text-center text-sm text-slate-300 tabular-nums">
                Refreshes every {qrData?.rotationSeconds ?? 15}s ({secondsLeft}s)
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
