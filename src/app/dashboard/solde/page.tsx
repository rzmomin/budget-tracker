"use client";

import { useEffect, useState, useCallback } from "react";
import { supabase, Transaction, Debt } from "@/lib/supabase";
import MetricCard from "@/components/MetricCard";
import CategoryBar from "@/components/CategoryBar";

function formatEur(n: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(n);
}

export default function SoldePage() {
  const [incomes, setIncomes] = useState<Transaction[]>([]);
  const [expenses, setExpenses] = useState<Transaction[]>([]);
  const [debts, setDebts] = useState<Debt[]>([]);
  const [credits, setCredits] = useState<Debt[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const [incRes, expRes, debtRes, creditRes] = await Promise.all([
      supabase
        .from("transactions")
        .select("*")
        .eq("type", "income")
        .eq("user_id", user.id),
      supabase
        .from("transactions")
        .select("*")
        .eq("type", "expense")
        .eq("user_id", user.id),
      supabase
        .from("debts")
        .select("*")
        .eq("type", "debt")
        .eq("user_id", user.id)
        .eq("paid", false),
      supabase
        .from("debts")
        .select("*")
        .eq("type", "credit")
        .eq("user_id", user.id)
        .eq("paid", false),
    ]);

    setIncomes(incRes.data || []);
    setExpenses(expRes.data || []);
    setDebts(debtRes.data || []);
    setCredits(creditRes.data || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const totalIn = incomes.reduce((s, t) => s + t.amount, 0);
  const totalOut = expenses.reduce((s, t) => s + t.amount, 0);
  const totalDebt = debts.reduce((s, d) => s + d.amount, 0);
  const totalCredit = credits.reduce((s, d) => s + d.amount, 0);
  const soldeBrut = totalIn - totalOut;
  const soldeNet = soldeBrut - totalDebt + totalCredit;

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-pulse text-slate-400">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Row 1: In / Out / Brut */}
      <div className="grid grid-cols-3 gap-3">
        <MetricCard label="Entrées" value={formatEur(totalIn)} color="green" />
        <MetricCard label="Sorties" value={formatEur(totalOut)} color="red" />
        <MetricCard
          label="Solde brut"
          value={formatEur(soldeBrut)}
          color={soldeBrut >= 0 ? "green" : "red"}
        />
      </div>

      {/* Row 2: Debts / Credits / Net */}
      <div className="grid grid-cols-3 gap-3">
        <MetricCard
          label="Dettes en cours"
          value={formatEur(totalDebt)}
          color="red"
        />
        <MetricCard
          label="Créances en cours"
          value={formatEur(totalCredit)}
          color="green"
        />
        <MetricCard
          label="Solde net estimé"
          value={formatEur(soldeNet)}
          color={soldeNet >= 0 ? "green" : "red"}
          highlight
        />
      </div>

      {/* Explanation */}
      <div className="card p-5">
        <p className="text-sm text-slate-500">
          <span className="font-medium text-slate-700">Solde net</span> ={" "}
          Entrées − Sorties − Dettes + Créances. C&apos;est une estimation de ce
          qu&apos;il te reste réellement en prenant en compte l&apos;argent que tu
          dois et celui qu&apos;on te doit.
        </p>
      </div>

      {/* Category breakdown */}
      <div className="card p-5">
        <h3 className="font-display font-semibold text-slate-900 mb-4">
          Répartition des sorties
        </h3>
        {expenses.length === 0 ? (
          <p className="text-sm text-slate-400 text-center py-4">
            Ajoute des sorties pour voir la répartition
          </p>
        ) : (
          <CategoryBar expenses={expenses} />
        )}
      </div>
    </div>
  );
}
