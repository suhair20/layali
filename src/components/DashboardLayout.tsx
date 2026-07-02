"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { useApp } from "@/lib/store";
import { canAccessRoute, getDefaultRoute } from "@/lib/utils";

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
}

export function DashboardLayout({
  children,
  title,
  subtitle,
  searchPlaceholder,
  onSearch,
}: DashboardLayoutProps) {
  const { user } = useApp();
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!user) {
      router.replace("/login");
      return;
    }
    if (!canAccessRoute(user.role, pathname)) {
      router.replace(getDefaultRoute(user.role));
    }
  }, [user, pathname, router]);

  if (!user || !canAccessRoute(user.role, pathname)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#111111]">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#FFD700] border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="gradient-bg min-h-screen">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-64">
        <Header
          title={title}
          subtitle={subtitle}
          onMenuClick={() => setSidebarOpen(true)}
          searchPlaceholder={searchPlaceholder}
          onSearch={onSearch}
        />
        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
