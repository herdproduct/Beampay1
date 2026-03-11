"use client";

import { useEffect, useState } from "react";
import { CreditCard, Wifi, Snowflake } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SubPageHeader } from "@/components/layout/header";
import { PageTransition } from "@/components/page-transition";
import { CURRENCIES, CurrencyCode, formatCurrency } from "@/lib/currency";

interface Wallet {
  id: string;
  currency: string;
  balance: number;
  isDefault: boolean;
  cardNumber: string | null;
  cardExpiry: string | null;
  frozen: boolean;
}

export default function PaymentPage() {
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/wallet/balance")
      .then((r) => r.json())
      .then((data) => setWallets(data.wallets || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const cardsWithNumber = wallets.filter((w) => w.cardNumber);
  const walletsOnly = wallets.filter((w) => !w.cardNumber);

  if (loading) {
    return (
      <div>
        <SubPageHeader title="Payment" />
        <div className="px-5 mt-4 space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 rounded-2xl skeleton-shimmer" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <PageTransition>
      <div>
        <SubPageHeader title="Payment" />

        <div className="px-5 mt-4 space-y-8">
          {/* Virtual Cards */}
          {cardsWithNumber.length > 0 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-[17px] font-bold">Virtual Cards</h2>
                <p className="text-[14px] text-muted-foreground mt-1">Your issued payment cards</p>
              </div>

              <div className="space-y-3">
                {cardsWithNumber.map((card) => {
                  const curr = CURRENCIES[card.currency as CurrencyCode];
                  return (
                    <div
                      key={card.id}
                      className="relative overflow-hidden rounded-2xl p-4 bg-gradient-to-br from-[#18181b] via-[#27272a] to-[#3f3f46]"
                    >
                      {card.frozen && (
                        <div className="absolute inset-0 bg-blue-900/40 backdrop-blur-sm flex items-center justify-center rounded-2xl z-10">
                          <Snowflake className="w-5 h-5 text-blue-300 mr-2" />
                          <span className="text-sm text-blue-200 font-medium">Frozen</span>
                        </div>
                      )}
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-white/50 text-xs">{curr?.flag} {curr?.name}</p>
                          <p className="text-white text-lg font-bold mt-1">
                            {formatCurrency(card.balance, card.currency as CurrencyCode)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {card.isDefault && (
                            <Badge variant="outline" className="text-paris-daisy-400 border-paris-daisy-400/30 text-[10px] rounded-full">
                              Default
                            </Badge>
                          )}
                          <Wifi className="w-4 h-4 text-white/30 rotate-90" />
                        </div>
                      </div>
                      <div className="flex items-end justify-between mt-4">
                        <p className="text-white/60 text-sm font-mono tracking-wider">•••• {card.cardNumber?.slice(-4)}</p>
                        <p className="text-white/40 text-xs">{card.cardExpiry}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Wallets */}
          {walletsOnly.length > 0 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-[17px] font-bold">Wallets</h2>
                <p className="text-[14px] text-muted-foreground mt-1">Your currency balances</p>
              </div>

              <div className="space-y-1">
                {walletsOnly.map((w) => {
                  const curr = CURRENCIES[w.currency as CurrencyCode];
                  return (
                    <div key={w.id} className="flex items-center gap-4 py-3 border-b border-border/40 last:border-0">
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-lg shrink-0">
                        {curr?.flag}
                      </div>
                      <div className="flex-1">
                        <p className="text-[15px] font-semibold">{curr?.name}</p>
                        <p className="text-[13px] text-muted-foreground">{w.currency}</p>
                      </div>
                      <p className="text-[15px] font-bold">
                        {formatCurrency(w.balance, w.currency as CurrencyCode)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {wallets.length === 0 && (
            <div className="text-center py-12">
              <CreditCard className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
              <p className="text-muted-foreground">No payment methods yet</p>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
