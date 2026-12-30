"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";

import { CGPA_WEIGHTAGE, getBtebLetterGrade } from "./btebAcademicData";

type SemesterInputs = Record<number, string>;

const INITIAL_INPUTS: SemesterInputs = {
  1: "",
  2: "",
  3: "",
  4: "",
  5: "",
  6: "",
  7: "",
  8: "",
};

export function BtebCgpaCalculator() {
  const [inputs, setInputs] = useState<SemesterInputs>(INITIAL_INPUTS);

  const handleChange = (semester: number, rawValue: string) => {
    // Allow empty string or valid decimal digits (up to 4 chars like 3.75)
    if (rawValue === "" || /^\d*\.?\d{0,2}$/.test(rawValue)) {
      setInputs((prev) => ({
        ...prev,
        [semester]: rawValue,
      }));
    }
  };

  const handleReset = () => {
    setInputs(INITIAL_INPUTS);
  };

  const calculation = useMemo(() => {
    const perSemester = CGPA_WEIGHTAGE.map((sem) => {
      const raw = inputs[sem.semester]?.trim() ?? "";
      if (raw === "") {
        return {
          semester: sem.semester,
          weight: sem.weight,
          status: "empty" as const,
          value: null,
          contribution: null,
        };
      }

      const parsed = Number(raw);
      if (Number.isNaN(parsed) || parsed < 0 || parsed > 4) {
        return {
          semester: sem.semester,
          weight: sem.weight,
          status: "invalid" as const,
          value: null,
          contribution: null,
        };
      }

      return {
        semester: sem.semester,
        weight: sem.weight,
        status: "valid" as const,
        value: parsed,
        contribution: (parsed * sem.weight) / 100,
      };
    });

    const validSemesters = perSemester.filter(
      (item): item is typeof item & { status: "valid"; value: number } =>
        item.status === "valid" && item.value !== null
    );

    const completedWeight = validSemesters.reduce(
      (acc, item) => acc + item.weight,
      0
    );
    const weightedSum = validSemesters.reduce(
      (acc, item) => acc + item.value * item.weight,
      0
    );
    const enteredCount = validSemesters.length;
    const hasInvalid = perSemester.some((item) => item.status === "invalid");
    const hasFailingSemester = validSemesters.some((item) => item.value < 2.0);

    const cgpa = completedWeight > 0 ? weightedSum / completedWeight : null;
    const gradeInfo = cgpa !== null ? getBtebLetterGrade(cgpa) : null;

    return {
      perSemester,
      completedWeight,
      enteredCount,
      hasInvalid,
      hasFailingSemester,
      cgpa,
      gradeInfo,
    };
  }, [inputs]);

  const hasAnyValue = Object.values(inputs).some((v) => v.trim() !== "");

  return (
    <div className="grid gap-6 lg:grid-cols-[1.45fr_0.85fr] lg:items-start">
      {/* Left: 8-Semester Input Grid */}
      <div className="border border-[#E5E7EB] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] pb-4">
          <div>
            <h3 className="text-base font-bold text-[#111827]">
              Enter Semester GPAs (0.00 – 4.00)
            </h3>
            <p className="mt-0.5 text-xs text-[#4B5563]">
              Leave future semesters blank for an automatic provisional CGPA.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            disabled={!hasAnyValue}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] transition-colors duration-200 editorial-ease hover:border-[#111827] hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {CGPA_WEIGHTAGE.map((sem, idx) => {
            const semState = calculation.perSemester[idx];
            const isInvalid = semState.status === "invalid";
            const inputId = `bteb-gpa-sem-${sem.semester}`;

            return (
              <div
                key={sem.semester}
                className={`border p-3.5 transition-colors duration-200 editorial-ease ${
                  isInvalid
                    ? "border-[#BE123C] bg-[#FFF1F2]"
                    : sem.isPeak
                      ? "border-[#E5E7EB] bg-[#F8FAFC] focus-within:border-[#0B5D3B]"
                      : "border-[#E5E7EB] bg-white focus-within:border-[#111827]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor={inputId}
                    className="text-xs font-bold text-[#111827]"
                  >
                    {sem.shortLabel}
                  </label>
                  <span
                    className={`rounded-sm px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                      sem.isPeak
                        ? "bg-[#ECFDF5] text-[#0B5D3B]"
                        : "bg-[#F3F4F6] text-[#4B5563]"
                    }`}
                  >
                    {sem.weight}%
                  </span>
                </div>

                <input
                  id={inputId}
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="0.00"
                  value={inputs[sem.semester]}
                  onChange={(e) => handleChange(sem.semester, e.target.value)}
                  aria-invalid={isInvalid}
                  aria-describedby={`${inputId}-meta`}
                  className="mt-2.5 w-full border border-[#E5E7EB] bg-white px-2.5 py-2 text-base font-semibold tabular-nums text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#0B5D3B] focus:outline-none"
                />

                <p
                  id={`${inputId}-meta`}
                  className={`mt-1.5 text-[11px] tabular-nums ${
                    isInvalid ? "font-medium text-[#BE123C]" : "text-[#6B7280]"
                  }`}
                >
                  {isInvalid
                    ? "Enter 0.00 – 4.00"
                    : semState.contribution !== null
                      ? `Adds +${semState.contribution.toFixed(3)} pts`
                      : `Max +${((4 * sem.weight) / 100).toFixed(2)} pts`}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Live Result Summary Panel */}
      <div className="border border-[#E5E7EB] border-t-2 border-t-[#0B5D3B] bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0B5D3B]">
            Live BTEB Result
          </span>
          <span className="text-xs font-medium tabular-nums text-[#6B7280]">
            {calculation.enteredCount} / 8 Semesters
          </span>
        </div>

        {/* Big CGPA Readout */}
        <div className="mt-4 flex items-end justify-between gap-4 border-b border-[#E5E7EB] pb-5">
          <div>
            <p className="text-xs font-medium text-[#6B7280]">Weighted CGPA</p>
            <p
              aria-live="polite"
              className="mt-1 text-4xl font-bold tracking-[-0.03em] tabular-nums text-[#111827] sm:text-5xl"
            >
              {calculation.cgpa !== null ? calculation.cgpa.toFixed(2) : "—"}
              <span className="ml-1.5 text-base font-medium text-[#9CA3AF]">
                / 4.00
              </span>
            </p>
          </div>

          <div className="text-right">
            <p className="text-xs font-medium text-[#6B7280]">Letter Grade</p>
            <div
              className={`mt-1.5 inline-flex min-w-[54px] items-center justify-center rounded-sm px-3 py-1.5 text-xl font-bold tabular-nums ${
                calculation.gradeInfo === null
                  ? "bg-[#F3F4F6] text-[#9CA3AF]"
                  : calculation.gradeInfo.isFail
                    ? "bg-[#FFF1F2] text-[#BE123C]"
                    : "bg-[#ECFDF5] text-[#0B5D3B]"
              }`}
            >
              {calculation.gradeInfo ? calculation.gradeInfo.grade : "—"}
            </div>
          </div>
        </div>

        {/* Weight Completion Progress Bar (Flat — Zero Gradients) */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#374151]">
              Weightage Completed
            </span>
            <span className="font-bold tabular-nums text-[#111827]">
              {calculation.completedWeight}%
            </span>
          </div>
          <div
            className="mt-2 h-2 w-full overflow-hidden bg-[#F1F5F9]"
            role="progressbar"
            aria-valuenow={calculation.completedWeight}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Completed CGPA weightage percentage"
          >
            <div
              className="h-full bg-[#0B5D3B] transition-all duration-300 editorial-ease"
              style={{ width: `${calculation.completedWeight}%` }}
            />
          </div>
        </div>

        {/* Contextual Status Message */}
        <div className="mt-4 border-l-2 border-[#0B5D3B] bg-[#F8FAFC] px-3.5 py-3">
          <p className="text-xs leading-relaxed text-[#374151]">
            {calculation.completedWeight === 0 ? (
              "Enter one or more semester GPAs (0.00 – 4.00) to compute your weighted BTEB CGPA."
            ) : calculation.completedWeight === 100 ? (
              <span className="font-semibold text-[#111827]">
                Final Weighted CGPA based on 100% weight completed.
              </span>
            ) : (
              <span className="font-semibold text-[#111827]">
                Provisional CGPA based on{" "}
                <span className="tabular-nums text-[#0B5D3B]">
                  {calculation.completedWeight}%
                </span>{" "}
                weight completed.
              </span>
            )}
          </p>
          {calculation.hasInvalid && (
            <p className="mt-1.5 text-xs font-medium text-[#BE123C]">
              One or more fields are outside 0.00 – 4.00 and excluded from the
              result.
            </p>
          )}
          {calculation.hasFailingSemester && (
            <p className="mt-1.5 text-xs text-[#4B5563]">
              Note: A semester GPA below 2.00 indicates referred/failed
              subjects that must be cleared before final certification.
            </p>
          )}
        </div>

        {/* Formula Note */}
        <p className="mt-4 text-[11px] leading-relaxed text-[#6B7280] tabular-nums">
          Official formula: Σ(Semester GPA × Weight%) ÷ Completed Weight%
          (Weights: 5 + 5 + 10 + 10 + 20 + 20 + 20 + 10 = 100%).
        </p>
      </div>
    </div>
  );
}
