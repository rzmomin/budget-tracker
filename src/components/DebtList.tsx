"use client";

import { supabase, Debt } from "@/lib/supabase";

type Props = {
  debts: Debt[];
  type: "debt" | "credit";
  onChanged: () => void;
};

function formatEur(n: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(n);
}

export default function DebtList({ debts, type, onChanged }: Props) {
  const active = debts.filter((d) => !d.paid);
  const paid = debts.filter((d) => d.paid);

  const handleToggle = async (id: string, currentPaid: boolean) => {
    await supabase.from("debts").update({ paid: !currentPaid }).eq("id", id);
    onChanged();
  };

  const handleDelete = async (id: string) => {
    await supabase.from("debts").delete().eq("id", id);
    onChanged();
  };

  const emptyText =
    type === "debt"
      ? "Aucune dette en cours — bien joué !"
      : "Personne ne te doit d'argent";

  return (
    <div>
      {/* Active */}
      {active.length === 0 ? (
        <div className="text-center py-6 text-slate-400 text-sm">
          {emptyText}
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {active.map((d, i) => (
            <div
              key={d.id}
              className="flex items-center justify-between py-3 animate-fade-up"
              style={{ animationDelay: `${i * 0.03}s` }}
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-800">{d.who}</p>
                {d.reason && (
                  <p className="text-xs text-slate-400 mt-0.5">{d.reason}</p>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`text-sm font-semibold font-mono ${
                    type === "debt" ? "text-rose-600" : "text-emerald-600"
                  }`}
                >
                  {formatEur(d.amount)}
                </span>
                <button
                  onClick={() => handleToggle(d.id, d.paid)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
                  title={type === "debt" ? "Marquer payé" : "Marquer reçu"}
                >
                  ✓ {type === "debt" ? "Payé" : "Reçu"}
                </button>
                <button onClick={() => handleDelete(d.id)} className="btn-danger">
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Settled */}
      {paid.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-100">
          <p className="text-xs font-medium text-slate-400 mb-2">
            Réglées ({paid.length})
          </p>
          <div className="divide-y divide-slate-50 opacity-60">
            {paid.map((d) => (
              <div
                key={d.id}
                className="flex items-center justify-between py-2"
              >
                <p className="text-sm text-slate-500 line-through">{d.who}</p>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600">
                    {type === "debt" ? "payé" : "reçu"}
                  </span>
                  <span className="text-sm text-slate-400 font-mono">
                    {formatEur(d.amount)}
                  </span>
                  <button
                    onClick={() => handleToggle(d.id, d.paid)}
                    className="text-xs text-slate-400 hover:text-amber-600"
                    title="Remettre en cours"
                  >
                    ↩
                  </button>
                  <button
                    onClick={() => handleDelete(d.id)}
                    className="btn-danger"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
