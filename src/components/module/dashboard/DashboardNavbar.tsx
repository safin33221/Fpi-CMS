import { myProfile } from "@/services/user/my-profile";
import { getNavItemsByRole } from "@/lib/nav.config";
import { getDefaultDashboard } from "@/lib/auth-utils";
import { UserRole } from "@/types/enum";
import { NavSection } from "@/types/nav-menu";
import { IUser } from "@/types/user";
import DashboardNavbarContent from "./DashboardNavbarContent";

export default async function DashboardNavbar() {
    const user: IUser = await myProfile();
    const role = user.role as UserRole;
    const navItems = (await getNavItemsByRole(role)) as NavSection[];
    const dashboardHome = getDefaultDashboard(role);

    return (
        <DashboardNavbarContent
            user={user}
            navItems={navItems}
            dashboardHome={dashboardHome}
        />
    );
}
