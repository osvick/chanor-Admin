"use client";

import { useState } from "react";
import Tabs from "../_ui/Tabs";
import WalletAndBalance from "../_features/wallet/_components/WalletAndBalance";
import SecurityOverview from "../_features/security/_components/SecurityOverview";
import { useTransactionViewStore } from "../_store/useTransactionViewStore";

import UserView from "../_features/user-view/components/UserView";
import TransactionView from "@/app/_features/transaction/_components/TransactionView";
import SettlementView from "../_features/settlement/components/settlementView";

import { useUsersAnalytics } from "@/lib/hooks/useUsersAnalytics";
import { useTransactions } from "@/lib/hooks/useTransactions";

export default function DashboardClient() {
  const { showAllTransactions } = useTransactionViewStore();
  const [activeTab, setActiveTab] = useState("Transaction");

  // ✅ Keep only Overview states
  const [transactionPage, setTransactionPage] = useState(1);
  const [userPage, setUserPage] = useState(1);
  const [userSearch, setUserSearch] = useState("");

  // ✅ Keep only Overview hooks
  const {
    data: usersData,
    isLoading: usersLoading,
    isError: usersError,
  } = useUsersAnalytics("month", userPage, 10, userSearch);

  const {
    data: transactionsData,
    isLoading: transactionsLoading,
    isError: transactionsError,
  } = useTransactions("month", transactionPage);

  // ✅ Removed "Customers" from the tabs array
  const tabs = [
    {
      key: "Transaction",
      label: "Transaction",
      content: (
        <TransactionView
          data={transactionsData}
          isLoading={transactionsLoading}
          isError={transactionsError}
          page={transactionPage}
          onPageChange={setTransactionPage}
          period="month"
        />
      ),
    },
    {
      key: "Settlement",
      label: "Settlement",
      content: <SettlementView />,
    },
    {
      key: "Wallet & Balance",
      label: "Wallet & Balance",
      content: <WalletAndBalance />,
    },
    {
      key: "User View",
      label: "User Analytics",
      content: (
        <UserView
          data={usersData}
          isLoading={usersLoading}
          isError={usersError}
          page={userPage}
          onPageChange={setUserPage}
          search={userSearch}
          onSearchChange={setUserSearch}
        />
      ),
    },
    {
      key: "Security Overview",
      label: "Security Overview",
      content: <SecurityOverview />,
    },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-[32px] font-bold text-neutral-black tracking-tight">
        {showAllTransactions ? "Transaction" : (
          <>
            {activeTab === "Transaction" && "Overview"}
            {activeTab === "Wallet & Balance" && "Wallet & Balance"}
            {activeTab === "Settlement" && "Settlement Records"}
            {activeTab === "User View" && "User Analytics"}
            {activeTab === "Security Overview" && "Security Overview"}
          </>
        )}
      </h2>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
    </div>
  );
}