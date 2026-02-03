import { useQuery } from "@tanstack/react-query";
import { getTransactions } from "@/lib/api/transactions";
import type { TransactionsResponse } from "@/app/_features/transaction/type";
import type { Period } from "@/lib/types/period";

export function useTransactions(
  period: Period, 
  page: number, 
  limit = 10
) {
  return useQuery<TransactionsResponse>({
    queryKey: ["transactions", period, page, limit],

    queryFn: () => getTransactions({ period, page, limit }) as Promise<TransactionsResponse>,

    placeholderData: (previousData) => previousData,
  });
}