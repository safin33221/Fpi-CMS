export const dynamic = "force-dynamic";

import DashboardNavbar from "@/components/module/dashboard/DashboardNavbar";
import DashboardSidebar from "@/components/module/dashboard/DashboardSidebar";

export default function Layout({
    children,
}: {
    children: React.ReactNode;
}) {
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
