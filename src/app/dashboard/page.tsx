"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Banknote,
  CreditCard,
  IndianRupee,
  ShoppingCart,
  TrendingUp,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { GlassCard } from "@/components/ui/GlassCard";
import { StatCard } from "@/components/ui/StatCard";
import { HOURLY_SALES, MONTHLY_REVENUE, WEEKLY_SALES } from "@/lib/data";
import { useApp, useTodayStats } from "@/lib/store";
import { formatCurrency, getTopSellingItems } from "@/lib/utils";

const PAYMENT_COLORS = ["#FFD700", "#22C55E", "#3B82F6"];

export default function DashboardPage() {
  const { orders } = useApp();
  const stats = useTodayStats();
  const topItems = getTopSellingItems(stats.todayOrders).slice(0, 5);
  const lowItems = getTopSellingItems(stats.todayOrders).slice(-3).reverse();

  const paymentData = [
    { name: "PhonePe", value: stats.phonePe },
    { name: "Cash", value: stats.cash },
    { name: "UPI", value: stats.upi },
  ].filter((p) => p.value > 0);

  const peakHour = HOURLY_SALES.reduce((max, h) => (h.sales > max.sales ? h : max), HOURLY_SALES[0]);
  const salesGrowth = 12.4;

  return (
    <DashboardLayout title="Dashboard" subtitle="Business overview for today">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          title="Today's Sales"
          value={formatCurrency(stats.totalSales)}
          icon={IndianRupee}
          accent="green"
          trend={`+${salesGrowth}% vs yesterday`}
          trendUp
          delay={0}
        />
        <StatCard
          title="Total Orders"
          value={String(stats.orderCount)}
          icon={ShoppingCart}
          accent="gold"
          delay={0.05}
        />
        <StatCard
          title="PhonePe Collection"
          value={formatCurrency(stats.phonePe)}
          icon={CreditCard}
          delay={0.1}
        />
        <StatCard
          title="Cash Collection"
          value={formatCurrency(stats.cash)}
          icon={Banknote}
          delay={0.15}
        />
        <StatCard
          title="Average Order Value"
          value={formatCurrency(stats.avgOrder)}
          icon={TrendingUp}
          accent="gold"
          delay={0.2}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <GlassCard className="xl:col-span-2" delay={0.1}>
          <h3 className="mb-4 font-semibold text-white">Hourly Sales</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={HOURLY_SALES}>
              <defs>
                <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22C55E" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis tickFormatter={(v) => `₹${v}`} />
              <Tooltip
                contentStyle={{
                  background: "#1a1a1a",
                  border: "1px solid rgba(255,215,0,0.2)",
                  borderRadius: "12px",
                }}
                formatter={(v) => [formatCurrency(Number(v)), "Sales"]}
              />
              <Area
                type="monotone"
                dataKey="sales"
                stroke="#22C55E"
                strokeWidth={2}
                fill="url(#salesGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard delay={0.15}>
          <h3 className="mb-4 font-semibold text-white">Payment Methods</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={paymentData.length ? paymentData : [{ name: "None", value: 1 }]}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                dataKey="value"
                paddingAngle={4}
              >
                {(paymentData.length ? paymentData : [{ name: "None", value: 1 }]).map((_, i) => (
                  <Cell key={i} fill={PAYMENT_COLORS[i % PAYMENT_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "#1a1a1a",
                  border: "1px solid rgba(255,215,0,0.2)",
                  borderRadius: "12px",
                }}
                formatter={(v) => formatCurrency(Number(v))}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-2">
            {paymentData.map((p, i) => (
              <div key={p.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: PAYMENT_COLORS[i] }}
                  />
                  <span className="text-white/60">{p.name}</span>
                </div>
                <span className="text-white">{formatCurrency(p.value)}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard delay={0.2}>
          <h3 className="mb-4 font-semibold text-white">Weekly Sales</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={WEEKLY_SALES}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{
                  background: "#1a1a1a",
                  border: "1px solid rgba(255,215,0,0.2)",
                  borderRadius: "12px",
                }}
                formatter={(v) => [formatCurrency(Number(v)), "Sales"]}
              />
              <Bar dataKey="sales" fill="#FFD700" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard className="xl:col-span-2" delay={0.25}>
          <h3 className="mb-4 font-semibold text-white">Monthly Revenue</h3>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={MONTHLY_REVENUE}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFD700" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#FFD700" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{
                  background: "#1a1a1a",
                  border: "1px solid rgba(255,215,0,0.2)",
                  borderRadius: "12px",
                }}
                formatter={(v) => [formatCurrency(Number(v)), "Revenue"]}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#FFD700"
                strokeWidth={2}
                fill="url(#revGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <GlassCard delay={0.3}>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-white">Top Selling Items</h3>
            <ArrowUpRight className="h-4 w-4 text-[#22C55E]" />
          </div>
          <div className="space-y-3">
            {topItems.map((item, i) => (
              <div key={item.name} className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFD700]/10 text-xs font-bold text-[#FFD700]">
                  {i + 1}
                </span>
                <div className="flex-1">
                  <p className="text-sm text-white">{item.name}</p>
                  <p className="text-xs text-white/40">{item.qty} sold</p>
                </div>
                <span className="text-sm font-medium text-[#22C55E]">
                  {formatCurrency(item.revenue)}
                </span>
              </div>
            ))}
            {topItems.length === 0 && (
              <p className="text-sm text-white/40">No sales data yet today</p>
            )}
          </div>
        </GlassCard>

        <GlassCard delay={0.35}>
          <h3 className="mb-4 font-semibold text-white">Lowest Selling Items</h3>
          <div className="space-y-3">
            {lowItems.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-white">{item.name}</p>
                  <p className="text-xs text-white/40">{item.qty} sold</p>
                </div>
                <span className="text-sm text-white/50">{formatCurrency(item.revenue)}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard delay={0.4}>
          <div className="mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5 text-[#FFD700]" />
            <h3 className="font-semibold text-white">Analytics</h3>
          </div>
          <div className="space-y-4">
            <div className="rounded-xl bg-white/5 p-4">
              <p className="text-xs text-white/40">Peak Time</p>
              <p className="mt-1 text-xl font-bold text-[#FFD700]">{peakHour.hour}</p>
              <p className="text-sm text-white/50">{formatCurrency(peakHour.sales)} in sales</p>
            </div>
            <div className="rounded-xl bg-white/5 p-4">
              <p className="text-xs text-white/40">Sales Growth</p>
              <p className="mt-1 text-xl font-bold text-[#22C55E]">+{salesGrowth}%</p>
              <p className="text-sm text-white/50">Compared to last week</p>
            </div>
            <div className="rounded-xl bg-white/5 p-4">
              <p className="text-xs text-white/40">Total Orders (All Time)</p>
              <p className="mt-1 text-xl font-bold text-white">{orders.length}</p>
            </div>
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
