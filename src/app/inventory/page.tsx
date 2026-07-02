"use client";

import { AlertTriangle, Package, Save } from "lucide-react";
import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useApp } from "@/lib/store";
import { formatDate } from "@/lib/utils";

export default function InventoryPage() {
  const { inventory, updateInventory } = useApp();
  const [editing, setEditing] = useState<Record<string, number>>({});

  const lowStock = inventory.filter((i) => i.current <= i.minimum);

  const handleSave = (id: string) => {
    const val = editing[id];
    if (val !== undefined) {
      updateInventory(id, val);
      setEditing((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
  };

  return (
    <DashboardLayout title="Inventory" subtitle="Track stock levels">
      {lowStock.length > 0 && (
        <div className="mb-6 space-y-2">
          {lowStock.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3"
            >
              <AlertTriangle className="h-5 w-5 text-red-400 shrink-0" />
              <p className="text-sm text-red-300">
                <strong>{item.name}</strong> is running low — {item.current} {item.unit} remaining
                (minimum: {item.minimum} {item.unit})
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {inventory.map((item, i) => {
          const isLow = item.current <= item.minimum;
          const pct = Math.min(100, (item.current / (item.minimum * 2)) * 100);
          const editVal = editing[item.id] ?? item.current;

          return (
            <GlassCard key={item.id} delay={i * 0.05}>
              <div className="mb-4 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`rounded-xl p-2.5 ${isLow ? "bg-red-500/20" : "bg-[#FFD700]/10"}`}>
                    <Package className={`h-5 w-5 ${isLow ? "text-red-400" : "text-[#FFD700]"}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{item.name}</h3>
                    <p className="text-xs text-white/40">Unit: {item.unit}</p>
                  </div>
                </div>
                {isLow && (
                  <span className="rounded-full bg-red-500/20 px-2 py-0.5 text-xs text-red-400">
                    Low Stock
                  </span>
                )}
              </div>

              <div className="mb-3">
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-white/50">Stock Level</span>
                  <span className={isLow ? "text-red-400" : "text-[#22C55E]"}>
                    {item.current} / {item.minimum * 2} {item.unit}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full transition-all ${isLow ? "bg-red-500" : "bg-[#22C55E]"}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={editVal}
                  onChange={(e) =>
                    setEditing((prev) => ({ ...prev, [item.id]: Number(e.target.value) }))
                  }
                  className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white"
                  min={0}
                />
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => handleSave(item.id)}
                  disabled={editing[item.id] === undefined}
                >
                  <Save className="h-4 w-4" />
                </Button>
              </div>

              <p className="mt-2 text-xs text-white/30">
                Updated: {formatDate(item.lastUpdated)}
              </p>
            </GlassCard>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
