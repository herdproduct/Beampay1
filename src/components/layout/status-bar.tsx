"use client";

import { useEffect, useState } from "react";

export function StatusBar({ light = false }: { light?: boolean }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    function update() {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: false,
        })
      );
    }
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  const color = light ? "text-white" : "text-[#18181b]";

  return (
    <div className={`flex items-center justify-between px-6 pt-3 pb-1 ${color}`}>
      {/* Time */}
      <span className="text-[15px] font-semibold tabular-nums w-12">
        {time}
      </span>

      {/* Dynamic Island / Notch */}
      <div className="w-[120px] h-[32px] bg-black rounded-full" />

      {/* Right icons: signal, wifi, battery */}
      <div className="flex items-center gap-1.5 w-12 justify-end">
        {/* Signal */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <rect x="0" y="9" width="3" height="3" rx="0.5" fill="currentColor" opacity="1" />
          <rect x="4.5" y="6" width="3" height="6" rx="0.5" fill="currentColor" opacity="1" />
          <rect x="9" y="3" width="3" height="9" rx="0.5" fill="currentColor" opacity="1" />
          <rect x="13.5" y="0" width="3" height="12" rx="0.5" fill="currentColor" opacity="0.3" />
        </svg>

        {/* WiFi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <path d="M8 10.5a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5z" fill="currentColor" />
          <path d="M4.75 8.5a4.5 4.5 0 016.5 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M2 5.75a8 8 0 0112 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        {/* Battery */}
        <svg width="27" height="12" viewBox="0 0 27 12" fill="none">
          <rect x="0.5" y="0.5" width="22" height="11" rx="2.5" stroke="currentColor" strokeOpacity="0.35" />
          <rect x="2" y="2" width="17" height="8" rx="1.5" fill="currentColor" />
          <path d="M24 4v4a2 2 0 000-4z" fill="currentColor" opacity="0.35" />
        </svg>
      </div>
    </div>
  );
}
