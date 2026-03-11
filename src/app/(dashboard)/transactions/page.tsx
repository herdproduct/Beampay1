"use client";

import { useEffect, useState, useCallback, useRef, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowDown, CheckCircle2, Clock, ArrowLeft, Sparkles } from "lucide-react";
import { PageTransition } from "@/components/page-transition";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { useAuthStore } from "@/stores/auth-store";
import { formatCurrency, convertCurrency, CurrencyCode } from "@/lib/currency";

interface Transaction {
  id: string;
  type: string;
  status: string;
  amount: number;
  currency: string;
  convertedAmount: number | null;
  convertedCurrency: string | null;
  fee: number;
  senderId: string | null;
  receiverId: string | null;
  category: string | null;
  description: string | null;
  createdAt: string;
  sender?: { firstName: string; lastName: string } | null;
  receiver?: { firstName: string; lastName: string } | null;
}

type FilterType = "all" | "sent" | "received" | "topup";

const avatarColors = [
  "#ec4899",
  "#3b82f6",
  "#eab308",
  "#a855f7",
  "#14b8a6",
  "#f97316",
  "#10b981",
];

function formatTxDate(dateStr: string) {
  const d = new Date(dateStr);
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const hh = d.getHours().toString().padStart(2, "0");
  const mm = d.getMinutes().toString().padStart(2, "0");
  return `${months[d.getMonth()]} ${d.getDate()}, ${hh}:${mm}`;
}

const FILTERS: { key: FilterType; label: string }[] = [
  { key: "all", label: "All" },
  { key: "sent", label: "Sent" },
  { key: "received", label: "Received" },
  { key: "topup", label: "Top Up" },
];

export default function TransactionsPage() {
  const { user } = useAuthStore();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);
  const [filter, setFilter] = useState<FilterType>("all");
  const loadingMore = useRef(false);

  const fetchTransactions = useCallback(
    async (pageNum: number, append = false) => {
      if (loadingMore.current) return;
      loadingMore.current = true;
      try {
        const params = new URLSearchParams({ page: pageNum.toString(), limit: "20" });
        const res = await fetch(`/api/transactions?${params}`);
        const data = await res.json();
        const newTxs = data.transactions || [];

        if (append) {
          setTransactions((prev) => [...prev, ...newTxs]);
        } else {
          setTransactions(newTxs);
        }
        setHasMore(pageNum < data.pagination?.totalPages);
      } catch {}
      setLoading(false);
      loadingMore.current = false;
    },
    []
  );

  useEffect(() => {
    setPage(1);
    setLoading(true);
    fetchTransactions(1);
  }, [fetchTransactions]);

  useEffect(() => {
    function handleScroll() {
      if (
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 300 &&
        hasMore &&
        !loadingMore.current
      ) {
        const nextPage = page + 1;
        setPage(nextPage);
        fetchTransactions(nextPage, true);
      }
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [page, hasMore, fetchTransactions]);

  const filteredTransactions = useMemo(() => {
    if (filter === "all") return transactions;
    return transactions.filter((tx) => {
      const isSender = tx.senderId === user?.id;
      const isOutgoing = tx.type === "send" && isSender;
      if (filter === "sent") return isOutgoing;
      if (filter === "received") return tx.type === "send" && !isSender;
      if (filter === "topup") return tx.type === "topup" || tx.type === "receive";
      return true;
    });
  }, [transactions, filter, user?.id]);

  return (
    <PageTransition>
    <div className="min-h-screen bg-white dark:bg-[#000000]">
      {/* Header */}
      <div className="px-5 pt-5 pb-2">
        <h1 className="text-[28px] font-bold text-[#09090b] dark:text-[#fafafa]">Activities</h1>
      </div>

      {/* Filter Tabs */}
      <div className="px-5 pb-4">
        <div className="flex gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-full text-[14px] font-medium transition-all ${
                filter === f.key
                  ? "bg-[#27272a] text-white dark:bg-[#FFF861] dark:text-[#18181b]"
                  : "bg-[#f4f4f5] text-[#71717a] dark:bg-[#27272a] dark:text-[#a1a1aa]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Transaction List */}
      <div className="px-5 pb-8">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3"
              >
                <div className="w-[48px] h-[48px] rounded-full skeleton-shimmer shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 skeleton-shimmer rounded w-3/4" />
                  <div className="h-3 skeleton-shimmer rounded w-1/2" />
                </div>
                <div className="space-y-2 text-right">
                  <div className="h-4 skeleton-shimmer rounded w-20" />
                  <div className="h-3 skeleton-shimmer rounded w-16" />
                </div>
              </motion.div>
            ))}
          </div>
        ) : filteredTransactions.length === 0 ? (
          <div className="py-16 text-center">
            <div className="w-14 h-14 bg-gray-100 dark:bg-[#27272a] rounded-2xl flex items-center justify-center mx-auto mb-3">
              <Sparkles className="w-6 h-6 text-gray-300 dark:text-[#a1a1aa]" />
            </div>
            <p className="text-gray-500 dark:text-[#a1a1aa] text-sm font-medium">
              {filter === "all" ? "No activities yet" : `No ${filter} transactions`}
            </p>
            <p className="text-gray-300 dark:text-[#3f3f46] text-xs mt-1">
              {filter === "all" ? "Send or receive money to get started" : "Try a different filter"}
            </p>
          </div>
        ) : (
          <div className="flex flex-col">
            {filteredTransactions.map((tx, i) => {
              const isSender = tx.senderId === user?.id;
              const isOutgoing = tx.type === "send" && isSender;
              const isTopup = tx.type === "topup";
              const isExchange = tx.type === "exchange";
              const person = isOutgoing ? tx.receiver : tx.sender;

              const name =
                (person ? `${person.firstName} ${person.lastName}` : null) ||
                tx.description ||
                (isTopup ? "Top Up" : isExchange ? "Exchange" : "Payment");

              const isIncoming = isTopup || (!isOutgoing && !isExchange);

              const isPersonTx = !!person && !isTopup;
              const avatarInitials = isPersonTx
                ? `${person!.firstName[0]}${person!.lastName[0]}`
                : name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

              const avatarBg = isTopup
                ? "#d1fae5"
                : isExchange
                ? "#ffedd5"
                : avatarColors[i % avatarColors.length];

              const convertedIDR = convertCurrency(
                tx.amount,
                tx.currency as CurrencyCode,
                "IDR"
              );

              const isLast = i === filteredTransactions.length - 1;

              return (
                <motion.button
                  key={tx.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.04, 0.4), duration: 0.35 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedTx(tx)}
                  className="text-left w-full"
                >
                  <div className="flex gap-3 items-center py-[2px]">
                    {/* Avatar */}
                    <div
                      className="w-[48px] h-[48px] rounded-full flex items-center justify-center shrink-0 overflow-hidden"
                      style={{ background: avatarBg }}
                    >
                      {isTopup ? (
                        <ArrowDown className="w-5 h-5 text-[#10b981]" />
                      ) : isExchange ? (
                        <ArrowUp className="w-5 h-5 text-[#f97316]" />
                      ) : (
                        <span className="text-[16px] font-semibold text-white leading-none">
                          {avatarInitials}
                        </span>
                      )}
                    </div>

                    {/* Details + Amount */}
                    <div
                      className={`flex flex-1 items-center gap-1 py-[13px] ${
                        !isLast ? "border-b border-[#f3f4f6] dark:border-[#27272a]" : ""
                      }`}
                    >
                      {/* Left: name + date */}
                      <div className="flex-1 min-w-0 flex flex-col gap-1">
                        <p className="text-[16px] font-semibold text-[#09090b] dark:text-[#fafafa] truncate">
                          {name}
                        </p>
                        <p className="text-[14px] text-[#9ca3af] dark:text-[#a1a1aa]">
                          {formatTxDate(tx.createdAt)}
                        </p>
                      </div>

                      {/* Right: amounts */}
                      <div className="flex flex-col gap-1 items-end shrink-0">
                        <p className={`text-[16px] font-semibold text-right ${
                          isIncoming
                            ? "text-[#10b981]"
                            : "text-[#09090b] dark:text-[#fafafa]"
                        }`}>
                          {isIncoming ? "+" : "-"}
                          {tx.amount.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}{" "}
                          {tx.currency}
                        </p>
                        <p className={`text-[14px] text-right ${
                          isIncoming
                            ? "text-[#10b981]"
                            : "text-[#9ca3af] dark:text-[#a1a1aa]"
                        }`}>
                          {isIncoming ? "+" : "-"}
                          {convertedIDR.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}{" "}
                          IDR
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}
      </div>

      {/* Detail sheet */}
      <Sheet open={!!selectedTx} onOpenChange={() => setSelectedTx(null)}>
        <SheetContent
          side="bottom"
          showCloseButton={false}
          className="rounded-t-[20px] border-t-0 p-0 bg-white dark:bg-[#18181b] max-w-[430px] mx-auto h-[80vh] overflow-y-auto"
        >
          <SheetTitle className="sr-only">Transaction Details</SheetTitle>
          {selectedTx && (() => {
            const isOutgoing = selectedTx.type === "send" && selectedTx.senderId === user?.id;
            const isSuccess = selectedTx.status === "completed";
            const person = isOutgoing ? selectedTx.receiver : selectedTx.sender;
            const name = person
              ? `${person.firstName} ${person.lastName}`
              : selectedTx.description || selectedTx.type;
            const amountDisplay = `${formatCurrency(selectedTx.amount, selectedTx.currency as CurrencyCode)}`;

            const details: { label: string; value: string }[] = [];
            if (person) {
              details.push({ label: isOutgoing ? "Recipient" : "Sender", value: name });
            }
            details.push({ label: "Type", value: selectedTx.type.charAt(0).toUpperCase() + selectedTx.type.slice(1) });
            details.push({ label: "Currency", value: selectedTx.currency });
            details.push({
              label: "Date",
              value: new Date(selectedTx.createdAt).toLocaleDateString("en-US", {
                month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit",
              }),
            });
            if (selectedTx.fee > 0) {
              details.push({ label: "Fee", value: formatCurrency(selectedTx.fee, selectedTx.currency as CurrencyCode) });
            }
            if (selectedTx.category) {
              details.push({ label: "Category", value: selectedTx.category });
            }
            if (selectedTx.description) {
              details.push({ label: "Note", value: selectedTx.description });
            }

            return (
              <div className="flex flex-col items-center px-5 pt-8 pb-10">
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
                  {amountDisplay}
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
                  onClick={() => setSelectedTx(null)}
                  className="w-full h-[52px] rounded-full bg-[#27272a] dark:bg-[#FFF861] flex items-center justify-center gap-2 active:opacity-80 transition-opacity press-scale"
                >
                  <ArrowLeft className="w-5 h-5 text-white dark:text-[#18181b]" />
                  <span className="text-[16px] font-semibold text-white dark:text-[#18181b]">
                    Back to Home
                  </span>
                </button>
              </div>
            );
          })()}
        </SheetContent>
      </Sheet>
    </div>
    </PageTransition>
  );
}
