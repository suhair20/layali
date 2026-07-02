"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEMO_USERS,
  INITIAL_INVENTORY,
  INITIAL_MENU,
  INITIAL_ORDERS,
} from "./data";
import type {
  InventoryItem,
  MenuItem,
  Notification,
  Order,
  PaymentMethod,
  User,
} from "./types";
import { calcOrderTotal, getTodayOrders } from "./utils";

interface AppState {
  user: User | null;
  rememberMe: boolean;
  menu: MenuItem[];
  orders: Order[];
  inventory: InventoryItem[];
  notifications: Notification[];
  login: (email: string, password: string, remember: boolean) => boolean;
  logout: () => void;
  addOrder: (items: Order["items"], payment: PaymentMethod) => Order;
  updateOrderStatus: (id: string, status: Order["status"]) => void;
  addMenuItem: (item: Omit<MenuItem, "id">) => void;
  updateMenuItem: (id: string, item: Partial<MenuItem>) => void;
  deleteMenuItem: (id: string) => void;
  updateInventory: (id: string, current: number) => void;
  addUser: (user: Omit<User, "id">) => void;
  updateUser: (id: string, user: Partial<User>) => void;
  deleteUser: (id: string) => void;
  users: User[];
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
}

const AppContext = createContext<AppState | null>(null);

const STORAGE_KEY = "layali-pos-state";

function loadState() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function buildLowStockNotifications(inventory: InventoryItem[]): Notification[] {
  return inventory
    .filter((i) => i.current <= i.minimum)
    .map((i) => ({
      id: `low-${i.id}`,
      title: "Low Stock Alert",
      message: `${i.name} is running low (${i.current} ${i.unit} remaining)`,
      type: "warning" as const,
      read: false,
      createdAt: new Date().toISOString(),
    }));
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [rememberMe, setRememberMe] = useState(false);
  const [menu, setMenu] = useState<MenuItem[]>(INITIAL_MENU);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [users, setUsers] = useState<User[]>(DEMO_USERS);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = loadState();
    if (saved) {
      if (saved.user) setUser(saved.user);
      if (saved.rememberMe) setRememberMe(saved.rememberMe);
      if (saved.menu) setMenu(saved.menu);
      if (saved.orders) setOrders(saved.orders);
      if (saved.inventory) setInventory(saved.inventory);
      if (saved.users) setUsers(saved.users);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const lowStock = buildLowStockNotifications(inventory);
    setNotifications((prev) => {
      const nonLow = prev.filter((n) => !n.id.startsWith("low-"));
      const merged = [...lowStock, ...nonLow];
      return merged.slice(0, 20);
    });
  }, [inventory, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ user: rememberMe ? user : null, rememberMe, menu, orders, inventory, users })
    );
  }, [user, rememberMe, menu, orders, inventory, users, hydrated]);

  useEffect(() => {
    if (!hydrated || !user) return;
    const interval = setInterval(() => {
      setOrders((prev) => [...prev]);
    }, 30000);
    return () => clearInterval(interval);
  }, [hydrated, user]);

  const login = useCallback((email: string, password: string, remember: boolean) => {
    const found = users.find((u) => u.email === email && u.password === password);
    if (found) {
      setUser(found);
      setRememberMe(remember);
      return true;
    }
    return false;
  }, [users]);

  const logout = useCallback(() => {
    setUser(null);
    setRememberMe(false);
  }, []);

  const addOrder = useCallback(
    (items: Order["items"], payment: PaymentMethod): Order => {
      const order: Order = {
        id: `ORD-${Date.now().toString().slice(-4)}`,
        items,
        total: calcOrderTotal(items),
        payment,
        status: "completed",
        createdAt: new Date().toISOString(),
        staffName: user?.name ?? "Staff",
      };
      setOrders((prev) => [order, ...prev]);
      setNotifications((prev) => [
        {
          id: `order-${order.id}`,
          title: "New Order",
          message: `${order.id} — ${formatCurrency(order.total)} via ${payment}`,
          type: "success" as const,
          read: false,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ].slice(0, 20));
      return order;
    },
    [user]
  );

  const updateOrderStatus = useCallback((id: string, status: Order["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  }, []);

  const addMenuItem = useCallback((item: Omit<MenuItem, "id">) => {
    setMenu((prev) => [...prev, { ...item, id: `m${Date.now()}` }]);
  }, []);

  const updateMenuItem = useCallback((id: string, item: Partial<MenuItem>) => {
    setMenu((prev) => prev.map((m) => (m.id === id ? { ...m, ...item } : m)));
  }, []);

  const deleteMenuItem = useCallback((id: string) => {
    setMenu((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const updateInventory = useCallback((id: string, current: number) => {
    setInventory((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, current, lastUpdated: new Date().toISOString() } : i
      )
    );
  }, []);

  const addUser = useCallback((newUser: Omit<User, "id">) => {
    setUsers((prev) => [...prev, { ...newUser, id: `u${Date.now()}` }]);
  }, []);

  const updateUser = useCallback((id: string, updates: Partial<User>) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...updates } : u)));
    if (user?.id === id) setUser((prev) => (prev ? { ...prev, ...updates } : null));
  }, [user]);

  const deleteUser = useCallback((id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const value = useMemo(
    () => ({
      user,
      rememberMe,
      menu,
      orders,
      inventory,
      notifications,
      users,
      login,
      logout,
      addOrder,
      updateOrderStatus,
      addMenuItem,
      updateMenuItem,
      deleteMenuItem,
      updateInventory,
      addUser,
      updateUser,
      deleteUser,
      markNotificationRead,
      clearNotifications,
    }),
    [
      user,
      rememberMe,
      menu,
      orders,
      inventory,
      notifications,
      users,
      login,
      logout,
      addOrder,
      updateOrderStatus,
      addMenuItem,
      updateMenuItem,
      deleteMenuItem,
      updateInventory,
      addUser,
      updateUser,
      deleteUser,
      markNotificationRead,
      clearNotifications,
    ]
  );

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#111111]">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#FFD700] border-t-transparent" />
      </div>
    );
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function useTodayStats() {
  const { orders } = useApp();
  return useMemo(() => {
    const today = getTodayOrders(orders);
    const totalSales = today.reduce((s, o) => s + o.total, 0);
    const phonePe = today.filter((o) => o.payment === "PhonePe").reduce((s, o) => s + o.total, 0);
    const cash = today.filter((o) => o.payment === "Cash").reduce((s, o) => s + o.total, 0);
    const upi = today.filter((o) => o.payment === "UPI").reduce((s, o) => s + o.total, 0);
    return {
      todayOrders: today,
      totalSales,
      orderCount: today.length,
      phonePe,
      cash,
      upi,
      avgOrder: today.length ? Math.round(totalSales / today.length) : 0,
    };
  }, [orders]);
}
