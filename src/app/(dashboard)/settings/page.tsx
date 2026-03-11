"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  User,
  Palette,
  Shield,
  CreditCard,
  Trash2,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { SubPageHeader } from "@/components/layout/header";
import { PageTransition } from "@/components/page-transition";
import { useAuthStore } from "@/stores/auth-store";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

const menuItems = [
  {
    label: "Profile",
    desc: "Name and email",
    href: "/settings/profile",
    icon: User,
    iconColor: "text-[#71717a] dark:text-[#a1a1aa]",
    bgColor: "bg-[#f4f4f5] dark:bg-[#27272a]",
  },
  {
    label: "Appearance",
    desc: "Theme and display",
    href: "/settings/appearance",
    icon: Palette,
    iconColor: "text-[#71717a] dark:text-[#a1a1aa]",
    bgColor: "bg-[#f4f4f5] dark:bg-[#27272a]",
  },
  {
    label: "Security",
    desc: "Password and PIN",
    href: "/settings/security",
    icon: Shield,
    iconColor: "text-[#71717a] dark:text-[#a1a1aa]",
    bgColor: "bg-[#f4f4f5] dark:bg-[#27272a]",
  },
  {
    label: "Payment",
    desc: "Saved cards and methods",
    href: "/settings/payment",
    icon: CreditCard,
    iconColor: "text-[#71717a] dark:text-[#a1a1aa]",
    bgColor: "bg-[#f4f4f5] dark:bg-[#27272a]",
  },
  {
    label: "Close Account",
    desc: "Permanently delete your account",
    href: "/settings/close-account",
    icon: Trash2,
    iconColor: "text-[#71717a] dark:text-[#a1a1aa]",
    bgColor: "bg-[#f4f4f5] dark:bg-[#27272a]",
  },
];

export default function SettingsPage() {
  const router = useRouter();
  const { setUser } = useAuthStore();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/onboarding");
    router.refresh();
  }

  return (
    <PageTransition>
      <div>
        <SubPageHeader title="Settings" />

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="px-5 mt-4 space-y-3"
        >
          {/* Menu items */}
          <motion.div variants={fadeUp} className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.href}
                onClick={() => router.push(item.href)}
                className="w-full flex items-center gap-4 px-2 py-4 rounded-2xl active:bg-secondary/60 transition-colors"
              >
                <div
                  className={`w-12 h-12 rounded-full ${item.bgColor} flex items-center justify-center shrink-0`}
                >
                  <item.icon className={`w-5 h-5 ${item.iconColor}`} />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-[16px] font-semibold text-foreground">
                    {item.label}
                  </p>
                  <p className="text-[13px] text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground/50 shrink-0" />
              </button>
            ))}
          </motion.div>

          {/* Log Out */}
          <motion.div variants={fadeUp} className="pt-4">
            <button
              onClick={handleLogout}
              className="w-full h-[52px] rounded-2xl border border-border/60 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
            >
              <LogOut className="w-[18px] h-[18px] text-foreground" />
              <span className="text-[15px] font-semibold text-foreground">
                Log Out
              </span>
            </button>
          </motion.div>

          <div className="h-8" />
        </motion.div>
      </div>
    </PageTransition>
  );
}
