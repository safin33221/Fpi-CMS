"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import QRCode from "qrcode";
import { toast } from "react-hot-toast";
import {
  AlertTriangle,
  CheckCircle2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  QrCode,
  RefreshCw,
  Search,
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
import { AttendanceStatus } from "@/types/teacher-dashboard";
import { cn } from "@/lib/utils";

interface Props {
  subjectAssignmentId: string;
  date: string;
  subjectName: string;
  subjectCode: string;
  departmentCode: string;
  semesterName: string;
  onSwitchToManual?: () => void;
}

export default function TeacherLiveQrPanel({
  subjectAssignmentId,
  date,
  subjectName,
  subjectCode,
  departmentCode,
  semesterName,
  onSwitchToManual,
}: Props) {
  const [session, setSession] = useState<QrAttendanceSession | null>(null);
  const [qrData, setQrData] = useState<QrTokenPayload | null>(null);
  const [qrSvg, setQrSvg] = useState<string>("");
  const [liveFeed, setLiveFeed] = useState<LiveFeedResponse | null>(null);
  const [starting, setStarting] = useState<boolean>(false);
  const [updatingStatus, setUpdatingStatus] = useState<boolean>(false);
  const [projectorMode, setProjectorMode] = useState<boolean>(false);
  const [progressPct, setProgressPct] = useState<number>(100);
  const [secondsLeft, setSecondsLeft] = useState<number>(7);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [overridingId, setOverridingId] = useState<string | null>(null);
  const [resettingId, setResettingId] = useState<string | null>(null);

  const clockOffsetRef = useRef<number>(0);
  const rotationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number | null>(null);
  const mountedRef = useRef<boolean>(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (rotationTimerRef.current) clearTimeout(rotationTimerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Render QR SVG silently in memory without unmounting the container
  useEffect(() => {
    if (!qrData?.token) return;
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
      .catch(() => {
        // Keep previous SVG on transient render error
      });
    return () => {
      cancelled = true;
    };
  }, [qrData?.token]);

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
          // Silent retry after 1s on transient network hiccup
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

  // Smooth progress ring/bar animation synced to server UTC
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

  // Lightweight live feed polling while session is open
  useEffect(() => {
    if (!session?.id) return;
    void loadFeed(session.id);
    if (session.status === "ENDED") return;

    const interval = setInterval(() => {
      void loadFeed(session.id);
    }, 2500);

    return () => clearInterval(interval);
  }, [session?.id, session?.status, loadFeed]);

  const handleStartOrResume = useCallback(async () => {
    if (!subjectAssignmentId) return;
    setStarting(true);
    const res = await startQrSession({ subjectAssignmentId, date });
    setStarting(false);

    if (!res.success || !res.data) {
      toast.error(res.message || "Could not start QR session");
      return;
    }

    setSession(res.data.session);
    setQrData(res.data.qr);
    scheduleNextTokenFetch(res.data.session.id, res.data.qr);
    void loadFeed(res.data.session.id);
  }, [subjectAssignmentId, date, scheduleNextTokenFetch, loadFeed]);

  // Auto-launch session when class/date changes
  useEffect(() => {
    if (rotationTimerRef.current) clearTimeout(rotationTimerRef.current);
    setSession(null);
    setQrData(null);
    setQrSvg("");
    setLiveFeed(null);
    void handleStartOrResume();
  }, [handleStartOrResume]);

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
      toast.success("QR session resumed");
    } else {
      if (rotationTimerRef.current) clearTimeout(rotationTimerRef.current);
      toast.success(
        nextStatus === "PAUSED" ? "Session paused" : "Session ended"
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
      {/* Main QR Card */}
      <MobileCard className="p-4 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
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
                  ? "Live QR Active"
                  : session?.status === "PAUSED"
                    ? "Paused"
                    : session?.status === "ENDED"
                      ? "Session Ended"
                      : "Starting..."}
              </StatusPill>
              {session?.geofenceRequired && (
                <StatusPill tone="indigo">GPS On</StatusPill>
              )}
            </div>
            <p className="text-[12px] text-slate-500 mt-1 truncate">
              {subjectCode} · {departmentCode} · {semesterName}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setProjectorMode(true)}
            disabled={!qrSvg || session?.status !== "ACTIVE"}
            aria-label="Open Projector Mode"
            className="pressable touch-target inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-slate-50 px-3 text-[12px] font-semibold text-slate-700 disabled:opacity-40"
          >
            <Maximize2 className="h-4 w-4" />
            Projector
          </button>
        </div>

        {/* Zero-Flicker QR Display Container */}
        <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-900 px-4 py-5 text-white">
          <div className="relative w-full max-w-[260px] aspect-square rounded-2xl bg-white p-4 shadow-lg flex items-center justify-center">
            {qrSvg ? (
              <div
                className="w-full h-full [&>svg]:w-full [&>svg]:h-full transition-opacity duration-150"
                dangerouslySetInnerHTML={{ __html: qrSvg }}
              />
            ) : (
              <div className="flex flex-col items-center gap-2 text-slate-400">
                <QrCode className="h-12 w-12 animate-pulse" />
                <span className="text-[12px] font-medium">
                  {starting ? "Generating secure QR..." : "Ready"}
                </span>
              </div>
            )}

            {session?.status === "PAUSED" && (
              <div className="absolute inset-0 rounded-2xl bg-slate-900/80 backdrop-blur-[2px] flex flex-col items-center justify-center text-white p-4 text-center">
                <Pause className="h-8 w-8 text-amber-400 mb-1.5" />
                <p className="text-[14px] font-semibold">Session Paused</p>
                <p className="text-[11px] text-slate-300 mt-0.5">
                  Tap Resume to accept scans again
                </p>
              </div>
            )}

            {session?.status === "ENDED" && (
              <div className="absolute inset-0 rounded-2xl bg-slate-900/85 backdrop-blur-[2px] flex flex-col items-center justify-center text-white p-4 text-center">
                <CheckCircle2 className="h-8 w-8 text-emerald-400 mb-1.5" />
                <p className="text-[14px] font-semibold">Session Ended</p>
                <p className="text-[11px] text-slate-300 mt-0.5">
                  You can still adjust students manually below
                </p>
              </div>
            )}
          </div>

          {/* Ultra-clean linear rotation rhythm bar */}
          <div className="w-full max-w-[260px] mt-3.5 space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-400 transition-none"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-300 tabular-nums">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Anti-proxy dynamic token
              </span>
              <span>
                {session?.status === "ACTIVE" ? `Refreshes in ${secondsLeft}s` : session?.status ?? ""}
              </span>
            </div>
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
            {stats && stats.auditWarningsCount > 0 && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2">
                <p className="text-[11px] font-medium text-amber-700 flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3" /> Blocked
                </p>
                <p className="text-[18px] font-bold text-amber-800 tabular-nums leading-tight">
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
            {session && session.status !== "ENDED" && (
              <button
                type="button"
                disabled={updatingStatus}
                onClick={() => handleStatusChange("ENDED")}
                className="pressable touch-target inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 text-[13px] font-semibold text-white"
              >
                <Square className="h-3.5 w-3.5 fill-current" />
                End
              </button>
            )}
            {session?.status === "ENDED" && (
              <button
                type="button"
                onClick={handleStartOrResume}
                className="pressable touch-target inline-flex items-center gap-1.5 rounded-xl bg-[#3730A3] px-3.5 text-[13px] font-semibold text-white"
              >
                <RefreshCw className="h-4 w-4" />
                New QR
              </button>
            )}
          </div>
        </div>

        {/* Recent Live Scans Strip */}
        {liveFeed && liveFeed.recentScans.length > 0 && (
          <div className="pt-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Recent Scans
            </p>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {liveFeed.recentScans.map((scan) => (
                <span
                  key={scan.id}
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-medium text-emerald-800"
                >
                  <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                  {scan.roll ? `${scan.roll} · ` : ""}
                  {scan.name.split(" ")[0]}
                </span>
              ))}
            </div>
          </div>
        )}
      </MobileCard>

      {/* Live Roster + Manual Fallback */}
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
            placeholder="Search student or roll for manual fallback..."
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
                  "flex items-center justify-between gap-2 rounded-2xl bg-white border p-3",
                  student.status === "PRESENT"
                    ? "border-emerald-200 bg-emerald-50/20"
                    : student.status === "LATE"
                      ? "border-amber-200 bg-amber-50/20"
                      : student.status === "ABSENT"
                        ? "border-rose-200 bg-rose-50/20"
                        : "border-[#E5E7EB]"
                )}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="text-[14px] font-semibold text-slate-900 truncate">
                      {student.name}
                    </p>
                    {student.markedVia === "QR" && (
                      <span className="shrink-0 rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold text-[#3730A3]">
                        QR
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
                        title="Reset student's bound phone"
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

          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="w-72 h-72 sm:w-96 sm:h-96 rounded-3xl bg-white p-6 shadow-2xl flex items-center justify-center">
              {qrSvg && (
                <div
                  className="w-full h-full [&>svg]:w-full [&>svg]:h-full"
                  dangerouslySetInnerHTML={{ __html: qrSvg }}
                />
              )}
            </div>
            <div className="w-72 sm:w-96 mt-5 space-y-2">
              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-none"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <p className="text-center text-sm text-slate-300 tabular-nums">
                Scan with FPI Campus App · Auto-refreshes every{" "}
                {qrData?.rotationSeconds ?? 7}s ({secondsLeft}s)
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
