"use client";

import { cn } from "@/lib/utils";
import { LogOut, Package } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface AdminSidebarProps {
  onLogout: () => void;
}

export default function AdminSidebar({ onLogout }: AdminSidebarProps) {
  const pathname = usePathname();

  const menuItems = [
    { label: "Order Management", icon: Package, href: "/admin", active: true },
  ];

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-pink-100 flex flex-col sticky top-0 hidden lg:flex">
      <div className="p-8 border-b border-pink-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-600/20">
            <span className="text-white font-serif text-xl font-bold">G</span>
          </div>
          <div>
            <span className="text-xl font-serif font-black tracking-tighter text-gray-900 block leading-none">GlowFinity</span>
            <span className="text-[10px] font-black uppercase tracking-widest text-pink-500 mt-1 block">Management</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-6 space-y-2">
        {menuItems.map((item, idx) => (
          <Link
            key={idx}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all group",
              item.active 
                ? "bg-pink-600 text-white shadow-lg shadow-pink-600/20" 
                : "text-gray-500 hover:bg-rose-50 hover:text-pink-600"
            )}
          >
            <item.icon className={cn("w-5 h-5", item.active ? "text-white" : "text-gray-400 group-hover:text-pink-600")} />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-6 border-t border-pink-50">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all group"
        >
          <LogOut className="w-5 h-5 text-gray-400 group-hover:text-red-600" />
          Logout
        </button>
      </div>
    </aside>
  );
}
