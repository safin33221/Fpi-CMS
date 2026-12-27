import { getReferredBacklogs } from "@/services/result/resultService";
import { getAllDepartment } from "@/services/department/getDepartment";
import { getAllSemester } from "@/services/semester/getAllSemester";
import BacklogManager from "@/components/module/exam-controller/BacklogManager";

export const dynamic = "force-dynamic";

export default async function ExamControllerBacklogsPage() {
  const [backlogs, departments, semesters] = await Promise.all([
    getReferredBacklogs({ status: "PENDING" }),
    getAllDepartment(),
    getAllSemester(),
  ]);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground">
          Referred Backlogs &amp; Retake Manager
        </h1>
        <p className="text-sm text-slate-500">
          Filter pending referred subjects for form fill-up and mark retake passes as cleared.
        </p>
      </div>

      <BacklogManager
        initialBacklogs={backlogs}
        departments={Array.isArray(departments) ? departments : []}
        semesters={Array.isArray(semesters) ? semesters : []}
      />
    </div>
  );
}
