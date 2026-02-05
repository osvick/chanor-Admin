"use client";

import { useState, useRef } from "react";
import { Sun, Moon, Bell, Search, CheckCheck } from "lucide-react";
import { UserButton, useUser } from "@clerk/nextjs";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useOnClickOutside } from "@/lib/hooks/useOnClickOutside";
import Link from "next/link";
import { useRouter } from "next/navigation";

/* =========================
   ✅ Normalized UI Types
========================= */

type NotificationItem = {
  id: string;
  title: string;
  message: string;
  status: "read" | "unread";
  userId?: string;
  type?: string;
  channel?: string;
};

type NotificationResponse = {
  notifications: NotificationItem[];
  unreadCount: number;
};

export default function Header() {
  const { user } = useUser();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();
  const router = useRouter();

  /* =========================
     ✅ Fetch + Normalize
  ========================= */

  const { data } = useQuery<NotificationResponse>({
    queryKey: ["notifications"],
    queryFn: async () => {
      const res = await fetch(
        "/api/supervisors/notifications?limit=10",
        { credentials: "include" }
      );

      if (!res.ok) throw new Error("Failed to fetch");

      const raw = await res.json();

      console.log("RAW BACKEND:", raw);

      const list = raw.notifications ?? raw.data ?? [];

      return {
        unreadCount:
          raw.unreadCount ??
          raw.metadata?.unreadCount ??
          list.filter((n: any) => !n.read).length ??
          0,

        notifications: list.map((n: any) => ({
          id: n._id,
          title: n.title,
          message: n.body,
          status: n.read ? "read" : "unread",
          userId: n.ownerRef,
          type: n.type,
          channel: n.channel,
        })),
      };
    },
    refetchInterval: 30000,
  });

  const notifications = data?.notifications ?? [];
  const unreadCount = data?.unreadCount ?? 0;

  /* =========================
     ✅ PATCH Mark As Read
  ========================= */

  const { mutate: markAsRead } = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(
        `/api/supervisors/notifications/${id}/read`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ read: true }),
        }
      );

      if (!res.ok) throw new Error("PATCH failed");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });

  useOnClickOutside(dropdownRef, () => setIsOpen(false));

  /* =========================
     ✅ Click Handler
  ========================= */

  const handleNotificationClick = (n: NotificationItem) => {
    if (!n.id) {
      console.error("❌ Missing notification id");
      return;
    }

    markAsRead(n.id);
    setIsOpen(false);

    if (n.userId) {
      router.push(`/dashboard/customers/${n.userId}`);
    }
  };

  /* =========================
     ✅ UI
  ========================= */

  return (
    <header className="h-20 px-8 flex items-center justify-end gap-[26px] relative bg-white border-b border-gray-100 z-[100]">

      {/* SEARCH */}
      <div className="relative max-w-[450px] flex-1 mr-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input
          className="w-full h-12 pl-12 pr-4 bg-[#F6F7F9] rounded-full text-sm outline-none"
          placeholder="Search..."
        />
      </div>

      <div className="flex items-center gap-6">

        {/* THEME */}
        <div className="flex items-center gap-2 bg-[#F6F7F9] rounded-full p-1">
          <button className="p-2 bg-[#EF5A22] text-white rounded-full">
            <Sun size={18} />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-200 text-gray-500">
            <Moon size={18} />
          </button>
        </div>

        {/* 🔔 NOTIFICATIONS */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative p-2 rounded-full hover:bg-gray-100"
          >
            <Bell size={22} />

            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 h-4 w-4 flex items-center justify-center rounded-full bg-[#EF5A22] text-[10px] text-white">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-4 w-80 bg-white border rounded-2xl shadow-2xl z-[110]">

              <div className="p-4 border-b flex justify-between items-center">
                <h4 className="font-bold text-sm">Notifications</h4>
                <button className="text-[11px] text-[#EF5A22] font-semibold flex items-center gap-1">
                  <CheckCheck size={14} /> Mark all
                </button>
              </div>

              <div className="max-h-[350px] overflow-y-auto">

                {notifications.length > 0 ? (
                  notifications.map((n, index) => (
                    <button
                      key={n.id ?? index}
                      type="button"
                      onClick={() => handleNotificationClick(n)}
                      className="w-full text-left p-4 hover:bg-gray-50 border-b flex gap-3 group"
                    >
                      <div className={`mt-1.5 h-2 w-2 rounded-full ${
                        n.status === "unread"
                          ? "bg-[#EF5A22]"
                          : "bg-transparent"
                      }`} />

                      <div>
                        <p className={`text-sm ${
                          n.status === "unread"
                            ? "font-bold text-gray-900"
                            : "text-gray-500"
                        }`}>
                          {n.title}
                        </p>

                        <p className="text-xs text-gray-400 mt-1">
                          {n.message}
                        </p>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="py-12 text-center text-gray-400 text-sm">
                    No notifications
                  </div>
                )}

              </div>

              <Link
                href="/dashboard/notifications"
                className="block w-full py-3 text-center text-xs bg-gray-50"
                onClick={() => setIsOpen(false)}
              >
                View All
              </Link>

            </div>
          )}
        </div>

        {/* PROFILE */}
        <div className="flex items-center gap-3 border-l pl-6">
          <UserButton afterSignOutUrl="/" />
          <div className="hidden lg:block text-sm font-bold">
            {user?.fullName ?? "Admin"}
          </div>
        </div>

      </div>
    </header>
  );
}
