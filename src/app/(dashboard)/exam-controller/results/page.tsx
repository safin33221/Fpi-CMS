import { getResultBatches } from "@/services/result/resultService";
import { getAllDepartment } from "@/services/department/getDepartment";
import { getAllSemester } from "@/services/semester/getAllSemester";
import { getAllAcademicSessions } from "@/services/academicSession/getAllAcademicSessions";
import ResultImportWorkspace from "@/components/module/exam-controller/ResultImportWorkspace";

export const dynamic = "force-dynamic";

export default async function ExamControllerResultsPage() {
  const [batchData, departments, semesters, sessions] = await Promise.all([
    getResultBatches(),
    getAllDepartment(),
    getAllSemester(),
    getAllAcademicSessions(),
  ]);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground">
          Result Batches &amp; BTEB Import
        </h1>
        <p className="text-sm text-slate-500">
          Create draft batches, preview BTEB CSV/Excel sheets, publish results, and manage re-scrutiny.
        </p>
      </div>

      <ResultImportWorkspace
        initialBatches={batchData?.batches ?? []}
        departments={Array.isArray(departments) ? departments : []}
        semesters={Array.isArray(semesters) ? semesters : []}
        sessions={Array.isArray(sessions) ? sessions : []}
      />
    </div>
  );
}
