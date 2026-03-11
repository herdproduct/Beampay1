"use client";

import Link from "next/link";
import { ArrowUpRight, ArrowDownLeft, ArrowLeftRight, Plus } from "lucide-react";
import { useWalletStore } from "@/stores/wallet-store";
import { useAuthStore } from "@/stores/auth-store";
import { formatCurrency, CurrencyCode } from "@/lib/currency";

const typeIcons: Record<string, typeof ArrowUpRight> = {
  send: ArrowUpRight,
  receive: ArrowDownLeft,
  exchange: ArrowLeftRight,
  topup: Plus,
};

function formatRelativeTime(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

export function RecentTransactions() {
  const { transactions, loading } = useWalletStore();
  const { user } = useAuthStore();

  if (loading) {
    return (
      <div className="glass p-6 space-y-4">
        <div className="h-6 w-40 bg-secondary rounded animate-pulse" />
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-16 bg-secondary rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="glass p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold">Recent Transactions</h3>
        <Link
          href="/transactions"
          className="text-sm text-paris-daisy-600 dark:text-paris-daisy-400 hover:underline font-medium"
        >
          View all
        </Link>
      </div>

      {transactions.length === 0 ? (
        <p className="text-center text-muted-foreground py-8 text-sm">
          No transactions yet
        </p>
      ) : (
        <div className="space-y-2">
          {transactions.map((tx) => {
            const Icon = typeIcons[tx.type] || ArrowUpRight;
            const isSender = tx.senderId === user?.id;
            const isOutgoing = tx.type === "send" && isSender;
            const person = isOutgoing ? tx.receiver : tx.sender;
            const name = person
              ? `${person.firstName} ${person.lastName}`
              : tx.type === "topup"
              ? "Top Up"
              : "Exchange";

            return (
              <div
                key={tx.id}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-colors"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isOutgoing
                      ? "bg-destructive/10 text-destructive"
                      : "bg-success/10 text-success"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{name}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {tx.description || tx.type}
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className={`text-sm font-semibold ${
                      isOutgoing ? "text-destructive" : "text-success"
                    }`}
                  >
                    {isOutgoing ? "-" : "+"}
                    {formatCurrency(tx.amount, tx.currency as CurrencyCode)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatRelativeTime(tx.createdAt)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
