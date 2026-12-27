"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  Flashlight,
  FlashlightOff,
  Loader2,
  MapPin,
  RefreshCw,
  X,
} from "lucide-react";

import { getDeviceFingerprintHash } from "@/lib/device-fingerprint";
import {
  fetchAttendanceConfig,
  verifyQrScan,
} from "@/services/attendance/attendanceClient";
import { ScanVerifyResponse } from "@/types/attendance";
import { cn } from "@/lib/utils";

interface Props {
  open: boolean;
  onClose: () => void;
}

type ScannerPhase =
  | "initializing"
  | "scanning"
  | "verifying"
  | "success"
  | "error";

interface BarcodeDetectorLike {
  detect(source: ImageBitmapSource): Promise<Array<{ rawValue?: string }>>;
}

export default function StudentQRScannerModal({ open, onClose }: Props) {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const zxingControlsRef = useRef<{ stop: () => void } | null>(null);
  const rafRef = useRef<number | null>(null);
  const processingRef = useRef<boolean>(false);
  const scanRunIdRef = useRef<number>(0);
  const geofenceRequiredRef = useRef<boolean>(false);
  const coordsRef = useRef<{
    latitude: number;
    longitude: number;
    accuracy?: number;
  } | null>(null);

  const [phase, setPhase] = useState<ScannerPhase>("initializing");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [successData, setSuccessData] = useState<ScanVerifyResponse | null>(
    null
  );
  const [torchSupported, setTorchSupported] = useState<boolean>(false);
  const [torchOn, setTorchOn] = useState<boolean>(false);
  const [gpsError, setGpsError] = useState<string>("");

  const stopCamera = useCallback(() => {
    scanRunIdRef.current += 1;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (zxingControlsRef.current) {
      try {
        zxingControlsRef.current.stop();
      } catch {
        // ignore stop errors
      }
      zxingControlsRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setTorchOn(false);
    setTorchSupported(false);
  }, []);

  const requestLocationIfNeeded = useCallback(async (required: boolean) => {
    if (!required || typeof navigator === "undefined" || !navigator.geolocation) {
      return null;
    }
    return new Promise<{
      latitude: number;
      longitude: number;
      accuracy?: number;
    } | null>((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const c = {
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
          };
          coordsRef.current = c;
          setGpsError("");
          resolve(c);
        },
          () => {
            setGpsError(
              "Location is turned off or blocked. Enable GPS in browser settings to verify campus proximity."
            );
            resolve(null);
          },
          { enableHighAccuracy: true, timeout: 6000, maximumAge: 0 }
        );
      }
    );
  }, []);

  const handleDetectedToken = useCallback(
    async (rawToken: string) => {
      if (processingRef.current) return;
      const trimmed = rawToken.trim();
      if (!trimmed.startsWith("v1.")) return;

      processingRef.current = true;
      stopCamera();
      setPhase("verifying");

      try {
        const [deviceHash, latestCoords] = await Promise.all([
          getDeviceFingerprintHash(),
          coordsRef.current
            ? Promise.resolve(coordsRef.current)
            : requestLocationIfNeeded(geofenceRequiredRef.current),
        ]);

        const res = await verifyQrScan({
          token: trimmed,
          deviceHash,
          ...(latestCoords ?? {}),
        });

        if (!res.success || !res.data) {
          setErrorMessage(
            res.message || "Could not verify attendance. Please try again."
          );
          setPhase("error");
          return;
        }

        setSuccessData(res.data);
        setPhase("success");
        router.refresh();
      } catch {
        setErrorMessage("Network error while verifying QR code.");
        setPhase("error");
      }
    },
    [requestLocationIfNeeded, router, stopCamera]
  );

  const startScanner = useCallback(async () => {
    stopCamera();
    const runId = ++scanRunIdRef.current;
    processingRef.current = false;
    setErrorMessage("");
    setSuccessData(null);
    setPhase("initializing");

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia
    ) {
      setErrorMessage(
        "Camera access is not supported in this browser. Please open in Chrome or Safari over HTTPS."
      );
      setPhase("error");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      if (runId !== scanRunIdRef.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }

      streamRef.current = stream;

      const track = stream.getVideoTracks()[0];
      if (track && typeof track.getCapabilities === "function") {
        const caps = track.getCapabilities() as MediaTrackCapabilities & {
          torch?: boolean;
        };
        if (caps.torch) {
          setTorchSupported(true);
        }
      }

      const videoEl = videoRef.current;
      if (!videoEl) {
        stopCamera();
        return;
      }

      videoEl.srcObject = stream;
      await videoEl.play();
      if (runId !== scanRunIdRef.current) {
        stopCamera();
        return;
      }
      setPhase("scanning");

      // Prefer native hardware-accelerated BarcodeDetector when available
      const BarcodeDetectorCtor = (
        window as unknown as {
          BarcodeDetector?: new (opts: {
            formats: string[];
          }) => BarcodeDetectorLike;
        }
      ).BarcodeDetector;

      if (BarcodeDetectorCtor) {
        const detector = new BarcodeDetectorCtor({ formats: ["qr_code"] });
        const scanFrame = async () => {
          if (
            processingRef.current ||
            runId !== scanRunIdRef.current ||
            !videoRef.current
          ) {
            return;
          }
          try {
            if (videoRef.current.readyState >= 2) {
              const barcodes = await detector.detect(videoRef.current);
              if (barcodes.length > 0 && barcodes[0]?.rawValue) {
                await handleDetectedToken(barcodes[0].rawValue);
                return;
              }
            }
          } catch {
            // Continue scanning on transient frame decode error
          }
          if (!processingRef.current && runId === scanRunIdRef.current) {
            rafRef.current = requestAnimationFrame(() => {
              void scanFrame();
            });
          }
        };
        rafRef.current = requestAnimationFrame(() => {
          void scanFrame();
        });
      } else {
        // Smooth fallback via @zxing/browser for iOS Safari / Firefox
        const { BrowserQRCodeReader } = await import("@zxing/browser");
        if (runId !== scanRunIdRef.current) return;
        const reader = new BrowserQRCodeReader();
        const controls = await reader.decodeFromStream(
          stream,
          videoEl,
          (result) => {
            if (result && !processingRef.current && runId === scanRunIdRef.current) {
              void handleDetectedToken(result.getText());
            }
          }
        );
        if (runId !== scanRunIdRef.current) {
          controls.stop();
          return;
        }
        zxingControlsRef.current = controls;
      }
    } catch {
      if (runId !== scanRunIdRef.current) return;
      setErrorMessage(
        "Camera permission denied or unavailable. Please allow camera access and try again."
      );
      setPhase("error");
    }
  }, [handleDetectedToken, stopCamera]);

  useEffect(() => {
    if (!open) {
      coordsRef.current = null;
      stopCamera();
      return;
    }

    coordsRef.current = null;
    let cancelled = false;
    void fetchAttendanceConfig().then((res) => {
      if (cancelled) return;
      const geo = Boolean(res.data?.geofenceEnabled);
      geofenceRequiredRef.current = geo;
      if (geo) {
        void requestLocationIfNeeded(true);
      }
    });

    void startScanner();

    return () => {
      cancelled = true;
      stopCamera();
    };
  }, [open, requestLocationIfNeeded, startScanner, stopCamera]);

  const toggleTorch = async () => {
    const track = streamRef.current?.getVideoTracks()[0];
    if (!track) return;
    try {
      const next = !torchOn;
      await track.applyConstraints({
        advanced: [{ torch: next } as MediaTrackConstraintSet],
      });
      setTorchOn(next);
    } catch {
      // Ignore if device refuses torch constraint
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 text-white flex flex-col">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/10">
        <div>
          <h2 className="text-[16px] font-bold">Scan Attendance QR</h2>
          <p className="text-[12px] text-slate-400">
            Point your camera at the classroom QR code
          </p>
        </div>

        <div className="flex items-center gap-2">
          {torchSupported && phase === "scanning" && (
            <button
              type="button"
              onClick={toggleTorch}
              aria-label="Toggle flashlight"
              className="pressable flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white"
            >
              {torchOn ? (
                <FlashlightOff className="h-5 w-5 text-amber-400" />
              ) : (
                <Flashlight className="h-5 w-5" />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close scanner"
            className="pressable flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Geofence Warning Banner (if enabled & blocked) */}
      {gpsError && (
        <div className="mx-4 mt-3 rounded-xl bg-amber-500/20 border border-amber-400/30 px-3.5 py-2.5 flex items-start gap-2.5 text-[12px] text-amber-200">
          <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-amber-300" />
          <span>{gpsError}</span>
        </div>
      )}

      {/* Main Viewfinder / Result Area */}
      <div className="flex-1 relative flex items-center justify-center p-5 overflow-hidden">
        {(phase === "initializing" || phase === "scanning") && (
          <div className="relative w-full max-w-sm aspect-[3/4] rounded-3xl overflow-hidden bg-black border border-white/15 shadow-2xl">
            <video
              ref={videoRef}
              playsInline
              muted
              className="w-full h-full object-cover"
            />

            {/* Minimal Viewfinder Overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="relative w-56 h-56 rounded-2xl border-2 border-white/30">
                <span className="absolute -top-0.5 -left-0.5 h-7 w-7 border-t-4 border-l-4 border-emerald-400 rounded-tl-xl" />
                <span className="absolute -top-0.5 -right-0.5 h-7 w-7 border-t-4 border-r-4 border-emerald-400 rounded-tr-xl" />
                <span className="absolute -bottom-0.5 -left-0.5 h-7 w-7 border-b-4 border-l-4 border-emerald-400 rounded-bl-xl" />
                <span className="absolute -bottom-0.5 -right-0.5 h-7 w-7 border-b-4 border-r-4 border-emerald-400 rounded-br-xl" />
                <div className="absolute inset-x-3 top-1/2 h-0.5 bg-emerald-400/80 shadow-[0_0_12px_rgba(52,211,153,0.9)] animate-pulse" />
              </div>
            </div>

            {phase === "initializing" && (
              <div className="absolute inset-0 bg-slate-950/75 flex flex-col items-center justify-center gap-2">
                <Camera className="h-8 w-8 text-slate-300 animate-pulse" />
                <p className="text-[13px] text-slate-300">Starting camera...</p>
              </div>
            )}
          </div>
        )}

        {phase === "verifying" && (
          <div className="flex flex-col items-center gap-3 text-center">
            <Loader2 className="h-12 w-12 text-emerald-400 animate-spin" />
            <p className="text-[16px] font-semibold">Verifying attendance...</p>
            <p className="text-[13px] text-slate-400">
              Checking token &amp; device lock
            </p>
          </div>
        )}

        {phase === "success" && successData && (
          <div className="w-full max-w-sm rounded-3xl bg-white text-slate-900 p-6 text-center space-y-4 shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <div>
              <span
                className={cn(
                  "inline-block rounded-full px-3 py-1 text-[12px] font-bold",
                  successData.alreadyMarked
                    ? "bg-indigo-50 text-[#3730A3]"
                    : "bg-emerald-100 text-emerald-700"
                )}
              >
                {successData.alreadyMarked
                  ? "Already Recorded"
                  : "Marked Present"}
              </span>
              <h3 className="text-[20px] font-bold mt-2">
                {successData.subjectName}
              </h3>
              <p className="text-[13px] text-slate-500 mt-0.5">
                {successData.subjectCode} · {successData.teacherName}
              </p>
            </div>
            <p className="text-[12px] text-slate-500 tabular-nums">
              Recorded at{" "}
              {new Date(successData.scannedAt).toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
              })}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="pressable h-12 w-full rounded-xl bg-[#3730A3] text-[15px] font-semibold text-white"
            >
              Done
            </button>
          </div>
        )}

        {phase === "error" && (
          <div className="w-full max-w-sm rounded-3xl bg-white text-slate-900 p-6 text-center space-y-4 shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-100 text-rose-600">
              <AlertCircle className="h-9 w-9" />
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-slate-900">
                Scan Not Accepted
              </h3>
              <p className="text-[14px] text-slate-600 mt-1.5 leading-relaxed">
                {errorMessage}
              </p>
            </div>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="pressable h-11 flex-1 rounded-xl border border-[#E5E7EB] bg-slate-50 text-[14px] font-semibold text-slate-700"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => void startScanner()}
                className="pressable inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#3730A3] text-[14px] font-semibold text-white"
              >
                <RefreshCw className="h-4 w-4" />
                Scan Again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
