import type { InventoryItem, MenuItem, Order, User } from "./types";

export const CATEGORIES = [
  "Shawarma Specials",
  "Gourmet Burgers",
  "Sandwiches",
  "Fresh Juice",
  "Mojitos",
  "Special Mojitos",
  "Milk Shakes",
  "Milkshakes SP",
  "Quick Snacks",
  "Lime Juice / Soda",
] as const;

export const DEMO_USERS: User[] = [
  {
    id: "u1",
    name: "Ahmed Khan",
    email: "staff@layali.com",
    password: "staff123",
    role: "staff",
  },
  {
    id: "u2",
    name: "Mohammed Layali",
    email: "owner1@layali.com",
    password: "owner123",
    role: "owner1",
  },
  {
    id: "u3",
    name: "Fatima Layali",
    email: "owner2@layali.com",
    password: "owner123",
    role: "owner2",
  },
];

export const INITIAL_MENU: MenuItem[] = [
  { id: "m1", name: "Classic Shawarma", price: 100, category: "Shawarma Specials" },
  { id: "m2", name: "Cheesy Shawarma", price: 150, category: "Shawarma Specials" },
  { id: "m3", name: "Spicy Chicken Shawarma", price: 120, category: "Shawarma Specials" },
  { id: "m4", name: "Falafel Shawarma", price: 90, category: "Shawarma Specials" },
  { id: "m5", name: "Double Meat Shawarma", price: 180, category: "Shawarma Specials" },
  { id: "m6", name: "Chicken Burger", price: 100, category: "Gourmet Burgers" },
  { id: "m7", name: "Beef Burger Deluxe", price: 160, category: "Gourmet Burgers" },
  { id: "m8", name: "Zinger Burger", price: 130, category: "Gourmet Burgers" },
  { id: "m9", name: "Club Sandwich", price: 110, category: "Sandwiches" },
  { id: "m10", name: "Grilled Chicken Sandwich", price: 95, category: "Sandwiches" },
  { id: "m11", name: "Orange Juice", price: 60, category: "Fresh Juice" },
  { id: "m12", name: "Watermelon Juice", price: 70, category: "Fresh Juice" },
  { id: "m13", name: "Pomegranate Juice", price: 80, category: "Fresh Juice" },
  { id: "m14", name: "Classic Mojito", price: 90, category: "Mojitos" },
  { id: "m15", name: "Mint Mojito", price: 95, category: "Mojitos" },
  { id: "m16", name: "Blue Lagoon Mojito", price: 110, category: "Special Mojitos" },
  { id: "m17", name: "Passion Fruit Mojito", price: 120, category: "Special Mojitos" },
  { id: "m18", name: "Mango Shake", price: 80, category: "Milk Shakes" },
  { id: "m19", name: "Chocolate Shake", price: 90, category: "Milk Shakes" },
  { id: "m20", name: "Oreo Special Shake", price: 110, category: "Milkshakes SP" },
  { id: "m21", name: "KitKat Premium Shake", price: 120, category: "Milkshakes SP" },
  { id: "m22", name: "French Fries", price: 60, category: "Quick Snacks" },
  { id: "m23", name: "Chicken Nuggets (6pc)", price: 90, category: "Quick Snacks" },
  { id: "m24", name: "Lime Soda", price: 40, category: "Lime Juice / Soda" },
  { id: "m25", name: "Fresh Lime Juice", price: 50, category: "Lime Juice / Soda" },
];

function hoursAgo(h: number): string {
  const d = new Date();
  d.setHours(d.getHours() - h);
  return d.toISOString();
}

function todayAt(hour: number, minute = 0): string {
  const d = new Date();
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

export const INITIAL_ORDERS: Order[] = [
  {
    id: "ORD-1042",
    items: [
      { menuItemId: "m1", name: "Classic Shawarma", price: 100, quantity: 2 },
      { menuItemId: "m11", name: "Orange Juice", price: 60, quantity: 1 },
    ],
    total: 260,
    payment: "PhonePe",
    status: "completed",
    createdAt: todayAt(11, 15),
    staffName: "Ahmed Khan",
  },
  {
    id: "ORD-1041",
    items: [{ menuItemId: "m2", name: "Cheesy Shawarma", price: 150, quantity: 3 }],
    total: 450,
    payment: "Cash",
    status: "completed",
    createdAt: todayAt(12, 30),
    staffName: "Ahmed Khan",
  },
  {
    id: "ORD-1040",
    items: [
      { menuItemId: "m6", name: "Chicken Burger", price: 100, quantity: 2 },
      { menuItemId: "m22", name: "French Fries", price: 60, quantity: 1 },
    ],
    total: 260,
    payment: "UPI",
    status: "completed",
    createdAt: todayAt(13, 45),
    staffName: "Ahmed Khan",
  },
  {
    id: "ORD-1039",
    items: [{ menuItemId: "m18", name: "Mango Shake", price: 80, quantity: 4 }],
    total: 320,
    payment: "PhonePe",
    status: "completed",
    createdAt: todayAt(14, 20),
    staffName: "Ahmed Khan",
  },
  {
    id: "ORD-1038",
    items: [
      { menuItemId: "m5", name: "Double Meat Shawarma", price: 180, quantity: 1 },
      { menuItemId: "m16", name: "Blue Lagoon Mojito", price: 110, quantity: 2 },
    ],
    total: 400,
    payment: "Cash",
    status: "completed",
    createdAt: todayAt(15, 10),
    staffName: "Ahmed Khan",
  },
  {
    id: "ORD-1037",
    items: [{ menuItemId: "m8", name: "Zinger Burger", price: 130, quantity: 2 }],
    total: 260,
    payment: "PhonePe",
    status: "completed",
    createdAt: todayAt(16, 0),
    staffName: "Ahmed Khan",
  },
  {
    id: "ORD-1036",
    items: [
      { menuItemId: "m1", name: "Classic Shawarma", price: 100, quantity: 1 },
      { menuItemId: "m3", name: "Spicy Chicken Shawarma", price: 120, quantity: 1 },
    ],
    total: 220,
    payment: "UPI",
    status: "completed",
    createdAt: todayAt(17, 30),
    staffName: "Ahmed Khan",
  },
  {
    id: "ORD-1035",
    items: [{ menuItemId: "m20", name: "Oreo Special Shake", price: 110, quantity: 2 }],
    total: 220,
    payment: "Cash",
    status: "completed",
    createdAt: todayAt(18, 15),
    staffName: "Ahmed Khan",
  },
  {
    id: "ORD-1034",
    items: [{ menuItemId: "m2", name: "Cheesy Shawarma", price: 150, quantity: 2 }],
    total: 300,
    payment: "PhonePe",
    status: "pending",
    createdAt: todayAt(19, 0),
    staffName: "Ahmed Khan",
  },
  {
    id: "ORD-1033",
    items: [
      { menuItemId: "m6", name: "Chicken Burger", price: 100, quantity: 1 },
      { menuItemId: "m24", name: "Lime Soda", price: 40, quantity: 2 },
    ],
    total: 180,
    payment: "UPI",
    status: "completed",
    createdAt: hoursAgo(26),
    staffName: "Ahmed Khan",
  },
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  { id: "i1", name: "Chicken", unit: "kg", current: 12, minimum: 5, lastUpdated: new Date().toISOString() },
  { id: "i2", name: "Bread", unit: "pcs", current: 80, minimum: 30, lastUpdated: new Date().toISOString() },
  { id: "i3", name: "Sauce", unit: "L", current: 3, minimum: 5, lastUpdated: new Date().toISOString() },
  { id: "i4", name: "Juice Stock", unit: "L", current: 15, minimum: 8, lastUpdated: new Date().toISOString() },
  { id: "i5", name: "Vegetables", unit: "kg", current: 6, minimum: 4, lastUpdated: new Date().toISOString() },
  { id: "i6", name: "Cheese", unit: "kg", current: 2, minimum: 3, lastUpdated: new Date().toISOString() },
];

export const HOURLY_SALES = [
  { hour: "10 AM", sales: 420 },
  { hour: "11 AM", sales: 680 },
  { hour: "12 PM", sales: 1240 },
  { hour: "1 PM", sales: 1560 },
  { hour: "2 PM", sales: 980 },
  { hour: "3 PM", sales: 720 },
  { hour: "4 PM", sales: 890 },
  { hour: "5 PM", sales: 1120 },
  { hour: "6 PM", sales: 1340 },
  { hour: "7 PM", sales: 1680 },
  { hour: "8 PM", sales: 1420 },
  { hour: "9 PM", sales: 860 },
];

export const WEEKLY_SALES = [
  { day: "Mon", sales: 8420 },
  { day: "Tue", sales: 9150 },
  { day: "Wed", sales: 7890 },
  { day: "Thu", sales: 10240 },
  { day: "Fri", sales: 12860 },
  { day: "Sat", sales: 15420 },
  { day: "Sun", sales: 13780 },
];

export const MONTHLY_REVENUE = [
  { month: "Jan", revenue: 245000 },
  { month: "Feb", revenue: 268000 },
  { month: "Mar", revenue: 312000 },
  { month: "Apr", revenue: 298000 },
  { month: "May", revenue: 334000 },
  { month: "Jun", revenue: 356000 },
];
