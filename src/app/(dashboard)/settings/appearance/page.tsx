"use client";

import { Sun, Moon, Monitor, Check } from "lucide-react";
import { SubPageHeader } from "@/components/layout/header";
import { PageTransition } from "@/components/page-transition";
import { useTheme } from "next-themes";

const themes = [
  { value: "light", label: "Light", desc: "Always use light theme", icon: Sun },
  { value: "dark", label: "Dark", desc: "Always use dark theme", icon: Moon },
  { value: "system", label: "System", desc: "Match device settings", icon: Monitor },
];

export default function AppearancePage() {
  const { theme, setTheme } = useTheme();

  return (
    <PageTransition>
      <div>
        <SubPageHeader title="Appearance" />

        <div className="px-5 mt-4 space-y-6">
          <div>
            <h2 className="text-[17px] font-bold">Theme</h2>
            <p className="text-[14px] text-muted-foreground mt-1">Choose how BeamPay looks on your device</p>
          </div>

          <div className="space-y-3">
            {themes.map((t) => {
              const active = theme === t.value;
              return (
                <button
                  key={t.value}
                  onClick={() => setTheme(t.value)}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all active:scale-[0.98] ${
                    active ? "border-foreground" : "border-border"
                  }`}
                >
                  <t.icon className="w-5 h-5 text-muted-foreground shrink-0" />
                  <div className="flex-1 text-left">
                    <p className="text-[15px] font-semibold">{t.label}</p>
                    <p className="text-[13px] text-muted-foreground">{t.desc}</p>
                  </div>
                  {active && (
                    <div className="w-6 h-6 rounded-full bg-foreground flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-background" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
