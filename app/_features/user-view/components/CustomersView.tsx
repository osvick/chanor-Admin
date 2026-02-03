"use client";

import { useEffect } from "react";
import UserAction from "./UserAction";
import UserTable from "./UserTable";
import type { User } from "../types";

export interface CustomersViewProps {
  data: any;
  isLoading: boolean;
  isError: boolean;
}

export default function CustomerView({
  data,
  isLoading,
  isError,
}: CustomersViewProps) {
  
  useEffect(() => {
    if (data) console.log("🚀 CustomerView Raw Data:", data);
  }, [data]);

  if (isLoading) return <div className="p-8 text-center animate-pulse text-gray-400">Fetching supervisor customers...</div>;

  if (isError) return <div className="p-8 text-center text-red-500 font-medium">Error loading customers.</div>;

  const rawCustomers = data?.customers || [];

  // Transform raw customer data into the "User" format the table expects
  const transformedUsers = rawCustomers.map((customer: any) => ({
    userId: customer.id, // API 'id' becomes table 'userId'
    name: `${customer.firstName} ${customer.lastName}`, // Combine names
    email: customer.email,
    phone: customer.phoneNumber || "N/A", // Handle key name difference
    dateRegistered: customer.createdAt,
    accountStatus: customer.status,
  }));

  return (
    <div className="mt-8 bg-white rounded-lg border border-gray-100 shadow-sm">
      <UserAction />
      {/* Now users matches the User[] interface perfectly */}
      <UserTable users={transformedUsers} /> 
    </div>
  );
}