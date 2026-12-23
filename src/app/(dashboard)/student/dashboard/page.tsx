import StudentOverview from "@/components/module/student/StudentOverview";
import { getStudentOverview } from "@/services/student/studentDashboard";

export const dynamic = "force-dynamic";

export default async function StudentDashboardPage() {
    const overview = await getStudentOverview();

    return <StudentOverview data={overview} />;
}
