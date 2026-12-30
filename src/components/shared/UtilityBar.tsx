import Link from "next/link";
import { Mail, Phone, LayoutDashboard } from "lucide-react";
import { INSTITUTE_INFO } from "@/data/instituteInfo";

interface UtilityBarProps {
  user?: {
    name?: string;
    role?: string;
  } | null;
  hasAuthCookie?: boolean;
  defaultDashboard?: string;
}

export default function UtilityBar({
  user,
  hasAuthCookie = false,
  defaultDashboard = "/login",
}: UtilityBarProps) {
  const isAuthenticated = Boolean(hasAuthCookie && user?.name);

  return (
    <div className="w-full bg-[#111827] text-[#D1D5DB]">
      <div className="mx-auto flex min-h-9 max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-1.5 text-xs sm:px-6">
        {/* Left: Official Contact & BTEB Code */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a
            href={`tel:${INSTITUTE_INFO.contact.primaryPhone}`}
            className="inline-flex items-center gap-1.5 tabular-nums text-[#D1D5DB] transition-colors duration-150 hover:text-white"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" aria-hidden="true" />
            <span>{INSTITUTE_INFO.contact.primaryPhone}</span>
          </a>

          <a
            href={`mailto:${INSTITUTE_INFO.contact.email}`}
            className="inline-flex items-center gap-1.5 text-[#D1D5DB] transition-colors duration-150 hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" aria-hidden="true" />
            <span>{INSTITUTE_INFO.contact.email}</span>
          </a>

          <span className="hidden items-center gap-1.5 border-l border-white/15 pl-4 text-[#D1D5DB] sm:inline-flex">
            <span>BTEB Code:</span>
            <span className="font-medium tabular-nums text-white">
              {INSTITUTE_INFO.instituteCode}
            </span>
          </span>
        </div>

        {/* Right: Dynamic Portal Auth Status */}
        <div className="flex items-center gap-3">
          {isAuthenticated && user ? (
            <>
              <span className="hidden text-[#9CA3AF] md:inline">
                Signed in as{" "}
                <span className="font-medium text-white">{user.name}</span>
              </span>
              <Link
                href={defaultDashboard}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-2.5 py-0.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-white/10"
              >
                <LayoutDashboard className="h-3 w-3" aria-hidden="true" />
                Dashboard
              </Link>
            </>
          ) : (
            <Link
              href="/login"
              className="text-xs font-medium text-[#D1D5DB] transition-colors duration-150 hover:text-white"
            >
              ERP Portal Login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
