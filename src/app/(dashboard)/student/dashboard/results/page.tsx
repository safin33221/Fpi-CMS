import StudentResultsView from "@/components/module/student/StudentResultsView";
import { getStudentBtebResults } from "@/services/result/resultService";
import { getStudentResults } from "@/services/student/studentDashboard";

export const dynamic = "force-dynamic";

export default async function StudentResultsPage() {
    const [data, btebData] = await Promise.all([
        getStudentResults(),
        getStudentBtebResults(),
    ]);

    return <StudentResultsView data={data} btebData={btebData} />;
}
