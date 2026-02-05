"use client";

import { useTransactions } from "@/lib/hooks/useTransactions";
import TransactionTable from "./TransactionTable";
import LoadingState from "@/app/_ui/LoadingState";
import EmptyState from "@/app/_ui/EmptyState";
import ErrorState from "@/app/_ui/ErrorState";
import type { Period } from "@/lib/types/period";

export interface TransactionViewProps {
  period: Period;
  page: number;
  limit?: number;
  onPageChange: (page: number) => void;
}

export default function TransactionView({
  period,
  page,
  limit = 10,
  onPageChange,
}: TransactionViewProps) {
  const { data, isLoading, isError } = useTransactions(
    period,
    page,
    limit
  );

  if (isLoading) {
    return <LoadingState message="Loading transactions…" />;
  }

  if (isError) {
    return <ErrorState message="Failed to load transactions" />;
  }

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
