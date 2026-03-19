"use client";

import { Transaction } from "@/lib/supabase";

type Props = {
  expenses: Transaction[];
};

const COLORS = [
  { bg: "bg-rose-500", light: "bg-rose-50", text: "text-rose-700" },
  { bg: "bg-amber-500", light: "bg-amber-50", text: "text-amber-700" },
  { bg: "bg-brand-500", light: "bg-brand-50", text: "text-brand-700" },
  { bg: "bg-emerald-500", light: "bg-emerald-50", text: "text-emerald-700" },
  { bg: "bg-purple-500", light: "bg-purple-50", text: "text-purple-700" },
  { bg: "bg-orange-500", light: "bg-orange-50", text: "text-orange-700" },
  { bg: "bg-cyan-500", light: "bg-cyan-50", text: "text-cyan-700" },
  { bg: "bg-pink-500", light: "bg-pink-50", text: "text-pink-700" },
];

function formatEur(n: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(n);
}

export default function CategoryBar({ expenses }: Props) {
  const totals: Record<string, number> = {};
  expenses.forEach((e) => {
    totals[e.category] = (totals[e.category] || 0) + e.amount;
  });

  const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  const grandTotal = sorted.reduce((s, [, v]) => s + v, 0);

  if (sorted.length === 0) return null;

  return (
    <div className="space-y-3">
      {sorted.map(([cat, total], i) => {
        const pct = grandTotal > 0 ? Math.round((total / grandTotal) * 100) : 0;
        const color = COLORS[i % COLORS.length];
        return (
          <div key={cat}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-slate-700">{cat}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">{pct}%</span>
                <span className="text-sm font-semibold font-mono text-slate-800">
                  {formatEur(total)}
                </span>
              </div>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${color.bg} rounded-full progress-bar`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
