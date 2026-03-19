import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ============ TYPES ============

export type Transaction = {
  id: string;
  user_id: string;
  type: "income" | "expense";
  name: string;
  amount: number;
  category: string;
  created_at: string;
};

export type Debt = {
  id: string;
  user_id: string;
  type: "debt" | "credit";
  who: string;
  amount: number;
  reason: string | null;
  paid: boolean;
  created_at: string;
};

// ============ CATEGORIES ============

export const INCOME_CATEGORIES = [
  "Salaire",
  "Freelance",
  "Aides",
  "Remboursement",
  "Autre",
];

export const EXPENSE_CATEGORIES = [
  "Loyer",
  "Courses",
  "Transport",
  "Abonnements",
  "Resto / Sorties",
  "Santé",
  "Vêtements",
  "Autre",
];
