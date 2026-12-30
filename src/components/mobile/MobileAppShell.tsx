"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  GraduationCap,
  House,
  IdCard,
  LucideIcon,
  PenSquare,
  User,
  Wallet,
  WifiOff,
} from "lucide-react";

import { IUser } from "@/types/user";
import { UserRole } from "@/types/enum";
import { cn } from "@/lib/utils";
import SiteLogo from "@/components/shared/SiteLogo";
import { MobileInstallBanner } from "./MobileInstallBanner";

interface MobileAppShellProps {
  user: IUser;
  children: React.ReactNode;
}

interface NavTab {
  label: string;
  href: string;
  icon: LucideIcon;
  matchPaths?: string[];
}

const TEACHER_TABS: NavTab[] = [
  {
    label: "Home",
    href: "/teacher/dashboard",
    icon: House,
    matchPaths: ["/teacher/dashboard"],
  },
  {
    label: "Classes",
    href: "/teacher/dashboard/classes",
    icon: BookOpen,
    matchPaths: ["/teacher/dashboard/classes", "/teacher/dashboard/routine"],
  },
  {
    label: "Attend",
    href: "/teacher/dashboard/attendance",
    icon: ClipboardCheck,
    matchPaths: ["/teacher/dashboard/attendance"],
  },
  {
    label: "Marks",
    href: "/teacher/dashboard/marks",
    icon: PenSquare,
    matchPaths: ["/teacher/dashboard/marks"],
  },
  {
    label: "Profile",
    href: "/profile",
    icon: User,
    matchPaths: ["/profile", "/settings", "/change-password"],
  },
];

const STUDENT_TABS: NavTab[] = [
  {
    label: "Home",
    href: "/student/dashboard",
    icon: House,
    matchPaths: ["/student/dashboard"],
  },
  {
    label: "Routine",
    href: "/student/dashboard/routine",
    icon: CalendarDays,
    matchPaths: ["/student/dashboard/routine"],
  },
  {
    label: "Academics",
    href: "/student/dashboard/results",
    icon: GraduationCap,
    matchPaths: [
      "/student/dashboard/results",
      "/student/dashboard/attendance",
      "/student/dashboard/subjects",
    ],
  },
  {
    label: "Fees",
    href: "/student/dashboard/fees",
    icon: Wallet,
    matchPaths: ["/student/dashboard/fees"],
  },
  {
    label: "ID",
    href: "/profile",
    icon: IdCard,
    matchPaths: ["/profile", "/settings", "/change-password"],
  },
];

function getScreenTitle(pathname: string, role: UserRole): string {
  if (pathname === "/teacher/dashboard" || pathname === "/student/dashboard") {
    return "FPI Campus";
  }
  if (pathname.startsWith("/teacher/dashboard/classes")) return "My Classes";
  if (pathname.startsWith("/teacher/dashboard/routine")) return "Weekly Routine";
  if (pathname.startsWith("/teacher/dashboard/attendance")) return "Attendance";
  if (pathname.startsWith("/teacher/dashboard/marks")) return "Marks Entry";
  if (pathname.startsWith("/student/dashboard/routine")) return "Class Routine";
  if (pathname.startsWith("/student/dashboard/attendance")) return "Attendance";
  if (pathname.startsWith("/student/dashboard/subjects")) return "My Subjects";
  if (pathname.startsWith("/student/dashboard/results")) return "Academics";
  if (pathname.startsWith("/student/dashboard/fees")) return "Fees & Receipts";
  if (pathname.startsWith("/campus-notices")) return "Notices";
  if (pathname.startsWith("/profile")) {
    return role === UserRole.STUDENT ? "Student ID & Profile" : "Teacher Profile";
  }
  if (pathname.startsWith("/settings")) return "Settings";
  if (pathname.startsWith("/change-password")) return "Security";
  return "FPI Campus";
}

export function MobileAppShell({ user, children }: MobileAppShellProps) {
  const pathname = usePathname();
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsOffline(!navigator.onLine);
    const goOffline = () => setIsOffline(true);
    const goOnline = () => setIsOffline(false);
    window.addEventListener("offline", goOffline);
    window.addEventListener("online", goOnline);
    return () => {
      window.removeEventListener("offline", goOffline);
      window.removeEventListener("online", goOnline);
    };
  }, []);

  const isTeacher = user.role === UserRole.TEACHER;
  const tabs = isTeacher ? TEACHER_TABS : STUDENT_TABS;
  const title = useMemo(
    () => getScreenTitle(pathname, user.role),
    [pathname, user.role]
  );

  const initials = useMemo(() => {
    const parts = (user.name || "FPI").trim().split(/\s+/);
    return parts
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? "")
      .join("");
  }, [user.name]);

  return (
    <div className="mobile-shell relative flex min-h-dvh lg:min-h-0 flex-1 w-full flex-col bg-[#F8FAFC]">
      {/* Mobile-Only Sticky 56px Top App Bar */}
      <header className="lg:hidden sticky top-0 z-30 pt-safe bg-white/95 backdrop-blur-md border-b border-[#E5E7EB]">
        <div className="flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <SiteLogo size={32} priority />
            <div className="min-w-0">
              <h1 className="text-[18px] font-semibold tracking-tight text-slate-900 truncate leading-tight">
                {title}
              </h1>
              <p className="text-[11px] font-medium text-slate-500 truncate">
                Feni Polytechnic · {isTeacher ? "Faculty" : "Student"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <Link
              href="/campus-notices"
              aria-label="Campus Notices"
              className={cn(
                "pressable touch-target flex items-center justify-center rounded-full transition-colors",
                pathname.startsWith("/campus-notices")
                  ? "bg-indigo-50 text-[#3730A3]"
                  : "text-slate-600 hover:bg-slate-100"
              )}
            >
              <Bell className="h-5 w-5" />
            </Link>
            <Link
              href="/profile"
              aria-label="Profile"
              className="pressable touch-target flex items-center justify-center"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3730A3] text-[12px] font-semibold text-white">
                {initials || "FP"}
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Offline Banner (Both Mobile & Web) */}
      {isOffline && (
        <div className="flex items-center justify-center gap-1.5 bg-amber-50 border-b border-amber-200 px-3 py-1.5 text-[12px] font-medium text-amber-800">
          <WifiOff className="h-3.5 w-3.5 shrink-0" />
          <span>Offline — showing saved schedule</span>
        </div>
      )}

      {/* Responsive Content Area: Mobile full-bleed, Desktop full web container */}
      <main className="flex-1 w-full px-4 pt-4 pb-[calc(84px+env(safe-area-inset-bottom,0px))] lg:px-6 lg:py-6 lg:pb-8 lg:max-w-[1400px] lg:mx-auto">
        {children}
      </main>

      {/* Dismissible PWA Install Banner (Mobile only) */}
      <div className="lg:hidden">
        <MobileInstallBanner />
      </div>

      {/* Mobile-Only Fixed Bottom Navigation Bar (64px + safe area) */}
      <nav
        aria-label="Primary Mobile Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 w-full bg-white/95 backdrop-blur-md border-t border-[#E5E7EB] pb-safe"
      >
        <div className="grid h-16 grid-cols-5 items-center px-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isHome =
              tab.href === "/teacher/dashboard" ||
              tab.href === "/student/dashboard";
            const active = isHome
              ? pathname === tab.href
              : tab.matchPaths?.some(
                  (p) => pathname === p || pathname.startsWith(`${p}/`)
                ) ?? false;

            return (
              <Link
                key={tab.href}
                href={tab.href}
                className="pressable touch-target flex flex-col items-center justify-center gap-0.5 py-1"
              >
                <span
                  className={cn(
                    "flex h-7 w-12 items-center justify-center rounded-full transition-colors duration-150",
                    active
                      ? "bg-indigo-50 text-[#3730A3]"
                      : "text-slate-500"
                  )}
                >
                  <Icon
                    className="h-[19px] w-[19px]"
                    strokeWidth={active ? 2.25 : 1.85}
                  />
                </span>
                <span
                  className={cn(
                    "text-[11px] leading-none tracking-tight",
                    active
                      ? "font-semibold text-[#3730A3]"
                      : "font-medium text-slate-500"
                  )}
                >
                  {tab.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
