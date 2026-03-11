"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Bell, LogOut, Settings, CreditCard, ChevronLeft } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore } from "@/stores/auth-store";

export function Header() {
  const router = useRouter();
  const { user, setUser } = useAuthStore();

  useEffect(() => {
    fetch("/api/auth/session")
      .then((r) => r.json())
      .then((data) => setUser(data.user))
      .catch(() => setUser(null));
  }, [setUser]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/onboarding");
    router.refresh();
  }

  const initials = user
    ? `${user.firstName[0]}${user.lastName[0]}`
    : "BP";

  return (
    <header className="flex items-center justify-between px-5 pt-5 pb-3">
      {/* Left: Avatar + Name */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-3 active:opacity-70 transition-opacity">
            <Avatar className="h-11 w-11 border-2 border-white shadow-sm">
              <AvatarImage src="/avatar.jpg" alt="Profile" />
              <AvatarFallback className="bg-gradient-to-br from-paris-daisy-300 to-paris-daisy-500 text-paris-daisy-900 text-[13px] font-bold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <span className="text-[17px] font-bold text-[#18181b]">
              Herdman
            </span>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-52 rounded-2xl p-1.5">
          <DropdownMenuItem
            onClick={() => router.push("/settings")}
            className="rounded-xl py-2.5 px-3 gap-2.5"
          >
            <Settings className="w-4 h-4 text-[#71717a]" />
            Settings
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => router.push("/cards")}
            className="rounded-xl py-2.5 px-3 gap-2.5"
          >
            <CreditCard className="w-4 h-4 text-[#71717a]" />
            My Cards
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={handleLogout}
            className="text-[#FF3B30] rounded-xl py-2.5 px-3 gap-2.5"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Right: Notification bell */}
      <button className="w-11 h-11 rounded-full bg-white border border-[#e4e4e7]/60 shadow-sm flex items-center justify-center active:scale-95 transition-transform">
        <Bell className="w-[20px] h-[20px] text-[#18181b]" />
      </button>
    </header>
  );
}

export function SubPageHeader({
  title,
  onBack,
}: {
  title: string;
  onBack?: () => void;
}) {
  const router = useRouter();

  return (
    <header className="flex items-center gap-3 px-4 pt-5 pb-2">
      <button
        onClick={onBack || (() => router.back())}
        className="w-10 h-10 rounded-2xl bg-white dark:bg-[#27272a] flex items-center justify-center shadow-sm border border-[#e4e4e7]/60 dark:border-[#3f3f46] active:scale-95 transition-transform"
      >
        <ChevronLeft className="w-5 h-5 text-[#18181b] dark:text-[#fafafa]" />
      </button>
      <h1 className="text-[18px] font-bold text-[#18181b] dark:text-[#fafafa]">{title}</h1>
    </header>
  );
}
