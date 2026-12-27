import LoginForm from "@/components/module/auth/LoginForm";
import { Check, GraduationCap } from "lucide-react";
import Link from "next/link";

const highlights = [
  "QR-based attendance & real-time class schedules",
  "Academic results, promotions & exam management",
  "Role-based workspace for faculty, staff & students",
];

export default function Page() {
  return (
    <div className="flex h-dvh w-full overflow-hidden bg-white">
      {/* ================= Left Brand Panel (Desktop) ================= */}
      <aside className="hidden flex-col justify-between border-r border-slate-200/80 bg-linear-to-b from-slate-50 via-slate-50 to-indigo-50/50 p-10 lg:flex lg:w-[44%] xl:p-14">
        {/* Top Brand */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
            <GraduationCap className="h-4 w-4" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-slate-900">
            FPI CMS
          </span>
        </div>

        {/* Center Message */}
        <div className="max-w-sm">
          <p className="text-xs font-medium text-primary">
            Feni Polytechnic Institute
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 xl:text-[28px] xl:leading-tight">
            Campus Management System
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            Manage academics, attendance, examinations, and campus operations
            from one unified institutional workspace.
          </p>

          <ul className="mt-8 space-y-3 border-t border-slate-200/80 pt-6">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-[13px] text-slate-600"
              >
                <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Check className="h-3 w-3 stroke-[2.5]" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Copyright */}
        <p className="text-xs text-slate-400">
          © 2026 Feni Polytechnic Institute
        </p>
      </aside>

      {/* ================= Right Login Panel ================= */}
      <main className="flex flex-1 flex-col items-center justify-center overflow-hidden bg-white px-6 py-6">
        <div className="w-full max-w-[360px]">
          {/* Mobile Brand */}
          <div className="mb-6 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <GraduationCap className="h-4 w-4" />
            </div>
            <span className="text-sm font-semibold tracking-tight text-slate-900">
              FPI CMS
            </span>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              Sign in
            </h2>
            <p className="mt-1 text-[13px] text-slate-500">
              Enter your credentials to access your workspace.
            </p>
          </div>

          <LoginForm />

          <p className="mt-6 text-center text-xs text-slate-500">
            New student?{" "}
            <Link
              href="/get-start"
              className="font-medium text-primary hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
