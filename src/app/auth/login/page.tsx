"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, ArrowRight, Zap } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed");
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
        <div className="absolute top-0 right-0 w-[200px] h-[200px] rounded-full bg-paris-daisy-200/30 dark:bg-paris-daisy-500/5 blur-3xl translate-x-1/3 -translate-y-1/3" />
        <div className="absolute top-20 left-0 w-[150px] h-[150px] rounded-full bg-paris-daisy-100/40 dark:bg-paris-daisy-500/5 blur-3xl -translate-x-1/3" />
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
      <div className="relative z-10 flex-1 flex flex-col px-6 pt-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-[28px] font-bold text-zinc-900 dark:text-zinc-50 leading-tight">
              Welcome Back
            </h2>
            <p className="text-[14px] text-paris-daisy-600 dark:text-paris-daisy-400 font-medium mt-1">
              Sign in to your account
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="space-y-2">
              <label className="text-[13px] text-zinc-900 dark:text-zinc-200 font-medium">
                Email
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
              <div className="flex justify-end">
                <button
                  type="button"
                  className="text-[12px] text-paris-daisy-600 dark:text-paris-daisy-400 font-semibold"
                >
                  Forgot Password?
                </button>
              </div>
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
            {/* Sign up link */}
            <p className="text-[13px] text-zinc-400 dark:text-zinc-500 mb-4">
              Don&apos;t have an account?{" "}
              <Link
                href="/auth/register"
                className="text-zinc-900 dark:text-zinc-50 font-bold"
              >
                Sign Up
              </Link>
            </p>

            {/* Sign In button */}
            <button
              onClick={() => handleSubmit()}
              disabled={loading}
              className="w-full h-[52px] rounded-2xl bg-gradient-to-r from-paris-daisy-300 via-paris-daisy-400 to-paris-daisy-500 text-paris-daisy-900 font-bold text-[15px] disabled:opacity-50 transition-all active:scale-[0.97] flex items-center justify-center gap-2 shadow-lg shadow-paris-daisy-400/25 dark:shadow-paris-daisy-500/15"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
