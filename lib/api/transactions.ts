import { apiFetch } from "./index";
import type { TransactionsResponse } from "@/app/_features/transaction/type";

export function getTransactions(params: {
  period: string;
  page: number;
  limit: number;
}) {
  const { period, page, limit } = params;

  // ✅ Pass the interface as a Generic to apiFetch
  return apiFetch<TransactionsResponse>(
    `/api/transactions?period=${period}&page=${page}&limit=${limit}`
  );
}