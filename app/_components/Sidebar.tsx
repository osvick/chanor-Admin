"use client";

import {
  Home,
  AlertTriangle,
  Headphones,
  Mic,
  Users,
  UserCheck, // Added for a distinct Customer icon
  CreditCard,
  Settings,
  LogOut,
} from "lucide-react";
import SidebarLink from "../_ui/SidebarLink";
import Image from "next/image";
import { SignOutButton } from "@clerk/nextjs";

export default function Sidebar() {
  const PrimaryNavLinks = [
    { label: "Overview", to: "/dashboard", icon: <Home /> },
    { label: "Customers", to: "/dashboard/customers", icon: <UserCheck /> }, // 🆕 Added Customers
    { label: "Dispute", to: "/dashboard/dispute", icon: <AlertTriangle /> },
    { label: "Support", to: "/dashboard/support", icon: <Headphones /> },
    {
      label: "Voice Analytics",
      to: "/dashboard/voice-analytics",
      icon: <Mic />,
    },
    { label: "Field Agents", to: "/dashboard/field-agents", icon: <Users /> },
    { label: "Card", to: "/dashboard/card", icon: <CreditCard /> },
  ];

  const SecondaryNavLinks = [
    { label: "Settings", to: "/dashboard/settings", icon: <Settings /> },
  ];

  return (
    <aside className="fixed top-0 left-0 h-screen w-[280px] bg-[#E86A33] flex flex-col overflow-y-auto">
      <div className="py-4 px-6">
        <Image
          src="/chanor-logo.png"
          width={186}
          height={80}
          className="scale-150"
          alt="Chanor Logo"
        />
      </div>

      <nav className="flex-1 flex flex-col justify-between mt-8">
        <ul className="space-y-2">
          {PrimaryNavLinks.map(({ label, to, icon }) => (
            <SidebarLink key={to} to={to} label={label} icon={icon} />
          ))}
        </ul>

        <div>
          <hr className="border-t border-white/20 my-6 mx-6" />

          <div className="flex flex-col justify-between mb-6">
            <ul className="space-y-2">
              {SecondaryNavLinks.map(({ label, to, icon }) => (
                <SidebarLink key={to} to={to} label={label} icon={icon} />
              ))}

              <li className="px-8 mt-24">
                <SignOutButton>
                  <button className="flex items-center gap-3 w-full text-white hover:text-white/80 transition-colors py-3 cursor-pointer">
                    <LogOut size={20} />
                    <span className="text-xl font-medium tracking-[-0.33px]">Sign Out</span>
                  </button>
                </SignOutButton>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </aside>
  );
}