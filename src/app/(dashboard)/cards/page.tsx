"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Wifi, Snowflake, Lock, Copy, Check } from "lucide-react";
import { PageTransition } from "@/components/page-transition";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { SubPageHeader } from "@/components/layout/header";
import { useAuthStore } from "@/stores/auth-store";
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

export default function CardsPage() {
  const { user } = useAuthStore();
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showNumber, setShowNumber] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch("/api/wallet/balance")
      .then((r) => r.json())
      .then((data) =>
        setWallets((data.wallets || []).filter((w: Wallet) => w.cardNumber))
      )
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const card = wallets[selectedIdx];
  const cardNum = card?.cardNumber || "";
  const maskedNum = showNumber
    ? cardNum.replace(/(.{4})/g, "$1 ").trim()
    : `•••• •••• •••• ${cardNum.slice(-4)}`;
  const curr = card ? CURRENCIES[card.currency as CurrencyCode] : null;

  function copyNumber() {
    navigator.clipboard.writeText(cardNum);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (loading) {
    return (
      <div>
        <SubPageHeader title="Cards" />
        <div className="px-5 space-y-4">
          <div className="h-52 rounded-3xl bg-card animate-pulse" />
          <div className="h-40 rounded-2xl bg-card animate-pulse" />
        </div>
      </div>
    );
  }

  if (wallets.length === 0) {
    return (
      <div>
        <SubPageHeader title="Cards" />
        <div className="px-5 py-20 text-center">
          <p className="text-muted-foreground">No virtual cards yet</p>
        </div>
      </div>
    );
  }

  return (
    <PageTransition>
    <div>
      <SubPageHeader title="Cards" />

      <div className="px-5 space-y-4">
        {/* Card selector */}
        {wallets.length > 1 && (
          <div className="flex gap-2">
            {wallets.map((w, i) => (
              <button
                key={w.id}
                onClick={() => {
                  setSelectedIdx(i);
                  setFlipped(false);
                }}
                className={`px-4 py-2.5 rounded-2xl text-sm font-semibold transition-colors ${
                  i === selectedIdx
                    ? "bg-foreground text-background"
                    : "bg-card text-muted-foreground border border-border/50"
                }`}
              >
                {CURRENCIES[w.currency as CurrencyCode]?.flag} {w.currency}
              </button>
            ))}
          </div>
        )}

        {/* 3D Card */}
        <div className="relative" style={{ perspective: 1000 }}>
          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative cursor-pointer"
            onClick={() => setFlipped(!flipped)}
          >
            {/* Front */}
            <div
              className="relative overflow-hidden rounded-3xl p-6 h-52 bg-gradient-to-br from-[#18181b] via-[#27272a] to-[#3f3f46]"
              style={{ backfaceVisibility: "hidden" }}
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-pay/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              {card?.frozen && (
                <div className="absolute inset-0 bg-blue-900/50 backdrop-blur-sm flex items-center justify-center rounded-3xl">
                  <div className="text-center">
                    <Snowflake className="w-8 h-8 text-blue-300 mx-auto mb-2" />
                    <p className="text-sm font-medium text-blue-200">Card Frozen</p>
                  </div>
                </div>
              )}
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white/80">
                    BeamPay {curr?.name}
                  </span>
                  <Wifi className="w-5 h-5 text-white/50 rotate-90" />
                </div>
                <div>
                  <span className="text-lg font-mono text-white/90 tracking-wider">
                    {maskedNum}
                  </span>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs text-white/40 mb-0.5">Card Holder</p>
                    <p className="text-sm font-medium text-white/90">
                      {user ? `${user.firstName} ${user.lastName}` : ""}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-white/40 mb-0.5">Expires</p>
                    <p className="text-sm font-medium text-white/90">
                      {card?.cardExpiry}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Back */}
            <div
              className="absolute inset-0 overflow-hidden rounded-3xl p-6 h-52 bg-gradient-to-br from-[#3f3f46] via-[#27272a] to-[#18181b]"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            >
              <div className="h-10 bg-white/20 -mx-6 mt-2" />
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-8 bg-white/10 rounded flex-1 mr-4 flex items-center px-3">
                    <span className="text-xs font-mono text-white/70">CVV: •••</span>
                  </div>
                  <Lock className="w-4 h-4 text-white/40" />
                </div>
                <p className="text-xs text-white/40 leading-relaxed">
                  This virtual card is issued by BeamPay for online transactions only.
                </p>
              </div>
            </div>
          </motion.div>
          <p className="text-center text-xs text-muted-foreground mt-3">
            Tap card to flip
          </p>
        </div>

        {/* Card info */}
        <div className="bg-card rounded-2xl p-5 space-y-4 border border-border/30 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Balance</span>
            <span className="text-lg font-bold">
              {card && formatCurrency(card.balance, card.currency as CurrencyCode)}
            </span>
          </div>

          {card?.isDefault && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Status</span>
              <Badge className="bg-pay/10 text-pay-dark border-pay/20 rounded-full">
                Default Card
              </Badge>
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Show number</span>
            <Switch checked={showNumber} onCheckedChange={setShowNumber} />
          </div>

          {showNumber && (
            <div className="flex items-center gap-2">
              <code className="flex-1 p-3 rounded-2xl bg-secondary text-sm font-mono">
                {cardNum.replace(/(.{4})/g, "$1 ").trim()}
              </code>
              <Button variant="ghost" size="icon" onClick={copyNumber} className="rounded-xl">
                {copied ? (
                  <Check className="w-4 h-4 text-pay-dark" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
    </PageTransition>
  );
}
