"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MapPin,
  RefreshCw,
} from "lucide-react";

import { BottomSheet } from "@/components/mobile/BottomSheet";
import { getDeviceFingerprintHash } from "@/lib/device-fingerprint";
import { submitWirelessAttendance } from "@/services/attendance/attendanceClient";
import {
  ScanVerifyResponse,
  StudentActiveSessionItem,
} from "@/types/attendance";
import { cn } from "@/lib/utils";

interface Props {
  session: StudentActiveSessionItem | null;
  onClose: () => void;
  onSubmitted?: () => void;
}

export default function StudentCheckInSheet({
  session,
  onClose,
  onSubmitted,
}: Props) {
  const router = useRouter();
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [digits, setDigits] = useState<string[]>(["", "", "", ""]);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successData, setSuccessData] = useState<ScanVerifyResponse | null>(null);
  const [gpsStatus, setGpsStatus] = useState<
    "idle" | "locating" | "ready" | "denied"
  >("idle");
  const [coords, setCoords] = useState<{
    latitude: number;
    longitude: number;
    accuracy?: number;
  } | null>(null);

  const captureGps = useCallback(async () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGpsStatus("denied");
      return null;
    }
    setGpsStatus("locating");
    return new Promise<{
      latitude: number;
      longitude: number;
      accuracy?: number;
    } | null>((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const next = {
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
          };
          setCoords(next);
          setGpsStatus("ready");
          resolve(next);
        },
        () => {
          setGpsStatus("denied");
          resolve(null);
        },
        { enableHighAccuracy: true, timeout: 6000, maximumAge: 0 }
      );
    });
  }, []);

  useEffect(() => {
    if (!session) {
      setDigits(["", "", "", ""]);
      setErrorMsg("");
      setSuccessData(null);
      setSubmitting(false);
      setCoords(null);
      setGpsStatus("idle");
      return;
    }
    setDigits(["", "", "", ""]);
    setErrorMsg("");
    setSuccessData(null);
    setCoords(null);
    setGpsStatus("idle");
    if (session.geofenceRequired) {
      void captureGps();
    }
    setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 120);
  }, [session, captureGps]);

  const handleSubmitCode = useCallback(
    async (fullCode: string) => {
      if (!session || submitting) return;
      if (!/^\d{4}$/.test(fullCode)) return;

      setSubmitting(true);
      setErrorMsg("");

      const [deviceHash, latestGps] = await Promise.all([
        getDeviceFingerprintHash(),
        coords
          ? Promise.resolve(coords)
          : session.geofenceRequired
            ? captureGps()
            : Promise.resolve(null),
      ]);

      const res = await submitWirelessAttendance({
        sessionId: session.sessionId,
        code: fullCode,
        deviceHash,
        ...(latestGps ?? {}),
      });

      setSubmitting(false);

      if (!res.success || !res.data) {
        setErrorMsg(res.message || "Could not mark attendance. Try again.");
        setDigits(["", "", "", ""]);
        setTimeout(() => inputRefs.current[0]?.focus(), 50);
        return;
      }

      setSuccessData(res.data);
      onSubmitted?.();
      router.refresh();
    },
    [session, submitting, coords, captureGps, onSubmitted, router]
  );

  const handleDigitChange = (index: number, raw: string) => {
    const cleaned = raw.replace(/\D/g, "");
    if (!cleaned) {
      const next = [...digits];
      next[index] = "";
      setDigits(next);
      return;
    }

    // Handle paste of 4 digits into first box
    if (cleaned.length >= 4) {
      const sliced = cleaned.slice(0, 4).split("");
      setDigits(sliced);
      inputRefs.current[3]?.focus();
      void handleSubmitCode(sliced.join(""));
      return;
    }

    const char = cleaned[cleaned.length - 1]!;
    const next = [...digits];
    next[index] = char;
    setDigits(next);

    if (index < 3) {
      inputRefs.current[index + 1]?.focus();
    } else {
      const full = next.join("");
      if (/^\d{4}$/.test(full)) {
        void handleSubmitCode(full);
      }
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <BottomSheet
      open={Boolean(session)}
      onClose={onClose}
      title={session?.subjectName ?? "Mark Attendance"}
      subtitle={
        session
          ? `${session.subjectCode} · ${session.teacherName}`
          : undefined
      }
    >
      {successData ? (
        <div className="py-4 text-center space-y-4">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <div>
            <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-[12px] font-bold text-emerald-700">
              {successData.alreadyMarked
                ? "Already Marked Present"
                : "Marked Present"}
            </span>
            <h3 className="text-[18px] font-bold text-slate-900 mt-2">
              {successData.subjectName}
            </h3>
            <p className="text-[12px] text-slate-500 mt-1 tabular-nums">
              Recorded at{" "}
              {new Date(successData.scannedAt).toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
              })}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="pressable h-12 w-full rounded-xl bg-[#3730A3] text-[15px] font-semibold text-white"
          >
            Done
          </button>
        </div>
      ) : (
        <div className="space-y-5 pb-2">
          {/* GPS Status Pill */}
          {session?.geofenceRequired && (
            <div
              className={cn(
                "flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-[12px]",
                gpsStatus === "ready"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : gpsStatus === "denied"
                    ? "border-amber-200 bg-amber-50 text-amber-800"
                    : "border-slate-200 bg-slate-50 text-slate-700"
              )}
            >
              <span className="inline-flex items-center gap-1.5 font-medium">
                <MapPin className="h-4 w-4 shrink-0" />
                {gpsStatus === "ready"
                  ? `Classroom GPS ready (±${Math.round(coords?.accuracy ?? 0)}m)`
                  : gpsStatus === "denied"
                    ? "Location permission denied — enable GPS to check in"
                    : "Checking classroom proximity..."}
              </span>
              {gpsStatus === "denied" && (
                <button
                  type="button"
                  onClick={() => void captureGps()}
                  className="shrink-0 font-semibold underline"
                >
                  Retry
                </button>
              )}
            </div>
          )}

          {/* 4-Digit OTP Numeric Input */}
          <div className="space-y-2.5 text-center">
            <p className="text-[13px] font-medium text-slate-600">
              Enter the 4-digit code shown by your teacher
            </p>
            <div className="flex items-center justify-center gap-3">
              {digits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete="one-time-code"
                  maxLength={idx === 0 ? 4 : 1}
                  value={digit}
                  disabled={submitting}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  className={cn(
                    "h-16 w-14 rounded-2xl border-2 bg-slate-50 text-center text-[28px] font-extrabold text-slate-900 tabular-nums outline-none transition-colors",
                    digit
                      ? "border-[#3730A3] bg-indigo-50/40"
                      : "border-[#E5E7EB] focus:border-[#3730A3]"
                  )}
                />
              ))}
            </div>
          </div>

          {errorMsg && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 flex items-start gap-2 text-[13px] text-rose-700">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="button"
            disabled={submitting || digits.join("").length < 4}
            onClick={() => void handleSubmitCode(digits.join(""))}
            className="pressable flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#3730A3] text-[15px] font-semibold text-white disabled:opacity-50"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Verifying...
              </>
            ) : (
              <>
                <RefreshCw className="h-4 w-4 hidden" />
                Confirm Present
              </>
            )}
          </button>
        </div>
      )}
    </BottomSheet>
  );
}
