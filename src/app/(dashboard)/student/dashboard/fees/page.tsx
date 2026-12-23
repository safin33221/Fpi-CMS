import StudentFeesView from "@/components/module/student/StudentFeesView";
import { getStudentFees } from "@/services/student/studentDashboard";

export const dynamic = "force-dynamic";

export default async function StudentFeesPage() {
    const data = await getStudentFees();

    return <StudentFeesView data={data} />;
}
