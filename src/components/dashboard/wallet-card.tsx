"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Wifi } from "lucide-react";
import { useWalletStore } from "@/stores/wallet-store";
import { useAuthStore } from "@/stores/auth-store";

export function WalletCard() {
  const { wallets, loading } = useWalletStore();
  const { user } = useAuthStore();
  const [showNumber, setShowNumber] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const defaultWallet = wallets.find((w) => w.isDefault);

  if (loading || !defaultWallet) {
    return <div className="h-52 rounded-[20px] bg-card animate-pulse" />;
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * 10, y: -x * 10 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  const cardNum = defaultWallet.cardNumber || "4532015112830366";
  const maskedNum = showNumber
    ? cardNum.replace(/(.{4})/g, "$1 ").trim()
    : `•••• •••• •••• ${cardNum.slice(-4)}`;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{ perspective: 1000, background: "#fff861" }}
      className="relative overflow-hidden rounded-[24px] p-6 h-52 cursor-pointer"
    >
      {/* Card background image */}
      <img src="/card-bg.png" alt="" className="absolute inset-0 w-full h-full object-cover mix-blend-lighten rounded-[24px]" />
      {/* Noise texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-multiply rounded-[24px]" style={{ backgroundImage: "url('/card-noise.png')", backgroundSize: "440px 334px" }} />

      <div className="relative z-10 flex flex-col justify-between h-full">
        <div className="flex items-center justify-between">
          <span className="text-[15px] font-bold text-[#432705]">Beam<span className="text-[#a37405]">Pay</span></span>
          <Wifi className="w-5 h-5 text-paris-daisy-800/50 rotate-90" />
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-base font-mono text-paris-daisy-950 tracking-wider">
              {maskedNum}
            </span>
            <button
              onClick={() => setShowNumber(!showNumber)}
              className="text-paris-daisy-800/60 hover:text-paris-daisy-950 transition-colors"
            >
              {showNumber ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs text-paris-daisy-800/60 mb-0.5">Card Holder</p>
            <p className="text-sm font-medium text-paris-daisy-950">
              {user ? `${user.firstName} ${user.lastName}` : "BeamPay User"}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-paris-daisy-800/60 mb-0.5">Expires</p>
            <p className="text-sm font-medium text-paris-daisy-950">
              {defaultWallet.cardExpiry || "12/28"}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
