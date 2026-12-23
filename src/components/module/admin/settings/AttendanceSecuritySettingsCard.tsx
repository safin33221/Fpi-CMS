"use client";

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { MapPin, QrCode, Save, Smartphone } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  fetchAttendanceConfig,
  updateAttendanceConfig,
} from "@/services/attendance/attendanceClient";
import { AttendanceConfigData } from "@/types/attendance";

export default function AttendanceSecuritySettingsCard() {
  const [config, setConfig] = useState<AttendanceConfigData | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    void fetchAttendanceConfig().then((res) => {
      if (res.success && res.data) {
        setConfig(res.data);
      }
    });
  }, []);

  const handleSave = async () => {
    if (!config) return;
    setSaving(true);
    const res = await updateAttendanceConfig({
      campusLatitude: Number(config.campusLatitude),
      campusLongitude: Number(config.campusLongitude),
      geofenceRadiusMeters: Number(config.geofenceRadiusMeters),
      geofenceEnabled: config.geofenceEnabled,
      strictDeviceBinding: config.strictDeviceBinding,
      qrRotationSeconds: Number(config.qrRotationSeconds),
      graceWindowSeconds: Number(config.graceWindowSeconds),
    });
    setSaving(false);

    if (!res.success) {
      toast.error(res.message);
      return;
    }
    if (res.data) setConfig(res.data);
    toast.success("QR Attendance security settings saved");
  };

  if (!config) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <QrCode className="h-4 w-4 text-primary" />
          Dynamic QR Attendance &amp; Geofencing
        </CardTitle>
        <CardDescription>
          Configure anti-proxy QR rotation, device binding, and campus GPS
          verification
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex items-center justify-between rounded-lg border p-3 cursor-pointer">
            <div className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Campus Geofencing</p>
                <p className="text-xs text-muted-foreground">
                  Require student GPS within campus radius
                </p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={config.geofenceEnabled}
              onChange={(e) =>
                setConfig({ ...config, geofenceEnabled: e.target.checked })
              }
              className="h-4 w-4 accent-primary"
            />
          </label>

          <label className="flex items-center justify-between rounded-lg border p-3 cursor-pointer">
            <div className="flex items-center gap-2.5">
              <Smartphone className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Strict Device Binding</p>
                <p className="text-xs text-muted-foreground">
                  Lock student account to primary phone
                </p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={config.strictDeviceBinding}
              onChange={(e) =>
                setConfig({ ...config, strictDeviceBinding: e.target.checked })
              }
              className="h-4 w-4 accent-primary"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">
              Campus Latitude
            </label>
            <Input
              type="number"
              step="0.0001"
              value={config.campusLatitude}
              onChange={(e) =>
                setConfig({
                  ...config,
                  campusLatitude: parseFloat(e.target.value) || 0,
                })
              }
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">
              Campus Longitude
            </label>
            <Input
              type="number"
              step="0.0001"
              value={config.campusLongitude}
              onChange={(e) =>
                setConfig({
                  ...config,
                  campusLongitude: parseFloat(e.target.value) || 0,
                })
              }
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">
              Safe Radius (meters, 50–200)
            </label>
            <Input
              type="number"
              min={50}
              max={200}
              value={config.geofenceRadiusMeters}
              onChange={(e) =>
                setConfig({
                  ...config,
                  geofenceRadiusMeters: parseInt(e.target.value, 10) || 100,
                })
              }
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">
              Live Code Rotation Cycle (seconds, 10–30)
            </label>
            <Input
              type="number"
              min={10}
              max={30}
              value={config.qrRotationSeconds}
              onChange={(e) =>
                setConfig({
                  ...config,
                  qrRotationSeconds: parseInt(e.target.value, 10) || 15,
                })
              }
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">
              Grace Window (seconds, 2–8)
            </label>
            <Input
              type="number"
              min={2}
              max={8}
              value={config.graceWindowSeconds}
              onChange={(e) =>
                setConfig({
                  ...config,
                  graceWindowSeconds: parseInt(e.target.value, 10) || 4,
                })
              }
            />
          </div>
        </div>

        <div className="flex justify-end">
          <Button onClick={handleSave} disabled={saving} size="sm">
            <Save className="h-4 w-4 mr-1.5" />
            {saving ? "Saving..." : "Save QR Settings"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
