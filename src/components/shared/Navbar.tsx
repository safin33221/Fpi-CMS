"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, ExternalLink, Menu, X } from "lucide-react";

import SiteLogo from "@/components/shared/SiteLogo";
import { ALL_DEPARTMENTS, INSTITUTE_INFO } from "@/data/instituteInfo";
import { cn } from "@/lib/utils";

interface NavChild {
  label: string;
  href: string;
  meta?: string;
  external?: boolean;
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
  {
    label: "Admission",
    href: "/admission",
    children: [
      { label: "Admission Info & Seat Matrix", href: "/admission" },
      {
        label: "Apply Online (BTEB Portal)",
        href: "https://btebadmission.gov.bd",
        meta: "New Tab",
        external: true,
      },
    ],
  },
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
    <header className="sticky top-0 z-50 w-full border-b border-[#E5E7EB] bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6">
        {/* Official Institutional Logo & Name */}
        <Link
          href="/"
          className="flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5D3B]"
        >
          <SiteLogo
            size={42}
            priority
            className="ring-[#E5E7EB] shadow-none"
          />

          <div className="min-w-0">
            <p className="truncate text-sm font-bold tracking-[-0.02em] text-[#111827] sm:text-base leading-tight">
              {INSTITUTE_INFO.name}
            </p>
            <p className="hidden truncate text-xs text-[#6B7280] sm:block">
              Government Technical Institute •{" "}
              <span className="font-medium tabular-nums text-[#0B5D3B]">
                Code {INSTITUTE_INFO.instituteCode}
              </span>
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
                    data-active={active}
                    className={cn(
                      "nav-underline inline-flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors duration-200 editorial-ease",
                      active
                        ? "text-[#0B5D3B]"
                        : "text-[#374151] hover:text-[#111827]"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className="h-3.5 w-3.5 text-[#6B7280] transition-transform duration-200 editorial-ease group-hover:rotate-180 group-hover:text-[#0B5D3B]"
                      aria-hidden="true"
                    />
                  </Link>

                  <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all duration-200 editorial-ease group-hover:visible group-hover:opacity-100">
                    <div className="w-72 rounded-md border border-[#E5E7EB] bg-white p-1.5 shadow-sm">
                      {item.children.map((child) =>
                        child.external ? (
                          <a
                            key={child.href}
                            href={child.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/item flex items-center justify-between gap-2 rounded-sm px-3 py-2 text-sm font-medium text-[#0B5D3B] transition-colors duration-200 editorial-ease hover:bg-[#ECFDF5]"
                          >
                            <span className="truncate">{child.label}</span>
                            <ExternalLink
                              className="h-3.5 w-3.5 shrink-0 text-[#0B5D3B]"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={cn(
                              "group/item flex items-center justify-between gap-2 rounded-sm px-3 py-2 text-sm transition-colors duration-200 editorial-ease",
                              pathname === child.href
                                ? "bg-[#ECFDF5] font-medium text-[#0B5D3B]"
                                : "text-[#374151] hover:bg-[#F8FAFC] hover:text-[#0B5D3B]"
                            )}
                          >
                            <span className="truncate">{child.label}</span>
                            {child.meta && (
                              <span className="shrink-0 text-xs tabular-nums text-[#6B7280] group-hover/item:text-[#0B5D3B]">
                                {child.meta}
                              </span>
                            )}
                          </Link>
                        )
                      )}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                data-active={active}
                className={cn(
                  "nav-underline px-3 py-2 text-sm font-medium transition-colors duration-200 editorial-ease",
                  active
                    ? "text-[#0B5D3B]"
                    : "text-[#374151] hover:text-[#111827]"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="ml-3 border-l border-[#E5E7EB] pl-4">
            <Link
              href="/login"
              className="group inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-[#111827] px-4 text-sm font-medium text-white transition-colors duration-200 editorial-ease hover:bg-[#0B5D3B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5D3B] focus-visible:ring-offset-2"
            >
              <span>Portal Login</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 editorial-ease group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/login"
            className="inline-flex h-9 items-center justify-center rounded-md bg-[#111827] px-3.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0B5D3B]"
          >
            Login
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E5E7EB] bg-white text-[#111827] transition-colors duration-150 hover:bg-[#F8FAFC]"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5E7EB] bg-white lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6"
          >
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              const isExpanded = openMobileGroup === item.label;

              if (item.children?.length) {
                return (
                  <div key={item.label}>
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex-1 rounded-md px-3 py-2.5 text-sm font-medium transition-colors duration-150",
                          active
                            ? "bg-[#F8FAFC] text-[#0B5D3B]"
                            : "text-[#374151] hover:bg-[#F8FAFC] hover:text-[#111827]"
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
                        className="rounded-md p-2.5 text-[#6B7280] transition-colors duration-150 hover:bg-[#F8FAFC] hover:text-[#111827]"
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
                      <div className="ml-3 mt-1 space-y-0.5 border-l border-[#E5E7EB] pl-3">
                        {item.children.map((child) =>
                          child.external ? (
                            <a
                              key={child.href}
                              href={child.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setMobileOpen(false)}
                              className="flex items-center justify-between gap-2 rounded-md px-3 py-2 text-sm font-medium text-[#0B5D3B] transition-colors duration-150 hover:bg-[#ECFDF5]"
                            >
                              <span>{child.label}</span>
                              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            </a>
                          ) : (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setMobileOpen(false)}
                              className="block rounded-md px-3 py-2 text-sm text-[#4B5563] transition-colors duration-150 hover:bg-[#F8FAFC] hover:text-[#111827]"
                            >
                              {child.label}
                            </Link>
                          )
                        )}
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
                    "block rounded-md px-3 py-2.5 text-sm font-medium transition-colors duration-150",
                    active
                      ? "bg-[#F8FAFC] text-[#0B5D3B]"
                      : "text-[#374151] hover:bg-[#F8FAFC] hover:text-[#111827]"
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
