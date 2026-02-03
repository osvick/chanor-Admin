"use client";

import { useState } from "react";
import LoadingState from "@/app/_ui/LoadingState"; 
import UserTable from "./UserTable";
import UserAction from "./UserAction";
import CustomerView from "./CustomersView"; // Import the component
import { UsersResponse } from "../types";
import { CustomersResponse } from "../../customers/types"
import { CustomersResponse as HookResponse } from "../../customers/types";
import { cn } from "@/lib/utils";

interface UserViewProps {
  data: UsersResponse | undefined;
  isLoading: boolean;
  isError: boolean;
  customersData: CustomersResponse | undefined; 
  customersLoading: boolean;
  customersError: boolean;
  search: string;
  onSearchChange: (value: string) => void;
  page: number;       
  onPageChange: (page: number) => void; 
}

export default function UserView({
  data,
  isLoading,
  isError,
  customersData,    
  customersLoading,
  customersError,
  search,
  onSearchChange,
}: UserViewProps) {
  // Toggle between General Analytics and Supervisor Customers
  const [viewMode, setViewMode] = useState<"analytics" | "customers">("analytics");

  if (isLoading && viewMode === "analytics") return <LoadingState message="Loading users analytics..." />;
  
  return (
    <div className="mt-8 bg-white rounded-lg p-6 border border-gray-100 shadow-sm">
      
      {/* Sub-Tabs Toggle */}
      <div className="flex gap-6 border-b border-gray-100 mb-6">
        <button 
          onClick={() => setViewMode("analytics")}
          className={cn(
            "pb-3 text-sm font-semibold transition-all relative",
            viewMode === "analytics" ? "text-blue-600" : "text-gray-400 hover:text-gray-600"
          )}
        >
          General Analytics
          {viewMode === "analytics" && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" />}
        </button>
        <button 
          onClick={() => setViewMode("customers")}
          className={cn(
            "pb-3 text-sm font-semibold transition-all relative",
            viewMode === "customers" ? "text-blue-600" : "text-gray-400 hover:text-gray-600"
          )}
        >
          My Customers
          {viewMode === "customers" && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" />}
        </button>
      </div>

      {viewMode === "analytics" ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="p-4 border border-gray-100 rounded-xl bg-gray-50/50">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">{data?.totalUsers || 0}</p>
            </div>
            <div className="p-4 border border-gray-100 rounded-xl bg-gray-50/50">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Active Users</p>
              <p className="text-2xl font-bold text-green-600">{data?.activeUsers || 0}</p>
            </div>
          </div>

          {data?.users && data.users.length > 0 ? (
            <UserTable users={data.users} />
          ) : (
            <div className="p-10 text-center border border-dashed rounded-xl">
               <p className="text-gray-400">Detailed user list not available in this analytics view.</p>
            </div>
          )}
        </>
      ) : (
        /* Supervisor Customers View */
        <CustomerView 
          data={customersData} 
          isLoading={customersLoading} 
          isError={customersError} 
        />
      )}
    </div>
  );
}