"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, Check, X, Sparkles, Zap } from "lucide-react";

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    { label: "8+ chars", met: password.length >= 8 },
    { label: "Uppercase", met: /[A-Z]/.test(password) },
    { label: "Number", met: /\d/.test(password) },
  ];

  return (
    <div className="flex gap-3 mt-2.5">
      {checks.map((check) => (
        <div key={check.label} className="flex items-center gap-1 text-[11px]">
          {check.met ? (
            <div className="w-3.5 h-3.5 rounded-full bg-paris-daisy-400 dark:bg-paris-daisy-500 flex items-center justify-center">
              <Check className="w-2 h-2 text-paris-daisy-900" />
            </div>
          ) : (
            <div className="w-3.5 h-3.5 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
              <X className="w-2 h-2 text-zinc-300 dark:text-zinc-600" />
            </div>
          )}
          <span className={check.met ? "text-paris-daisy-600 dark:text-paris-daisy-400 font-medium" : "text-zinc-300 dark:text-zinc-600"}>
            {check.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  function updateField(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    setError("");

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }
      router.push("/");
      router.refresh();
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full h-[52px] px-4 rounded-2xl bg-white dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-50 placeholder:text-zinc-300 dark:placeholder:text-zinc-600 outline-none focus:border-paris-daisy-400 dark:focus:border-paris-daisy-500 focus:ring-2 focus:ring-paris-daisy-400/15 dark:focus:ring-paris-daisy-500/10 text-[14px] transition-all";

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 flex flex-col relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-[280px] pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-paris-daisy-50/60 dark:from-paris-daisy-950/15 to-transparent" />
        <div className="absolute top-0 left-0 w-[200px] h-[200px] rounded-full bg-paris-daisy-200/30 dark:bg-paris-daisy-500/5 blur-3xl -translate-x-1/3 -translate-y-1/3" />
        <div className="absolute top-10 right-0 w-[180px] h-[180px] rounded-full bg-paris-daisy-100/40 dark:bg-paris-daisy-500/5 blur-3xl translate-x-1/3" />
      </div>

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 px-6 pt-14"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-paris-daisy-300 to-paris-daisy-500 dark:from-paris-daisy-400 dark:to-paris-daisy-600 flex items-center justify-center shadow-md shadow-paris-daisy-400/20">
            <Zap className="w-4 h-4 text-paris-daisy-900" />
          </div>
          <h1 className="text-[22px] font-bold text-zinc-900 dark:text-zinc-50">
            Beam<span className="text-paris-daisy-600 dark:text-paris-daisy-400">Pay</span>
          </h1>
        </div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col px-6 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-[28px] font-bold text-zinc-900 dark:text-zinc-50 leading-tight">
              Create Your Account
            </h2>
            <p className="text-[14px] text-paris-daisy-600 dark:text-paris-daisy-400 font-medium mt-1">
              The best and fast payment across with us.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-[13px] text-zinc-900 dark:text-zinc-200 font-medium">
                Full Name
              </label>
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="First name"
                  value={form.firstName}
                  onChange={(e) => updateField("firstName", e.target.value)}
                  required
                  className={inputClass}
                />
                <input
                  placeholder="Last name"
                  value={form.lastName}
                  onChange={(e) => updateField("lastName", e.target.value)}
                  required
                  className={inputClass}
                />
              </div>
              <p className="text-[11px] text-zinc-300 dark:text-zinc-600">
                Must be 3 or more characters & only alphabets with no space.
              </p>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-[13px] text-zinc-900 dark:text-zinc-200 font-medium">
                Email
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                required
                className={inputClass}
              />
              <p className="text-[11px] text-zinc-300 dark:text-zinc-600">
                We&apos;ll use this email to find your account.
              </p>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-[13px] text-zinc-900 dark:text-zinc-200 font-medium">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={form.password}
                  onChange={(e) => updateField("password", e.target.value)}
                  required
                  className={`${inputClass} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 active:opacity-60"
                >
                  {showPassword ? (
                    <EyeOff className="w-[18px] h-[18px]" />
                  ) : (
                    <Eye className="w-[18px] h-[18px]" />
                  )}
                </button>
              </div>
              <PasswordStrength password={form.password} />
            </div>

            {/* Checkbox */}
            <div className="flex items-start gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setAgreed(!agreed)}
                className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                  agreed
                    ? "bg-paris-daisy-400 dark:bg-paris-daisy-500 border-paris-daisy-400 dark:border-paris-daisy-500 shadow-sm shadow-paris-daisy-400/20"
                    : "border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800"
                }`}
              >
                {agreed && <Check className="w-3 h-3 text-paris-daisy-900" />}
              </button>
              <p className="text-[11px] text-zinc-400 dark:text-zinc-500 leading-relaxed">
                I have read, understood, and agree to the{" "}
                <span className="text-zinc-900 dark:text-zinc-200 font-semibold">Terms of Service</span>{" "}
                including its limitations on liabilities and the{" "}
                <span className="text-zinc-900 dark:text-zinc-200 font-semibold">Privacy Policy</span>.
              </p>
            </div>

            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/30 rounded-2xl px-4 py-3"
              >
                <p className="text-[13px] text-red-500 dark:text-red-400 font-medium">
                  {error}
                </p>
              </motion.div>
            )}
          </form>
        </motion.div>

        {/* Bottom section */}
        <div className="mt-auto pb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {/* Sign in link */}
            <p className="text-[13px] text-zinc-400 dark:text-zinc-500 mb-4">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="text-zinc-900 dark:text-zinc-50 font-bold"
              >
                Sign In
              </Link>
            </p>

            {/* Create button */}
            <button
              onClick={() => handleSubmit()}
              disabled={loading || !agreed}
              className="w-full h-[52px] rounded-2xl bg-gradient-to-r from-paris-daisy-300 via-paris-daisy-400 to-paris-daisy-500 text-paris-daisy-900 font-bold text-[15px] disabled:opacity-40 transition-all active:scale-[0.97] flex items-center justify-center gap-2 shadow-lg shadow-paris-daisy-400/25 dark:shadow-paris-daisy-500/15"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Create Account
                </>
              )}
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
