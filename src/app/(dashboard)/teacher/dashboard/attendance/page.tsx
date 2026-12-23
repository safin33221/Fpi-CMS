import TeacherAttendanceView from "@/components/module/teacher/TeacherAttendanceView";
import { getTeacherClasses } from "@/services/teacher/teacherDashboard";

export const dynamic = "force-dynamic";

interface Props {
    searchParams: Promise<{ classId?: string }>;
}

export default async function TeacherAttendancePage({ searchParams }: Props) {
    const [{ classId }, classes] = await Promise.all([
        searchParams,
        getTeacherClasses(),
    ]);

    return <TeacherAttendanceView classes={classes} initialClassId={classId} />;
}
