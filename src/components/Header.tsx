"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bell, Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/lib/store";
import { getRoleLabel } from "@/lib/utils";

interface HeaderProps {
  title: string;
  subtitle?: string;
  onMenuClick: () => void;
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
}

export function Header({ title, subtitle, onMenuClick, searchPlaceholder, onSearch }: HeaderProps) {
  const { user, notifications, markNotificationRead, clearNotifications } = useApp();
  const [showNotifs, setShowNotifs] = useState(false);
  const [search, setSearch] = useState("");

  const unread = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#111111]/80 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-4 py-4 lg:px-8">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="rounded-xl p-2 text-white/60 hover:bg-white/5 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-white">{title}</h2>
            {subtitle && <p className="text-sm text-white/40">{subtitle}</p>}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {onSearch && (
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  onSearch(e.target.value);
                }}
                placeholder={searchPlaceholder ?? "Search..."}
                className="w-48 rounded-xl border border-white/10 bg-white/5 py-2 pl-10 pr-4 text-sm text-white placeholder:text-white/30 focus:border-[#FFD700]/40 lg:w-64"
              />
            </div>
          )}

          <div className="relative">
            <button
              onClick={() => setShowNotifs(!showNotifs)}
              className="relative rounded-xl p-2.5 text-white/60 transition-colors hover:bg-white/5 hover:text-white"
            >
              <Bell className="h-5 w-5" />
              {unread > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#FFD700] text-[10px] font-bold text-[#111111]">
                  {unread}
                </span>
              )}
            </button>

            <AnimatePresence>
              {showNotifs && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-80 glass-card !rounded-xl shadow-2xl"
                >
                  <div className="flex items-center justify-between border-b border-white/10 p-4">
                    <h3 className="font-semibold text-white">Notifications</h3>
                    <div className="flex gap-2">
                      <button
                        onClick={clearNotifications}
                        className="text-xs text-[#FFD700] hover:underline"
                      >
                        Mark all read
                      </button>
                      <button onClick={() => setShowNotifs(false)}>
                        <X className="h-4 w-4 text-white/40" />
                      </button>
                    </div>
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <p className="p-4 text-center text-sm text-white/40">No notifications</p>
                    ) : (
                      notifications.slice(0, 8).map((n) => (
                        <button
                          key={n.id}
                          onClick={() => markNotificationRead(n.id)}
                          className={`w-full border-b border-white/5 p-4 text-left transition-colors hover:bg-white/5 ${
                            !n.read ? "bg-[#FFD700]/5" : ""
                          }`}
                        >
                          <p className="text-sm font-medium text-white">{n.title}</p>
                          <p className="mt-0.5 text-xs text-white/50">{n.message}</p>
                        </button>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {user && (
            <div className="hidden items-center gap-2 rounded-xl bg-white/5 px-3 py-2 md:flex">
              <div className="h-8 w-8 rounded-lg bg-[#FFD700]/20 flex items-center justify-center text-sm font-bold text-[#FFD700]">
                {user.name.charAt(0)}
              </div>
              <div>
                <p className="text-xs font-medium text-white">{user.name}</p>
                <p className="text-[10px] text-white/40">{getRoleLabel(user.role)}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
