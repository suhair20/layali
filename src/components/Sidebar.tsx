"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  ClipboardList,
  FileText,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  ShoppingCart,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/lib/store";
import { canAccessRoute } from "@/lib/utils";

const navItems = [
  { href: "/pos", label: "POS Counter", icon: ShoppingCart },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/orders", label: "Orders", icon: ClipboardList },
  { href: "/reports", label: "Reports", icon: FileText },
  { href: "/inventory", label: "Inventory", icon: Package },
  { href: "/settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useApp();

  if (!user) return null;

  const filtered = navItems.filter((item) => canAccessRoute(user.role, item.href));

  const content = (
    <div className="flex h-full flex-col">
      <div className="border-b border-white/10 p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFD700]/20">
            <BarChart3 className="h-5 w-5 text-[#FFD700]" />
          </div>
          <div>
            <h1 className="text-lg font-bold gold-text">Layali Shawarma</h1>
            <p className="text-xs text-white/40">Premium POS System</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {filtered.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all duration-200 ${
                active
                  ? "bg-[#FFD700]/15 text-[#FFD700] border border-[#FFD700]/20"
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="mb-3 rounded-xl bg-white/5 p-3">
          <p className="text-sm font-medium text-white">{user.name}</p>
          <p className="text-xs text-white/40">{user.email}</p>
        </div>
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-400 transition-colors hover:bg-red-500/10"
        >
          <LogOut className="h-5 w-5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col glass-card !rounded-none border-r border-white/10">
        {content}
      </aside>

      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={onClose}
        />
      )}

      <motion.aside
        initial={false}
        animate={{ x: open ? 0 : -280 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed inset-y-0 left-0 z-50 w-64 glass-card !rounded-none border-r border-white/10 lg:hidden"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-6 rounded-lg p-1 text-white/60 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
        {content}
      </motion.aside>
    </>
  );
}
