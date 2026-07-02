import type { Order, OrderItem, UserRole } from "./types";

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function isToday(iso: string): boolean {
  const d = new Date(iso);
  const now = new Date();
  return (
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear()
  );
}

export function getTodayOrders(orders: Order[]): Order[] {
  return orders.filter((o) => isToday(o.createdAt) && o.status !== "cancelled");
}

export function calcOrderTotal(items: OrderItem[]): number {
  return items.reduce((sum, i) => sum + i.price * i.quantity, 0);
}

export function getTopSellingItems(orders: Order[]) {
  const map = new Map<string, { name: string; qty: number; revenue: number }>();
  for (const order of orders) {
    for (const item of order.items) {
      const existing = map.get(item.name) ?? { name: item.name, qty: 0, revenue: 0 };
      existing.qty += item.quantity;
      existing.revenue += item.price * item.quantity;
      map.set(item.name, existing);
    }
  }
  return Array.from(map.values()).sort((a, b) => b.qty - a.qty);
}

export function canAccessRoute(role: UserRole, path: string): boolean {
  if (role === "owner1") return true;
  if (role === "staff") return path === "/pos";
  if (role === "owner2") {
    return ["/dashboard", "/orders", "/reports"].includes(path);
  }
  return false;
}

export function getDefaultRoute(role: UserRole): string {
  if (role === "staff") return "/pos";
  return "/dashboard";
}

export function getRoleLabel(role: UserRole): string {
  switch (role) {
    case "staff":
      return "Cash Counter";
    case "owner1":
      return "Owner — Full Access";
    case "owner2":
      return "Owner — Analytics";
  }
}
