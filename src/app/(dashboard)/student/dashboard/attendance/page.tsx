import StudentAttendanceView from "@/components/module/student/StudentAttendanceView";
import { getStudentAttendance } from "@/services/student/studentDashboard";

export const dynamic = "force-dynamic";

export default async function StudentAttendancePage() {
    const data = await getStudentAttendance();

    return <StudentAttendanceView data={data} />;
}
