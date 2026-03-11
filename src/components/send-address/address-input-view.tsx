"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clipboard, Clock } from "lucide-react";

const SOLANA_ADDRESS_REGEX = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

const RECENT_ADDRESSES = [
  { address: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU", label: "Alex W." },
  { address: "Gh9ZwEmdLJ8DscKNTkTqPbNwLNNBjuSzaG9Vp2KGtKJr", label: "Sarah M." },
  { address: "3Kzh9qAqVWQhEsfQZ7GYRnMJPiHGnSQ3bMZMgGhGNQai", label: "Dev Fund" },
];

interface AddressInputViewProps {
  onContinue: (address: string, amount: string) => void;
}

export function AddressInputView({ onContinue }: AddressInputViewProps) {
  const [address, setAddress] = useState("");
  const [amount, setAmount] = useState("");

  const isValidAddress = SOLANA_ADDRESS_REGEX.test(address);
  const isValidAmount = parseFloat(amount) > 0;
  const canContinue = isValidAddress && isValidAmount;

  async function handlePaste() {
    try {
      const text = await navigator.clipboard.readText();
      setAddress(text.trim());
    } catch {
      // clipboard denied
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col px-5 pb-10"
    >
      {/* Recipient Address */}
      <label className="text-[13px] font-medium text-[#a1a1aa] dark:text-[#a1a1aa] mb-2 mt-2">
        Recipient Address
      </label>
      <div className="flex items-center gap-2 bg-[#f4f4f5] dark:bg-[#27272a] rounded-xl px-4 h-[48px]">
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter Solana address"
          className="flex-1 bg-transparent text-[15px] text-[#09090b] dark:text-[#fafafa] placeholder:text-[#a1a1aa] dark:placeholder:text-[#71717a] outline-none"
        />
        <button
          onClick={handlePaste}
          className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#3f3f46] active:opacity-70 transition-opacity"
        >
          <Clipboard className="w-4 h-4 text-[#71717a] dark:text-[#a1a1aa]" />
          <span className="text-[13px] font-medium text-[#71717a] dark:text-[#a1a1aa]">
            Paste
          </span>
        </button>
      </div>
      {address.length > 0 && !isValidAddress && (
        <p className="text-[12px] text-[#FF3B30] mt-1">Invalid Solana address</p>
      )}

      {/* Amount */}
      <label className="text-[13px] font-medium text-[#a1a1aa] dark:text-[#a1a1aa] mb-2 mt-5">
        Amount (USDT)
      </label>
      <div className="flex items-center bg-[#f4f4f5] dark:bg-[#27272a] rounded-xl px-4 h-[48px]">
        <span className="text-[15px] font-medium text-[#a1a1aa] dark:text-[#a1a1aa] mr-2">
          $
        </span>
        <input
          type="number"
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
          min="0"
          step="0.01"
          className="flex-1 bg-transparent text-[15px] text-[#09090b] dark:text-[#fafafa] placeholder:text-[#a1a1aa] dark:placeholder:text-[#71717a] outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        <span className="text-[13px] font-medium text-[#a1a1aa] dark:text-[#a1a1aa]">
          USDT
        </span>
      </div>

      {/* Continue button */}
      <button
        disabled={!canContinue}
        onClick={() => canContinue && onContinue(address, amount)}
        className={`mt-6 w-full h-[52px] rounded-full flex items-center justify-center text-[16px] font-semibold transition-opacity ${
          canContinue
            ? "bg-[#27272a] dark:bg-[#FFF861] text-white dark:text-[#18181b] active:opacity-80"
            : "bg-[#e4e4e7] dark:bg-[#3f3f46] text-[#a1a1aa] dark:text-[#a1a1aa] cursor-not-allowed"
        }`}
      >
        Continue
      </button>

      {/* Recent Addresses */}
      <div className="mt-8">
        <div className="flex items-center gap-2 mb-3">
          <Clock className="w-4 h-4 text-[#a1a1aa] dark:text-[#a1a1aa]" />
          <span className="text-[13px] font-medium text-[#a1a1aa] dark:text-[#a1a1aa]">
            Recent Addresses
          </span>
        </div>
        <div className="flex flex-col gap-1">
          {RECENT_ADDRESSES.map((item) => (
            <button
              key={item.address}
              onClick={() => setAddress(item.address)}
              className="flex items-center gap-3 py-3 px-3 rounded-xl hover:bg-[#f4f4f5] dark:hover:bg-[#27272a] active:opacity-70 transition-all text-left w-full"
            >
              <div className="w-9 h-9 rounded-full bg-[#e4e4e7] dark:bg-[#3f3f46] flex items-center justify-center shrink-0">
                <span className="text-[13px] font-semibold text-[#71717a] dark:text-[#a1a1aa]">
                  {item.label.split(" ").map((w) => w[0]).join("")}
                </span>
              </div>
              <div className="flex flex-col gap-[1px] min-w-0">
                <span className="text-[14px] font-medium text-[#09090b] dark:text-[#fafafa]">
                  {item.label}
                </span>
                <span className="text-[12px] text-[#a1a1aa] dark:text-[#a1a1aa] truncate">
                  {item.address.slice(0, 4)}...{item.address.slice(-4)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
