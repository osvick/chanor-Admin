"use client";

import { useState } from "react";
import CustomersView from "@/app/_features/customers/components/CustomersView";
import { useCustomers } from "@/lib/hooks/useCustomers";

export default function CustomersPage() {
  const [page, setPage] = useState(1);
  
  // ✅ This hook automatically fetches data when the page loads
  const { data, isLoading, isError } = useCustomers(page);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">My Customers</h2>
      
      {/* Passing data down to the view component we built earlier */}
      <CustomersView 
        data={data} 
        isLoading={isLoading} 
        isError={isError} 
        page={page} 
        onPageChange={setPage} 
      />
    </div>
  );
}