"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDownLeft,
  ArrowLeftRight,
  Sun,
  Moon,
  Sparkles,
  ArrowDown,
  ArrowUp,
  X,
  QrCode,
  Link2,
  ScanLine,
  Send,
  Copy,
  Check,
  ChevronLeft,
  Loader2,
} from "lucide-react";
import { AddressInputView } from "@/components/send-address/address-input-view";
import { BankTransferForm } from "@/components/bank-transfer/bank-transfer-form";
import { getMinimumAmount } from "@/lib/bank-data";
import QRCode from "qrcode";
import { useTheme } from "next-themes";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { AnimatePresence } from "framer-motion";
import { useAuthStore } from "@/stores/auth-store";

import { formatCurrency, CurrencyCode, convertCurrency } from "@/lib/currency";

interface Wallet {
  id: string;
  currency: string;
  balance: number;
  isDefault: boolean;
}

interface Transaction {
  id: string;
  type: string;
  status: string;
  amount: number;
  currency: string;
  fee: number;
  senderId: string | null;
  receiverId: string | null;
  category: string | null;
  description: string | null;
  createdAt: string;
  sender?: { firstName: string; lastName: string } | null;
  receiver?: { firstName: string; lastName: string } | null;
}

function AnimatedBalance({ value, className }: { value: number; className?: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef({ start: 0, end: value });

  useEffect(() => {
    ref.current.end = value;
    const start = ref.current.start;
    const duration = 1000;
    const startTime = performance.now();
    function animate(time: number) {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = start + (value - start) * eased;
      setDisplay(current);
      if (progress < 1) requestAnimationFrame(animate);
      else ref.current.start = value;
    }
    requestAnimationFrame(animate);
  }, [value]);

  return (
    <span className={className}>
      $
      {display.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}
    </span>
  );
}

function formatTxDate(dateStr: string) {
  const d = new Date(dateStr);
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const hh = d.getHours().toString().padStart(2, "0");
  const mm = d.getMinutes().toString().padStart(2, "0");
  return `${months[d.getMonth()]} ${d.getDate()}, ${hh}:${mm}`;
}

function BalanceCard({ totalIDR, totalUSD }: { totalIDR: number; totalUSD: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef({ x: 0, y: 0 });
  const glareRef = useRef({ x: 50, y: 50 });
  const rafRef = useRef<number>(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    tiltRef.current = { x: (y - 0.5) * -20, y: (x - 0.5) * 20 };
    glareRef.current = { x: x * 100, y: y * 100 };
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(() => {
        setTilt({ ...tiltRef.current });
        setGlare({ ...glareRef.current, opacity: 0.3 });
        rafRef.current = 0;
      });
    }
  };

  const handlePointerEnter = () => setIsHovering(true);

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
    setGlare({ x: 50, y: 50, opacity: 0 });
    setIsHovering(false);
    setPressed(false);
  };

  // Dynamic shadow based on tilt
  const shadowX = tilt.y * -1.5;
  const shadowY = tilt.x * 1.5 + 8;
  const shadowSpread = isHovering ? 50 : 40;
  const shadowOpacity = isHovering ? 0.25 : 0.15;

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        scale: pressed ? 0.96 : isHovering ? 1.02 : 1,
      }}
      transition={{ type: "spring", stiffness: 250, damping: 18, mass: 0.8 }}
      style={{
        transformStyle: "preserve-3d",
        boxShadow: `${shadowX}px ${shadowY}px ${shadowSpread}px rgba(0,0,0,${shadowOpacity})`,
        transition: "box-shadow 0.2s ease",
      }}
      className="relative h-[254px] rounded-[18px] overflow-hidden cursor-pointer"
    >
      {/* Background image — parallax shift */}
      <motion.img
        src="/card-bg.png"
        alt=""
        animate={{
          x: tilt.y * -0.8,
          y: tilt.x * 0.8,
          scale: 1.06,
        }}
        transition={{ type: "spring", stiffness: 250, damping: 18 }}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Glare overlay — holographic reflection */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at ${glare.x}% ${glare.y}%, rgba(255,255,255,${glare.opacity}) 0%, rgba(255,255,255,${glare.opacity * 0.3}) 35%, transparent 65%)`,
          transition: "opacity 0.15s ease",
        }}
      />

      {/* Rainbow edge refraction */}
      <div
        className="absolute inset-0 z-20 pointer-events-none rounded-[18px]"
        style={{
          background: isHovering
            ? `conic-gradient(from ${(glare.x + glare.y) * 1.8}deg at ${glare.x}% ${glare.y}%, rgba(255,248,97,0.12), rgba(52,211,153,0.08), rgba(59,130,246,0.08), rgba(255,248,97,0.12))`
            : "none",
          transition: "opacity 0.3s ease",
          opacity: isHovering ? 1 : 0,
        }}
      />

      {/* Shimmer edge highlight */}
      <div className="absolute inset-0 z-20 pointer-events-none rounded-[18px] card-shimmer-edge" />

      {/* Inset border glow */}
      <div
        className="absolute inset-0 z-20 pointer-events-none rounded-[18px]"
        style={{
          boxShadow: isHovering
            ? `inset 0 0 30px rgba(255,248,97,0.06), inset 0 1px 0 rgba(255,255,255,0.15)`
            : `inset 0 1px 0 rgba(255,255,255,0.08)`,
          transition: "box-shadow 0.3s ease",
        }}
      />

      {/* Content — slight 3D depth offset */}
      <motion.div
        animate={{
          x: tilt.y * 0.3,
          y: tilt.x * -0.3,
        }}
        transition={{ type: "spring", stiffness: 250, damping: 18 }}
        style={{ transformStyle: "preserve-3d", transform: "translateZ(20px)" }}
        className="relative z-10 flex flex-col justify-between h-full"
      >
        {/* BeamPay logo top right */}
        <div className="flex justify-end p-4">
          <span className="text-[#865b0d] font-bold text-[18px] tracking-tight">
            Beam<span className="text-[#a37405]">Pay</span>
          </span>
        </div>

        {/* Balance bottom */}
        <div className="p-4">
          <p className="text-[#865b0d] text-[16px] font-normal leading-normal">
            {totalIDR.toLocaleString("id-ID", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}{" "}
            IDR
          </p>
          <AnimatedBalance
            value={totalUSD}
            className="text-[#27272a] text-[48px] font-semibold leading-[56px]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

const avatarColors = [
  "#ec4899",
  "#3b82f6",
  "#eab308",
  "#a855f7",
  "#14b8a6",
  "#f97316",
  "#10b981",
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

export default function HomePage() {
  const router = useRouter();
  const { user, setUser } = useAuthStore();
  const { theme, setTheme } = useTheme();
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [transferOpen, setTransferOpen] = useState(false);
  const [transferView, setTransferView] = useState<"menu" | "send-by-address" | "bank-transfer-id" | "bank-transfer-vn">("menu");
  const [addFundsOpen, setAddFundsOpen] = useState(false);
  const [addFundsView, setAddFundsView] = useState<"menu" | "stablecoins" | "beampay" | "quick-topup">("menu");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [copied, setCopied] = useState<"address" | "chain" | null>(null);
  const [topupAmount, setTopupAmount] = useState("");
  const [topupLoading, setTopupLoading] = useState(false);
  const [topupError, setTopupError] = useState("");
  const [topupSuccess, setTopupSuccess] = useState(false);
  const walletAddress = "0x90f9e5f178423d63511004687b43e82be311ac5d";

  useEffect(() => {
    fetch("/api/auth/session")
      .then((r) => r.json())
      .then((data) => setUser(data.user))
      .catch(() => setUser(null));
  }, [setUser]);

  async function refreshData() {
    try {
      const [wRes, tRes] = await Promise.all([
        fetch("/api/wallet/balance"),
        fetch("/api/transactions?limit=10"),
      ]);
      const wData = await wRes.json();
      const tData = await tRes.json();
      setWallets(wData.wallets || []);
      setTransactions(tData.transactions || []);
    } catch {
      /* ignore */
    }
  }

  useEffect(() => {
    refreshData().finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if ((addFundsView === "stablecoins" || addFundsView === "beampay") && !qrDataUrl) {
      QRCode.toDataURL(walletAddress, {
        width: 280,
        margin: 2,
        color: { dark: "#6B8E23", light: "#FFFFFF" },
      }).then(setQrDataUrl).catch(() => {});
    }
  }, [addFundsView, qrDataUrl]);

  function copyText(text: string, type: "address" | "chain") {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  }

  const totalUSD = wallets.reduce((sum, w) => {
    return sum + convertCurrency(w.balance, w.currency as CurrencyCode, "USD");
  }, 0);

  const totalIDR = convertCurrency(totalUSD, "USD", "IDR");

  const fullName = user ? `${user.firstName} ${user.lastName}` : "";
  const initials = user ? `${user.firstName[0]}${user.lastName[0]}` : "";

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#000000]">
        <div className="px-5 pt-4 space-y-5">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="flex justify-between items-center pt-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full skeleton-shimmer" />
              <div className="h-5 w-32 skeleton-shimmer rounded-lg" />
            </div>
            <div className="w-11 h-11 rounded-full skeleton-shimmer" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.4 }}>
            <div className="h-[254px] rounded-[18px] skeleton-shimmer" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4 }} className="flex gap-3">
            <div className="flex-1 h-14 rounded-full skeleton-shimmer" />
            <div className="flex-1 h-14 rounded-full skeleton-shimmer" />
          </motion.div>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 + i * 0.06 }} className="flex items-center gap-3">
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
        </div>
      </div>
    );
  }

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="min-h-screen bg-white dark:bg-[#000000]"
    >

      {/* Header */}
      <motion.div
        variants={fadeUp}
        className="flex items-center justify-between px-5 py-4"
      >
        <button
          onClick={() => router.push("/settings")}
          className="flex items-center gap-3 active:opacity-70 transition-opacity"
        >
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center shadow-[0px_8px_40px_0px_rgba(0,0,0,0.12)]"
            style={{ backgroundColor: avatarColors[(fullName.charCodeAt(0) || 0) % avatarColors.length] }}
          >
            <span className="text-[15px] font-bold text-white">{initials}</span>
          </div>
          <span className="text-[20px] font-semibold text-[#09090b] dark:text-[#fafafa] tracking-[-0.4px]">
            {fullName}
          </span>
        </button>

        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="w-11 h-11 rounded-full bg-[#fafafa] dark:bg-[#27272a] border border-white dark:border-[#3f3f46] flex items-center justify-center shadow-[0px_8px_40px_0px_rgba(0,0,0,0.12)] active:scale-95 transition-transform"
        >
          {theme === "dark" ? (
            <Sun className="w-5 h-5 text-[#fafafa]" />
          ) : (
            <Moon className="w-5 h-5 text-[#18181b]" />
          )}
        </button>
      </motion.div>

      {/* Balance Card */}
      <motion.div variants={fadeUp} className="px-5" style={{ perspective: 800 }}>
        <BalanceCard totalIDR={totalIDR} totalUSD={totalUSD} />
      </motion.div>

      {/* Action Buttons */}
      <motion.div variants={fadeUp} className="flex gap-3 px-5 py-4">
        <button
          onClick={() => setTransferOpen(true)}
          className="flex-1 flex items-center justify-center gap-3 h-14 rounded-full bg-[#f4f4f5] dark:bg-[#27272a] border border-[#e4e4e7] dark:border-[#3f3f46] active:opacity-80 transition-all press-scale"
        >
          <ArrowLeftRight className="w-5 h-5 text-[#71717a] dark:text-[#a1a1aa]" />
          <span className="text-[15px] font-semibold text-[#374151] dark:text-[#fafafa]">Transfer</span>
        </button>
        <button
          onClick={() => setAddFundsOpen(true)}
          className="flex-1 flex items-center justify-center gap-3 h-14 rounded-full bg-[#f4f4f5] dark:bg-[#27272a] border border-[#e4e4e7] dark:border-[#3f3f46] active:opacity-80 transition-all press-scale"
        >
          <span className="text-[15px] font-semibold text-[#374151] dark:text-[#fafafa]">+</span>
          <span className="text-[15px] font-semibold text-[#374151] dark:text-[#fafafa]">Add Funds</span>
        </button>
      </motion.div>

      {/* Transfer Money Drawer */}
      <Sheet
        open={transferOpen}
        onOpenChange={(open) => {
          setTransferOpen(open);
          if (!open) setTimeout(() => setTransferView("menu"), 300);
        }}
      >
        <SheetContent
          side="bottom"
          showCloseButton={false}
          className="rounded-t-[20px] border-t-0 p-0 bg-white dark:bg-[#18181b] max-w-[430px] mx-auto h-[80vh] overflow-hidden"
        >
          <div className="flex justify-center pt-3 pb-1">
            <div className="w-[48px] h-[5px] rounded-full bg-[#D1D5DB] dark:bg-[#3f3f46]" />
          </div>

          {/* Header */}
          <div className="flex items-center justify-between px-5 pb-2">
            <div className="flex items-center gap-2">
              {transferView !== "menu" && (
                <button
                  onClick={() => setTransferView("menu")}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#f3f4f6] dark:hover:bg-[#27272a] transition-colors -ml-1"
                >
                  <ChevronLeft className="w-5 h-5 text-[#09090b] dark:text-[#fafafa]" />
                </button>
              )}
              <SheetTitle className="text-[20px] font-bold text-[#09090b] dark:text-[#fafafa]">
                {transferView === "menu"
                  ? "Transfer Money"
                  : transferView === "send-by-address"
                  ? "Send by Address"
                  : transferView === "bank-transfer-id"
                  ? "Indonesian Bank Transfer"
                  : "Vietnamese Bank Transfer"}
              </SheetTitle>
            </div>
            <button
              onClick={() => setTransferOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#f3f4f6] dark:hover:bg-[#27272a] transition-colors"
            >
              <X className="w-5 h-5 text-[#a1a1aa] dark:text-[#a1a1aa]" />
            </button>
          </div>

          {/* Menu view */}
          {transferView === "menu" && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className="px-5 pb-10"
            >
              {/* To BeamPay User */}
              <Link
                href="/scan"
                onClick={() => setTransferOpen(false)}
                className="flex items-center gap-4 py-4 border-b border-[#f3f4f6] dark:border-[#27272a] active:opacity-60 transition-opacity"
              >
                <div className="w-[48px] h-[48px] rounded-full bg-[#f4f4f5] dark:bg-[#27272a] flex items-center justify-center shrink-0">
                  <QrCode className="w-5 h-5 text-[#71717a] dark:text-[#a1a1aa]" />
                </div>
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[16px] font-medium text-[#09090b] dark:text-[#fafafa]">
                    To BeamPay User
                  </span>
                  <span className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa]">
                    Scan their QR code to send instantly
                  </span>
                </div>
              </Link>

              {/* Scan QR Code */}
              <Link
                href="/scan"
                onClick={() => setTransferOpen(false)}
                className="flex items-center gap-4 py-4 border-b border-[#f3f4f6] dark:border-[#27272a] active:opacity-60 transition-opacity"
              >
                <div className="w-[48px] h-[48px] rounded-full bg-[#f4f4f5] dark:bg-[#27272a] flex items-center justify-center shrink-0">
                  <ScanLine className="w-5 h-5 text-[#71717a] dark:text-[#a1a1aa]" />
                </div>
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[16px] font-medium text-[#09090b] dark:text-[#fafafa]">
                    Scan QR Code
                  </span>
                  <span className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa]">
                    Pay by QR
                  </span>
                </div>
              </Link>

              {/* Send by Address */}
              <button
                onClick={() => setTransferView("send-by-address")}
                className="flex items-center gap-4 py-4 border-b border-[#f3f4f6] dark:border-[#27272a] active:opacity-60 transition-opacity w-full text-left"
              >
                <div className="w-[48px] h-[48px] rounded-full bg-[#f4f4f5] dark:bg-[#27272a] flex items-center justify-center shrink-0">
                  <Send className="w-5 h-5 text-[#71717a] dark:text-[#a1a1aa]" />
                </div>
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[16px] font-medium text-[#09090b] dark:text-[#fafafa]">
                    Send by Address
                  </span>
                  <span className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa]">
                    Transfer to any Solana address
                  </span>
                </div>
              </button>

              {/* Vietnamese Bank Transfer */}
              <button
                onClick={() => setTransferView("bank-transfer-vn")}
                className="flex items-center gap-4 py-4 border-b border-[#f3f4f6] dark:border-[#27272a] active:opacity-60 transition-opacity w-full text-left"
              >
                <div className="w-[48px] h-[48px] rounded-full bg-[#f4f4f5] dark:bg-[#27272a] flex items-center justify-center shrink-0 overflow-hidden">
                  <span className="text-[24px] leading-none">🇻🇳</span>
                </div>
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[16px] font-medium text-[#09090b] dark:text-[#fafafa]">
                    Vietnamese Bank Transfer
                  </span>
                  <span className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa]">
                    Send to any Vietnamese bank
                  </span>
                </div>
              </button>

              {/* Indonesian Bank Transfer */}
              <button
                onClick={() => setTransferView("bank-transfer-id")}
                className="flex items-center gap-4 py-4 border-b border-[#f3f4f6] dark:border-[#27272a] active:opacity-60 transition-opacity w-full text-left"
              >
                <div className="w-[48px] h-[48px] rounded-full bg-[#f4f4f5] dark:bg-[#27272a] flex items-center justify-center shrink-0 overflow-hidden">
                  <span className="text-[24px] leading-none">🇮🇩</span>
                </div>
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[16px] font-medium text-[#09090b] dark:text-[#fafafa]">
                    Indonesian Bank Transfer
                  </span>
                  <span className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa]">
                    Send to any Indonesian bank/e-wallet
                  </span>
                </div>
              </button>
            </motion.div>
          )}

          {/* Send by Address view */}
          {transferView === "send-by-address" && (
            <AddressInputView
              onContinue={(address, amount) => {
                setTransferOpen(false);
                router.push(`/send-address?to=${encodeURIComponent(address)}&amount=${encodeURIComponent(amount)}`);
              }}
            />
          )}

          {/* Indonesian Bank Transfer view */}
          {transferView === "bank-transfer-id" && (
            <BankTransferForm
              country="ID"
              onContinue={(data) => {
                setTransferOpen(false);
                const params = new URLSearchParams({
                  country: "ID",
                  recipientName: data.recipientName,
                  accountNumber: data.accountNumber,
                  bankName: data.bankName,
                  purposeLabel: data.purposeLabel,
                  amount: String(getMinimumAmount("ID")),
                });
                router.push(`/bank-transfer?${params.toString()}`);
              }}
            />
          )}

          {/* Vietnamese Bank Transfer view */}
          {transferView === "bank-transfer-vn" && (
            <BankTransferForm
              country="VN"
              onContinue={(data) => {
                setTransferOpen(false);
                const params = new URLSearchParams({
                  country: "VN",
                  recipientName: data.recipientName,
                  accountNumber: data.accountNumber,
                  bankName: data.bankName,
                  purposeLabel: data.purposeLabel,
                  amount: String(getMinimumAmount("VN")),
                });
                router.push(`/bank-transfer?${params.toString()}`);
              }}
            />
          )}
        </SheetContent>
      </Sheet>

      {/* Add Funds Drawer */}
      <Sheet
        open={addFundsOpen}
        onOpenChange={(open) => {
          setAddFundsOpen(open);
          if (!open) setTimeout(() => setAddFundsView("menu"), 300);
        }}
      >
        <SheetContent
          side="bottom"
          showCloseButton={false}
          className="rounded-t-[20px] border-t-0 p-0 bg-white dark:bg-[#18181b] max-w-[430px] mx-auto h-[80vh] overflow-hidden"
        >
          <div className="flex justify-center pt-3 pb-1">
            <div className="w-[48px] h-[5px] rounded-full bg-[#D1D5DB] dark:bg-[#3f3f46]" />
          </div>

          {/* Header */}
          <div className="flex items-center justify-between px-5 pb-2">
            <div className="flex items-center gap-2">
              {addFundsView !== "menu" && (
                <button
                  onClick={() => setAddFundsView("menu")}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#f3f4f6] dark:hover:bg-[#27272a] transition-colors -ml-1"
                >
                  <ChevronLeft className="w-5 h-5 text-[#09090b] dark:text-[#fafafa]" />
                </button>
              )}
              <SheetTitle className="text-[20px] font-bold text-[#09090b] dark:text-[#fafafa]">
                {addFundsView === "menu" ? "Add Funds" : addFundsView === "quick-topup" ? "Quick Top-Up" : addFundsView === "stablecoins" ? "Deposit" : "From BeamPay User"}
              </SheetTitle>
            </div>
            <button
              onClick={() => setAddFundsOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#f3f4f6] dark:hover:bg-[#27272a] transition-colors"
            >
              <X className="w-5 h-5 text-[#a1a1aa] dark:text-[#a1a1aa]" />
            </button>
          </div>

          {/* Menu view */}
          {addFundsView === "menu" && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className="px-5 pb-10"
            >
              <button
                onClick={() => {
                  setTopupAmount("");
                  setTopupError("");
                  setTopupSuccess(false);
                  setAddFundsView("quick-topup");
                }}
                className="flex items-center gap-4 py-4 border-b border-[#f3f4f6] dark:border-[#27272a] active:opacity-60 transition-opacity w-full text-left"
              >
                <div className="w-[48px] h-[48px] rounded-full bg-[#f4f4f5] dark:bg-[#27272a] flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-[#71717a] dark:text-[#a1a1aa]" />
                </div>
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[16px] font-medium text-[#09090b] dark:text-[#fafafa]">
                    Quick Top-Up
                  </span>
                  <span className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa]">
                    Instantly add funds to your balance
                  </span>
                </div>
              </button>

              <button
                onClick={() => setAddFundsView("stablecoins")}
                className="flex items-center gap-4 py-4 border-b border-[#f3f4f6] dark:border-[#27272a] active:opacity-60 transition-opacity w-full text-left"
              >
                <div className="w-[48px] h-[48px] rounded-full bg-[#f4f4f5] dark:bg-[#27272a] flex items-center justify-center shrink-0">
                  <Link2 className="w-5 h-5 text-[#71717a] dark:text-[#a1a1aa]" />
                </div>
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[16px] font-medium text-[#09090b] dark:text-[#fafafa]">
                    Stablecoins (USDT/USDC)
                  </span>
                  <span className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa]">
                    Top up with stablecoins on Solana/SOL
                  </span>
                </div>
              </button>

              <button
                onClick={() => setAddFundsView("beampay")}
                className="flex items-center gap-4 py-4 border-b border-[#f3f4f6] dark:border-[#27272a] active:opacity-60 transition-opacity w-full text-left"
              >
                <div className="w-[48px] h-[48px] rounded-full bg-[#f4f4f5] dark:bg-[#27272a] flex items-center justify-center shrink-0">
                  <QrCode className="w-5 h-5 text-[#71717a] dark:text-[#a1a1aa]" />
                </div>
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[16px] font-medium text-[#09090b] dark:text-[#fafafa]">
                    From BeamPay user
                  </span>
                  <span className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa]">
                    Show QR code to other BeamPay user
                  </span>
                </div>
              </button>
            </motion.div>
          )}

          {/* Quick Top-Up view */}
          {addFundsView === "quick-topup" && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className="flex-1 overflow-y-auto px-5 pb-10"
            >
              {topupSuccess ? (
                <div className="flex flex-col items-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#d1fae5] flex items-center justify-center mb-4">
                    <Check className="w-8 h-8 text-[#10b981]" />
                  </div>
                  <p className="text-[20px] font-bold text-[#09090b] dark:text-[#fafafa] mb-1">
                    Top-Up Successful!
                  </p>
                  <p className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa] mb-6">
                    ${parseFloat(topupAmount).toFixed(2)} has been added to your balance
                  </p>
                  <button
                    onClick={() => {
                      setAddFundsOpen(false);
                      setTimeout(() => setAddFundsView("menu"), 300);
                    }}
                    className="h-12 px-8 rounded-full bg-[#27272a] dark:bg-[#FFF861] text-white dark:text-[#18181b] font-semibold active:opacity-80 transition-opacity"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex flex-col items-center py-8">
                    <p className="text-[14px] text-[#a1a1aa] dark:text-[#a1a1aa] mb-2">
                      Enter amount (USD)
                    </p>
                    <div className="flex items-center gap-1">
                      <span className="text-[40px] font-bold text-[#09090b] dark:text-[#fafafa]">$</span>
                      <input
                        type="number"
                        min="1"
                        step="any"
                        value={topupAmount}
                        onChange={(e) => { setTopupAmount(e.target.value); setTopupError(""); }}
                        placeholder="0.00"
                        className="w-48 text-[40px] font-bold text-center bg-transparent outline-none text-[#09090b] dark:text-[#fafafa] placeholder:text-[#D1D5DB] dark:placeholder:text-[#3f3f46] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                    </div>
                  </div>

                  {/* Preset buttons */}
                  <div className="flex gap-2 justify-center mb-8">
                    {[50, 100, 500].map((preset) => (
                      <button
                        key={preset}
                        onClick={() => { setTopupAmount(String(preset)); setTopupError(""); }}
                        className={`px-5 py-2.5 rounded-full text-[14px] font-semibold transition-colors ${
                          topupAmount === String(preset)
                            ? "bg-[#27272a] dark:bg-[#FFF861] text-white dark:text-[#18181b]"
                            : "bg-[#f4f4f5] dark:bg-[#27272a] text-[#09090b] dark:text-[#fafafa]"
                        }`}
                      >
                        ${preset}
                      </button>
                    ))}
                  </div>

                  {/* Error */}
                  {topupError && (
                    <p className="text-[14px] text-[#FF3B30] text-center mb-4 font-medium">
                      {topupError}
                    </p>
                  )}

                  {/* Top-Up button */}
                  <button
                    disabled={topupLoading || !topupAmount || parseFloat(topupAmount) <= 0}
                    onClick={async () => {
                      setTopupLoading(true);
                      setTopupError("");
                      try {
                        const res = await fetch("/api/wallet/topup", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ amount: parseFloat(topupAmount), currency: "USD" }),
                        });
                        const data = await res.json();
                        if (!res.ok) {
                          setTopupError(data.error || "Top-up failed");
                        } else {
                          setTopupSuccess(true);
                          refreshData();
                        }
                      } catch {
                        setTopupError("Network error. Please try again.");
                      }
                      setTopupLoading(false);
                    }}
                    className="w-full h-14 rounded-full bg-[#27272a] dark:bg-[#FFF861] text-white dark:text-[#18181b] font-semibold text-[18px] disabled:opacity-40 active:opacity-80 transition-opacity flex items-center justify-center gap-2"
                  >
                    {topupLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      `Add $${topupAmount || "0"}`
                    )}
                  </button>
                </>
              )}
            </motion.div>
          )}

          {/* Deposit view (stablecoins & beampay) */}
          {(addFundsView === "stablecoins" || addFundsView === "beampay") && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className="flex-1 overflow-y-auto px-5 pb-10"
            >
              {/* QR Code */}
              <div className="flex justify-center py-6">
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt="Wallet QR Code"
                    className="w-[240px] h-[240px] rounded-2xl"
                  />
                ) : (
                  <div className="w-[240px] h-[240px] rounded-2xl bg-[#f4f4f5] dark:bg-[#27272a] animate-pulse" />
                )}
              </div>

              {/* Wallet Address Card */}
              <div className="bg-[#fafafa] dark:bg-[#27272a] rounded-2xl p-4 space-y-3">
                <div>
                  <p className="text-[13px] text-[#a1a1aa] dark:text-[#a1a1aa] mb-1">
                    Your Wallet Address
                  </p>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[15px] font-semibold text-[#09090b] dark:text-[#fafafa] break-all leading-snug">
                      {walletAddress}
                    </p>
                    <button
                      onClick={() => copyText(walletAddress, "address")}
                      className="shrink-0 w-9 h-9 flex items-center justify-center rounded-xl hover:bg-[#e5e7eb] dark:hover:bg-[#3f3f46] transition-colors"
                    >
                      {copied === "address" ? (
                        <Check className="w-[18px] h-[18px] text-[#a37405]" />
                      ) : (
                        <Copy className="w-[18px] h-[18px] text-[#a1a1aa] dark:text-[#a1a1aa]" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="border-t border-[#e4e4e7] dark:border-[#3f3f46]" />

                <div>
                  <p className="text-[13px] text-[#a1a1aa] dark:text-[#a1a1aa] mb-1">
                    Chain
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-[15px] font-semibold text-[#09090b] dark:text-[#fafafa]">
                      Solana (SOL)
                    </p>
                    <button
                      onClick={() => copyText("Solana (SOL)", "chain")}
                      className="shrink-0 w-9 h-9 flex items-center justify-center rounded-xl hover:bg-[#e5e7eb] dark:hover:bg-[#3f3f46] transition-colors"
                    >
                      {copied === "chain" ? (
                        <Check className="w-[18px] h-[18px] text-[#a37405]" />
                      ) : (
                        <Copy className="w-[18px] h-[18px] text-[#a1a1aa] dark:text-[#a1a1aa]" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Supported stablecoins */}
              <div className="mt-6 text-center">
                <p className="text-[13px] text-[#a1a1aa] dark:text-[#a1a1aa] mb-3">
                  Supported stablecoins:
                </p>
                <div className="flex justify-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f4f4f5] dark:bg-[#27272a] text-[13px] font-medium text-[#09090b] dark:text-[#fafafa]">
                    <span className="w-5 h-5 rounded-full bg-[#26A17B] flex items-center justify-center text-white text-[10px] font-bold">T</span>
                    USDT
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f4f4f5] dark:bg-[#27272a] text-[13px] font-medium text-[#09090b] dark:text-[#fafafa]">
                    <span className="w-5 h-5 rounded-full bg-[#2775CA] flex items-center justify-center text-white text-[10px] font-bold">$</span>
                    USDC
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f4f4f5] dark:bg-[#27272a] text-[13px] font-medium text-[#09090b] dark:text-[#fafafa]">
                    <span className="w-5 h-5 rounded-full bg-[#00D632] flex items-center justify-center text-white text-[10px] font-bold">$</span>
                    CASH
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </SheetContent>
      </Sheet>

      {/* Activities */}
      <motion.div variants={fadeUp} className="px-5 pt-2 pb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[16px] font-semibold text-[#09090b] dark:text-[#fafafa]">Activities</h2>
          <Link
            href="/transactions"
            className="text-[16px] font-medium text-paris-daisy-500 dark:text-paris-daisy-300 active:opacity-60 transition-opacity"
          >
            View all
          </Link>
        </div>

        {transactions.length === 0 ? (
          <div className="py-12 text-center">
            <div className="w-14 h-14 bg-gray-100 dark:bg-[#27272a] rounded-2xl flex items-center justify-center mx-auto mb-3">
              <Sparkles className="w-6 h-6 text-gray-300 dark:text-[#a1a1aa]" />
            </div>
            <p className="text-gray-500 dark:text-[#a1a1aa] text-sm font-medium">No transactions yet</p>
            <p className="text-gray-300 dark:text-[#3f3f46] text-xs mt-1">
              Send or receive money to get started
            </p>
          </div>
        ) : (
          <div className="flex flex-col">
            {transactions.map((tx, i) => {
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

              // Avatar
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

              const isLast = i === transactions.length - 1;

              return (
                <div key={tx.id}>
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
                </div>
              );
            })}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
