"use client";

import type { LucideIcon } from "lucide-react";
import { GlassCard } from "./GlassCard";

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  accent?: "gold" | "green" | "default";
  delay?: number;
}

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendUp,
  accent = "default",
  delay = 0,
}: StatCardProps) {
  const accentColors = {
    gold: "text-[#FFD700] bg-[#FFD700]/10",
    green: "text-[#22C55E] bg-[#22C55E]/10",
    default: "text-white/70 bg-white/5",
  };

  return (
    <GlassCard hover delay={delay}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-white/50">{title}</p>
          <p className={`mt-2 text-2xl font-bold ${accent === "green" ? "text-[#22C55E]" : accent === "gold" ? "gold-text" : "text-white"}`}>
            {value}
          </p>
          {subtitle && <p className="mt-1 text-xs text-white/40">{subtitle}</p>}
          {trend && (
            <p className={`mt-2 text-xs font-medium ${trendUp ? "text-[#22C55E]" : "text-red-400"}`}>
              {trend}
            </p>
          )}
        </div>
        <div className={`rounded-xl p-3 ${accentColors[accent]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </GlassCard>
  );
}
