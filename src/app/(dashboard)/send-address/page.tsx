"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, Loader2 } from "lucide-react";
import { SwipeToSend } from "@/components/send-address/swipe-to-send";
import { TransferResult } from "@/components/send-address/transfer-result";
import { PageTransition } from "@/components/page-transition";

function randomHex(len: number) {
  const chars = "0123456789abcdef";
  let out = "";
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * 16)];
  return out;
}

function randomBase58(len: number) {
  const chars = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  let out = "";
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function SendAddressContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const toAddress = searchParams.get("to") || "";
  const amount = searchParams.get("amount") || "0";
  const [step, setStep] = useState<"confirm" | "sending" | "success" | "pending">("confirm");
  const [txData, setTxData] = useState({
    internalId: "",
    signature: "",
    date: "",
  });
  const [balanceUSD, setBalanceUSD] = useState<number | null>(null);
  const [error, setError] = useState("");

  const senderAddress = "0x90f9e5f178423d63511004687b43e82be311ac5d";
  const fee = "0.50";
  const truncatedTo = toAddress.length > 12
    ? `${toAddress.slice(0, 6)}...${toAddress.slice(-4)}`
    : toAddress;
  const initials = toAddress.slice(0, 2).toUpperCase();

  useEffect(() => {
    fetch("/api/wallet/balance")
      .then((r) => r.json())
      .then((data) => {
        const usdWallet = (data.wallets || []).find((w: { currency: string }) => w.currency === "USD");
        setBalanceUSD(usdWallet ? usdWallet.balance : 0);
      })
      .catch(() => setBalanceUSD(0));
  }, []);

  const totalNeeded = parseFloat(amount) + parseFloat(fee);
  const insufficientFunds = balanceUSD !== null && balanceUSD < totalNeeded;

  async function handleSwipeComplete() {
    setStep("sending");
    setError("");

    try {
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: parseFloat(amount),
          fee: parseFloat(fee),
          currency: "USD",
          type: "send",
          destination: toAddress,
          description: `Send to ${toAddress.slice(0, 8)}...`,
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
      setTxData({
        internalId: data.transaction.id,
        signature: randomBase58(88),
        date: dateStr,
      });
      setStep("success");
    } catch {
      setError("Network error. Please try again.");
      setStep("confirm");
    }
  }

  const resultDetails = [
    { label: "Recipient", value: truncatedTo },
    { label: "Sender", value: `${senderAddress.slice(0, 6)}...${senderAddress.slice(-4)}` },
    { label: "Date", value: txData.date },
    { label: "Internal ID", value: txData.internalId },
    { label: "Signature", value: `${txData.signature.slice(0, 12)}...` },
    { label: "Amount", value: `$${amount} USDT` },
    { label: "Chain", value: "Solana" },
    { label: "Token", value: "USDT" },
    { label: "Fee", value: `$${fee}` },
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
        {/* Confirm Screen */}
        {step === "confirm" && (
          <motion.div
            key="confirm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="px-5 pb-10"
          >
            {/* Recipient card */}
            <div className="flex flex-col items-center py-8">
              <div className="w-[64px] h-[64px] rounded-full bg-[#e4e4e7] dark:bg-[#3f3f46] flex items-center justify-center mb-3">
                <span className="text-[20px] font-bold text-[#71717a] dark:text-[#a1a1aa]">
                  {initials}
                </span>
              </div>
              <p className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa] mb-1">
                Sending to
              </p>
              <p className="text-[16px] font-semibold text-[#09090b] dark:text-[#fafafa]">
                {truncatedTo}
              </p>
            </div>

            {/* Amount */}
            <div className="text-center mb-8">
              <p className="text-[40px] font-bold text-[#09090b] dark:text-[#fafafa]">
                ${amount}
              </p>
              <p className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa]">USDT</p>
            </div>

            {/* Fee info */}
            <div className="bg-[#fafafa] dark:bg-[#27272a] rounded-2xl p-4 space-y-3 mb-8">
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa]">
                  Network Fee
                </span>
                <span className="text-[14px] font-medium text-[#09090b] dark:text-[#fafafa]">
                  ${fee}
                </span>
              </div>
              <div className="border-t border-[#e4e4e7] dark:border-[#3f3f46]" />
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa]">
                  Total
                </span>
                <span className="text-[14px] font-semibold text-[#09090b] dark:text-[#fafafa]">
                  ${(parseFloat(amount) + parseFloat(fee)).toFixed(2)}
                </span>
              </div>
              <div className="border-t border-[#e4e4e7] dark:border-[#3f3f46]" />
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa]">
                  Chain
                </span>
                <span className="text-[14px] font-medium text-[#09090b] dark:text-[#fafafa]">
                  Solana
                </span>
              </div>
            </div>

            {/* Balance info */}
            {balanceUSD !== null && (
              <div className="bg-[#fafafa] dark:bg-[#27272a] rounded-2xl p-4 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa]">
                    Available Balance
                  </span>
                  <span className="text-[14px] font-medium text-[#09090b] dark:text-[#fafafa]">
                    ${balanceUSD.toFixed(2)}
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
            {insufficientFunds && (
              <p className="text-[14px] text-[#FF3B30] text-center mb-4 font-medium">
                Insufficient funds. You need ${totalNeeded.toFixed(2)} but have ${balanceUSD?.toFixed(2)}.
              </p>
            )}

            {/* Swipe to send */}
            {!insufficientFunds && (
              <SwipeToSend onSwipeComplete={handleSwipeComplete} />
            )}
          </motion.div>
        )}

        {/* Sending Screen */}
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

        {/* Result Screen */}
        {(step === "success" || step === "pending") && (
          <motion.div key="result">
            <TransferResult
              status={step}
              amount={amount}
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

export default function SendAddressPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white dark:bg-[#000000] flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-[#FFF861] animate-spin" />
        </div>
      }
    >
      <SendAddressContent />
    </Suspense>
  );
}
