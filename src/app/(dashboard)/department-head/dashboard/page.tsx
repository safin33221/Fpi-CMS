import DepartmentHeadOverview from "@/components/module/departmentHead/overview/DepartmentHeadOverview";
import { getDepartmentHeadOverview } from "@/services/department-head/departmentHeadDashboard";

export const dynamic = "force-dynamic";

interface PageProps {
    searchParams?: Promise<{ shift?: string }>;
}

export default async function DepartmentHeadDashboardPage({ searchParams }: PageProps) {
    const resolvedParams = searchParams ? await searchParams : {};
    const rawShift = resolvedParams.shift?.toUpperCase();
    const shift =
        rawShift === "MORNING" || rawShift === "DAY"
            ? (rawShift as "MORNING" | "DAY")
            : undefined;

    const overview = await getDepartmentHeadOverview(shift);

    return <DepartmentHeadOverview data={overview} />;
}
