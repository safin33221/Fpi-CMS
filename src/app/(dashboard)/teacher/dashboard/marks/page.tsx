import TeacherMarksView from "@/components/module/teacher/TeacherMarksView";
import { getTeacherClasses } from "@/services/teacher/teacherDashboard";

export const dynamic = "force-dynamic";

interface Props {
    searchParams: Promise<{ classId?: string }>;
}

export default async function TeacherMarksPage({ searchParams }: Props) {
    const [{ classId }, classes] = await Promise.all([
        searchParams,
        getTeacherClasses(),
    ]);

    return <TeacherMarksView classes={classes} initialClassId={classId} />;
}
