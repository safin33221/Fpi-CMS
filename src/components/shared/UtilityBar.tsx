import Link from "next/link";
import { Building2, LockKeyhole, Mail, Phone, LayoutDashboard } from "lucide-react";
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
    <div className="w-full border-b border-emerald-500/20 bg-gradient-to-r from-[#0B1F3A] via-[#102C52] to-[#0D3338] text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1.5 px-4 py-2 text-xs sm:px-6">
        {/* Left: Official Contact & BTEB Code */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a
            href={`tel:${INSTITUTE_INFO.contact.primaryPhone}`}
            className="inline-flex items-center gap-1.5 tabular-nums text-blue-100/90 transition-colors hover:text-white"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
            <span>{INSTITUTE_INFO.contact.primaryPhone}</span>
          </a>

          <a
            href={`mailto:${INSTITUTE_INFO.contact.email}`}
            className="inline-flex items-center gap-1.5 text-blue-100/90 transition-colors hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
            <span>{INSTITUTE_INFO.contact.email}</span>
          </a>

          <span className="hidden items-center gap-1.5 border-l border-white/15 pl-4 text-blue-100/90 sm:inline-flex">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
            <span>
              BTEB Code:{" "}
              <strong className="font-semibold tabular-nums text-amber-200">
                {INSTITUTE_INFO.instituteCode}
              </strong>
            </span>
          </span>
        </div>

        {/* Right: Dynamic Portal Auth CTA */}
        <div className="flex items-center gap-3">
          {isAuthenticated && user ? (
            <>
              <span className="hidden text-blue-100/80 md:inline">
                Signed in as{" "}
                <span className="font-semibold text-white">{user.name}</span>
              </span>
              <Link
                href={defaultDashboard}
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-100 transition-colors hover:bg-emerald-500/25 hover:text-white"
              >
                <LayoutDashboard className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                Dashboard
              </Link>
            </>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:border-amber-300/50 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <LockKeyhole className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              ERP Portal Login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
