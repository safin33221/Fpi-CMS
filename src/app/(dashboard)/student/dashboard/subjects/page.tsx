import StudentSubjectsView from "@/components/module/student/StudentSubjectsView";
import { getStudentSubjects } from "@/services/student/studentDashboard";

export const dynamic = "force-dynamic";

export default async function StudentSubjectsPage() {
    const subjects = await getStudentSubjects();

    return <StudentSubjectsView subjects={subjects} />;
}
