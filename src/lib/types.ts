export type UserRole = "staff" | "owner1" | "owner2";

export type PaymentMethod = "PhonePe" | "Cash" | "UPI";

export type OrderStatus = "completed" | "pending" | "cancelled";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image?: string;
}

export interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  payment: PaymentMethod;
  status: OrderStatus;
  createdAt: string;
  staffName: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  unit: string;
  current: number;
  minimum: number;
  lastUpdated: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "success";
  read: boolean;
  createdAt: string;
}

export interface CartItem extends OrderItem {}
