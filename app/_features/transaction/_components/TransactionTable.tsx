"use client";

import Table from "@/app/_ui/Table";
import Status from "@/app/_ui/Status";
import type { Transaction } from "../type";

export interface TransactionTableProps {
  transactions?: Transaction[];
  total?: number;
  page: number;
  onPageChange: (page: number) => void;
}

export default function TransactionTable({
  transactions = [], // Default to empty array to prevent .length errors
  total = 0,
  page,        
  onPageChange,
}: TransactionTableProps) {
  
  // This is now safe because of the default value above
  if (transactions.length === 0) {
    return (
      <div className="p-6 text-sm text-gray-500">
        No transactions available
      </div>
    );
  }

  const columns = [
    { key: "reference", label: "Reference" },
    { key: "type", label: "Type" },
    { key: "amount", label: "Amount" },
    { key: "createdAt", label: "Date" },
    { key: "status", label: "Status" },
  ];

  const rows = transactions.map((tx) => ({
    id: tx.reference,
    data: {
      reference: tx.reference,
      type: tx.type,
      // Using optional chaining and fallback for safety
      amount: tx.amount ? `₦${tx.amount.toLocaleString()}` : "₦0",
      // ✅ Safety check for the date to prevent "Invalid Date" errors
      createdAt: tx.createdAt 
        ? new Date(tx.createdAt).toLocaleDateString() 
        : "N/A",
      status: (
        <Status
          label={tx.status}
          appearance="subtle"
          showDot
        />
      ),
    },
  }));

  return (
    <div>
      <div className="mb-4 text-sm text-gray-500">
        Total Transactions: {total}
      </div>

      <Table columns={columns} rows={rows} />
    </div>
  );
}