"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth-context";
import { Navbar } from "@/components/layout/navbar";
import { User, Heart, CreditCard, MessageSquare, LogOut, Settings } from "lucide-react";

const menuItems = [
  { icon: User, label: "My Profile", href: "/dashboard/profile", desc: "Edit your personal info" },
  { icon: Heart, label: "Saved Projects", href: "/dashboard/profile#saved", desc: "Your bookmarked work" },
  { icon: CreditCard, label: "Billing", href: "/dashboard/billing", desc: "Manage your subscription" },
  { icon: MessageSquare, label: "Support", href: "/contact", desc: "Get in touch" },
];

export default function DashboardPage() {
  const { user, loading, logOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.push("/auth/login");
  }, [user, loading, router]);

  if (loading || !user) return null;

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 px-8 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-5 mb-2">
            <div className="w-14 h-14 rounded-full bg-orange-500/15 border border-orange-500/25 flex items-center justify-center text-xl font-black text-orange-400">
              {user.displayName?.[0]?.toUpperCase() ?? user.email?.[0]?.toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-black">
                Welcome back, {user.displayName?.split(" ")[0] ?? "there"}
              </h1>
              <p className="text-sm text-white/40">{user.email}</p>
            </div>
          </div>
          {!user.emailVerified && (
            <div className="mt-4 bg-orange-500/10 border border-orange-500/20 rounded-xl p-4 text-sm text-orange-300">
              Please verify your email to access all features.
            </div>
          )}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {menuItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-4 p-6 bg-[#111] border border-white/[0.06] rounded-2xl hover:border-orange-500/25 transition-all duration-200 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-orange-500/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <Icon size={18} className="text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{item.label}</p>
                    <p className="text-xs text-white/35">{item.desc}</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          onClick={async () => { await logOut(); router.push("/"); }}
          className="mt-8 flex items-center gap-2 text-sm text-white/30 hover:text-red-400 transition-colors"
        >
          <LogOut size={14} />
          Sign out
        </motion.button>
      </main>
    </>
  );
}
