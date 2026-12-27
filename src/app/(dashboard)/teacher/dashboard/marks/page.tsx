import TeacherMarksView from "@/components/module/teacher/TeacherMarksView";
import { getTeacherClasses } from "@/services/teacher/teacherDashboard";

export const dynamic = "force-dynamic";

interface Props {
    searchParams: Promise<{ classId?: string; shift?: string }>;
}

export default async function TeacherMarksPage({ searchParams }: Props) {
    const [{ classId, shift }, classes] = await Promise.all([
        searchParams,
        getTeacherClasses(),
    ]);

    const normalizedShift =
        shift === "MORNING" || shift === "DAY" ? shift : undefined;

    return (
        <TeacherMarksView
            classes={classes}
            initialClassId={classId}
            initialShift={normalizedShift}
        />
    );
}
