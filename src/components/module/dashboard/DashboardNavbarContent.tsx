"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    Bell,
    ChevronRight,
    KeyRound,
    Menu,
    Plus,
    Search,
    Settings,
    User as UserIcon,
} from "lucide-react";

import { IUser } from "@/types/user";
import { NavSection } from "@/types/nav-menu";
import { UserRole } from "@/types/enum";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import {
    Sheet,
    SheetContent,
    SheetTitle,
} from "@/components/ui/sheet";
import LogoutButton from "@/components/shared/logoutButton";
import DashboardSidebarContent from "./DashboardSidebarContent";

interface Props {
    user: IUser;
    navItems: NavSection[];
    dashboardHome: string;
}

const ROLE_QUICK_ACTIONS: Partial<
    Record<UserRole, { label: string; href: string }[]>
> = {
    [UserRole.ADMIN]: [
        { label: "Add Employee / Staff", href: "/admin/dashboard/staff/create" },
        { label: "Create Subject", href: "/admin/dashboard/subjects/create" },
        { label: "Manage Departments", href: "/admin/dashboard/departments" },
        { label: "Academic Sessions", href: "/admin/dashboard/academic-sessions" },
    ],
    [UserRole.PRINCIPAL]: [
        { label: "Institutional Reports", href: "/admin/dashboard/reports" },
        { label: "Campus Analytics", href: "/admin/dashboard/analytics" },
    ],
    [UserRole.REGISTRAR]: [
        { label: "New Admission", href: "/registrar/dashboard/admissions" },
        { label: "Import Students", href: "/registrar/dashboard/students/import" },
        { label: "Semester Promotion", href: "/registrar/dashboard/promotions" },
    ],
    [UserRole.DEPARTMENT_HEAD]: [
        { label: "Assign Curriculum", href: "/department-head/dashboard/curriculum" },
        { label: "Class Routine", href: "/department-head/dashboard/routine" },
        { label: "Add Subject", href: "/department-head/dashboard/subjects" },
    ],
    [UserRole.CHIEF_INSTRUCTOR]: [
        { label: "Class Routine", href: "/department-head/dashboard/routine" },
        { label: "Students", href: "/department-head/dashboard/students" },
        { label: "Attendance", href: "/department-head/dashboard/attendance" },
    ],
    [UserRole.TEACHER]: [
        { label: "Take Attendance", href: "/teacher/dashboard/attendance" },
        { label: "Enter Marks", href: "/teacher/dashboard/marks" },
    ],
    [UserRole.ACCOUNTANT]: [
        { label: "Collect Fee", href: "/accountant/dashboard/collections" },
        { label: "View Dues", href: "/accountant/dashboard/dues" },
    ],
};

function formatSegment(segment: string): string {
    return segment
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function DashboardNavbarContent({
    user,
    navItems,
    dashboardHome,
}: Props) {
    const pathname = usePathname();
    const router = useRouter();
    const [commandOpen, setCommandOpen] = useState(false);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setCommandOpen((open) => !open);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);

    const breadcrumbs = useMemo(() => {
        const segments = pathname.split("/").filter(Boolean);
        if (segments.length === 0) return [{ label: "Overview", isLast: true }];

        return segments
            .filter((seg) => seg !== "dashboard")
            .map((seg, idx, arr) => ({
                label: formatSegment(seg),
                isLast: idx === arr.length - 1,
            }));
    }, [pathname]);

    const quickActions =
        ROLE_QUICK_ACTIONS[user.role as UserRole] ?? [];

    return (
        <>
            <div className="flex h-14 items-center justify-between gap-3 px-4 md:px-6">
                {/* Left: Mobile Sidebar Trigger + Breadcrumbs */}
                <div className="flex items-center gap-2 min-w-0">
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        className="lg:hidden shrink-0 -ml-1.5 text-foreground hover:bg-muted"
                        onClick={() => setMobileSidebarOpen(true)}
                        aria-label="Open navigation menu"
                    >
                        <Menu className="h-5 w-5" />
                    </Button>

                    <nav
                        aria-label="Breadcrumb"
                        className="flex items-center gap-1.5 min-w-0 text-[13px]"
                    >
                        <Link
                            href={dashboardHome}
                            className="text-muted-foreground hover:text-foreground transition-colors shrink-0"
                        >
                            ERP
                        </Link>

                        {breadcrumbs.map((crumb, idx) => (
                            <div key={idx} className="flex items-center gap-1.5 min-w-0">
                                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0" />
                                <span
                                    className={
                                        crumb.isLast
                                            ? "font-medium text-foreground truncate"
                                            : "text-muted-foreground truncate"
                                    }
                                >
                                    {crumb.label}
                                </span>
                            </div>
                        ))}
                    </nav>
                </div>

                {/* Right: Search, Quick Action, Notifications, User Menu */}
                <div className="flex items-center gap-2 shrink-0">
                    {/* Global Search Trigger */}
                    <button
                        type="button"
                        onClick={() => setCommandOpen(true)}
                        className="hidden sm:flex h-8 w-56 md:w-64 items-center justify-between rounded-md border border-border bg-muted/40 px-2.5 text-xs text-muted-foreground hover:bg-muted/70 hover:text-foreground transition-colors"
                    >
                        <span className="flex items-center gap-2">
                            <Search className="h-3.5 w-3.5" />
                            <span>Search modules...</span>
                        </span>
                        <kbd className="rounded border border-border bg-card px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                            Ctrl K
                        </kbd>
                    </button>

                    <Button
                        variant="ghost"
                        size="icon-sm"
                        className="sm:hidden"
                        onClick={() => setCommandOpen(true)}
                        aria-label="Search"
                    >
                        <Search className="h-4 w-4" />
                    </Button>

                    {/* + Quick Action */}
                    {quickActions.length > 0 && (
                        <DropdownMenu>
                            <DropdownMenuTrigger className="inline-flex h-8 items-center gap-1 rounded-md bg-primary px-2.5 text-xs font-medium text-primary-foreground shadow-xs hover:bg-primary/90 transition-colors">
                                <Plus className="h-3.5 w-3.5" />
                                <span className="hidden md:inline">Quick Action</span>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-52 rounded-lg">
                                <DropdownMenuLabel className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                                    Quick Actions
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {quickActions.map((act) => (
                                    <DropdownMenuItem
                                        key={act.href}
                                        onClick={() => router.push(act.href)}
                                    >
                                        {act.label}
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    )}

                    {/* Notifications */}
                    <Link
                        href="/campus-notices"
                        aria-label="Notices and notifications"
                        className="relative flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted/70 hover:text-foreground transition-colors"
                    >
                        <Bell className="h-4 w-4" />
                        <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                    </Link>

                    {/* User / Role Menu */}
                    <DropdownMenu>
                        <DropdownMenuTrigger className="flex items-center gap-2 rounded-md border border-border bg-card px-2 py-1 text-left hover:bg-muted/50 transition-colors">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-[11px] font-semibold">
                                {user?.name?.charAt(0)?.toUpperCase() ?? "U"}
                            </span>
                            <span className="hidden md:block max-w-[120px] truncate text-xs font-medium text-foreground">
                                {user?.name}
                            </span>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56 rounded-lg">
                            <DropdownMenuLabel className="font-normal">
                                <p className="text-[13px] font-medium text-foreground truncate">
                                    {user?.name}
                                </p>
                                <p className="text-[11px] text-muted-foreground capitalize truncate">
                                    {user?.role?.toLowerCase().replace(/_/g, " ")}
                                </p>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => router.push("/profile")}>
                                <UserIcon className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
                                Profile
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => router.push("/settings")}>
                                <Settings className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
                                Settings
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => router.push("/change-password")}>
                                <KeyRound className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
                                Change Password
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <div className="p-1">
                                <LogoutButton />
                            </div>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

            {/* Mobile & Tablet Slide-Over Sidebar Drawer */}
            <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
                <SheetContent
                    side="left"
                    showCloseButton={false}
                    className="w-[272px] max-w-[85vw] p-0 gap-0 border-r border-sidebar-border bg-sidebar"
                >
                    <SheetTitle className="sr-only">Dashboard Navigation</SheetTitle>
                    <DashboardSidebarContent
                        userInfo={user}
                        navItems={navItems}
                        dashboardHome={dashboardHome}
                        mode="mobile"
                        onNavigate={() => setMobileSidebarOpen(false)}
                        onClose={() => setMobileSidebarOpen(false)}
                    />
                </SheetContent>
            </Sheet>

            {/* Global Command Palette (Ctrl/Cmd + K) */}
            <CommandDialog open={commandOpen} onOpenChange={setCommandOpen}>
                <CommandInput placeholder="Jump to any module or page..." />
                <CommandList>
                    <CommandEmpty>No matching modules found.</CommandEmpty>
                    {navItems.map((section, idx) => (
                        <CommandGroup
                            key={section.title ?? `section-${idx}`}
                            heading={section.title ?? "Overview"}
                        >
                            {section.items.map((item) => (
                                <CommandItem
                                    key={item.href}
                                    value={`${item.title} ${section.title ?? ""}`}
                                    onSelect={() => {
                                        setCommandOpen(false);
                                        router.push(item.href);
                                    }}
                                >
                                    <span>{item.title}</span>
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    ))}
                </CommandList>
            </CommandDialog>
        </>
    );
}
