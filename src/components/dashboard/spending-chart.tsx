"use client";

import { useEffect, useState } from "react";

const CATEGORIES = [
  { key: "food", label: "Food", color: "#C8FF00" },
  { key: "transport", label: "Transport", color: "#3B82F6" },
  { key: "shopping", label: "Shopping", color: "#F59E0B" },
  { key: "entertainment", label: "Fun", color: "#8B5CF6" },
  { key: "bills", label: "Bills", color: "#EF4444" },
];

interface SpendingData {
  category: string;
  total: number;
}

export function SpendingChart({ userId }: { userId?: string }) {
  const [data, setData] = useState<SpendingData[]>([]);

  useEffect(() => {
    if (!userId) return;

    // Use transaction data to compute spending by category
    fetch("/api/transactions?limit=50")
      .then((r) => r.json())
      .then(({ transactions }) => {
        const spending: Record<string, number> = {};
        for (const tx of transactions || []) {
          if (tx.type === "send" && tx.senderId === userId && tx.category) {
            spending[tx.category] = (spending[tx.category] || 0) + tx.amount;
          }
        }
        setData(
          Object.entries(spending).map(([category, total]) => ({
            category,
            total,
          }))
        );
      })
      .catch(() => {});
  }, [userId]);

  const max = Math.max(...data.map((d) => d.total), 1);

  return (
    <div className="glass p-6">
      <h3 className="text-base font-semibold mb-4">Spending</h3>
      {data.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-4">
          No spending data yet
        </p>
      ) : (
        <div className="space-y-3">
          {data.map((item) => {
            const cat = CATEGORIES.find((c) => c.key === item.category);
            const pct = (item.total / max) * 100;
            return (
              <div key={item.category} className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {cat?.label || item.category}
                  </span>
                  <span className="font-medium">${item.total.toFixed(0)}</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: cat?.color || "#C8FF00",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
