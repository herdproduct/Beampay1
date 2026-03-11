"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  CreditCard,
  ArrowRight,
  ArrowUpRight,
  Send,
  ChevronLeft,
  Zap,
  BarChart3,
  Globe,
  Shield,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";

const slides = [
  {
    badge: "WELCOME TO BEAMPAY",
    title: "Money moves at the speed of light.",
    description:
      "Send, receive, and manage your money with clarity — wherever life takes you.",
    footer: "already_have_account",
  },
  {
    badge: "INSTANT TRANSFER",
    title: "Beam money anywhere in seconds.",
    description:
      "Local or international — your transfers arrive before you finish blinking.",
    footer: "continue",
  },
  {
    badge: "SMART TRACKING",
    title: "Your wallet, always one step ahead.",
    description:
      "Real-time insights and beautiful summaries that actually make sense.",
    footer: "continue",
  },
  {
    badge: "YOU'RE ALL SET",
    title: "Ready to beam anytime anywhere?",
    description:
      "Join thousands already using BeamPay to move money with confidence.",
    footer: "create_account",
  },
];

/* ─── Slide 1: Hero card with floating elements ─── */
function Slide1Illustration() {
  return (
    <div className="relative w-full h-[300px] flex items-center justify-center">
      {/* Ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[200px] h-[200px] rounded-full bg-paris-daisy-300/30 dark:bg-paris-daisy-500/10 blur-3xl" />
      </div>

      {/* Floating balance badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
        className="absolute top-2 right-4 bg-white dark:bg-zinc-800 rounded-2xl px-4 py-2.5 shadow-lg dark:shadow-zinc-900/50 border border-zinc-100 dark:border-zinc-700 z-10"
      >
        <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-medium">Balance</p>
        <p className="text-[18px] font-bold text-zinc-900 dark:text-zinc-50">$4,820<span className="text-zinc-400 dark:text-zinc-500">.50</span></p>
      </motion.div>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: -10 }}
        animate={{ opacity: 1, scale: 1, rotate: -6 }}
        transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-[260px] h-[165px] rounded-3xl overflow-hidden shadow-2xl shadow-paris-daisy-500/20 dark:shadow-paris-daisy-500/10"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-paris-daisy-200 via-paris-daisy-300 to-paris-daisy-500 dark:from-paris-daisy-400 dark:via-paris-daisy-500 dark:to-paris-daisy-700" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/25 dark:via-white/5 dark:to-white/10" />
        {/* Decorative circles */}
        <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/15" />
        <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-white/10" />
        <div className="relative p-5 h-full flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <p className="text-[16px] font-bold text-paris-daisy-900">Beam<span className="text-paris-daisy-700">Pay</span></p>
            <Wallet className="w-5 h-5 text-paris-daisy-800/60" />
          </div>
          <div>
            <p className="text-[14px] font-mono text-paris-daisy-900/70 tracking-wider">4291 •••• •••• 8834</p>
            <p className="text-[11px] text-paris-daisy-800/60 mt-1 font-medium">Alex Morgan</p>
          </div>
        </div>
      </motion.div>

      {/* Transaction badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5, ease: "easeOut" }}
        className="absolute bottom-4 left-4 bg-white dark:bg-zinc-800 rounded-2xl px-3.5 py-2.5 shadow-lg dark:shadow-zinc-900/50 border border-zinc-100 dark:border-zinc-700 z-10 flex items-center gap-2.5"
      >
        <div className="w-8 h-8 rounded-xl bg-red-50 dark:bg-red-950/30 flex items-center justify-center">
          <ArrowUpRight className="w-4 h-4 text-red-500 dark:text-red-400" />
        </div>
        <div>
          <p className="text-[10px] text-zinc-400 dark:text-zinc-500">Sent</p>
          <p className="text-[13px] font-bold text-red-500 dark:text-red-400">-$120.00</p>
        </div>
      </motion.div>

      {/* Received badge */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7, duration: 0.5, ease: "easeOut" }}
        className="absolute bottom-16 right-2 bg-white dark:bg-zinc-800 rounded-2xl px-3.5 py-2.5 shadow-lg dark:shadow-zinc-900/50 border border-zinc-100 dark:border-zinc-700 z-10 flex items-center gap-2.5"
      >
        <div className="w-8 h-8 rounded-xl bg-paris-daisy-50 dark:bg-paris-daisy-950/30 flex items-center justify-center">
          <ArrowRight className="w-4 h-4 text-paris-daisy-700 dark:text-paris-daisy-400 -rotate-45" />
        </div>
        <div>
          <p className="text-[10px] text-zinc-400 dark:text-zinc-500">Received</p>
          <p className="text-[13px] font-bold text-paris-daisy-700 dark:text-paris-daisy-400">+$350.00</p>
        </div>
      </motion.div>
    </div>
  );
}

/* ─── Slide 2: Transfer animation ─── */
function Slide2Illustration() {
  return (
    <div className="relative w-full h-[300px] flex flex-col items-center justify-center">
      {/* Ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[180px] h-[180px] rounded-full bg-paris-daisy-300/25 dark:bg-paris-daisy-500/10 blur-3xl" />
      </div>

      {/* Amount card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="bg-white dark:bg-zinc-800 rounded-3xl px-8 py-5 shadow-xl dark:shadow-zinc-900/50 border border-zinc-100 dark:border-zinc-700 mb-8 relative"
      >
        <p className="text-[32px] font-bold text-zinc-900 dark:text-zinc-50 text-center font-mono tracking-tight">$250<span className="text-zinc-300 dark:text-zinc-600">.00</span></p>
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-1.5 mt-2"
        >
          <div className="w-4 h-4 rounded-full bg-paris-daisy-400 dark:bg-paris-daisy-500 flex items-center justify-center">
            <svg className="w-2.5 h-2.5 text-paris-daisy-900" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <p className="text-[12px] text-paris-daisy-600 dark:text-paris-daisy-400 font-semibold">Delivered Instantly</p>
        </motion.div>
      </motion.div>

      {/* Transfer flow */}
      <div className="flex items-center gap-5">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-col items-center gap-2"
        >
          <div className="w-14 h-14 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center border border-zinc-200 dark:border-zinc-700">
            <Send className="w-5 h-5 text-zinc-500 dark:text-zinc-400" />
          </div>
          <p className="text-[11px] text-zinc-400 dark:text-zinc-500 font-medium">You</p>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }}
          className="w-[100px] h-[3px] bg-gradient-to-r from-paris-daisy-300 via-paris-daisy-400 to-paris-daisy-500 dark:from-paris-daisy-600 dark:via-paris-daisy-500 dark:to-paris-daisy-400 rounded-full relative origin-left"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.7, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-paris-daisy-400 dark:bg-paris-daisy-500 flex items-center justify-center shadow-md shadow-paris-daisy-400/30"
          >
            <Zap className="w-3.5 h-3.5 text-paris-daisy-900" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-col items-center gap-2"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-paris-daisy-200 to-paris-daisy-400 dark:from-paris-daisy-500 dark:to-paris-daisy-700 flex items-center justify-center shadow-md shadow-paris-daisy-400/20">
            <CreditCard className="w-5 h-5 text-paris-daisy-900" />
          </div>
          <p className="text-[11px] text-zinc-400 dark:text-zinc-500 font-medium">Recipient</p>
        </motion.div>
      </div>

      {/* Speed badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.4 }}
        className="mt-6 bg-paris-daisy-50 dark:bg-paris-daisy-950/30 rounded-full px-5 py-2 border border-paris-daisy-200 dark:border-paris-daisy-800/40"
      >
        <p className="text-[11px] text-paris-daisy-700 dark:text-paris-daisy-400 font-semibold flex items-center gap-1.5">
          <Zap className="w-3 h-3" /> avg. transfer &lt; 3s
        </p>
      </motion.div>
    </div>
  );
}

/* ─── Slide 3: Spending dashboard ─── */
function Slide3Illustration() {
  const categories = [
    { label: "Food", pct: 65, amount: "$420", color: "from-paris-daisy-300 to-paris-daisy-500" },
    { label: "Travel", pct: 40, amount: "$258", color: "from-paris-daisy-200 to-paris-daisy-400" },
    { label: "Shopping", pct: 80, amount: "$516", color: "from-paris-daisy-400 to-paris-daisy-600" },
    { label: "Bills", pct: 30, amount: "$190", color: "from-paris-daisy-100 to-paris-daisy-300" },
  ];

  return (
    <div className="relative w-full h-[300px] flex items-center justify-center">
      {/* Ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[160px] h-[160px] rounded-full bg-paris-daisy-300/20 dark:bg-paris-daisy-500/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="bg-white dark:bg-zinc-800/80 rounded-3xl p-5 shadow-xl dark:shadow-zinc-900/50 border border-zinc-100 dark:border-zinc-700/50 w-[280px] backdrop-blur-sm"
      >
        <div className="flex items-center justify-between mb-1">
          <p className="text-[11px] text-zinc-400 dark:text-zinc-500 font-medium">This Month</p>
          <div className="flex items-center gap-1 text-paris-daisy-600 dark:text-paris-daisy-400">
            <TrendingUp className="w-3 h-3" />
            <p className="text-[10px] font-semibold">-1.3%</p>
          </div>
        </div>
        <p className="text-[30px] font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">$1,284<span className="text-[18px] text-zinc-300 dark:text-zinc-600">.40</span></p>

        {/* Category bars */}
        <div className="mt-5 space-y-3">
          {categories.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
              className="flex items-center gap-2.5"
            >
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 w-16 font-medium">{item.label}</p>
              <div className="flex-1 h-[8px] bg-zinc-100 dark:bg-zinc-700/50 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.pct}%` }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.6, ease: "easeOut" }}
                  className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                />
              </div>
              <p className="text-[11px] text-zinc-400 dark:text-zinc-500 font-semibold w-10 text-right">{item.amount}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.4 }}
          className="flex items-center gap-1.5 mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-700/50"
        >
          <p className="text-[11px] text-zinc-400 dark:text-zinc-500">vs last month</p>
          <p className="text-[11px] text-paris-daisy-600 dark:text-paris-daisy-400 font-bold">saved $16.72!</p>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ─── Slide 4: Ready orb with floating features ─── */
function Slide4Illustration() {
  const features = [
    { icon: Send, label: "Instant", pos: "top-4 right-6", delay: 0.3 },
    { icon: BarChart3, label: "Insights", pos: "top-8 left-4", delay: 0.4 },
    { icon: Shield, label: "Secure", pos: "bottom-10 right-8", delay: 0.5 },
    { icon: Globe, label: "Global", pos: "bottom-14 left-6", delay: 0.6 },
  ];

  return (
    <div className="relative w-full h-[300px] flex items-center justify-center">
      {/* Ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[250px] h-[250px] rounded-full bg-paris-daisy-300/30 dark:bg-paris-daisy-500/15 blur-3xl" />
      </div>

      {/* Center orb */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
      >
        {/* Outer pulse ring */}
        <div className="absolute -inset-4 rounded-full border-2 border-paris-daisy-400/20 dark:border-paris-daisy-500/15 animate-ping" style={{ animationDuration: "2s" }} />
        {/* Middle ring */}
        <div className="absolute -inset-2 rounded-full border border-paris-daisy-300/30 dark:border-paris-daisy-500/20" />

        <div className="w-28 h-28 rounded-full bg-gradient-to-br from-paris-daisy-200 via-paris-daisy-300 to-paris-daisy-500 dark:from-paris-daisy-400 dark:via-paris-daisy-500 dark:to-paris-daisy-700 flex items-center justify-center shadow-2xl shadow-paris-daisy-400/30 dark:shadow-paris-daisy-500/20">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-paris-daisy-300 to-paris-daisy-400 dark:from-paris-daisy-500 dark:to-paris-daisy-600 flex items-center justify-center">
            <Zap className="w-10 h-10 text-paris-daisy-900" />
          </div>
        </div>
      </motion.div>

      {/* Floating feature badges */}
      {features.map(({ icon: Icon, label, pos, delay }) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className={`absolute ${pos} bg-white dark:bg-zinc-800 rounded-2xl px-3.5 py-2 shadow-lg dark:shadow-zinc-900/50 border border-zinc-100 dark:border-zinc-700`}
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-paris-daisy-50 dark:bg-paris-daisy-950/30 flex items-center justify-center">
              <Icon className="w-3.5 h-3.5 text-paris-daisy-600 dark:text-paris-daisy-400" />
            </div>
            <p className="text-[11px] text-zinc-600 dark:text-zinc-300 font-semibold">{label}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

const illustrations = [Slide1Illustration, Slide2Illustration, Slide3Illustration, Slide4Illustration];

export default function OnboardingPage() {
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const slide = slides[current];
  const Illustration = illustrations[current];
  const isLast = current === slides.length - 1;

  const next = useCallback(() => {
    if (isLast) {
      router.push("/auth/register");
    } else {
      setDirection(1);
      setCurrent((c) => c + 1);
    }
  }, [isLast, router]);

  const prev = useCallback(() => {
    if (current > 0) {
      setDirection(-1);
      setCurrent((c) => c - 1);
    }
  }, [current]);

  const slideVariants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 80 : -80 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -80 : 80 }),
  };

  const contentVariants = {
    enter: (dir: number) => ({ opacity: 0, y: dir > 0 ? 30 : -30 }),
    center: { opacity: 1, y: 0 },
    exit: (dir: number) => ({ opacity: 0, y: dir > 0 ? -30 : 30 }),
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 flex flex-col relative overflow-hidden">
      {/* Top pattern background */}
      <div className="absolute top-0 left-0 right-0 h-[320px] bg-gradient-to-b from-paris-daisy-50/80 dark:from-paris-daisy-950/20 to-transparent">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.08] dark:opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(var(--color-paris-daisy-400) 1px, transparent 1px), linear-gradient(90deg, var(--color-paris-daisy-400) 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />
        {/* Gradient mask at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white dark:from-zinc-950 to-transparent" />
      </div>

      {/* Logo */}
      <div className="relative z-10 px-6 pt-14">
        <h1 className="text-[22px] font-bold text-zinc-900 dark:text-zinc-50">
          Beam<span className="text-paris-daisy-600 dark:text-paris-daisy-400">Pay</span>
        </h1>
      </div>

      {/* Illustration */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full"
          >
            <Illustration />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 pb-8">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={contentVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {/* Badge */}
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1.5 h-1.5 rounded-full bg-paris-daisy-500 dark:bg-paris-daisy-400" />
              <p className="text-[10px] font-bold text-paris-daisy-600 dark:text-paris-daisy-400 uppercase tracking-[0.12em]">
                {slide.badge}
              </p>
            </div>

            {/* Title */}
            <h2 className="text-[28px] font-bold text-zinc-900 dark:text-zinc-50 leading-[1.15]">
              {slide.title}
            </h2>

            {/* Description */}
            <p className="text-[14px] text-zinc-500 dark:text-zinc-400 mt-2.5 leading-relaxed">
              {slide.description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="flex items-center gap-2 mt-6">
          {slides.map((_, i) => (
            <motion.div
              key={i}
              animate={{
                width: i === current ? 24 : 6,
                backgroundColor: i === current
                  ? "var(--color-paris-daisy-500)"
                  : "var(--color-border)",
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="h-[6px] rounded-full"
            />
          ))}
        </div>

        {/* Footer actions */}
        <div className="mt-6">
          {slide.footer === "already_have_account" ? (
            <div className="space-y-3">
              <p className="text-[13px] text-zinc-400 dark:text-zinc-500">
                Already have account?{" "}
                <button
                  onClick={() => router.push("/auth/login")}
                  className="font-bold text-zinc-900 dark:text-zinc-50"
                >
                  Sign In
                </button>
              </p>
              <button
                onClick={next}
                className="w-full h-[52px] rounded-2xl bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 text-[15px] font-semibold active:scale-[0.97] transition-transform flex items-center justify-center gap-2"
              >
                Continue
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : slide.footer === "create_account" ? (
            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                className="w-[52px] h-[52px] rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center active:scale-95 transition-transform"
              >
                <ChevronLeft className="w-5 h-5 text-zinc-900 dark:text-zinc-50" />
              </button>
              <button
                onClick={next}
                className="flex-1 h-[52px] rounded-2xl bg-gradient-to-r from-paris-daisy-300 via-paris-daisy-400 to-paris-daisy-500 text-paris-daisy-900 text-[15px] font-bold active:scale-[0.97] transition-transform shadow-lg shadow-paris-daisy-400/25 dark:shadow-paris-daisy-500/15 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Create Your Account
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                className="w-[52px] h-[52px] rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center active:scale-95 transition-transform"
              >
                <ChevronLeft className="w-5 h-5 text-zinc-900 dark:text-zinc-50" />
              </button>
              <button
                onClick={next}
                className="flex-1 h-[52px] rounded-2xl bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 text-[15px] font-semibold active:scale-[0.97] transition-transform flex items-center justify-center gap-2"
              >
                Continue
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
