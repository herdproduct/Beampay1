"use client";

import { useEffect, useRef, useState } from "react";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { useWalletStore } from "@/stores/wallet-store";
import { CURRENCIES, CurrencyCode, formatCurrency } from "@/lib/currency";

function AnimatedBalance({ value, currency }: { value: number; currency: CurrencyCode }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef({ start: 0, end: value });

  useEffect(() => {
    ref.current.end = value;
    const start = ref.current.start;
    const duration = 800;
    const startTime = performance.now();

    function animate(time: number) {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (value - start) * eased;
      setDisplay(current);
      if (progress < 1) requestAnimationFrame(animate);
      else ref.current.start = value;
    }
    requestAnimationFrame(animate);
  }, [value]);

  return <span>{formatCurrency(display, currency)}</span>;
}

export function BalanceCards() {
  const { wallets, loading } = useWalletStore();

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-36 rounded-[20px] bg-card animate-pulse" />
        ))}
      </div>
    );
  }

  const totalUSD = wallets.reduce((sum, w) => {
    const rate =
      w.currency === "USD" ? 1 : w.currency === "EUR" ? 1.09 : w.currency === "GBP" ? 1.27 : 1;
    return sum + w.balance * rate;
  }, 0);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* Total balance card */}
      <div className="sm:col-span-2 lg:col-span-1 glass p-6 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground font-medium">
            Total Balance
          </span>
          <Wallet className="w-5 h-5 text-paris-daisy-600 dark:text-paris-daisy-400" />
        </div>
        <div className="text-4xl font-extrabold tracking-tight">
          <AnimatedBalance value={totalUSD} currency="USD" />
        </div>
        <div className="flex items-center gap-1 text-sm text-success">
          <TrendingUp className="w-4 h-4" />
          <span>+12.5% this month</span>
        </div>
      </div>

      {/* Individual wallets */}
      {wallets.slice(0, 2).map((wallet) => {
        const curr = CURRENCIES[wallet.currency as CurrencyCode];
        return (
          <div key={wallet.id} className="glass p-6 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">{curr?.flag}</span>
                <span className="text-sm text-muted-foreground font-medium">
                  {wallet.currency}
                </span>
              </div>
              {wallet.isDefault && (
                <span className="text-xs bg-paris-daisy-500/10 text-paris-daisy-600 dark:text-paris-daisy-400 px-2 py-0.5 rounded-full font-medium">
                  Default
                </span>
              )}
            </div>
            <div className="text-2xl font-bold">
              <AnimatedBalance
                value={wallet.balance}
                currency={wallet.currency as CurrencyCode}
              />
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <TrendingDown className="w-4 h-4 text-destructive" />
              <span>-3.2% this week</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
