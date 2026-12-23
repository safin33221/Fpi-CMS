import TeacherOverview from "@/components/module/teacher/TeacherOverview";
import { getTeacherOverview } from "@/services/teacher/teacherDashboard";

export const dynamic = "force-dynamic";

export default async function TeacherDashboardPage() {
    const overview = await getTeacherOverview();

    return <TeacherOverview data={overview} />;
}
