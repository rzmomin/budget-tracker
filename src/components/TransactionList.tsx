"use client";

import { supabase, Transaction } from "@/lib/supabase";

type Props = {
  transactions: Transaction[];
  type: "income" | "expense";
  onDeleted: () => void;
};

function formatEur(n: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(n);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
  });
}

export default function TransactionList({ transactions, type, onDeleted }: Props) {
  const handleDelete = async (id: string) => {
    await supabase.from("transactions").delete().eq("id", id);
    onDeleted();
  };

  if (transactions.length === 0) {
    return (
      <div className="text-center py-8 text-slate-400 text-sm">
        {type === "income"
          ? "Aucune entrée pour le moment"
          : "Aucune sortie pour le moment"}
      </div>
    );
  }

  return (
    <div className="divide-y divide-slate-100">
      {transactions.map((t, i) => (
        <div
          key={t.id}
          className="flex items-center justify-between py-3 animate-fade-up"
          style={{ animationDelay: `${i * 0.03}s` }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-800 truncate">
                {t.name}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <span
                  className={`inline-block text-[11px] font-medium px-2 py-0.5 rounded-md ${
                    type === "income"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-rose-50 text-rose-700"
                  }`}
                >
                  {t.category}
                </span>
                <span className="text-xs text-slate-400">
                  {formatDate(t.created_at)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span
              className={`text-sm font-semibold font-mono ${
                type === "income" ? "text-emerald-600" : "text-rose-600"
              }`}
            >
              {type === "income" ? "+" : "-"}
              {formatEur(t.amount)}
            </span>
            <button onClick={() => handleDelete(t.id)} className="btn-danger">
              ✕
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
