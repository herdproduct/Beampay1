"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronLeft, Search } from "lucide-react";
import {
  getBanksForCountry,
  TRANSFER_PURPOSES,
  type BankCountry,
} from "@/lib/bank-data";

export interface BankTransferFormData {
  recipientName: string;
  accountNumber: string;
  bankName: string;
  purposeLabel: string;
}

interface BankTransferFormProps {
  country: BankCountry;
  onContinue: (data: BankTransferFormData) => void;
}

type SubView = "form" | "select-bank" | "select-purpose";

export function BankTransferForm({ country, onContinue }: BankTransferFormProps) {
  const [subView, setSubView] = useState<SubView>("form");
  const [recipientName, setRecipientName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [bankName, setBankName] = useState("");
  const [purposeLabel, setPurposeLabel] = useState("");
  const [bankSearch, setBankSearch] = useState("");

  const banks = getBanksForCountry(country);
  const isID = country === "ID";

  const canContinue = isID
    ? recipientName.trim() && accountNumber.trim() && bankName && purposeLabel
    : accountNumber.trim() && bankName && purposeLabel;

  const filteredBanks = bankSearch
    ? banks.filter((b) => b.name.toLowerCase().includes(bankSearch.toLowerCase()))
    : banks;

  if (subView === "select-bank") {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
        className="flex flex-col px-5 pb-10"
      >
        <button
          onClick={() => { setSubView("form"); setBankSearch(""); }}
          className="flex items-center gap-1 text-[14px] font-medium text-[#a1a1aa] dark:text-[#a1a1aa] mb-4 active:opacity-60 transition-opacity"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>

        {/* Search */}
        <div className="flex items-center gap-2 bg-[#f4f4f5] dark:bg-[#27272a] rounded-xl px-4 h-[48px] mb-4">
          <Search className="w-4 h-4 text-[#a1a1aa] dark:text-[#a1a1aa] shrink-0" />
          <input
            type="text"
            value={bankSearch}
            onChange={(e) => setBankSearch(e.target.value)}
            placeholder="Search bank..."
            className="flex-1 bg-transparent text-[15px] text-[#09090b] dark:text-[#fafafa] placeholder:text-[#a1a1aa] dark:placeholder:text-[#71717a] outline-none"
          />
        </div>

        {/* Bank list */}
        <div className="flex flex-col gap-1 overflow-y-auto max-h-[50vh]">
          {filteredBanks.map((bank) => (
            <button
              key={bank.id}
              onClick={() => { setBankName(bank.name); setSubView("form"); setBankSearch(""); }}
              className={`flex items-center py-3 px-3 rounded-xl text-left w-full active:opacity-70 transition-all ${
                bankName === bank.name
                  ? "bg-[#FFF861]/20 dark:bg-[#FFF861]/10"
                  : "hover:bg-[#f4f4f5] dark:hover:bg-[#27272a]"
              }`}
            >
              <span className="text-[15px] font-medium text-[#09090b] dark:text-[#fafafa]">
                {bank.name}
              </span>
            </button>
          ))}
          {filteredBanks.length === 0 && (
            <p className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa] text-center py-6">
              No banks found
            </p>
          )}
        </div>
      </motion.div>
    );
  }

  if (subView === "select-purpose") {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
        className="flex flex-col px-5 pb-10"
      >
        <button
          onClick={() => setSubView("form")}
          className="flex items-center gap-1 text-[14px] font-medium text-[#a1a1aa] dark:text-[#a1a1aa] mb-4 active:opacity-60 transition-opacity"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>

        <div className="flex flex-col gap-1">
          {TRANSFER_PURPOSES.map((purpose) => (
            <button
              key={purpose}
              onClick={() => { setPurposeLabel(purpose); setSubView("form"); }}
              className={`flex items-center py-3 px-3 rounded-xl text-left w-full active:opacity-70 transition-all ${
                purposeLabel === purpose
                  ? "bg-[#FFF861]/20 dark:bg-[#FFF861]/10"
                  : "hover:bg-[#f4f4f5] dark:hover:bg-[#27272a]"
              }`}
            >
              <span className="text-[15px] font-medium text-[#09090b] dark:text-[#fafafa]">
                {purpose}
              </span>
            </button>
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col px-5 pb-10"
    >
      {/* Recipient Full Name (Indonesian only) */}
      {isID && (
        <>
          <label className="text-[13px] font-medium text-[#a1a1aa] dark:text-[#a1a1aa] mb-2 mt-2">
            Recipient Full Name
          </label>
          <div className="flex items-center bg-[#f4f4f5] dark:bg-[#27272a] rounded-xl px-4 h-[48px]">
            <input
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="Enter full name"
              className="flex-1 bg-transparent text-[15px] text-[#09090b] dark:text-[#fafafa] placeholder:text-[#a1a1aa] dark:placeholder:text-[#71717a] outline-none"
            />
          </div>
        </>
      )}

      {/* Account Number */}
      <label className="text-[13px] font-medium text-[#a1a1aa] dark:text-[#a1a1aa] mb-2 mt-5">
        Account Number
      </label>
      <div className="flex items-center bg-[#f4f4f5] dark:bg-[#27272a] rounded-xl px-4 h-[48px]">
        <input
          type="text"
          inputMode="numeric"
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ""))}
          placeholder="Enter account number"
          className="flex-1 bg-transparent text-[15px] text-[#09090b] dark:text-[#fafafa] placeholder:text-[#a1a1aa] dark:placeholder:text-[#71717a] outline-none"
        />
      </div>

      {/* Bank Name */}
      <label className="text-[13px] font-medium text-[#a1a1aa] dark:text-[#a1a1aa] mb-2 mt-5">
        Bank Name
      </label>
      <button
        onClick={() => setSubView("select-bank")}
        className="flex items-center justify-between bg-[#f4f4f5] dark:bg-[#27272a] rounded-xl px-4 h-[48px] w-full text-left"
      >
        <span className={`text-[15px] ${bankName ? "text-[#09090b] dark:text-[#fafafa] font-medium" : "text-[#a1a1aa] dark:text-[#a1a1aa]"}`}>
          {bankName || "Select bank"}
        </span>
        <ChevronDown className="w-4 h-4 text-[#a1a1aa] dark:text-[#a1a1aa]" />
      </button>

      {/* Purpose */}
      <label className="text-[13px] font-medium text-[#a1a1aa] dark:text-[#a1a1aa] mb-2 mt-5">
        Purpose
      </label>
      <button
        onClick={() => setSubView("select-purpose")}
        className="flex items-center justify-between bg-[#f4f4f5] dark:bg-[#27272a] rounded-xl px-4 h-[48px] w-full text-left"
      >
        <span className={`text-[15px] ${purposeLabel ? "text-[#09090b] dark:text-[#fafafa] font-medium" : "text-[#a1a1aa] dark:text-[#a1a1aa]"}`}>
          {purposeLabel || "Select purpose"}
        </span>
        <ChevronDown className="w-4 h-4 text-[#a1a1aa] dark:text-[#a1a1aa]" />
      </button>

      {/* Continue */}
      <button
        disabled={!canContinue}
        onClick={() =>
          canContinue &&
          onContinue({ recipientName, accountNumber, bankName, purposeLabel })
        }
        className={`mt-6 w-full h-[52px] rounded-full flex items-center justify-center text-[16px] font-semibold transition-opacity ${
          canContinue
            ? "bg-[#27272a] dark:bg-[#FFF861] text-white dark:text-[#18181b] active:opacity-80"
            : "bg-[#e4e4e7] dark:bg-[#3f3f46] text-[#a1a1aa] dark:text-[#a1a1aa] cursor-not-allowed"
        }`}
      >
        Continue
      </button>
    </motion.div>
  );
}
