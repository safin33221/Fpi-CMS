"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Receipt, Wallet } from "lucide-react";

import {
  EmptyMobileState,
  MobileCard,
  SectionHeader,
  StatusPill,
} from "@/components/mobile/MobilePrimitives";
import { BottomSheet } from "@/components/mobile/BottomSheet";
import { StudentFeesData } from "@/types/student-dashboard";
import { cn } from "@/lib/utils";

interface Props {
  data: StudentFeesData | null;
}

type FeeItem = StudentFeesData["feeItems"][number];

export default function StudentFeesView({ data }: Props) {
  const [selectedFee, setSelectedFee] = useState<FeeItem | null>(null);

  if (!data) {
    return (
      <EmptyMobileState
        icon={AlertTriangle}
        title="Unable to load fees"
        description="Could not fetch your fee ledger right now."
      />
    );
  }

  const { student, admissionStatus, summary, feeItems } = data;
  const hasDue = summary.totalDue > 0;

  return (
    <div className="space-y-4">
      {/* Compact 3-Metric Strip */}
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-white border border-[#E5E7EB] px-2.5 py-2.5 text-center">
          <p className="text-[15px] font-bold text-slate-900 tabular-nums">
            ৳{summary.totalBilled.toLocaleString()}
          </p>
          <p className="text-[11px] font-medium text-slate-500 mt-0.5">
            Billed
          </p>
        </div>
        <div className="rounded-xl bg-emerald-50/60 border border-emerald-200/80 px-2.5 py-2.5 text-center">
          <p className="text-[15px] font-bold text-emerald-700 tabular-nums">
            ৳{summary.totalPaid.toLocaleString()}
          </p>
          <p className="text-[11px] font-medium text-emerald-700 mt-0.5">
            Paid
          </p>
        </div>
        <div
          className={cn(
            "rounded-xl border px-2.5 py-2.5 text-center",
            hasDue
              ? "bg-rose-50/60 border-rose-200/80"
              : "bg-white border-[#E5E7EB]"
          )}
        >
          <p
            className={cn(
              "text-[15px] font-bold tabular-nums",
              hasDue ? "text-rose-700" : "text-slate-900"
            )}
          >
            ৳{summary.totalDue.toLocaleString()}
          </p>
          <p
            className={cn(
              "text-[11px] font-medium mt-0.5",
              hasDue ? "text-rose-700" : "text-slate-500"
            )}
          >
            Due
          </p>
        </div>
      </div>

      {/* Verification Status Card */}
      <MobileCard className="p-3.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[14px] font-semibold text-slate-900">
            Admission &amp; Fee Clearance
          </p>
          <p className="text-[12px] text-slate-500 truncate mt-0.5">
            {student.semesterName} · Session {student.sessionName}
          </p>
        </div>
        <StatusPill tone={admissionStatus.isFeeVerified ? "emerald" : "amber"}>
          {admissionStatus.isFeeVerified ? "Verified" : "Pending"}
        </StatusPill>
      </MobileCard>

      {/* Fee Ledger Cards (Zero Tables) */}
      <section className="space-y-2.5">
        <SectionHeader title="Fee Breakdown" />

        {feeItems.length === 0 ? (
          <EmptyMobileState
            icon={Wallet}
            title="No fee items"
            description="Your semester fee breakdown will appear here."
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
            {feeItems.map((item) => {
              const tone =
                item.status === "PAID"
                  ? "emerald"
                  : item.status === "PENDING"
                    ? "amber"
                    : "rose";

              return (
                <MobileCard
                  key={item.id}
                  interactive
                  onClick={() => setSelectedFee(item)}
                  className="p-3.5 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold text-slate-900 truncate">
                        {item.title}
                      </p>
                      <p className="text-[12px] text-slate-500 mt-0.5">
                        {item.category} · {item.semesterName}
                      </p>
                    </div>
                    <StatusPill tone={tone}>{item.status}</StatusPill>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[12px] tabular-nums">
                    <span className="text-slate-500">
                      Paid:{" "}
                      <strong className="text-slate-800">
                        ৳{item.paidAmount.toLocaleString()}
                      </strong>{" "}
                      / ৳{item.amount.toLocaleString()}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#3730A3]">
                      <Receipt className="h-3.5 w-3.5" />
                      Receipt
                    </span>
                  </div>
                </MobileCard>
              );
            })}
          </div>
        )}
      </section>

      {/* e-Receipt BottomSheet */}
      <BottomSheet
        open={Boolean(selectedFee)}
        onClose={() => setSelectedFee(null)}
        title="Fee e-Receipt"
        subtitle={selectedFee?.title}
      >
        {selectedFee && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-2.5 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Student</span>
                <span className="font-semibold text-slate-900">
                  {student.name}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Roll No.</span>
                <span className="font-semibold text-slate-900 tabular-nums">
                  {student.roll || "—"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Semester</span>
                <span className="font-semibold text-slate-900">
                  {selectedFee.semesterName}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Billed Amount</span>
                <span className="font-semibold text-slate-900 tabular-nums">
                  ৳{selectedFee.amount.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Paid Amount</span>
                <span className="font-bold text-emerald-700 tabular-nums">
                  ৳{selectedFee.paidAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                <span className="text-slate-500">Status</span>
                <StatusPill
                  tone={
                    selectedFee.status === "PAID"
                      ? "emerald"
                      : selectedFee.status === "PENDING"
                        ? "amber"
                        : "rose"
                  }
                >
                  {selectedFee.status}
                </StatusPill>
              </div>
              {selectedFee.verifiedAt && (
                <div className="flex items-center gap-1.5 text-[12px] text-emerald-700 pt-1">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>
                    Verified on{" "}
                    {new Date(selectedFee.verifiedAt).toLocaleDateString(
                      "en-GB",
                      { day: "numeric", month: "short", year: "numeric" }
                    )}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </BottomSheet>
    </div>
  );
}
