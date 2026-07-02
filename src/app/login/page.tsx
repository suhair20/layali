"use client";

import { motion } from "framer-motion";
import { Eye, EyeOff, Lock, Mail, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { GlassCard } from "@/components/ui/GlassCard";
import { useApp } from "@/lib/store";
import { getDefaultRoute } from "@/lib/utils";

const demoAccounts = [
  { email: "staff@layali.com", role: "Staff — POS Counter" },
  { email: "owner1@layali.com", role: "Owner — Full Access" },
  { email: "owner2@layali.com", role: "Owner — Analytics" },
];

export default function LoginPage() {
  const { user, login } = useApp();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) router.replace(getDefaultRoute(user.role));
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    const ok = login(email, password, remember);
    setLoading(false);
    if (!ok) {
      setError("Invalid email or password");
      return;
    }
  };

  const fillDemo = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword(demoEmail.includes("staff") ? "staff123" : "owner123");
  };

  return (
    <div className="gradient-bg flex min-h-screen items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#FFD700]/5 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#22C55E]/5 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md"
      >
        <div className="mb-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFD700]/20"
          >
            <Sparkles className="h-8 w-8 text-[#FFD700]" />
          </motion.div>
          <h1 className="text-3xl font-bold gold-text">Layali Shawarma</h1>
          <p className="mt-2 text-white/50">Premium POS & Owner Dashboard</p>
        </div>

        <GlassCard>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-white">Welcome Back</h2>
              <p className="text-sm text-white/40">Sign in to your account</p>
            </div>

            <Input
              label="Email Address"
              type="email"
              placeholder="you@layali.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPass ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-[38px] text-white/40 hover:text-white"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-white/60">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded border-white/20 bg-white/5 text-[#FFD700] focus:ring-[#FFD700]"
                />
                Remember me
              </label>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400"
              >
                {error}
              </motion.p>
            )}

            <Button type="submit" className="w-full" size="lg" loading={loading}>
              <Lock className="h-4 w-4" />
              Sign In
            </Button>
          </form>
        </GlassCard>

        <GlassCard className="mt-4" delay={0.2}>
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-white/40">
            Demo Accounts
          </p>
          <div className="space-y-2">
            {demoAccounts.map((acc) => (
              <button
                key={acc.email}
                onClick={() => fillDemo(acc.email)}
                className="flex w-full items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5 text-left transition-colors hover:bg-white/10"
              >
                <Mail className="h-4 w-4 text-[#FFD700]" />
                <div>
                  <p className="text-sm text-white">{acc.email}</p>
                  <p className="text-xs text-white/40">{acc.role}</p>
                </div>
              </button>
            ))}
          </div>
          <p className="mt-3 text-center text-xs text-white/30">
            Password: staff123 / owner123
          </p>
        </GlassCard>
      </motion.div>
    </div>
  );
}
