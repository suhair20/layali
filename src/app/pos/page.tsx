"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Search, ShoppingBag, Trash2, CheckCircle2 } from "lucide-react";
import { useMemo, useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { CATEGORIES } from "@/lib/data";
import { useApp } from "@/lib/store";
import type { CartItem, PaymentMethod } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export default function POSPage() {
  const { menu, addOrder } = useApp();
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [payment, setPayment] = useState<PaymentMethod>("PhonePe");
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    let items = menu.filter((m) => m.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      items = menu.filter((m) => m.name.toLowerCase().includes(q));
    }
    return items;
  }, [menu, category, search]);

  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  const addToCart = (item: (typeof menu)[0]) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItemId === item.id);
      if (existing) {
        return prev.map((c) =>
          c.menuItemId === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [
        ...prev,
        { menuItemId: item.id, name: item.name, price: item.price, quantity: 1 },
      ];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.menuItemId === id ? { ...c, quantity: Math.max(0, c.quantity + delta) } : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setCart((prev) => prev.filter((c) => c.menuItemId !== id));
  };

  const handleGenerate = () => {
    if (cart.length === 0) return;
    const order = addOrder(cart, payment);
    setOrderSuccess(order.id);
    setCart([]);
    setTimeout(() => setOrderSuccess(null), 3000);
  };

  const payments: PaymentMethod[] = ["PhonePe", "Cash", "UPI"];

  return (
    <DashboardLayout
      title="POS Counter"
      subtitle="Take orders quickly"
      searchPlaceholder="Search menu items..."
      onSearch={setSearch}
    >
      <AnimatePresence>
        {orderSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed left-1/2 top-20 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl bg-[#22C55E]/20 border border-[#22C55E]/40 px-6 py-3 text-[#22C55E] backdrop-blur-xl"
          >
            <CheckCircle2 className="h-5 w-5" />
            Order {orderSuccess} generated successfully!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => { setCategory(cat); setSearch(""); }}
                className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                  category === cat && !search
                    ? "bg-[#FFD700] text-[#111111]"
                    : "glass-card text-white/70 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative sm:hidden">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search items..."
              className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item, i) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.03 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addToCart(item)}
                className="glass-card glass-card-hover p-4 text-left"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFD700]/10 text-2xl">
                  🥙
                </div>
                <p className="text-sm font-medium text-white line-clamp-2">{item.name}</p>
                <p className="mt-1 text-lg font-bold text-[#FFD700]">{formatCurrency(item.price)}</p>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-1">
          <GlassCard className="sticky top-24">
            <div className="mb-4 flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-[#FFD700]" />
              <h3 className="font-semibold text-white">Order Summary</h3>
              <span className="ml-auto rounded-full bg-[#FFD700]/20 px-2 py-0.5 text-xs text-[#FFD700]">
                {cart.reduce((s, c) => s + c.quantity, 0)} items
              </span>
            </div>

            <div className="max-h-64 space-y-2 overflow-y-auto">
              {cart.length === 0 ? (
                <p className="py-8 text-center text-sm text-white/40">No items added yet</p>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.menuItemId}
                    className="flex items-center gap-2 rounded-xl bg-white/5 p-3"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm text-white">{item.name}</p>
                      <p className="text-xs text-white/40">{formatCurrency(item.price)} each</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => updateQty(item.menuItemId, -1)}
                        className="rounded-lg p-1 hover:bg-white/10"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQty(item.menuItemId, 1)}
                        className="rounded-lg p-1 hover:bg-white/10"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="w-16 text-right text-sm font-medium text-[#FFD700]">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                    <button
                      onClick={() => removeItem(item.menuItemId)}
                      className="rounded-lg p-1 text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="my-4 border-t border-white/10 pt-4">
              <div className="flex justify-between text-lg font-bold">
                <span className="text-white/70">Total</span>
                <span className="text-[#22C55E]">{formatCurrency(total)}</span>
              </div>
            </div>

            <p className="mb-2 text-sm text-white/50">Payment Method</p>
            <div className="mb-4 grid grid-cols-3 gap-2">
              {payments.map((p) => (
                <button
                  key={p}
                  onClick={() => setPayment(p)}
                  className={`rounded-xl py-2.5 text-xs font-medium transition-all ${
                    payment === p
                      ? "bg-[#FFD700] text-[#111111]"
                      : "bg-white/5 text-white/60 hover:bg-white/10"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            <Button
              className="w-full"
              size="lg"
              onClick={handleGenerate}
              disabled={cart.length === 0}
            >
              Generate Order
            </Button>
          </GlassCard>
        </div>
      </div>
    </DashboardLayout>
  );
}
