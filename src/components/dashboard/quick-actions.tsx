"use client";

import Link from "next/link";
import { ArrowDownLeft, ArrowLeftRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const actions = [
  {
    href: "/receive",
    icon: ArrowDownLeft,
    label: "Receive",
    color: "bg-paris-daisy-500/10 text-paris-daisy-600 dark:text-paris-daisy-400",
  },
  {
    href: "/scan",
    icon: ArrowLeftRight,
    label: "Exchange",
    color: "bg-blue-500/10 text-blue-400",
  },
  {
    href: "/cards",
    icon: Plus,
    label: "Top Up",
    color: "bg-amber-500/10 text-amber-400",
  },
];

export function QuickActions() {
  return (
    <div className="grid grid-cols-4 gap-3">
      {actions.map((action) => (
        <Button
          key={action.label}
          variant="default"
          asChild
          className="flex flex-col items-center gap-2 p-4 h-auto"
        >
          <Link href={action.href}>
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${action.color}`}>
              <action.icon className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-primary-foreground">
              {action.label}
            </span>
          </Link>
        </Button>
      ))}
    </div>
  );
}
