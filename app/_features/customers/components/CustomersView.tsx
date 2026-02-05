"use client";

import React, { useEffect } from "react";
import LoadingState from "@/app/_ui/LoadingState";
import UserAction from "../../user-view/components/UserAction";
import UserTable from "../../user-view/components/UserTable";

interface CustomersViewProps {
  data: any;
  isLoading: boolean;
  isError: boolean;
  page: number;
  onPageChange: (page: number) => void;
}

export default function CustomersView({ data, isLoading, isError, page, onPageChange }: CustomersViewProps) {
  
  // ✅ DEBUG 1: Log the raw data structure when it arrives
  useEffect(() => {
    if (data) {
      console.log("🚀 CUSTOMER API RAW DATA:", data);
      const list = Array.isArray(data) ? data : (data?.customers || data?.data);
      if (list && list.length > 0) {
        console.log("🔍 INSPECTING FIRST ITEM KEYS:", Object.keys(list[0]));
        console.log("🔍 FIRST ITEM VALUE:", list[0]);
      }
    }
  }, [data]);

  const rawList = Array.isArray(data) ? data : (data?.customers || data?.data || []);

  const transformedUsers = rawList.map((customer: any) => {
  return {
    // ✅ Match the keys exactly from your console output
    userId: customer.userId, 
    name: customer.name,
    email: customer.email,
    phone: customer.phone,
    // ✅ Format the date from the 'dateRegistered' key
    dateRegistered: customer.dateRegistered 
      ? new Date(customer.dateRegistered).toLocaleDateString('en-GB', { 
          day: '2-digit', 
          month: 'short', 
          year: 'numeric' 
        }) 
      : "N/A",
    accountStatus: customer.accountStatus,
  };
});

  if (isLoading) return <LoadingState />;
  
  if (isError) return <div className="p-10 text-center text-red-500">Error loading data.</div>;

  return (
    <div className="mt-8 bg-white rounded-lg border border-gray-100 shadow-sm">
      <UserAction />
      
      {transformedUsers.length > 0 ? (
        <UserTable users={transformedUsers} />
      ) : (
        <div className="p-20 text-center text-gray-400">
          <p>No customers found in the database.</p>
        </div>
      )}

      {/* Pagination Footer */}
      <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/30">
        <p className="text-sm text-gray-500">Page {page}</p>
        <div className="flex gap-2">
          <button 
            onClick={() => onPageChange(Math.max(1, page - 1))}
            disabled={page === 1}
            className="px-4 py-2 text-sm font-medium bg-white border rounded-lg hover:bg-gray-50 disabled:opacity-50"
          >
            Previous
          </button>
          <button 
            onClick={() => onPageChange(page + 1)}
            className="px-4 py-2 text-sm font-medium bg-white border rounded-lg hover:bg-gray-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}