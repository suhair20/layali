"use client";

import { useMemo, useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { GlassCard } from "@/components/ui/GlassCard";
import { useApp } from "@/lib/store";
import { formatCurrency, formatDate, formatTime } from "@/lib/utils";

const statusColors = {
  completed: "bg-[#22C55E]/20 text-[#22C55E]",
  pending: "bg-[#FFD700]/20 text-[#FFD700]",
  cancelled: "bg-red-500/20 text-red-400",
};

export default function OrdersPage() {
  const { orders, updateOrderStatus } = useApp();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "completed" | "pending">("all");

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchSearch =
        !search ||
        o.id.toLowerCase().includes(search.toLowerCase()) ||
        o.items.some((i) => i.name.toLowerCase().includes(search.toLowerCase()));
      const matchFilter = filter === "all" || o.status === filter;
      return matchSearch && matchFilter;
    });
  }, [orders, search, filter]);

  return (
    <DashboardLayout
      title="Orders"
      subtitle={`${orders.length} total orders`}
      searchPlaceholder="Search orders..."
      onSearch={setSearch}
    >
      <div className="mb-4 flex gap-2">
        {(["all", "completed", "pending"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-xl px-4 py-2 text-sm capitalize transition-all ${
              filter === f
                ? "bg-[#FFD700] text-[#111111] font-medium"
                : "glass-card text-white/60 hover:text-white"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <GlassCard className="overflow-hidden !p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-white/50">
                <th className="px-5 py-4 font-medium">Order ID</th>
                <th className="px-5 py-4 font-medium">Items</th>
                <th className="px-5 py-4 font-medium">Amount</th>
                <th className="px-5 py-4 font-medium">Payment</th>
                <th className="px-5 py-4 font-medium">Time</th>
                <th className="px-5 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-white/5 transition-colors hover:bg-white/[0.02]"
                >
                  <td className="px-5 py-4 font-medium text-[#FFD700]">{order.id}</td>
                  <td className="px-5 py-4 max-w-xs">
                    <p className="truncate text-white">
                      {order.items.map((i) => `${i.name} ×${i.quantity}`).join(", ")}
                    </p>
                  </td>
                  <td className="px-5 py-4 font-medium text-[#22C55E]">
                    {formatCurrency(order.total)}
                  </td>
                  <td className="px-5 py-4 text-white/70">{order.payment}</td>
                  <td className="px-5 py-4 text-white/50">
                    <div>{formatTime(order.createdAt)}</div>
                    <div className="text-xs">{formatDate(order.createdAt)}</div>
                  </td>
                  <td className="px-5 py-4">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateOrderStatus(order.id, e.target.value as typeof order.status)
                      }
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium capitalize ${statusColors[order.status]} bg-transparent border-0 cursor-pointer`}
                    >
                      <option value="completed" className="bg-[#111]">completed</option>
                      <option value="pending" className="bg-[#111]">pending</option>
                      <option value="cancelled" className="bg-[#111]">cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="py-12 text-center text-white/40">No orders found</p>
          )}
        </div>
      </GlassCard>
    </DashboardLayout>
  );
}
