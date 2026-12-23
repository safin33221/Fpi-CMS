import DepartmentHeadOverview from "@/components/module/departmentHead/overview/DepartmentHeadOverview";
import { getDepartmentHeadOverview } from "@/services/department-head/departmentHeadDashboard";

export const dynamic = "force-dynamic";

export default async function DepartmentHeadDashboardPage() {
    const overview = await getDepartmentHeadOverview();

    return <DepartmentHeadOverview data={overview} />;
}
