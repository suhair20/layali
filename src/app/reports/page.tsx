"use client";

import { FileSpreadsheet, FileText } from "lucide-react";
import { useMemo, useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useApp } from "@/lib/store";
import { formatCurrency, formatDate, getTodayOrders } from "@/lib/utils";

type ReportType = "daily" | "weekly" | "monthly";

export default function ReportsPage() {
  const { orders } = useApp();
  const [reportType, setReportType] = useState<ReportType>("daily");

  const reportOrders = useMemo(() => {
    const now = new Date();
    if (reportType === "daily") return getTodayOrders(orders);
    if (reportType === "weekly") {
      const weekAgo = new Date(now);
      weekAgo.setDate(weekAgo.getDate() - 7);
      return orders.filter((o) => new Date(o.createdAt) >= weekAgo && o.status !== "cancelled");
    }
    const monthAgo = new Date(now);
    monthAgo.setMonth(monthAgo.getMonth() - 1);
    return orders.filter((o) => new Date(o.createdAt) >= monthAgo && o.status !== "cancelled");
  }, [orders, reportType]);

  const summary = useMemo(() => {
    const total = reportOrders.reduce((s, o) => s + o.total, 0);
    const phonePe = reportOrders.filter((o) => o.payment === "PhonePe").reduce((s, o) => s + o.total, 0);
    const cash = reportOrders.filter((o) => o.payment === "Cash").reduce((s, o) => s + o.total, 0);
    const upi = reportOrders.filter((o) => o.payment === "UPI").reduce((s, o) => s + o.total, 0);
    return { total, count: reportOrders.length, phonePe, cash, upi };
  }, [reportOrders]);

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.setTextColor(255, 215, 0);
    doc.text("Layali Shawarma", 14, 20);
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`${reportType.charAt(0).toUpperCase() + reportType.slice(1)} Sales Report`, 14, 30);
    doc.text(`Generated: ${new Date().toLocaleString("en-IN")}`, 14, 38);
    doc.text(`Total Sales: ${formatCurrency(summary.total)} | Orders: ${summary.count}`, 14, 46);

    autoTable(doc, {
      startY: 54,
      head: [["Order ID", "Items", "Amount", "Payment", "Date"]],
      body: reportOrders.map((o) => [
        o.id,
        o.items.map((i) => `${i.name} x${i.quantity}`).join(", "),
        formatCurrency(o.total),
        o.payment,
        formatDate(o.createdAt),
      ]),
      styles: { fontSize: 9 },
      headStyles: { fillColor: [17, 17, 17] },
    });

    doc.save(`layali-${reportType}-report.pdf`);
  };

  const exportExcel = () => {
    const data = reportOrders.map((o) => ({
      "Order ID": o.id,
      Items: o.items.map((i) => `${i.name} x${i.quantity}`).join(", "),
      Amount: o.total,
      Payment: o.payment,
      Date: formatDate(o.createdAt),
      Status: o.status,
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Report");
    XLSX.writeFile(wb, `layali-${reportType}-report.xlsx`);
  };

  const tabs: { key: ReportType; label: string }[] = [
    { key: "daily", label: "Daily Report" },
    { key: "weekly", label: "Weekly Report" },
    { key: "monthly", label: "Monthly Report" },
  ];

  return (
    <DashboardLayout title="Reports" subtitle="Sales reports and exports">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setReportType(tab.key)}
              className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                reportType === tab.key
                  ? "bg-[#FFD700] text-[#111111]"
                  : "glass-card text-white/60 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={exportPDF}>
            <FileText className="h-4 w-4" />
            Export PDF
          </Button>
          <Button variant="success" onClick={exportExcel}>
            <FileSpreadsheet className="h-4 w-4" />
            Export Excel
          </Button>
        </div>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <GlassCard>
          <p className="text-sm text-white/50">Total Revenue</p>
          <p className="mt-1 text-2xl font-bold text-[#22C55E]">{formatCurrency(summary.total)}</p>
        </GlassCard>
        <GlassCard delay={0.05}>
          <p className="text-sm text-white/50">Total Orders</p>
          <p className="mt-1 text-2xl font-bold gold-text">{summary.count}</p>
        </GlassCard>
        <GlassCard delay={0.1}>
          <p className="text-sm text-white/50">PhonePe</p>
          <p className="mt-1 text-2xl font-bold text-white">{formatCurrency(summary.phonePe)}</p>
        </GlassCard>
        <GlassCard delay={0.15}>
          <p className="text-sm text-white/50">Cash + UPI</p>
          <p className="mt-1 text-2xl font-bold text-white">
            {formatCurrency(summary.cash + summary.upi)}
          </p>
        </GlassCard>
      </div>

      <GlassCard className="overflow-hidden !p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-white/50">
                <th className="px-5 py-4">Order ID</th>
                <th className="px-5 py-4">Items</th>
                <th className="px-5 py-4">Amount</th>
                <th className="px-5 py-4">Payment</th>
                <th className="px-5 py-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {reportOrders.map((order) => (
                <tr key={order.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                  <td className="px-5 py-3 text-[#FFD700]">{order.id}</td>
                  <td className="px-5 py-3 text-white/70 max-w-xs truncate">
                    {order.items.map((i) => `${i.name} ×${i.quantity}`).join(", ")}
                  </td>
                  <td className="px-5 py-3 text-[#22C55E]">{formatCurrency(order.total)}</td>
                  <td className="px-5 py-3 text-white/60">{order.payment}</td>
                  <td className="px-5 py-3 text-white/50">{formatDate(order.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {reportOrders.length === 0 && (
            <p className="py-12 text-center text-white/40">No data for this period</p>
          )}
        </div>
      </GlassCard>
    </DashboardLayout>
  );
}
