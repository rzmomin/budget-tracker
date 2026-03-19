"use client";

import { useEffect, useState, useCallback } from "react";
import { supabase, Transaction } from "@/lib/supabase";
import MetricCard from "@/components/MetricCard";
import TransactionForm from "@/components/TransactionForm";
import TransactionList from "@/components/TransactionList";

function formatEur(n: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(n);
}

export default function DashboardPage() {
  const [userId, setUserId] = useState<string | null>(null);
  const [incomes, setIncomes] = useState<Transaction[]>([]);
  const [expenses, setExpenses] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;
    setUserId(user.id);

    const [incRes, expRes] = await Promise.all([
      supabase
        .from("transactions")
        .select("*")
        .eq("type", "income")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false }),
      supabase
        .from("transactions")
        .select("*")
        .eq("type", "expense")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false }),
    ]);

    setIncomes(incRes.data || []);
    setExpenses(expRes.data || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const totalIn = incomes.reduce((s, t) => s + t.amount, 0);
  const totalOut = expenses.reduce((s, t) => s + t.amount, 0);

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
          label="Total entrées"
          value={formatEur(totalIn)}
          color="green"
        />
        <MetricCard
          label="Total sorties"
          value={formatEur(totalOut)}
          color="red"
        />
      </div>

      {/* Income section */}
      <div className="card p-5">
        <h2 className="font-display font-semibold text-slate-900 mb-4">
          Ajouter une entrée
        </h2>
        {userId && (
          <TransactionForm
            type="income"
            userId={userId}
            onAdded={fetchData}
          />
        )}
      </div>

      {/* Expense section */}
      <div className="card p-5">
        <h2 className="font-display font-semibold text-slate-900 mb-4">
          Ajouter une sortie
        </h2>
        {userId && (
          <TransactionForm
            type="expense"
            userId={userId}
            onAdded={fetchData}
          />
        )}
      </div>

      {/* Lists */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="font-display font-semibold text-slate-900 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Entrées
          </h3>
          <TransactionList
            transactions={incomes}
            type="income"
            onDeleted={fetchData}
          />
        </div>
        <div className="card p-5">
          <h3 className="font-display font-semibold text-slate-900 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            Sorties
          </h3>
          <TransactionList
            transactions={expenses}
            type="expense"
            onDeleted={fetchData}
          />
        </div>
      </div>
    </div>
  );
}
