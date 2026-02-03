"use client";

import Status from "@/app/_ui/Status";
import Table from "@/app/_ui/Table";
import { useRouter } from "next/navigation";
import type { User } from "../types"; // Import the interface we discussed

<<<<<<< HEAD
type UserTableRow = {
  userId: string;
  name: string;
  email: string;
  joinedDate: string;
  lastActive: string;
  accountStatus: React.ReactNode;
};

export default function UserTable() {
  const router = useRouter();
  const columns: Array<{ key: keyof UserTableRow; label: string }> = [
=======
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

  // The 'key' here must exist inside the 'data' object in the rows mapping below
  const columns = [
>>>>>>> feature/api
    { key: "userId", label: "User ID" },
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "dateRegistered", label: "Joined Date" },
    { key: "accountStatus", label: "Account Status" },
  ];

  const rows = users.map((user) => ({
    id: user.userId, // Using userId as the unique row ID
    data: {
      // These keys match the columns 'key' values above
      userId: user.userId,
      name: user.name,
      email: user.email,
      phone: user.phone,
      dateRegistered: user.dateRegistered,
      accountStatus: (
        <Status 
          label={user.accountStatus} 
          appearance="subtle" 
          showDot 
        />
      ),
    },
  }));

  const viewUser = (id: string) => {
    router.push(`/dashboard/${id}`);
  };

  return (
    <div>
      <div className="mb-4 text-sm text-gray-500">
        {typeof totalUsers === "number" && (
          <span>Total Users: {totalUsers}</span>
        )}
        {typeof activeUsers === "number" && (
          <span className="ml-4">Active Users: {activeUsers}</span>
        )}
      </div>

      <Table
        columns={columns}
        rows={rows}
        menus={[
          {
            label: "See Details",
            onClick: (row) => viewUser(row.userId),
          },
          {
            label: "Edit",
            onClick: (row) => console.log("Edit", row),
          },
          {
            label: "Delete",
            onClick: (row) => console.log("Delete", row),
          },
<<<<<<< HEAD
          { label: "Delete" },
=======
>>>>>>> feature/api
        ]}
      />
    </div>
  );
}