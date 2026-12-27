import { getResultBatches } from "@/services/result/resultService";
import PromotionConsole from "@/components/module/exam-controller/PromotionConsole";

export const dynamic = "force-dynamic";

export default async function ExamControllerPromotionsPage() {
  const data = await getResultBatches();

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground">
          Smart Promotion Console
        </h1>
        <p className="text-sm text-slate-500">
          Preview BTEB 2022 &amp; 2016 eligibility buckets before executing semester promotion.
        </p>
      </div>

      <PromotionConsole batches={data?.batches ?? []} />
    </div>
  );
}
