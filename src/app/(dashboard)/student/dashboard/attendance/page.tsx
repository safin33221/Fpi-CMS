import StudentAttendanceView from "@/components/module/student/StudentAttendanceView";
import {
    getStudentAttendance,
    getStudentOverview,
} from "@/services/student/studentDashboard";

export const dynamic = "force-dynamic";

export default async function StudentAttendancePage() {
    const [data, overview] = await Promise.all([
        getStudentAttendance(),
        getStudentOverview().catch(() => null),
    ]);

    return (
        <StudentAttendanceView
            data={data}
            isReadOnly={Boolean(overview?.student?.isReadOnly)}
            statusLabel={overview?.student?.status}
        />
    );
}
