"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, Loader2 } from "lucide-react";
import { SwipeToSend } from "@/components/send-address/swipe-to-send";
import { TransferResult } from "@/components/send-address/transfer-result";
import { PageTransition } from "@/components/page-transition";
import {
  getCurrencyForCountry,
  getMinimumAmount,
  getFeeRate,
  type BankCountry,
} from "@/lib/bank-data";
import { convertCurrency } from "@/lib/currency";

function randomHex(len: number) {
  const chars = "0123456789abcdef";
  let out = "";
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * 16)];
  return out;
}

function BankTransferContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const country = (searchParams.get("country") || "ID") as BankCountry;
  const recipientName = searchParams.get("recipientName") || "";
  const accountNumber = searchParams.get("accountNumber") || "";
  const bankName = searchParams.get("bankName") || "";
  const purposeLabel = searchParams.get("purposeLabel") || "";
  const amountParam = searchParams.get("amount") || "0";

  const currency = getCurrencyForCountry(country);
  const feeRate = getFeeRate();
  const minimumAmount = getMinimumAmount(country);

  const [balanceUSD, setBalanceUSD] = useState(0);
  const [balanceLoading, setBalanceLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/wallet/balance")
      .then((r) => r.json())
      .then((data) => {
        const usdWallet = (data.wallets || []).find((w: { currency: string }) => w.currency === "USD");
        setBalanceUSD(usdWallet ? usdWallet.balance : 0);
      })
      .catch(() => setBalanceUSD(0))
      .finally(() => setBalanceLoading(false));
  }, []);

  const balanceLocal = convertCurrency(balanceUSD, "USD", currency);

  const [step, setStep] = useState<"confirm" | "sending" | "success" | "pending">("confirm");
  const [txData, setTxData] = useState({ refId: "", date: "" });
  const [editingAmount, setEditingAmount] = useState(false);
  const [amountInput, setAmountInput] = useState(amountParam);

  const amountLocal = parseFloat(amountInput) || 0;
  const fee = Math.round(amountLocal * feeRate);
  const total = amountLocal + fee;
  const belowMinimum = amountLocal < minimumAmount;

  function handleAmountBlur() {
    setEditingAmount(false);
    if (!amountInput || parseFloat(amountInput) <= 0) setAmountInput("0");
  }

  function handleAmountKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      (e.target as HTMLInputElement).blur();
    }
  }

  const initials = recipientName
    ? recipientName.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
    : accountNumber.slice(0, 2);

  const maskedAccount =
    accountNumber.length > 4
      ? "****" + accountNumber.slice(-4)
      : accountNumber;

  function formatLocal(n: number): string {
    return n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  }

  // Convert total local currency to USD for debit
  const totalUSD = convertCurrency(total, currency, "USD");
  const insufficientFunds = !balanceLoading && balanceUSD < totalUSD;

  async function handleSwipeComplete() {
    setStep("sending");
    setError("");

    try {
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: convertCurrency(amountLocal, currency, "USD"),
          fee: convertCurrency(fee, currency, "USD"),
          currency: "USD",
          type: "send",
          destination: `${bankName} - ${accountNumber}`,
          description: `Bank transfer to ${recipientName || accountNumber}`,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Transaction failed");
        setStep("confirm");
        return;
      }

      const now = new Date();
      const dateStr = now.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      setTxData({ refId: data.transaction.id, date: dateStr });
      setStep("success");
    } catch {
      setError("Network error. Please try again.");
      setStep("confirm");
    }
  }

  const resultDetails = [
    { label: "Recipient", value: recipientName || accountNumber },
    { label: "Bank", value: bankName },
    { label: "Account", value: maskedAccount },
    { label: "Purpose", value: purposeLabel },
    { label: "Date", value: txData.date },
    { label: "Reference ID", value: txData.refId },
    { label: "Amount", value: `${formatLocal(parseFloat(amountInput) || 0)} ${currency}` },
    { label: "Fee (1%)", value: `${formatLocal(fee)} ${currency}` },
    { label: "Total", value: `${formatLocal(total)} ${currency}` },
  ];

  return (
    <PageTransition>
    <div className="min-h-screen bg-white dark:bg-[#000000]">
      {/* Header */}
      {step === "confirm" && (
        <div className="flex items-center gap-2 px-5 py-4">
          <button
            onClick={() => router.back()}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#f3f4f6] dark:hover:bg-[#27272a] transition-colors press-scale"
          >
            <ChevronLeft className="w-5 h-5 text-[#09090b] dark:text-[#fafafa]" />
          </button>
          <h1 className="text-[20px] font-bold text-[#09090b] dark:text-[#fafafa]">
            Confirm Transfer
          </h1>
        </div>
      )}

      <AnimatePresence mode="wait">
        {/* Confirm */}
        {step === "confirm" && (
          <motion.div
            key="confirm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="px-5 pb-10"
          >
            {/* Recipient */}
            <div className="flex flex-col items-center py-8">
              <div className="w-[64px] h-[64px] rounded-full bg-[#EC4899] flex items-center justify-center mb-3">
                <span className="text-[20px] font-bold text-white">
                  {initials}
                </span>
              </div>
              <p className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa] mb-1">
                Sending to
              </p>
              <p className="text-[16px] font-semibold text-[#09090b] dark:text-[#fafafa]">
                {recipientName || accountNumber}
              </p>
            </div>

            {/* Amount */}
            <div className="text-center mb-6">
              {editingAmount ? (
                <div className="flex items-center justify-center gap-2">
                  <input
                    type="number"
                    min="0"
                    autoFocus
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    onBlur={handleAmountBlur}
                    onKeyDown={handleAmountKeyDown}
                    className="w-48 text-[40px] font-bold text-center bg-transparent border-b-2 border-[#FFF861] outline-none text-[#09090b] dark:text-[#fafafa] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <span className="text-[24px] font-bold text-[#a1a1aa] dark:text-[#a1a1aa]">{currency}</span>
                </div>
              ) : (
                <button
                  onClick={() => setEditingAmount(true)}
                  className="group inline-flex items-center gap-2"
                >
                  <span className="text-[40px] font-bold text-[#09090b] dark:text-[#fafafa] border-b-2 border-transparent group-hover:border-[#FFF861] transition-colors">
                    {formatLocal(amountLocal)} {currency}
                  </span>
                </button>
              )}
            </div>

            {/* Below minimum warning */}
            {belowMinimum && (
              <p className="text-[14px] text-[#FF3B30] text-center mb-4 font-medium">
                Minimum {formatLocal(minimumAmount)} {currency}
              </p>
            )}

            {/* Fee info */}
            {!belowMinimum && (
              <div className="bg-[#fafafa] dark:bg-[#27272a] rounded-2xl p-4 space-y-3 mb-8">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa]">
                    Fee (1%)
                  </span>
                  <span className="text-[14px] font-medium text-[#09090b] dark:text-[#fafafa]">
                    {formatLocal(fee)} {currency}
                  </span>
                </div>
                <div className="border-t border-[#e4e4e7] dark:border-[#3f3f46]" />
                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa]">
                    You will be charged
                  </span>
                  <span className="text-[14px] font-semibold text-[#09090b] dark:text-[#fafafa]">
                    {formatLocal(total)} {currency}
                  </span>
                </div>
                <div className="border-t border-[#e4e4e7] dark:border-[#3f3f46]" />
                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa]">
                    Current balance
                  </span>
                  <span className="text-[14px] font-medium text-[#09090b] dark:text-[#fafafa]">
                    ${balanceUSD.toFixed(2)} / {formatLocal(Math.round(balanceLocal))} {currency}
                  </span>
                </div>
              </div>
            )}

            {/* Error */}
            {error && (
              <p className="text-[14px] text-[#FF3B30] text-center mb-4 font-medium">
                {error}
              </p>
            )}

            {/* Insufficient funds warning */}
            {insufficientFunds && !belowMinimum && (
              <p className="text-[14px] text-[#FF3B30] text-center mb-4 font-medium">
                Insufficient funds. You need ${totalUSD.toFixed(2)} but have ${balanceUSD.toFixed(2)}.
              </p>
            )}

            {/* Swipe to send */}
            {!belowMinimum && !insufficientFunds && (
              <SwipeToSend onSwipeComplete={handleSwipeComplete} />
            )}
          </motion.div>
        )}

        {/* Sending */}
        {step === "sending" && (
          <motion.div
            key="sending"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center px-5 py-20"
          >
            <Loader2 className="w-12 h-12 text-[#FFF861] animate-spin mb-4" />
            <p className="text-[18px] font-semibold text-[#09090b] dark:text-[#fafafa]">
              Sending...
            </p>
            <p className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa] mt-1">
              Processing your transfer
            </p>
          </motion.div>
        )}

        {/* Result */}
        {(step === "success" || step === "pending") && (
          <motion.div key="result">
            <TransferResult
              status={step}
              amount={amountParam}
              displayAmount={`${formatLocal(amountLocal)} ${currency}`}
              details={resultDetails}
              onBackHome={() => router.push("/")}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </PageTransition>
  );
}

export default function BankTransferPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white dark:bg-[#000000] flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-[#FFF861] animate-spin" />
        </div>
      }
    >
      <BankTransferContent />
    </Suspense>
  );
}
