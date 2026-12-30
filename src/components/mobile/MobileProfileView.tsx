"use client";

import {
  Bell,
  Building2,
  IdCard,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";

import {
  MobileCard,
  MobileListTile,
  SectionHeader,
  StatusPill,
} from "@/components/mobile/MobilePrimitives";
import LogoutButton from "@/components/shared/logoutButton";
import { IUser } from "@/types/user";
import { UserRole } from "@/types/enum";

interface Props {
  user: IUser;
}

export default function MobileProfileView({ user }: Props) {
  const isStudent = user.role === UserRole.STUDENT;
  const student = user.student;
  const teacher = user.teacher;

  const initials = (user.name || "FPI")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="space-y-5">
      {/* Digital Institutional ID Card */}
      <div className="relative overflow-hidden rounded-3xl bg-[#3730A3] text-white p-5 shadow-md">
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/15">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-200">
              Feni Polytechnic Institute
            </p>
            <p className="text-[13px] font-semibold text-white mt-0.5">
              {isStudent ? "Digital Student ID" : "Faculty Identity Card"}
            </p>
          </div>
          <IdCard className="h-6 w-6 text-indigo-200 shrink-0" />
        </div>

        <div className="flex items-center gap-3.5 py-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 border border-white/25 text-[18px] font-bold text-white">
            {initials || "FP"}
          </div>
          <div className="min-w-0">
            <h2 className="text-[18px] font-bold leading-snug truncate">
              {user.name}
            </h2>
            <p className="text-[13px] text-indigo-100 truncate">
              {isStudent
                ? student?.department?.name ?? "Polytechnic Student"
                : teacher?.designation ?? "Faculty Member"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/15 text-[12px]">
          {isStudent ? (
            <>
              <div>
                <p className="text-indigo-200 text-[11px]">Board Roll</p>
                <p className="font-bold text-[14px] tabular-nums mt-0.5">
                  {student?.roll || "—"}
                </p>
              </div>
              <div>
                <p className="text-indigo-200 text-[11px]">Semester</p>
                <p className="font-bold text-[14px] mt-0.5">
                  {student?.semester?.name || "—"}
                </p>
              </div>
              <div>
                <p className="text-indigo-200 text-[11px]">Registration</p>
                <p className="font-semibold tabular-nums mt-0.5">
                  {student?.registrationNo || "—"}
                </p>
              </div>
              <div>
                <p className="text-indigo-200 text-[11px]">Session</p>
                <p className="font-semibold tabular-nums mt-0.5">
                  {student?.session || "—"}
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <p className="text-indigo-200 text-[11px]">Teacher ID</p>
                <p className="font-bold text-[14px] tabular-nums mt-0.5">
                  {teacher?.teacherId || user.loginId}
                </p>
              </div>
              <div>
                <p className="text-indigo-200 text-[11px]">Department</p>
                <p className="font-bold text-[14px] mt-0.5">
                  {teacher?.department?.code || "—"}
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Contact & Account Details */}
      <section className="space-y-2">
        <SectionHeader title="Account Info" />
        <MobileCard className="p-3.5 space-y-3 text-[13px]">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-slate-500">
              <Mail className="h-4 w-4 text-slate-400" />
              Email
            </span>
            <span className="font-medium text-slate-900 truncate">
              {user.email}
            </span>
          </div>
          {user.phone && (
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-slate-500">
                <Phone className="h-4 w-4 text-slate-400" />
                Phone
              </span>
              <span className="font-medium text-slate-900 tabular-nums">
                {user.phone}
              </span>
            </div>
          )}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-slate-500">
              <Building2 className="h-4 w-4 text-slate-400" />
              Login ID
            </span>
            <span className="font-semibold text-slate-900 tabular-nums">
              {user.loginId}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-slate-500">
              <ShieldCheck className="h-4 w-4 text-slate-400" />
              Status
            </span>
            <StatusPill tone={user.isActive ? "emerald" : "rose"}>
              {user.isActive ? "Active" : "Inactive"}
            </StatusPill>
          </div>
        </MobileCard>
      </section>

      {/* Quick Actions */}
      <section className="space-y-2">
        <SectionHeader title="Preferences & Security" />
        <div className="space-y-2">
          <MobileListTile
            href="/campus-notices"
            showChevron
            leading={
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-[#3730A3]">
                <Bell className="h-4.5 w-4.5" />
              </div>
            }
            title="Campus Notices"
            subtitle="Academic & exam announcements"
          />
          <MobileListTile
            href="/change-password"
            showChevron
            leading={
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                <Lock className="h-4.5 w-4.5" />
              </div>
            }
            title="Change Password"
            subtitle="Update your account password"
          />
        </div>
      </section>

      <div className="pt-1">
        <LogoutButton />
      </div>
    </div>
  );
}
