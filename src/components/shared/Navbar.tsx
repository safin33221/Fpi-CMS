"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, LockKeyhole, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import SiteLogo from "@/components/shared/SiteLogo";
import { ALL_DEPARTMENTS, INSTITUTE_INFO } from "@/data/instituteInfo";
import { cn } from "@/lib/utils";

interface NavChild {
  label: string;
  href: string;
  meta?: string;
}

interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Institute Overview & History", href: "/about#overview" },
      { label: "Vision & Mission", href: "/about#vision-mission" },
      { label: "Leadership & Administration", href: "/about#administration" },
      { label: "Campus Infrastructure", href: "/about#infrastructure" },
    ],
  },
  {
    label: "Departments",
    href: "/departments",
    children: [
      { label: "All Departments", href: "/departments", meta: "6 Tech + Non-Tech" },
      ...ALL_DEPARTMENTS.map((dept) => ({
        label: dept.name,
        href: `/departments/${dept.slug}`,
        meta: dept.isDiplomaTechnology ? `${dept.totalSeats} seats` : "Foundation",
      })),
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    children: [
      { label: "4-Year Diploma Curriculum", href: "/academics#structure" },
      { label: "BTEB Probidhan Overview", href: "/academics#probidhan" },
      { label: "Academic Calendar", href: "/academics#calendar" },
      { label: "Class Routine & Shifts", href: "/academics#routine" },
      { label: "Syllabus & Downloads", href: "/academics#downloads" },
    ],
  },
  { label: "Admission", href: "/admission" },
  { label: "Notices", href: "/notices" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const pathname = usePathname();

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/90 bg-white/95 shadow-[0_1px_12px_rgba(11,31,58,0.04)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[74px] sm:px-6">
        {/* Official Institutional Logo & Name */}
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
        >
          <SiteLogo
            size={44}
            priority
            className="ring-slate-200/90 transition-transform duration-200 group-hover:scale-[1.03]"
          />

          <div className="min-w-0">
            <p className="truncate text-sm font-bold tracking-tight text-[#0B1F3A] sm:text-base lg:text-[17px] leading-tight">
              {INSTITUTE_INFO.name}
            </p>
            <p className="hidden truncate text-[11px] font-medium text-emerald-800/80 sm:block">
              {INSTITUTE_INFO.nameBn} • BTEB Code {INSTITUTE_INFO.instituteCode}
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.href);

            if (item.children?.length) {
              return (
                <div key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-blue-50 text-[#153B6B] font-semibold"
                        : "text-slate-700 hover:bg-blue-50/60 hover:text-[#153B6B]"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className="h-3.5 w-3.5 text-slate-400 transition-transform duration-200 group-hover:rotate-180 group-hover:text-[#153B6B]"
                      aria-hidden="true"
                    />
                  </Link>

                  <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
                    <div className="w-72 rounded-xl border border-slate-200/90 bg-white p-1.5 shadow-xl shadow-[#0B1F3A]/8">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            "flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                            pathname === child.href
                              ? "bg-blue-50 font-semibold text-[#153B6B]"
                              : "text-slate-700 hover:bg-slate-50 hover:text-[#153B6B]"
                          )}
                        >
                          <span className="truncate">{child.label}</span>
                          {child.meta && (
                            <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-slate-500">
                              {child.meta}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-blue-50 text-[#153B6B] font-semibold"
                    : "text-slate-700 hover:bg-blue-50/60 hover:text-[#153B6B]"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="ml-2 border-l border-slate-200 pl-3">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#153B6B] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#0B1F3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
            >
              <LockKeyhole className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              Portal Login
            </Link>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#153B6B] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0B1F3A]"
          >
            Login
          </Link>
          <Button
            size="icon"
            variant="outline"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="h-9 w-9 rounded-lg border-slate-200 text-slate-800"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6"
          >
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              const isExpanded = openMobileGroup === item.label;

              if (item.children?.length) {
                return (
                  <div key={item.label} className="rounded-lg">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex-1 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                          active
                            ? "bg-blue-50 font-semibold text-[#153B6B]"
                            : "text-slate-700 hover:bg-slate-50"
                        )}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-label={`Toggle ${item.label} submenu`}
                        onClick={() =>
                          setOpenMobileGroup(isExpanded ? null : item.label)
                        }
                        className="rounded-lg p-2.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                      >
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform duration-150",
                            isExpanded && "rotate-180"
                          )}
                        />
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="ml-3 mt-1 space-y-0.5 border-l-2 border-blue-100 pl-3">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-md px-3 py-2 text-xs font-medium text-slate-600 hover:bg-blue-50/50 hover:text-[#153B6B]"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-blue-50 font-semibold text-[#153B6B]"
                      : "text-slate-700 hover:bg-slate-50"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
