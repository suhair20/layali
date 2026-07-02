"use client";

import { Pencil, Plus, Trash2, UtensilsCrossed, Users } from "lucide-react";
import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Input } from "@/components/ui/Input";
import { CATEGORIES } from "@/lib/data";
import { useApp } from "@/lib/store";
import type { MenuItem, User, UserRole } from "@/lib/types";
import { formatCurrency, getRoleLabel } from "@/lib/utils";

type Tab = "menu" | "users";

export default function SettingsPage() {
  const { menu, users, addMenuItem, updateMenuItem, deleteMenuItem, addUser, updateUser, deleteUser } =
    useApp();
  const [tab, setTab] = useState<Tab>("menu");
  const [search, setSearch] = useState("");

  const [menuForm, setMenuForm] = useState<Omit<MenuItem, "id"> | null>(null);
  const [editMenuId, setEditMenuId] = useState<string | null>(null);

  const [userForm, setUserForm] = useState<Omit<User, "id"> | null>(null);
  const [editUserId, setEditUserId] = useState<string | null>(null);

  const filteredMenu = menu.filter(
    (m) => !search || m.name.toLowerCase().includes(search.toLowerCase())
  );

  const saveMenu = () => {
    if (!menuForm) return;
    if (editMenuId) {
      updateMenuItem(editMenuId, menuForm);
    } else {
      addMenuItem(menuForm);
    }
    setMenuForm(null);
    setEditMenuId(null);
  };

  const saveUser = () => {
    if (!userForm) return;
    if (editUserId) {
      updateUser(editUserId, userForm);
    } else {
      addUser(userForm);
    }
    setUserForm(null);
    setEditUserId(null);
  };

  return (
    <DashboardLayout
      title="Settings"
      subtitle="Manage menu and users"
      searchPlaceholder="Search menu..."
      onSearch={setSearch}
    >
      <div className="mb-6 flex gap-2">
        <button
          onClick={() => setTab("menu")}
          className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
            tab === "menu" ? "bg-[#FFD700] text-[#111111]" : "glass-card text-white/60"
          }`}
        >
          <UtensilsCrossed className="h-4 w-4" />
          Manage Menu
        </button>
        <button
          onClick={() => setTab("users")}
          className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
            tab === "users" ? "bg-[#FFD700] text-[#111111]" : "glass-card text-white/60"
          }`}
        >
          <Users className="h-4 w-4" />
          Manage Users
        </button>
      </div>

      {tab === "menu" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <GlassCard className="lg:col-span-2 overflow-hidden !p-0">
            <div className="flex items-center justify-between border-b border-white/10 p-4">
              <h3 className="font-semibold text-white">Menu Items ({menu.length})</h3>
              <Button
                size="sm"
                onClick={() => {
                  setMenuForm({ name: "", price: 0, category: CATEGORIES[0] });
                  setEditMenuId(null);
                }}
              >
                <Plus className="h-4 w-4" />
                Add Item
              </Button>
            </div>
            <div className="max-h-[500px] overflow-y-auto">
              {filteredMenu.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between border-b border-white/5 px-4 py-3 hover:bg-white/[0.02]"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{item.name}</p>
                    <p className="text-xs text-white/40">{item.category}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-[#FFD700]">
                      {formatCurrency(item.price)}
                    </span>
                    <button
                      onClick={() => {
                        setMenuForm({ name: item.name, price: item.price, category: item.category });
                        setEditMenuId(item.id);
                      }}
                      className="rounded-lg p-1.5 text-white/40 hover:bg-white/10 hover:text-white"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => deleteMenuItem(item.id)}
                      className="rounded-lg p-1.5 text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {menuForm && (
            <GlassCard>
              <h3 className="mb-4 font-semibold text-white">
                {editMenuId ? "Edit Item" : "Add Item"}
              </h3>
              <div className="space-y-4">
                <Input
                  label="Item Name"
                  value={menuForm.name}
                  onChange={(e) => setMenuForm({ ...menuForm, name: e.target.value })}
                />
                <Input
                  label="Price (₹)"
                  type="number"
                  value={menuForm.price || ""}
                  onChange={(e) => setMenuForm({ ...menuForm, price: Number(e.target.value) })}
                />
                <div>
                  <label className="mb-1.5 block text-sm text-white/60">Category</label>
                  <select
                    value={menuForm.category}
                    onChange={(e) => setMenuForm({ ...menuForm, category: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c} className="bg-[#111]">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={saveMenu}>
                    Save
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setMenuForm(null);
                      setEditMenuId(null);
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </GlassCard>
          )}
        </div>
      )}

      {tab === "users" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <GlassCard className="lg:col-span-2 overflow-hidden !p-0">
            <div className="flex items-center justify-between border-b border-white/10 p-4">
              <h3 className="font-semibold text-white">Users ({users.length})</h3>
              <Button
                size="sm"
                onClick={() => {
                  setUserForm({ name: "", email: "", password: "", role: "staff" });
                  setEditUserId(null);
                }}
              >
                <Plus className="h-4 w-4" />
                Add User
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-left text-white/50">
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                      <td className="px-4 py-3 text-white">{u.name}</td>
                      <td className="px-4 py-3 text-white/60">{u.email}</td>
                      <td className="px-4 py-3 text-white/60">{getRoleLabel(u.role)}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          <button
                            onClick={() => {
                              setUserForm({
                                name: u.name,
                                email: u.email,
                                password: u.password,
                                role: u.role,
                              });
                              setEditUserId(u.id);
                            }}
                            className="rounded-lg p-1.5 text-white/40 hover:text-white"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => deleteUser(u.id)}
                            className="rounded-lg p-1.5 text-red-400 hover:bg-red-500/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>

          {userForm && (
            <GlassCard>
              <h3 className="mb-4 font-semibold text-white">
                {editUserId ? "Edit User" : "Add User"}
              </h3>
              <div className="space-y-4">
                <Input
                  label="Name"
                  value={userForm.name}
                  onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                />
                <Input
                  label="Email"
                  type="email"
                  value={userForm.email}
                  onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                />
                <Input
                  label="Password"
                  type="password"
                  value={userForm.password}
                  onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                />
                <div>
                  <label className="mb-1.5 block text-sm text-white/60">Role</label>
                  <select
                    value={userForm.role}
                    onChange={(e) =>
                      setUserForm({ ...userForm, role: e.target.value as UserRole })
                    }
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                  >
                    <option value="staff" className="bg-[#111]">Staff — Cash Counter</option>
                    <option value="owner1" className="bg-[#111]">Owner — Full Access</option>
                    <option value="owner2" className="bg-[#111]">Owner — Analytics</option>
                  </select>
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={saveUser}>
                    Save
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setUserForm(null);
                      setEditUserId(null);
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </GlassCard>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}
