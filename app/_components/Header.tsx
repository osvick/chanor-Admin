"use client";

import { useState, useRef } from "react";
import { Sun, Moon, Bell, Search } from "lucide-react";
import { UserButton, useUser } from "@clerk/nextjs";
import { useNotifications } from "@/lib/hooks/useNotification";
import { useOnClickOutside } from "@/lib/hooks/useOnClickOutside";

export default function Header() {
  const { user } = useUser();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // ✅ Fetch real notification data
  const { data } = useNotifications();
  const unreadCount = data?.unreadCount ?? 0;
  const notifications = data?.notifications ?? [];

  // ✅ Close dropdown when clicking outside
  useOnClickOutside(dropdownRef, () => setIsOpen(false));

  return (
    <header className="h-20 px-8 flex items-center justify-end gap-[26px] relative bg-white border-b border-gray-100">
      {/* SEARCH SECTION */}
      <div className="relative max-w-[450px] flex-1 mr-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Search"
          className="w-full h-12 pl-12 pr-4 bg-[#F6F7F9] rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#EF5A22]/20 transition-all"
        />
      </div>

      <div className="flex items-center gap-6">
        {/* THEME TOGGLE */}
        <div className="flex items-center gap-2 bg-[#F6F7F9] rounded-full p-1">
          <button className="p-2 bg-[#EF5A22] text-white rounded-full shadow-md">
            <Sun size={18} />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-200 transition-colors text-gray-500">
            <Moon size={18} />
          </button>
        </div>

        {/* NOTIFICATION SECTION */}
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`relative p-2 rounded-full transition-all ${isOpen ? 'bg-gray-100 text-[#EF5A22]' : 'hover:bg-gray-100 text-gray-600'}`}
          >
            <Bell size={22} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#EF5A22] text-[10px] font-bold text-white ring-2 ring-white">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {/* DROPDOWN PANEL */}
          {isOpen && (
            <div className="absolute right-0 mt-4 w-80 bg-white border border-gray-100 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in duration-200">
              <div className="p-4 border-b border-gray-50 flex justify-between items-center">
                <h4 className="font-bold text-gray-900">Notifications</h4>
                <button className="text-[11px] text-[#EF5A22] font-medium hover:underline">Mark all as read</button>
              </div>
              
              <div className="max-h-[350px] overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map((n) => (
                    <div key={n.id} className="p-4 hover:bg-gray-50 border-b border-gray-50 transition-colors cursor-pointer group">
                      <div className="flex gap-3">
                        <div className={`mt-1 h-2 w-2 rounded-full shrink-0 ${n.status === 'unread' ? 'bg-[#EF5A22]' : 'bg-transparent'}`} />
                        <div>
                          <p className="text-sm font-semibold text-gray-800 group-hover:text-[#EF5A22] transition-colors">{n.title}</p>
                          <p className="text-xs text-gray-500 mt-0.5 line-clamp-2 leading-relaxed">{n.message}</p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-10 px-6 text-center">
                    <div className="bg-gray-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Bell size={20} className="text-gray-300" />
                    </div>
                    <p className="text-sm text-gray-400">No new notifications</p>
                  </div>
                )}
              </div>
              
              <button className="w-full py-3 text-sm text-gray-500 font-medium bg-gray-50 hover:bg-gray-100 transition-colors">
                View All Notifications
              </button>
            </div>
          )}
        </div>

        {/* USER PROFILE */}
        <div className="flex items-center gap-3 border-l pl-6 border-gray-100">
          <UserButton afterSignOutUrl="/" />
          <div className="hidden lg:block text-left">
            <h3 className="text-sm font-bold text-gray-900 leading-none">
              {user?.fullName ?? "User"}
            </h3>
            <p className="text-xs text-gray-400 mt-1">
              Admin Account
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}