import StudentResultsView from "@/components/module/student/StudentResultsView";
import { getStudentResults } from "@/services/student/studentDashboard";

export const dynamic = "force-dynamic";

export default async function StudentResultsPage() {
    const data = await getStudentResults();

    return <StudentResultsView data={data} />;
}
