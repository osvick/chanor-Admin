
import Header from "@/app/_components/Header";
import Sidebar from "@/app/_components/Sidebar";
import React from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-full bg-[#F9FAFB] overflow-hidden">
      {/* 1. Sidebar - Stays fixed on the left */}
      <aside className="hidden md:block w-64 flex-shrink-0 border-r border-neutral-200 bg-white">
        <Sidebar />
      </aside>

      {/* 2. Content Wrapper - Flex column to stack Header and Main */}
      <div className="flex flex-col flex-1 min-w-0">
        
        {/* ✅ YOUR REAL HEADER */}
        <Header />

        {/* 3. Main Scrollable Area */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-8">
          <div className="max-w-[1400px] mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}