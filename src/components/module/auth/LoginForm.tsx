"use client";

import { useState, useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { login } from "@/services/auth/login";
import { getDeviceFingerprintHash } from "@/lib/device-fingerprint";
import { Eye, EyeOff, Loader2, AlertCircle } from "lucide-react";

const demoAccounts = [
  {
    label: "Admin",
    identifier: "admin@fpi.edu.bd",
    password: "Admin@123",
  },
  {
    label: "Principal",
    identifier: "principal@fpi.edu.bd",
    password: "Admin@123",
  },
  {
    label: "Registrar",
    identifier: "10003",
    password: "FPI@10003",
  },
  {
    label: "Accountant",
    identifier: "10004",
    password: "FPI@10004",
  },
  {
    label: "Exam Controller",
    identifier: "10005",
    password: "FPI@10005",
  },
  {
    label: "D Head (CST)",
    identifier: "20201",
    password: "FPI@20201",
  },
  {
    label: "Morning CI",
    identifier: "20801",
    password: "FPI@20801",
  },
  {
    label: "Day CI",
    identifier: "20802",
    password: "FPI@20802",
  },
  {
    label: "Teacher (Morning)",
    identifier: "20202",
    password: "FPI@20202",
  },
  {
    label: "Teacher (Day)",
    identifier: "20203",
    password: "FPI@20203",
  },
  {
    label: "Student (Morning)",
    identifier: "654321",
    password: "FPI@654321",
  },
  {
    label: "Student (Day)",
    identifier: "654323",
    password: "FPI@654323",
  },
];

const inputClassName =
  "h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.04)] outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-primary focus:ring-3 focus:ring-primary/10 [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_#ffffff] [&:-webkit-autofill]:[-webkit-text-fill-color:#0f172a]";

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [credentials, setCredentials] = useState({
    identifier: "",
    password: "",
  });
  const [deviceHash, setDeviceHash] = useState("");
  const [state, formAction, isPending] = useActionState(login, {
    success: false,
    message: "",
  });

  useEffect(() => {
    void getDeviceFingerprintHash().then((hash) => setDeviceHash(hash));
  }, []);

  useEffect(() => {
    if (state.success && state.redirectTo) {
      router.push(state.redirectTo);
    }
  }, [state.success, state.redirectTo, router]);

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="deviceHash" value={deviceHash} />

      {/* Identifier Input */}
      <div>
        <label
          htmlFor="identifier"
          className="mb-1.5 block text-[13px] font-medium text-slate-700"
        >
          Login ID, Email or Phone
        </label>
        <input
          id="identifier"
          required
          name="identifier"
          type="text"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="Enter your ID, email or phone"
          value={credentials.identifier}
          onChange={(e) =>
            setCredentials((prev) => ({
              ...prev,
              identifier: e.target.value,
            }))
          }
          className={inputClassName}
        />
      </div>

      {/* Password Input */}
      <div>
        <label
          htmlFor="password"
          className="mb-1.5 block text-[13px] font-medium text-slate-700"
        >
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            required
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            value={credentials.password}
            onChange={(e) =>
              setCredentials((prev) => ({
                ...prev,
                password: e.target.value,
              }))
            }
            className={`${inputClassName} pr-10`}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 transition-colors hover:text-slate-600"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Error Message */}
      {state && !state.success && state.message && (
        <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600" />
          <span>{state.message}</span>
        </div>
      )}

      {/* Login Button */}
      <Button
        type="submit"
        disabled={isPending}
        className="h-10 w-full rounded-lg bg-primary text-sm font-medium text-primary-foreground shadow-xs transition-colors hover:bg-primary/90 disabled:opacity-70"
      >
        {isPending ? (
          <span className="inline-flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Signing in...
          </span>
        ) : (
          "Sign in"
        )}
      </Button>

      {/* Demo Credentials */}
      <div className="border-t border-slate-100 pt-4">
        <p className="mb-2 text-[11px] font-medium text-slate-400">
          Demo accounts
        </p>

        <div className="flex flex-wrap gap-1.5">
          {demoAccounts.map((account) => {
            const isSelected = credentials.identifier === account.identifier;
            return (
              <button
                key={account.label}
                type="button"
                onClick={() =>
                  setCredentials({
                    identifier: account.identifier,
                    password: account.password,
                  })
                }
                className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  isSelected
                    ? "border-primary/30 bg-indigo-50 text-primary"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {account.label}
              </button>
            );
          })}
        </div>
      </div>
    </form>
  );
}
