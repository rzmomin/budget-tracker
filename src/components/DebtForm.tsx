"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

type Props = {
  type: "debt" | "credit";
  userId: string;
  onAdded: () => void;
};

export default function DebtForm({ type, userId, onAdded }: Props) {
  const [who, setWho] = useState("");
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!who.trim() || !amount || parseFloat(amount) <= 0) return;

    setLoading(true);
    const { error } = await supabase.from("debts").insert({
      type,
      who: who.trim(),
      amount: parseFloat(amount),
      reason: reason.trim() || null,
      user_id: userId,
    });

    if (!error) {
      setWho("");
      setAmount("");
      setReason("");
      onAdded();
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-3">
      <div className="flex-1 min-w-[120px]">
        <label className="block text-xs font-medium text-slate-500 mb-1">
          {type === "debt" ? "À qui" : "Qui me doit"}
        </label>
        <input
          type="text"
          value={who}
          onChange={(e) => setWho(e.target.value)}
          className="input-field"
          placeholder="Ex: Mohamed"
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
      <div className="flex-1 min-w-[120px]">
        <label className="block text-xs font-medium text-slate-500 mb-1">
          Motif
        </label>
        <input
          type="text"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="input-field"
          placeholder="Ex: Resto du 15 mars"
        />
      </div>
      <button type="submit" className="btn-primary whitespace-nowrap" disabled={loading}>
        {loading ? "..." : "+ Ajouter"}
      </button>
    </form>
  );
}
