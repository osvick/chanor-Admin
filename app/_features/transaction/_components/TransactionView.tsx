"use client";

import TransactionTable from "./TransactionTable";
import LoadingState from "@/app/_ui/LoadingState";
import EmptyState from "@/app/_ui/EmptyState";
import ErrorState from "@/app/_ui/ErrorState";
import type { TransactionsResponse } from "../type";

export interface TransactionViewProps {
  data?: TransactionsResponse | null;
  isLoading: boolean;
  isError: boolean;
  page: number;
  onPageChange: (page: number) => void;
}

export default function TransactionView({
  data,
  isLoading,
  isError,
  page,
  onPageChange,
}: TransactionViewProps) {
  if (isLoading) return <LoadingState message="Loading transactions…" />;
  if (isError) return <ErrorState message="Failed to load transactions" />;

  // ✅ FIX: Added ?. before .length
  // Also checking if data.transactions exists at all
  if (!data?.transactions || data.transactions.length === 0) {
    return <EmptyState message="No transactions available" />;
  }

  return (
    <TransactionTable
      transactions={data.transactions}
      total={data.total}
      page={page}
      onPageChange={onPageChange}
    />
  );
}
