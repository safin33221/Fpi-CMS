"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Bell,
    User,
    Settings,
    Lock,
    Building2,
    Users,
    BarChart3,
    FileBarChart,
    ShieldCheck,
    GraduationCap,
    UserPlus,
    IdCard,
    ArrowUpCircle,
    FileText,
    BookOpen,
    CalendarDays,
    ClipboardCheck,
    Presentation,
    QrCode,
    PenSquare,
    Wallet,
    BadgeDollarSign,
    Receipt,
    FileSpreadsheet,
    Award,
    FileCheck,
    BookMarked,
    Undo2,
    Upload,
    DoorOpen,
    CalendarRange,
    ChevronDown,
    ChevronUp,
    PanelLeftClose,
    PanelLeftOpen,
    LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { NavSection } from "@/types/nav-menu";
import { IUser } from "@/types/user";
import LogoutButton from "@/components/shared/logoutButton";

interface Props {
    userInfo: IUser;
    navItems: NavSection[];
    dashboardHome: string;
}

const iconMap: Record<string, LucideIcon> = {
    LayoutDashboard,
    Bell,
    User,
    Settings,
    Lock,
    Building2,
    Users,
    BarChart3,
    FileBarChart,
    ShieldCheck,
    GraduationCap,
    UserPlus,
    IdCard,
    ArrowUpCircle,
    FileText,
    BookOpen,
    CalendarDays,
    ClipboardCheck,
    Presentation,
    QrCode,
    PenSquare,
    Wallet,
    BadgeDollarSign,
    Receipt,
    FileSpreadsheet,
    Award,
    FileCheck,
    BookMarked,
    Undo2,
    Upload,
    DoorOpen,
    CalendarRange,
};

export default function DashboardSidebarContent({
    userInfo,
    navItems,
    dashboardHome,
}: Props) {
    const pathname = usePathname();
    const [collapsed, setCollapsed] = useState(false);
    const navRef = useRef<HTMLElement>(null);
    const [canScrollUp, setCanScrollUp] = useState(false);
    const [canScrollDown, setCanScrollDown] = useState(false);

    const updateScrollIndicators = useCallback(() => {
        const el = navRef.current;
        if (!el) return;
        const { scrollTop, scrollHeight, clientHeight } = el;
        setCanScrollUp(scrollTop > 4);
        setCanScrollDown(scrollTop + clientHeight < scrollHeight - 4);
    }, []);

    const scrollNavBy = useCallback((delta: number) => {
        navRef.current?.scrollBy({ top: delta, behavior: "smooth" });
    }, []);

    const [openSections, setOpenSections] = useState<Record<string, boolean>>(() => {
        const initial: Record<string, boolean> = {};
        navItems.forEach((section) => {
            if (section.title) {
                initial[section.title] = true;
            }
        });
        return initial;
    });

    useEffect(() => {
        let active = true;
        Promise.resolve().then(() => {
            if (!active) return;
            try {
                const saved = localStorage.getItem("fpi_sidebar_collapsed");
                if (saved === "true") setCollapsed(true);
            } catch {
                // ignore storage errors
            }
        });
        return () => {
            active = false;
        };
    }, []);

    useEffect(() => {
        navItems.forEach((section) => {
            if (section.title) {
                const hasActive = section.items.some(
                    (item) =>
                        pathname === item.href ||
                        (item.href !== dashboardHome &&
                            pathname.startsWith(`${item.href}/`))
                );
                if (hasActive) {
                    setOpenSections((prev) => ({
                        ...prev,
                        [section.title as string]: true,
                    }));
                }
            }
        });
    }, [pathname, navItems, dashboardHome]);

    useEffect(() => {
        const el = navRef.current;
        if (!el) return;

        updateScrollIndicators();

        const observer = new ResizeObserver(() => {
            updateScrollIndicators();
        });
        observer.observe(el);
        Array.from(el.children).forEach((child) => observer.observe(child));

        window.addEventListener("resize", updateScrollIndicators);
        return () => {
            observer.disconnect();
            window.removeEventListener("resize", updateScrollIndicators);
        };
    }, [updateScrollIndicators, collapsed, openSections, navItems]);

    const toggleCollapse = () => {
        setCollapsed((prev) => {
            const next = !prev;
            try {
                localStorage.setItem("fpi_sidebar_collapsed", String(next));
            } catch {
                // ignore
            }
            return next;
        });
    };

    const toggleSection = (title: string) => {
        setOpenSections((prev) => ({
            ...prev,
            [title]: !prev[title],
        }));
    };

    return (
        <aside
            className={cn(
                "flex h-dvh flex-col border-r border-sidebar-border bg-sidebar select-none transition-[width] duration-200 ease-in-out",
                collapsed ? "w-[68px]" : "w-60"
            )}
        >
            {/* Brand Header + Collapse Toggle */}
            <div
                className={cn(
                    "shrink-0 h-14 px-3 border-b border-sidebar-border flex items-center",
                    collapsed ? "justify-center" : "justify-between gap-2"
                )}
            >
                {!collapsed && (
                    <Link
                        href={dashboardHome}
                        className="flex items-center gap-2.5 min-w-0"
                    >
                        <div className="h-7 w-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center font-semibold text-xs shrink-0">
                            FP
                        </div>
                        <div className="min-w-0">
                            <p className="text-[13px] font-semibold tracking-tight text-foreground truncate leading-tight">
                                Feni Polytechnic
                            </p>
                            <p className="text-[11px] text-muted-foreground truncate leading-tight">
                                Campus ERP
                            </p>
                        </div>
                    </Link>
                )}

                <button
                    type="button"
                    onClick={toggleCollapse}
                    title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors shrink-0"
                >
                    {collapsed ? (
                        <PanelLeftOpen className="h-4 w-4" />
                    ) : (
                        <PanelLeftClose className="h-4 w-4" />
                    )}
                </button>
            </div>

            {/* Navigation Groups */}
            <div className="relative flex-1 min-h-0 flex flex-col">
                {/* Top scroll fade & cue */}
                <div
                    aria-hidden={!canScrollUp}
                    className={cn(
                        "pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center pt-1 h-9 bg-gradient-to-b from-sidebar via-sidebar/85 to-transparent transition-opacity duration-200",
                        canScrollUp ? "opacity-100" : "opacity-0"
                    )}
                >
                    <button
                        type="button"
                        tabIndex={canScrollUp ? 0 : -1}
                        onClick={() => scrollNavBy(-160)}
                        aria-label="Scroll navigation up"
                        className={cn(
                            "flex h-5 w-8 items-center justify-center rounded-full border border-sidebar-border/80 bg-sidebar/95 text-muted-foreground shadow-xs hover:bg-muted hover:text-foreground transition-colors",
                            canScrollUp ? "pointer-events-auto" : "pointer-events-none"
                        )}
                    >
                        <ChevronUp className="h-3.5 w-3.5" />
                    </button>
                </div>

                <nav
                    ref={navRef}
                    onScroll={updateScrollIndicators}
                    className="flex-1 overflow-y-auto no-scrollbar overscroll-contain scroll-smooth px-2.5 py-3 space-y-4"
                >
                {navItems.map((section, sectionIndex) => {
                    if (!section.title) {
                        return (
                            <div key={sectionIndex} className="space-y-0.5">
                                {section.items.map((item) => {
                                    const Icon = iconMap[item.icon] ?? LayoutDashboard;
                                    const active =
                                        pathname === item.href ||
                                        (item.href !== dashboardHome &&
                                            pathname.startsWith(`${item.href}/`));

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            title={collapsed ? item.title : undefined}
                                            className={cn(
                                                "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] transition-colors duration-150",
                                                collapsed && "justify-center px-2",
                                                active
                                                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                                                    : "text-muted-foreground hover:text-foreground hover:bg-muted/70"
                                            )}
                                        >
                                            <Icon className="h-4 w-4 shrink-0" />
                                            {!collapsed && (
                                                <span className="truncate">{item.title}</span>
                                            )}
                                        </Link>
                                    );
                                })}
                            </div>
                        );
                    }

                    const isOpen = openSections[section.title] ?? true;

                    return (
                        <div key={section.title} className="space-y-1">
                            {!collapsed ? (
                                <button
                                    type="button"
                                    onClick={() => toggleSection(section.title!)}
                                    className="w-full flex items-center justify-between px-2.5 py-1 rounded-md text-[11px] font-medium uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    <span className="truncate">{section.title}</span>
                                    <ChevronDown
                                        className={cn(
                                            "h-3.5 w-3.5 transition-transform duration-150",
                                            isOpen ? "rotate-0" : "-rotate-90"
                                        )}
                                    />
                                </button>
                            ) : (
                                <div className="mx-2 my-1 border-t border-border/70" />
                            )}

                            {(collapsed || isOpen) && (
                                <div className="space-y-0.5">
                                    {section.items.map((item) => {
                                        const Icon = iconMap[item.icon] ?? LayoutDashboard;
                                        const active =
                                            pathname === item.href ||
                                            (item.href !== dashboardHome &&
                                                pathname.startsWith(`${item.href}/`));

                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                title={collapsed ? item.title : undefined}
                                                className={cn(
                                                    "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] transition-colors duration-150",
                                                    collapsed && "justify-center px-2",
                                                    active
                                                        ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                                                        : "text-muted-foreground hover:text-foreground hover:bg-muted/70"
                                                )}
                                            >
                                                <Icon className="h-4 w-4 shrink-0" />
                                                {!collapsed && (
                                                    <span className="truncate">{item.title}</span>
                                                )}
                                            </Link>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}
                </nav>

                {/* Bottom scroll fade & cue */}
                <div
                    aria-hidden={!canScrollDown}
                    className={cn(
                        "pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-center pb-1.5 h-10 bg-gradient-to-t from-sidebar via-sidebar/90 to-transparent transition-opacity duration-200",
                        canScrollDown ? "opacity-100" : "opacity-0"
                    )}
                >
                    <button
                        type="button"
                        tabIndex={canScrollDown ? 0 : -1}
                        onClick={() => scrollNavBy(160)}
                        aria-label="Scroll navigation down"
                        className={cn(
                            "flex h-5 items-center gap-1 rounded-full border border-sidebar-border/80 bg-sidebar/95 px-2 text-[10px] font-medium text-muted-foreground shadow-xs hover:bg-muted hover:text-foreground transition-colors",
                            canScrollDown ? "pointer-events-auto" : "pointer-events-none"
                        )}
                    >
                        <ChevronDown className="h-3.5 w-3.5" />
                        {!collapsed && <span>More</span>}
                    </button>
                </div>
            </div>

            {/* Footer Profile & Logout */}
            <div className="shrink-0 p-2.5 border-t border-sidebar-border space-y-1.5">
                {!collapsed && (
                    <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg bg-muted/60">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-xs">
                            {userInfo?.name?.charAt(0)?.toUpperCase() ?? "U"}
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-[13px] font-medium text-foreground leading-tight">
                                {userInfo?.name}
                            </p>
                            <p className="text-[11px] text-muted-foreground capitalize truncate leading-tight">
                                {userInfo?.role?.toLowerCase().replace(/_/g, " ")}
                            </p>
                        </div>
                    </div>
                )}

                <LogoutButton compact={collapsed} />
            </div>
        </aside>
    );
}
