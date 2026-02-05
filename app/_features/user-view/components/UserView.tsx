"use client";

import LoadingState from "@/app/_ui/LoadingState"; 
import UserTable from "./UserTable";
import { UsersResponse } from "../types";

interface UserViewProps {
  data: UsersResponse | undefined;
  isLoading: boolean;
  isError: boolean;
  search: string;
  onSearchChange: (value: string) => void;
  page: number;       
  onPageChange: (page: number) => void; 
}

export default function UserView({
  data,
  isLoading,
  isError,
  // search and onSearchChange are available here if you want to add a search bar later
}: UserViewProps) {

  // ✅ 1. Only show loading if we are specifically on this view
  if (isLoading) return <LoadingState message="Loading users analytics..." />;
  
  // ✅ 2. Handle Error State
  if (isError) return (
    <div className="mt-8 p-10 text-center border border-red-100 rounded-lg bg-red-50">
      <p className="text-red-600">Error loading analytics data. Please check your connection.</p>
    </div>
  );

  return (
    <div className="mt-8 bg-white rounded-lg p-6 border border-gray-100 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-6">General Analytics</h3>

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
    </div>
  );
}