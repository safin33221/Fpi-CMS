export const dynamic = "force-dynamic";

import { redirect } from "next/navigation";
import DashboardNavbar from "@/components/module/dashboard/DashboardNavbar";
import DashboardSidebar from "@/components/module/dashboard/DashboardSidebar";
import { MobileAppShell } from "@/components/mobile/MobileAppShell";
import { myProfile } from "@/services/user/my-profile";
import { UserRole } from "@/types/enum";
import { IUser } from "@/types/user";

export default async function Layout({
    children,
}: {
    children: React.ReactNode;
}) {
    const user: IUser | null = await myProfile();

    if (!user) {
        redirect("/login?session=expired");
    }

    const isMobilePwaRole =
        user.role === UserRole.TEACHER || user.role === UserRole.STUDENT;

    // Teacher & Student: Native Mobile PWA on mobile (< lg), full Web ERP layout on desktop (lg+)
    if (isMobilePwaRole) {
        return (
            <div className="min-h-dvh bg-background flex">
                {/* Desktop Web Sidebar */}
                <aside className="hidden lg:block lg:sticky lg:top-0 lg:h-dvh shrink-0 z-30">
                    <DashboardSidebar />
                </aside>

                <div className="flex-1 min-w-0 flex flex-col">
                    {/* Desktop Web Top Navbar */}
                    <header className="hidden lg:block sticky top-0 z-20 h-14 border-b border-border bg-card/95 backdrop-blur-xs">
                        <DashboardNavbar />
                    </header>

                    {/* Mobile PWA Shell (handles mobile top bar, bottom nav, offline banner) + Desktop main */}
                    <MobileAppShell user={user}>{children}</MobileAppShell>
                </div>
            </div>
        );
    }

    // Admin, Principal, Registrar, Department Head, Accountant keep the Desktop ERP
    return (
        <div className="min-h-dvh bg-background flex">
            {/* Collapsible Left Sidebar */}
            <aside className="hidden lg:block lg:sticky lg:top-0 lg:h-dvh shrink-0 z-30">
                <DashboardSidebar />
            </aside>

            {/* Main Content Column */}
            <div className="flex-1 min-w-0 flex flex-col">
                {/* Sticky 56px Top Bar */}
                <header className="sticky top-0 z-20 h-14 border-b border-border bg-card/95 backdrop-blur-xs">
                    <DashboardNavbar />
                </header>

                {/* Page Canvas */}
                <main className="flex-1 px-4 py-5 md:px-6 md:py-6 max-w-[1600px] w-full mx-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
