"use client";

import { useState } from "react";
import { useSettlements } from "@/lib/hooks/useSettlements";
import LoadingState from "@/app/_ui/LoadingState";
import { formatCurrency, cn } from "@/lib/utils"; 
import { ChevronLeft, ChevronRight } from "lucide-react"; 

export default function SettlementView() {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useSettlements(page);

  if (isLoading) return <LoadingState message="Loading settlement records..." />;
  
  if (isError) return (
    <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100">
      Failed to load settlements. Please check your connection and try again.
    </div>
  );

  // According to your logs, the actual data is in data.data
  const settlementInfo = data?.settlements;

  // If settlementInfo is null or undefined, show empty state
  if (!settlementInfo) {
    return <div className="p-8 text-center text-gray-500">No settlement data available.</div>;
  }

  return (
    <div className="space-y-6">
    {/* Summary Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Actual Balance</p>
        <h2 className="text-2xl font-bold mt-1 text-gray-900">
          {/* ✅ Use balanceActual */}
          {formatCurrency(settlementInfo?.balanceActual || 0)}
        </h2>
      </div>
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Estimated Balance</p>
        <h2 className="text-2xl font-bold mt-1 text-gray-900">
          {/* ✅ Use balanceEstimated */}
          {formatCurrency(settlementInfo?.balanceEstimated || 0)}
        </h2>
      </div>
    </div>

    {/* Provider Details Card */}
    <div className="p-6 bg-blue-50 rounded-xl border border-blue-100">
      <h3 className="font-bold text-blue-900">Provider Information</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        <div>
          <p className="text-xs text-blue-600 uppercase font-bold">Provider Name</p>
          <p className="text-lg font-semibold text-gray-800">{settlementInfo?.provider}</p>
        </div>
        <div>
          <p className="text-xs text-blue-600 uppercase font-bold">Account Number</p>
          <p className="text-lg font-semibold font-mono text-gray-800">{settlementInfo?.accountNumber}</p>
        </div>
        <div className="sm:col-span-2">
          <p className="text-xs text-blue-600 uppercase font-bold">Last Checked At</p>
          <p className="text-sm text-gray-600">
            {/* ✅ Use the date from the JSON */}
            {settlementInfo?.lastCheckedAt ? new Date(settlementInfo.lastCheckedAt).toLocaleString() : 'N/A'}
          </p>
        </div>
      </div>
    </div>
  </div>
);
}