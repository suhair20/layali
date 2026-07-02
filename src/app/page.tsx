"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/store";
import { getDefaultRoute } from "@/lib/utils";

export default function HomePage() {
  const { user } = useApp();
  const router = useRouter();

  useEffect(() => {
    router.replace(user ? getDefaultRoute(user.role) : "/login");
  }, [user, router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#111111]">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#FFD700] border-t-transparent" />
    </div>
  );
}
