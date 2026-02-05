"use client";

import { useRef, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Bell, CheckCheck } from "lucide-react";
import { useOnClickOutside } from "@/lib/hooks/useOnClickOutside"; // Adjust path
import LoadingState from "@/app/_ui/LoadingState";

export default function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  // 1. Close dropdown when clicking outside
  useOnClickOutside(dropdownRef, () => setIsOpen(false));

  // 2. Fetch Notifications
  const { data, isLoading } = useQuery({
    queryKey: ["notifications"],
    queryFn: () => fetch("/api/supervisors/notifications?limit=5").then(res => res.json())
  });

  // 3. Mutation to mark as read
  const { mutate: markAsRead } = useMutation({
    mutationFn: (id: string) => fetch(`/api/supervisors/notifications/${id}`, { method: "PATCH" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    }
  });

  const notifications = data?.data || [];
  const unreadCount = notifications.filter((n: any) => !n.isRead).length;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="relative p-2 text-gray-400 hover:text-blue-600 transition-colors"
      >
        <Bell size={22} />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white border-2 border-white">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 origin-top-right rounded-2xl border border-gray-100 bg-white shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
          <div className="flex items-center justify-between p-4 border-b border-gray-50">
            <h3 className="font-bold text-gray-900 text-sm">Notifications</h3>
            <button className="text-[10px] font-bold text-blue-600 hover:underline uppercase tracking-wider">
              Mark all as read
            </button>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {isLoading ? (
              <div className="p-10 flex justify-center"><LoadingState /></div>
            ) : notifications.length > 0 ? (
              notifications.map((n: any) => (
                <div 
                  key={n.id}
                  onClick={() => !n.isRead && markAsRead(n.id)}
                  className={`p-4 border-b border-gray-50 last:border-0 cursor-pointer transition-colors ${n.isRead ? 'opacity-60' : 'bg-blue-50/40 hover:bg-blue-50'}`}
                >
                  <p className="text-xs font-semibold text-gray-900">{n.title}</p>
                  <p className="text-[11px] text-gray-500 mt-1 line-clamp-2">{n.message}</p>
                  <p className="text-[9px] text-gray-400 mt-2 uppercase">{new Date(n.createdAt).toLocaleTimeString()}</p>
                </div>
              ))
            ) : (
              <div className="p-10 text-center text-gray-400 text-xs italic">
                No new notifications
              </div>
            )}
          </div>
          
          <div className="p-3 bg-gray-50/50 rounded-b-2xl text-center">
             <button className="text-xs font-bold text-gray-500 hover:text-gray-700">View All Activity</button>
          </div>
        </div>
      )}
    </div>
  );
}