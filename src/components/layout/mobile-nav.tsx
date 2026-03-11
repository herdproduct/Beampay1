"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const VISIBLE_ROUTES = ["/", "/transactions", "/scan"];

export function MobileNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isHistory = pathname.startsWith("/transactions");
  const isScan = pathname === "/scan";

  if (!VISIBLE_ROUTES.includes(pathname)) return null;

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50">
      {/* Gradient fade — covers scrolling content behind nav */}
      {!isScan && <div className="absolute inset-0 pointer-events-none nav-fade-bg" />}

      {/* Nav content */}
      <div className="relative px-[64px] pb-8 pt-16">
        <div className="relative bg-white dark:bg-[#18181b] rounded-[31px] shadow-[0px_8px_40px_0px_rgba(0,0,0,0.12)] dark:shadow-[0px_8px_40px_0px_rgba(0,0,0,0.4)] h-[62px] mx-auto">
          {/* Center Pay Button - floats above nav */}
          <div className="absolute left-1/2 -translate-x-1/2 -top-[20px]">
            <Link href="/scan" className="block press-scale">
              {/* Outer bezel */}
              <div className="pay-btn-bezel w-[120px] h-[92px] rounded-[32px] flex items-center justify-center p-[6px]">
                {/* Middle border */}
                <div className="pay-btn-border w-full h-full rounded-[26px] flex items-center justify-center p-[3px]">
                  {/* Inner surface */}
                  <div className="pay-btn-surface w-full h-full rounded-[23px] flex flex-col items-center justify-center gap-[2px]">
                    <svg
                      width="32"
                      height="52"
                      viewBox="0 0 32 52"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M4 9.33333V6.66667C4 5.95942 4.28095 5.28115 4.78105 4.78105C5.28115 4.28095 5.95942 4 6.66667 4H9.33333M22.6667 4H25.3333C26.0406 4 26.7188 4.28095 27.2189 4.78105C27.719 5.28115 28 5.95942 28 6.66667V9.33333M28 22.6666V25.3333C28 26.0405 27.719 26.7188 27.2189 27.2189C26.7188 27.719 26.0406 27.9999 25.3333 27.9999H22.6667M9.33333 27.9999H6.66667C5.95942 27.9999 5.28115 27.719 4.78105 27.2189C4.28095 26.7188 4 26.0405 4 25.3333V22.6666M9.33335 16H22.6667"
                        stroke="#724a11"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M6.7923 46V37.6H9.6483C10.3203 37.6 10.8723 37.712 11.3043 37.936C11.7443 38.16 12.0683 38.464 12.2763 38.848C12.4843 39.224 12.5883 39.656 12.5883 40.144C12.5883 40.608 12.4843 41.032 12.2763 41.416C12.0683 41.8 11.7483 42.108 11.3163 42.34C10.8843 42.564 10.3283 42.676 9.6483 42.676H7.9923V46H6.7923ZM7.9923 41.68H9.6003C10.2403 41.68 10.6923 41.54 10.9563 41.26C11.2283 40.98 11.3643 40.608 11.3643 40.144C11.3643 39.656 11.2283 39.276 10.9563 39.004C10.6923 38.732 10.2403 38.596 9.6003 38.596H7.9923V41.68ZM15.5212 46.144C15.0332 46.144 14.6252 46.06 14.2972 45.892C13.9772 45.716 13.7372 45.484 13.5772 45.196C13.4172 44.908 13.3372 44.596 13.3372 44.26C13.3372 43.86 13.4372 43.516 13.6372 43.228C13.8452 42.94 14.1412 42.72 14.5252 42.568C14.9092 42.416 15.3692 42.34 15.9052 42.34H17.4652C17.4652 41.972 17.4172 41.668 17.3212 41.428C17.2252 41.188 17.0732 41.008 16.8652 40.888C16.6652 40.768 16.4052 40.708 16.0852 40.708C15.7332 40.708 15.4332 40.792 15.1852 40.96C14.9372 41.128 14.7812 41.376 14.7172 41.704H13.5172C13.5652 41.28 13.7092 40.92 13.9492 40.624C14.1892 40.328 14.4932 40.1 14.8612 39.94C15.2372 39.78 15.6452 39.7 16.0852 39.7C16.6532 39.7 17.1252 39.8 17.5012 40C17.8852 40.2 18.1732 40.484 18.3652 40.852C18.5652 41.212 18.6652 41.644 18.6652 42.148V46H17.6092L17.5132 44.968C17.4332 45.136 17.3292 45.292 17.2012 45.436C17.0812 45.572 16.9372 45.696 16.7692 45.808C16.6092 45.912 16.4252 45.992 16.2172 46.048C16.0092 46.112 15.7772 46.144 15.5212 46.144ZM15.7492 45.172C15.9972 45.172 16.2252 45.12 16.4332 45.016C16.6412 44.904 16.8172 44.76 16.9612 44.584C17.1132 44.4 17.2292 44.196 17.3092 43.972C17.3892 43.74 17.4332 43.496 17.4412 43.24V43.18H16.0252C15.6812 43.18 15.4052 43.224 15.1972 43.312C14.9892 43.4 14.8372 43.52 14.7412 43.672C14.6452 43.816 14.5972 43.984 14.5972 44.176C14.5972 44.376 14.6412 44.552 14.7292 44.704C14.8172 44.848 14.9492 44.964 15.1252 45.052C15.3012 45.132 15.5092 45.172 15.7492 45.172ZM20.7765 48.64L22.2165 45.328H21.8685L19.4925 39.844H20.7885L22.6725 44.332L24.5805 39.844H25.8285L22.0245 48.64H20.7765Z"
                        fill="#724a11"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Nav Items */}
          <div className="flex items-center justify-between h-full px-4">
            {/* Home */}
            <Link
              href="/"
              className="flex flex-col items-center justify-center gap-[2px] w-[80px] h-full transition-all"
            >
              <motion.div whileTap={{ scale: 0.85 }} transition={{ type: "spring", stiffness: 400, damping: 15 }} className="flex flex-col items-center gap-[2px]">
                <Home
                  className={cn(
                    "w-[22px] h-[22px]",
                    isHome ? "text-[#030712] dark:text-[#fafafa]" : "text-[#9ca3af] dark:text-[#9ca3af]"
                  )}
                  strokeWidth={isHome ? 2.2 : 1.8}
                />
                <span
                  className={cn(
                    "text-[12px] font-medium",
                    isHome ? "text-[#030712] dark:text-[#fafafa]" : "text-[#9ca3af] dark:text-[#9ca3af]"
                  )}
                >
                  Home
                </span>
              </motion.div>
            </Link>

            {/* Spacer for center Pay button */}
            <div className="w-[120px]" />

            {/* Activities */}
            <Link
              href="/transactions"
              className="flex flex-col items-center justify-center gap-[2px] w-[80px] h-full transition-all"
            >
              <motion.div whileTap={{ scale: 0.85 }} transition={{ type: "spring", stiffness: 400, damping: 15 }} className="flex flex-col items-center gap-[2px]">
                <Clock
                  className={cn(
                    "w-[22px] h-[22px]",
                    isHistory ? "text-[#030712] dark:text-[#fafafa]" : "text-[#9ca3af] dark:text-[#9ca3af]"
                  )}
                  strokeWidth={isHistory ? 2.2 : 1.8}
                />
                <span
                  className={cn(
                    "text-[12px] font-medium",
                    isHistory ? "text-[#030712] dark:text-[#fafafa]" : "text-[#9ca3af] dark:text-[#9ca3af]"
                  )}
                >
                  Activities
                </span>
              </motion.div>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
