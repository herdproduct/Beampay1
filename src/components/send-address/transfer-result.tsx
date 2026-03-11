"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Clock, ArrowLeft } from "lucide-react";

interface DetailRow {
  label: string;
  value: string;
}

interface TransferResultProps {
  status: "success" | "pending";
  amount: string;
  displayAmount?: string;
  details: DetailRow[];
  onBackHome: () => void;
}

export function TransferResult({
  status,
  amount,
  displayAmount,
  details,
  onBackHome,
}: TransferResultProps) {
  const isSuccess = status === "success";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center px-5 pt-8 pb-10"
    >
      {/* Status icon */}
      <div
        className={`w-[72px] h-[72px] rounded-full flex items-center justify-center mb-4 ${
          isSuccess
            ? "bg-paris-daisy-50 dark:bg-paris-daisy-950/30"
            : "bg-[#FFFBEB] dark:bg-[#92400E]/30"
        }`}
      >
        {isSuccess ? (
          <CheckCircle2 className="w-9 h-9 text-paris-daisy-600 dark:text-paris-daisy-400" />
        ) : (
          <Clock className="w-9 h-9 text-[#F59E0B]" />
        )}
      </div>

      {/* Status badge */}
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-[13px] font-semibold mb-3 ${
          isSuccess
            ? "bg-paris-daisy-50 text-paris-daisy-700 dark:bg-paris-daisy-950/30 dark:text-paris-daisy-400"
            : "bg-[#FFFBEB] text-[#D97706] dark:bg-[#92400E]/30 dark:text-[#FBBF24]"
        }`}
      >
        {isSuccess ? "Successful" : "Pending"}
      </span>

      {/* Amount */}
      <p className="text-[32px] font-bold text-[#09090b] dark:text-[#fafafa] mb-6">
        {displayAmount || `$${amount} USDT`}
      </p>

      {/* Detail rows */}
      <div className="w-full bg-[#fafafa] dark:bg-[#27272a] rounded-2xl p-4 space-y-3 mb-8">
        {details.map((row, i) => (
          <div key={i}>
            <div className="flex items-start justify-between gap-4 py-1">
              <span className="text-[13px] text-[#a1a1aa] dark:text-[#a1a1aa] shrink-0">
                {row.label}
              </span>
              <span className="text-[13px] font-medium text-[#09090b] dark:text-[#fafafa] text-right break-all">
                {row.value}
              </span>
            </div>
            {i < details.length - 1 && (
              <div className="border-t border-[#e4e4e7] dark:border-[#3f3f46]" />
            )}
          </div>
        ))}
      </div>

      {/* Back to Home */}
      <button
        onClick={onBackHome}
        className="w-full h-[52px] rounded-full bg-[#27272a] dark:bg-[#FFF861] flex items-center justify-center gap-2 active:opacity-80 transition-opacity"
      >
        <ArrowLeft className="w-5 h-5 text-white dark:text-[#18181b]" />
        <span className="text-[16px] font-semibold text-white dark:text-[#18181b]">
          Back to Home
        </span>
      </button>
    </motion.div>
  );
}
