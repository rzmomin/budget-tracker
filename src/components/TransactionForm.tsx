"use client";

import { useState } from "react";
import { supabase, INCOME_CATEGORIES, EXPENSE_CATEGORIES } from "@/lib/supabase";

type Props = {
  type: "income" | "expense";
  userId: string;
  onAdded: () => void;
};

export default function TransactionForm({ type, userId, onAdded }: Props) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const categories = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  const [category, setCategory] = useState(categories[0]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !amount || parseFloat(amount) <= 0) return;

    setLoading(true);
    const { error } = await supabase.from("transactions").insert({
      type,
      name: name.trim(),
      amount: parseFloat(amount),
      category,
      user_id: userId,
    });

    if (!error) {
      setName("");
      setAmount("");
      setCategory(categories[0]);
      onAdded();
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-3">
      <div className="flex-1 min-w-[140px]">
        <label className="block text-xs font-medium text-slate-500 mb-1">
          Libellé
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input-field"
          placeholder={type === "income" ? "Ex: Salaire mars" : "Ex: Courses Lidl"}
          required
        />
      </div>
      <div className="w-28">
        <label className="block text-xs font-medium text-slate-500 mb-1">
          Montant
        </label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="input-field"
          placeholder="0.00"
          step="0.01"
          min="0.01"
          required
        />
      </div>
      <div className="w-40">
        <label className="block text-xs font-medium text-slate-500 mb-1">
          Catégorie
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="select-field"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="btn-primary whitespace-nowrap" disabled={loading}>
        {loading ? "..." : "+ Ajouter"}
      </button>
    </form>
  );
}
