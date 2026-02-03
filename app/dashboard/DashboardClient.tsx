"use client";

import { useState } from "react";
import Tabs from "../_ui/Tabs";
<<<<<<< HEAD
import Transaction from "../_features/transaction/_components/Transaction";
import WalletAndBalance from "../_features/wallet/_components/WalletAndBalance";
import SecurityOverview from "../_features/security/_components/SecurityOverview";
import { useTransactionViewStore } from "../_store/useTransactionViewStore";
import UserView from "../_features/user-view/components/UserView";

export default function Page() {
  const { showAllTransactions } = useTransactionViewStore();
  const [activeTab, setActiveTab] = useState("Transaction");
  const tabs = [
    { key: "Transaction", label: "Transaction", content: <Transaction /> },
=======
import WalletAndBalance from "../_features/wallet/_components/WalletAndBalance";
import SecurityOverview from "../_features/security/_components/SecurityOverview";
import { useTransactionViewStore } from "../_store/useTransactionViewStore";

import UserView from "../_features/user-view/components/UserView";
import TransactionView from "@/app/_features/transaction/_components/TransactionView";

import { useUsersAnalytics } from "@/lib/hooks/useUsersAnalytics";
import { useTransactions } from "@/lib/hooks/useTransactions";
import SettlementView from "../_features/settlement/components/settlementView";
import { useCustomers } from "@/lib/hooks/useCustomers";


export default function DashboardClient() {
  const { showAllTransactions } = useTransactionViewStore();

  const [activeTab, setActiveTab] = useState("Transaction");

  // ✅ pagination + search state (dashboard owns it)
  const [transactionPage, setTransactionPage] = useState(1);
  const [userPage, setUserPage] = useState(1);
  const [userSearch, setUserSearch] = useState("");

  const {
    data: usersData,
    isLoading: usersLoading,
    isError: usersError,
  } = useUsersAnalytics("month", userPage, 10, userSearch);

  const {
    data: customersData,
    isLoading: customersLoading,
    isError: customersError,
  } = useCustomers(userPage);

  const {
    data: transactionsData,
    isLoading: transactionsLoading,
    isError: transactionsError,
  } = useTransactions("month", transactionPage);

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
        />
      ),
    },

    {
      key: "Settlement",
      label: "Settlement",
      content: <SettlementView />,
    },

>>>>>>> feature/api
    {
      key: "Wallet & Balance",
      label: "Wallet & Balance",
      content: <WalletAndBalance />,
    },
<<<<<<< HEAD
    { key: "User View", label: "User View", content: <UserView /> },
=======
    {
      key: "User View",
      label: "User View",
      content: (
        <UserView
          data={usersData}
          isLoading={usersLoading}
          isError={usersError}
          // ✅ ADD THESE THREE PROPS
          customersData={customersData}
          customersLoading={customersLoading}
          customersError={customersError}
          // -----------------------
          page={userPage}
          onPageChange={setTransactionPage}
          search={userSearch}
          onSearchChange={setUserSearch}
        />
      ),
    },
>>>>>>> feature/api
    {
      key: "Security Overview",
      label: "Security Overview",
      content: <SecurityOverview />,
    },
  ];

  return (
    <div>
<<<<<<< HEAD
      <h2 className="text-[32px] text-neutral-black -leading-[0.33px] font-bold">
        {activeTab === "Transaction" && !showAllTransactions ? "Overview" : ""}
        {activeTab === "Wallet & Balance" && !showAllTransactions
          ? "Wallet & Balance"
          : ""}
=======
      <h2 className="text-[32px] font-bold">
        {activeTab === "Transaction" && !showAllTransactions && "Overview"}
        {activeTab === "Wallet & Balance" && "Wallet & Balance"}
        {activeTab === "Settlement" && "Settlement Records"} 
>>>>>>> feature/api
        {showAllTransactions && "Transaction"}
      </h2>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
    </div>
  );
}
