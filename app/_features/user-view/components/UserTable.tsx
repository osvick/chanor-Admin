"use client";

import Status from "@/app/_ui/Status";
import Table, { TableColumn, TableRow } from "@/app/_ui/Table";
import { useRouter } from "next/navigation";
import type { User } from "../types";
import Link from "next/link";

export interface UserTableProps {
  users: User[];
  totalUsers?: number;
  activeUsers?: number;
}

export default function UserTable({
  users,
  totalUsers,
  activeUsers,
}: UserTableProps) {
  const router = useRouter();

  const viewUser = (id: string) => {
    // ✅ Safety: Prevent navigation if ID is missing or "N/A"
    if (!id || id === "N/A" || id === "undefined") {
      console.error("❌ Cannot view user: ID is missing.");
      return;
    }
    router.push(`/dashboard/customers/${id}`);
  };

  const columns: TableColumn<any>[] = [
    { key: "userId", label: "User ID" },
    {
      key: "name",
      label: "Name",
      render: (row: User) => {
        // ✅ Safety: Only render a Link if we have a valid ID
        if (!row.userId || row.userId === "N/A" || row.userId === "undefined") {
          return (
            <div>
              <p className="text-sm font-bold text-gray-900">{row.name}</p>
              <p className="text-xs text-gray-400">{row.phone}</p>
            </div>
          );
        }

        return (
          <Link href={`/dashboard/customers/${row.userId}`} className="block">
            <p className="text-sm font-bold text-blue-600 hover:underline">
              {row.name}
            </p>
            <p className="text-xs text-gray-400">{row.phone}</p>
          </Link>
        );
      },
    }, // <-- Added missing comma here
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "dateRegistered", label: "Joined Date" },
    {
      key: "accountStatus",
      label: "Account Status",
      render: (row: User) => (
        <Status
          label={row.accountStatus}
          appearance="subtle"
          showDot
        />
      ),
    },
  ];

  const rows: TableRow<any>[] = users.map((user) => ({
    id: user.userId,
    data: user as unknown as Record<string, unknown>,
  }));

  return (
    <div>
      <div className="mb-4 text-sm text-gray-500">
        {typeof totalUsers === "number" && (
          <span>Total Users: {totalUsers}</span>
        )}

        {typeof activeUsers === "number" && (
          <span className="ml-4">
            Active Users: {activeUsers}
          </span>
        )}
      </div>

      <Table
        columns={columns}
        rows={rows}
        onRowClick={(id) => viewUser(id)}
        menus={[
          {
            label: "See Details",
            onClick: (row: any) => viewUser(row.userId),
          },
          {
            label: "Edit",
            onClick: (row: any) => console.log("Edit", row),
          },
          {
            label: "Delete",
            onClick: (row: any) => console.log("Delete", row),
          },
        ]}
      />
    </div>
  );
}