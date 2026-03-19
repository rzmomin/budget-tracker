"use client";

import { useEffect, useState, useCallback } from "react";
import { supabase, Debt } from "@/lib/supabase";
import MetricCard from "@/components/MetricCard";
import DebtForm from "@/components/DebtForm";
import DebtList from "@/components/DebtList";

function formatEur(n: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(n);
}

export default function DettesPage() {
  const [userId, setUserId] = useState<string | null>(null);
  const [debts, setDebts] = useState<Debt[]>([]);
  const [credits, setCredits] = useState<Debt[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;
    setUserId(user.id);

    const [debtRes, creditRes] = await Promise.all([
      supabase
        .from("debts")
        .select("*")
        .eq("type", "debt")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false }),
      supabase
        .from("debts")
        .select("*")
        .eq("type", "credit")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false }),
    ]);

    setDebts(debtRes.data || []);
    setCredits(creditRes.data || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const activeDebts = debts.filter((d) => !d.paid);
  const activeCredits = credits.filter((d) => !d.paid);
  const totalDebt = activeDebts.reduce((s, d) => s + d.amount, 0);
  const totalCredit = activeCredits.reduce((s, d) => s + d.amount, 0);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-pulse text-slate-400">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3">
        <MetricCard
          label="Je dois"
          value={formatEur(totalDebt)}
          color="red"
        />
        <MetricCard
          label="On me doit"
          value={formatEur(totalCredit)}
          color="green"
        />
      </div>

      {/* Debt form */}
      <div className="card p-5">
        <h2 className="font-display font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-rose-500" />
          Ajouter une dette
          <span className="text-xs font-normal text-slate-400 ml-1">
            (je dois)
          </span>
        </h2>
        {userId && (
          <DebtForm type="debt" userId={userId} onAdded={fetchData} />
        )}
      </div>

      {/* Credit form */}
      <div className="card p-5">
        <h2 className="font-display font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          Ajouter une créance
          <span className="text-xs font-normal text-slate-400 ml-1">
            (on me doit)
          </span>
        </h2>
        {userId && (
          <DebtForm type="credit" userId={userId} onAdded={fetchData} />
        )}
      </div>

      {/* Lists */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="font-display font-semibold text-slate-900 mb-3">
            Mes dettes
          </h3>
          <DebtList debts={debts} type="debt" onChanged={fetchData} />
        </div>
        <div className="card p-5">
          <h3 className="font-display font-semibold text-slate-900 mb-3">
            Mes créances
          </h3>
          <DebtList debts={credits} type="credit" onChanged={fetchData} />
        </div>
      </div>
    </div>
  );
}
