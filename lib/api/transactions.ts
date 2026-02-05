import { apiFetch } from "./index";
import type { TransactionsResponse } from "@/app/_features/transaction/type";

export function getTransactions(params: {
  period: string;
  page: number;
  limit: number;
}) {
  const { period, page, limit } = params;

  // ✅ UPDATED PATH
  return apiFetch<TransactionsResponse>(
    `/api/supervisors/transactions?period=${period}&page=${page}&limit=${limit}`
  );
}
