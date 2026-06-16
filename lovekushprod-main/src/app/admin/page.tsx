"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";
import { Navbar } from "@/components/layout/navbar";
import { Film, Users, MessageSquare, BarChart3, Plus, Eye } from "lucide-react";

export default function AdminDashboard() {
  const { user, loading, isAdmin } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({ leads: 0, users: 0, projects: 0 });
  const [leads, setLeads] = useState<any[]>([]);

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) router.push("/");
  }, [user, loading, isAdmin, router]);

  useEffect(() => {
    if (!isAdmin) return;
    const fetchData = async () => {
      const [leadsSnap, usersSnap, projectsSnap] = await Promise.all([
        getDocs(collection(db, "contactLeads")),
        getDocs(collection(db, "users")),
        getDocs(collection(db, "projects")),
      ]);
      setStats({
        leads: leadsSnap.size,
        users: usersSnap.size,
        projects: projectsSnap.size,
      });
      const recentLeads = leadsSnap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a: any, b: any) => b.createdAt?.seconds - a.createdAt?.seconds)
        .slice(0, 5);
      setLeads(recentLeads);
    };
    fetchData();
  }, [isAdmin]);

  if (loading || !user || !isAdmin) return null;

  const statCards = [
    { icon: MessageSquare, label: "Contact Leads", value: stats.leads, color: "text-orange-500" },
    { icon: Users, label: "Total Users", value: stats.users, color: "text-blue-400" },
    { icon: Film, label: "Projects", value: stats.projects, color: "text-green-400" },
  ];

  const adminLinks = [
    { href: "/admin/projects", icon: Film, label: "Manage Projects", desc: "Add, edit, delete portfolio items" },
    { href: "/admin/users", icon: Users, label: "Manage Users", desc: "View and manage user accounts" },
    { href: "/admin/analytics", icon: BarChart3, label: "Analytics", desc: "View site performance" },
  ];

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 px-8 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[11px] font-bold text-orange-500 uppercase tracking-widest mb-1"
            >
              Admin
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl font-black"
            >
              Dashboard
            </motion.h1>
          </div>
          <Link
            href="/admin/projects/new"
            className="flex items-center gap-2 bg-orange-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:shadow-[0_4px_20px_rgba(245,80,10,0.35)] transition-all"
          >
            <Plus size={14} />
            Add Project
          </Link>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {statCards.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-[#111] border border-white/[0.06] rounded-2xl p-6"
              >
                <Icon size={20} className={s.color + " mb-4"} />
                <div className="text-3xl font-black mb-1">{s.value}</div>
                <div className="text-xs text-white/40">{s.label}</div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Admin quick links */}
          <div className="lg:col-span-1 space-y-3">
            <h2 className="text-sm font-bold text-white/50 uppercase tracking-widest mb-4">Quick Actions</h2>
            {adminLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-4 p-4 bg-[#111] border border-white/[0.06] rounded-xl hover:border-orange-500/25 transition-all group"
                >
                  <div className="w-9 h-9 rounded-lg bg-orange-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon size={16} className="text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{link.label}</p>
                    <p className="text-xs text-white/35">{link.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Recent leads */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold text-white/50 uppercase tracking-widest mb-4">Recent Contact Leads</h2>
            <div className="space-y-3">
              {leads.length === 0 && (
                <p className="text-sm text-white/30 py-8 text-center">No leads yet</p>
              )}
              {leads.map((lead: any) => (
                <div
                  key={lead.id}
                  className="flex items-center justify-between p-4 bg-[#111] border border-white/[0.06] rounded-xl"
                >
                  <div>
                    <p className="text-sm font-semibold">{lead.name}</p>
                    <p className="text-xs text-white/40">{lead.email} · {lead.projectType}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] px-2 py-1 rounded-full font-medium ${
                      lead.status === "new"
                        ? "bg-orange-500/15 text-orange-400"
                        : "bg-white/[0.05] text-white/40"
                    }`}>
                      {lead.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
